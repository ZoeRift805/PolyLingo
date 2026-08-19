import { Achievement } from "@/types";

export const ACHIEVEMENTS: Achievement[] = [
  {
    code: "first-steps",
    title: "启程者",
    description: "完成第一次单元学习。",
    icon: "🌱",
    xpReward: 30,
    unlockHint: "完成任意一次单元练习",
  },
  {
    code: "streak-3",
    title: "三日坚持",
    description: "连续登录 3 天。",
    icon: "🔥",
    xpReward: 50,
    unlockHint: "保持连续学习 3 天",
  },
  {
    code: "streak-7",
    title: "一周之星",
    description: "连续学习 7 天。",
    icon: "⭐",
    xpReward: 120,
    unlockHint: "保持连续学习 7 天",
  },
  {
    code: "vocab-20",
    title: "词汇新秀",
    description: "掌握 20 个新词。",
    icon: "📖",
    xpReward: 80,
    unlockHint: "掌握 20 个闪卡词汇",
  },
  {
    code: "vocab-100",
    title: "词汇达人",
    description: "掌握 100 个新词。",
    icon: "📚",
    xpReward: 200,
    unlockHint: "掌握 100 个闪卡词汇",
  },
  {
    code: "grammar-pro",
    title: "语法小能手",
    description: "语法练习正确率达到 80%。",
    icon: "✍️",
    xpReward: 100,
    unlockHint: "累计语法题正确率 ≥ 80%",
  },
  {
    code: "speaker",
    title: "口语练习生",
    description: "完成一次口语跟读。",
    icon: "🎤",
    xpReward: 60,
    unlockHint: "完成一次口语练习",
  },
  {
    code: "listener",
    title: "倾听者",
    description: "完成 5 段听力。",
    icon: "🎧",
    xpReward: 80,
    unlockHint: "完成 5 次听力训练",
  },
  {
    code: "community-first",
    title: "社区新星",
    description: "发布第一条动态。",
    icon: "💬",
    xpReward: 40,
    unlockHint: "在社区发布第一条动态",
  },
  {
    code: "multilingual",
    title: "多语探索者",
    description: "在两个不同语言中完成学习。",
    icon: "🌍",
    xpReward: 150,
    unlockHint: "学习两种或以上语言",
  },
  {
    code: "xp-500",
    title: "勤学奖",
    description: "累计经验值达到 500。",
    icon: "🏅",
    xpReward: 100,
    unlockHint: "累计 XP ≥ 500",
  },
  {
    code: "xp-2000",
    title: "语言大师",
    description: "累计经验值达到 2000。",
    icon: "👑",
    xpReward: 300,
    unlockHint: "累计 XP ≥ 2000",
  },
];

export function getAchievementByCode(code: string): Achievement | undefined {
  return ACHIEVEMENTS.find((a) => a.code === code);
}
