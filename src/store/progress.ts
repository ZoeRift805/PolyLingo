import { create } from "zustand";
import { persist } from "zustand/middleware";
import { LanguageCode, ProgressRecord } from "@/types";
import { todayKey, uid } from "@/utils";
import { ACHIEVEMENTS } from "@/data/achievements";
import { useUserStore } from "./user";

interface ProgressState {
  records: ProgressRecord[];
  lessonTypesCompleted: { vocabulary: number; grammar: number; listening: number; speaking: number };
  languagesTouched: LanguageCode[];
  correctRateLatest: number; // 0-1
  recordLesson: (language: LanguageCode, payload?: { correct?: number; total?: number; words?: number; minutes?: number }) => void;
  recordMinutes: (language: LanguageCode, minutes: number) => void;
  recordWords: (language: LanguageCode, count: number) => void;
  getStats: (language?: LanguageCode) => { totalMinutes: number; totalLessons: number; totalWords: number; correctRate: number; streak: number; heatmap: Record<string, number> };
  reset: () => void;
}

function recForToday(userId: string, language: LanguageCode): ProgressRecord {
  return {
    id: `${userId}:${language}:${todayKey()}`,
    userId,
    language,
    date: todayKey(),
    minutes: 0,
    wordsLearned: 0,
    lessonsCompleted: 0,
    correct: 0,
    total: 0,
  };
}

export const useProgressStore = create<ProgressState>()(
  persist(
    (set, get) => ({
      records: [],
      lessonTypesCompleted: { vocabulary: 0, grammar: 0, listening: 0, speaking: 0 },
      languagesTouched: [],
      correctRateLatest: 0,

      recordLesson(language, payload = {}) {
        const userId = useUserStore.getState().user?.id ?? "guest";
        const { correct = 0, total = 0, words = 0, minutes = 1 } = payload;
        set((state) => {
          const existing = state.records.find(
            (r) => r.userId === userId && r.language === language && r.date === todayKey(),
          );
          const newRecords = existing
            ? state.records.map((r) =>
                r.id === existing.id
                  ? {
                      ...r,
                      lessonsCompleted: r.lessonsCompleted + 1,
                      correct: r.correct + correct,
                      total: r.total + total,
                      minutes: r.minutes + minutes,
                      wordsLearned: r.wordsLearned + words,
                    }
                  : r,
              )
            : [
                ...state.records,
                {
                  ...recForToday(userId, language),
                  lessonsCompleted: 1,
                  correct,
                  total,
                  minutes,
                  wordsLearned: words,
                },
              ];

          const langs = state.languagesTouched.includes(language)
            ? state.languagesTouched
            : [...state.languagesTouched, language];

          const correctRateLatest = total
            ? Math.round((correct / total) * 100) / 100
            : state.correctRateLatest;

          return { records: newRecords, languagesTouched: langs, correctRateLatest };
        });

        // 成就检查
        const { lessonTypesCompleted } = get();
        const userStore = useUserStore.getState();
        const unlocked = userStore.user?.unlockedAchievements ?? [];
        if (!unlocked.includes("first-steps")) {
          if (userStore.unlockAchievement("first-steps")) userStore.addXp(ACHIEVEMENTS[0].xpReward);
        }
        if (get().languagesTouched.length >= 2 && !unlocked.includes("multilingual")) {
          const multi = ACHIEVEMENTS.find((a) => a.code === "multilingual");
          if (multi && userStore.unlockAchievement("multilingual")) userStore.addXp(multi.xpReward);
        }
        // 语法 / 听力 / 口语 计数由上层调用 recordTypeCompletion 完成
        void lessonTypesCompleted;
      },

      recordMinutes(language, minutes) {
        const userId = useUserStore.getState().user?.id ?? "guest";
        set((state) => {
          const existing = state.records.find(
            (r) => r.userId === userId && r.language === language && r.date === todayKey(),
          );
          if (existing) {
            return {
              records: state.records.map((r) =>
                r.id === existing.id ? { ...r, minutes: r.minutes + minutes } : r,
              ),
            };
          }
          const rec = recForToday(userId, language);
          rec.minutes = minutes;
          return { records: [...state.records, rec] };
        });
      },

      recordWords(language, count) {
        const userId = useUserStore.getState().user?.id ?? "guest";
        set((state) => {
          const existing = state.records.find(
            (r) => r.userId === userId && r.language === language && r.date === todayKey(),
          );
          if (existing) {
            return {
              records: state.records.map((r) =>
                r.id === existing.id ? { ...r, wordsLearned: r.wordsLearned + count } : r,
              ),
            };
          }
          const rec = recForToday(userId, language);
          rec.wordsLearned = count;
          return { records: [...state.records, rec] };
        });
        // 成就检查（词汇）
        const totalWords = get()
          .records.filter((r) => !language || r.language === language)
          .reduce((sum, r) => sum + r.wordsLearned, 0);
        const userStore = useUserStore.getState();
        const unlocked = userStore.user?.unlockedAchievements ?? [];
        if (totalWords >= 20 && !unlocked.includes("vocab-20")) {
          const a = ACHIEVEMENTS.find((x) => x.code === "vocab-20");
          if (a && userStore.unlockAchievement("vocab-20")) userStore.addXp(a.xpReward);
        }
        if (totalWords >= 100 && !unlocked.includes("vocab-100")) {
          const a = ACHIEVEMENTS.find((x) => x.code === "vocab-100");
          if (a && userStore.unlockAchievement("vocab-100")) userStore.addXp(a.xpReward);
        }
      },

      getStats(language) {
        const user = useUserStore.getState().user;
        const userId = user?.id ?? "guest";
        const list = get().records.filter(
          (r) => r.userId === userId && (!language || r.language === language),
        );
        const totalMinutes = list.reduce((s, r) => s + r.minutes, 0);
        const totalLessons = list.reduce((s, r) => s + r.lessonsCompleted, 0);
        const totalWords = list.reduce((s, r) => s + r.wordsLearned, 0);
        const totalCorrect = list.reduce((s, r) => s + r.correct, 0);
        const totalQ = list.reduce((s, r) => s + r.total, 0);
        const correctRate = totalQ ? Math.round((totalCorrect / totalQ) * 100) / 100 : 0;

        // 连续打卡天数（基于 date）
        const dateSet = new Set(list.map((r) => r.date));
        let streak = 0;
        const cursor = new Date();
        while (true) {
          const y = cursor.getFullYear();
          const m = String(cursor.getMonth() + 1).padStart(2, "0");
          const d = String(cursor.getDate()).padStart(2, "0");
          const key = `${y}-${m}-${d}`;
          if (dateSet.has(key)) {
            streak += 1;
            cursor.setDate(cursor.getDate() - 1);
          } else {
            break;
          }
        }

        // 热力图：最近 90 天的 lessonsCompleted 聚合
        const heatmap: Record<string, number> = {};
        for (let i = 0; i < 90; i++) {
          const c = new Date();
          c.setDate(c.getDate() - i);
          const y = c.getFullYear();
          const m = String(c.getMonth() + 1).padStart(2, "0");
          const d = String(c.getDate()).padStart(2, "0");
          const key = `${y}-${m}-${d}`;
          const sum = list.filter((r) => r.date === key).reduce((s, r) => s + r.lessonsCompleted, 0);
          heatmap[key] = sum;
        }

        return { totalMinutes, totalLessons, totalWords, correctRate, streak, heatmap };
      },

      reset() {
        set({
          records: [],
          lessonTypesCompleted: { vocabulary: 0, grammar: 0, listening: 0, speaking: 0 },
          languagesTouched: [],
          correctRateLatest: 0,
        });
      },
    }),
    {
      name: "polylingo:v1:progress",
      partialize: (state) => ({
        records: state.records,
        lessonTypesCompleted: state.lessonTypesCompleted,
        languagesTouched: state.languagesTouched,
        correctRateLatest: state.correctRateLatest,
      }),
    },
  ),
);

