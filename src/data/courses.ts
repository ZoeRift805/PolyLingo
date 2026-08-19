import {
  LanguageCode,
  LevelCode,
  Course,
  Unit,
  LessonMeta,
} from "@/types";

export const LANGUAGES: { code: LanguageCode; name: string; native: string; flag: string }[] = [
  { code: "en", name: "English", native: "英语", flag: "🇬🇧" },
  { code: "ja", name: "日本語", native: "日语", flag: "🇯🇵" },
  { code: "ko", name: "한국어", native: "韩语", flag: "🇰🇷" },
];

export const LEVELS: LevelCode[] = ["A1", "A2", "B1", "B2", "C1", "C2"];

function makeLessons(courseId: string, unitIndex: number): LessonMeta[] {
  return [
    { id: `${courseId}-u${unitIndex}-vocab`, title: "核心词汇", type: "vocab" },
    { id: `${courseId}-u${unitIndex}-grammar`, title: "语法精练", type: "grammar" },
    { id: `${courseId}-u${unitIndex}-listening`, title: "听力训练", type: "listening" },
    { id: `${courseId}-u${unitIndex}-speaking`, title: "跟读模仿", type: "speaking" },
  ];
}

const courseSeed: Omit<Course, "unitCount">[] = [
  {
    id: "course-en-a1",
    language: "en",
    level: "A1",
    title: "English Starter · 英语入门",
    description: "从问候、自我介绍到日常购物，掌握实用基础表达。",
    emoji: "🌅",
    duration: "约 6 小时",
  },
  {
    id: "course-en-b1",
    language: "en",
    level: "B1",
    title: "English Intermediate · 英语进阶",
    description: "学习观点表达、议论文结构与职场沟通场景。",
    emoji: "📚",
    duration: "约 10 小时",
  },
  {
    id: "course-ja-a1",
    language: "ja",
    level: "A1",
    title: "にほんご 入門 · 日语五十音与常用表达",
    description: "从零掌握平假名/片假名及日常 100 句。",
    emoji: "🎋",
    duration: "约 5 小时",
  },
  {
    id: "course-ja-b2",
    language: "ja",
    level: "B2",
    title: "日本語 中上級 · 日语 N2 冲刺",
    description: "新闻阅读、商务邮件、听力速记与口语表达。",
    emoji: "🏯",
    duration: "约 12 小时",
  },
  {
    id: "course-ko-a1",
    language: "ko",
    level: "A1",
    title: "한국어 입문 · 韩语入门",
    description: "掌握韩文字母 (한글) 与基础对话。",
    emoji: "💜",
    duration: "约 5 小时",
  },
  {
    id: "course-ko-b1",
    language: "ko",
    level: "B1",
    title: "한국어 중급 · 韩语 TOPIK 3-4",
    description: "TOPIK 中级考试题型训练与日常流利表达。",
    emoji: "🗼",
    duration: "约 9 小时",
  },
];

export const COURSES: Course[] = courseSeed.map((c) => ({ ...c, unitCount: 4 }));

export const UNITS: Unit[] = COURSES.flatMap((c) =>
  Array.from({ length: c.unitCount }, (_, i) => ({
    id: `${c.id}-unit-${i + 1}`,
    courseId: c.id,
    index: i + 1,
    title: `第 ${i + 1} 单元 · ${
      ["情景对话", "日常表达", "深入讨论", "综合应用"][i] ?? "综合训练"
    }`,
    lessons: makeLessons(c.id, i + 1),
  })),
);

export function getCourseById(id: string): Course | undefined {
  return COURSES.find((c) => c.id === id);
}

export function getUnitsByCourse(courseId: string): Unit[] {
  return UNITS.filter((u) => u.courseId === courseId);
}

export function getCoursesByLanguage(language: LanguageCode): Course[] {
  return COURSES.filter((c) => c.language === language);
}
