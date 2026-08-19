import { create } from "zustand";
import { persist } from "zustand/middleware";
import { LanguageCode, LevelCode, User } from "@/types";
import { simpleHash, todayKey, uid } from "@/utils";

interface UserState {
  user: User | null;
  isLoggedIn: boolean;
  register: (email: string, nickname: string, password: string) => { ok: boolean; message?: string };
  login: (email: string, password: string) => { ok: boolean; message?: string };
  logout: () => void;
  updateLanguage: (lang: LanguageCode) => void;
  addXp: (xp: number) => void;
  incStreakIfNeeded: () => void;
  unlockAchievement: (code: string) => boolean;
  setProfile: (patch: Partial<User>) => void;
}

const GUEST_USER: User = {
  id: "guest",
  email: "",
  nickname: "访客",
  language: "en",
  level: "A1",
  xp: 0,
  streak: 0,
  createdAt: todayKey(),
  unlockedAchievements: [],
};

// 仅用于演示：在 localStorage 中存一份简单账户表
interface AccountsMap {
  [email: string]: { password: string; user: User };
}

const accountsStoreKey = "polylingo:v1:accounts";

function loadAccounts(): AccountsMap {
  try {
    const raw = localStorage.getItem(accountsStoreKey);
    return raw ? (JSON.parse(raw) as AccountsMap) : {};
  } catch {
    return {};
  }
}

function saveAccounts(acc: AccountsMap) {
  try {
    localStorage.setItem(accountsStoreKey, JSON.stringify(acc));
  } catch {
    /* noop */
  }
}

export const useUserStore = create<UserState>()(
  persist(
    (set, get) => ({
      user: GUEST_USER,
      isLoggedIn: false,

      register(email, nickname, password) {
        const key = email.trim().toLowerCase();
        if (!key || !/^\S+@\S+\.\S+$/.test(key)) {
          return { ok: false, message: "邮箱格式不正确" };
        }
        if (!nickname || nickname.length < 2) {
          return { ok: false, message: "昵称至少 2 位字符" };
        }
        if (!password || password.length < 6) {
          return { ok: false, message: "密码至少 6 位字符" };
        }
        const accounts = loadAccounts();
        if (accounts[key]) {
          return { ok: false, message: "该邮箱已注册，请直接登录" };
        }
        const user: User = {
          id: uid("u"),
          email: key,
          nickname: nickname.trim(),
          language: "en",
          level: "A1" as LevelCode,
          xp: 0,
          streak: 0,
          createdAt: todayKey(),
          unlockedAchievements: [],
        };
        accounts[key] = { password: simpleHash(password), user };
        saveAccounts(accounts);
        set({ user, isLoggedIn: true });
        return { ok: true };
      },

      login(email, password) {
        const key = email.trim().toLowerCase();
        const accounts = loadAccounts();
        const record = accounts[key];
        if (!record) {
          return { ok: false, message: "账户不存在，建议先注册" };
        }
        if (record.password !== simpleHash(password)) {
          return { ok: false, message: "密码错误" };
        }
        set({ user: record.user, isLoggedIn: true });
        get().incStreakIfNeeded();
        return { ok: true };
      },

      logout() {
        set({ user: GUEST_USER, isLoggedIn: false });
      },

      updateLanguage(lang) {
        const { user } = get();
        if (!user) return;
        set({ user: { ...user, language: lang } });
      },

      addXp(xp) {
        const { user } = get();
        if (!user) return;
        set({ user: { ...user, xp: user.xp + xp } });
      },

      incStreakIfNeeded() {
        const { user } = get();
        if (!user) return;
        const today = todayKey();
        if (user.lastActiveDate === today) return;
        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);
        const y = yesterday.getFullYear();
        const m = String(yesterday.getMonth() + 1).padStart(2, "0");
        const d = String(yesterday.getDate()).padStart(2, "0");
        const yesterdayKey = `${y}-${m}-${d}`;
        const newStreak = user.lastActiveDate === yesterdayKey ? user.streak + 1 : 1;
        set({ user: { ...user, lastActiveDate: today, streak: newStreak } });
      },

      unlockAchievement(code) {
        const { user } = get();
        if (!user) return false;
        if (user.unlockedAchievements.includes(code)) return false;
        set({
          user: {
            ...user,
            unlockedAchievements: [...user.unlockedAchievements, code],
          },
        });
        return true;
      },

      setProfile(patch) {
        const { user } = get();
        if (!user) return;
        set({ user: { ...user, ...patch } });
      },
    }),
    {
      name: "polylingo:v1:user",
      partialize: (state) => ({ user: state.user, isLoggedIn: state.isLoggedIn }),
    },
  ),
);