// 小辅助：递增某一类练习次数并触发成就
export function recordLessonType(
  type: "vocabulary" | "grammar" | "listening" | "speaking",
  correct?: number,
  total?: number,
) {
  useProgressStore.setState((state) => ({
    lessonTypesCompleted: {
      ...state.lessonTypesCompleted,
      [type]: state.lessonTypesCompleted[type] + 1,
    },
  }));
  const userStore = useUserStore.getState();
  const unlocked = userStore.user?.unlockedAchievements ?? [];
  const { lessonTypesCompleted, records } = useProgressStore.getState();

  if (type === "speaking" && lessonTypesCompleted.speaking >= 1 && !unlocked.includes("speaker")) {
    const a = ACHIEVEMENTS.find((x) => x.code === "speaker");
    if (a && userStore.unlockAchievement("speaker")) userStore.addXp(a.xpReward);
  }
  if (type === "listening" && lessonTypesCompleted.listening >= 5 && !unlocked.includes("listener")) {
    const a = ACHIEVEMENTS.find((x) => x.code === "listener");
    if (a && userStore.unlockAchievement("listener")) userStore.addXp(a.xpReward);
  }
  if (type === "grammar") {
    const correctSum = records.reduce((s, r) => s + r.correct, 0);
    const totalSum = records.reduce((s, r) => s + r.total, 0);
    if (totalSum >= 10 && correctSum / totalSum >= 0.8 && !unlocked.includes("grammar-pro")) {
      const a = ACHIEVEMENTS.find((x) => x.code === "grammar-pro");
      if (a && userStore.unlockAchievement("grammar-pro")) userStore.addXp(a.xpReward);
    }
  }
  // streak-3 / streak-7 / xp-500 / xp-2000 在各层也检查
  const streak = userStore.user?.streak ?? 0;
  const xp = userStore.user?.xp ?? 0;
  if (streak >= 3 && !unlocked.includes("streak-3")) {
    const a = ACHIEVEMENTS.find((x) => x.code === "streak-3");
    if (a && userStore.unlockAchievement("streak-3")) userStore.addXp(a.xpReward);
  }
  if (streak >= 7 && !unlocked.includes("streak-7")) {
    const a = ACHIEVEMENTS.find((x) => x.code === "streak-7");
    if (a && userStore.unlockAchievement("streak-7")) userStore.addXp(a.xpReward);
  }
  if (xp >= 500 && !unlocked.includes("xp-500")) {
    const a = ACHIEVEMENTS.find((x) => x.code === "xp-500");
    if (a && userStore.unlockAchievement("xp-500")) userStore.addXp(a.xpReward);
  }
  if (xp >= 2000 && !unlocked.includes("xp-2000")) {
    const a = ACHIEVEMENTS.find((x) => x.code === "xp-2000");
    if (a && userStore.unlockAchievement("xp-2000")) userStore.addXp(a.xpReward);
  }
  void correct;
  void total;
}

export function uidShort(): string {
  return uid("r");
}
