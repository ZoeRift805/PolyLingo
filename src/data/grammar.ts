import { GrammarQuestion } from "@/types";

export const GRAMMAR: GrammarQuestion[] = [
  // English
  {
    id: "en-g-1",
    prompt: "She ___ to the library every Sunday.",
    options: ["go", "goes", "going", "gone"],
    answer: 1,
    explanation: "主语是第三人称单数 (she)，一般现在时动词加 -s。",
    language: "en",
    level: "A1",
  },
  {
    id: "en-g-2",
    prompt: "I ___ dinner when you called me yesterday.",
    options: ["had", "have", "was having", "am having"],
    answer: 2,
    explanation: "过去某一时刻正在进行的动作，使用过去进行时 was/were + V-ing。",
    language: "en",
    level: "A2",
  },
  {
    id: "en-g-3",
    prompt: "By next year, he ___ for this company for ten years.",
    options: ["will work", "will have worked", "works", "has worked"],
    answer: 1,
    explanation: "表示将来某时之前已经完成的动作，使用将来完成时 will have + 过去分词。",
    language: "en",
    level: "B1",
  },
  {
    id: "en-g-4",
    prompt: "The book, ___ was written in 1950, still resonates today.",
    options: ["that", "which", "who", "whom"],
    answer: 1,
    explanation: "非限制性定语从句，指代事物时用 which，不可用 that。",
    language: "en",
    level: "B2",
  },
  // Japanese
  {
    id: "ja-g-1",
    prompt: "わたし ___ 学生です。",
    options: ["は", "が", "を", "に"],
    answer: 0,
    explanation: "主题提示助词 は (wa) 用于强调主题或做自我介绍。",
    language: "ja",
    level: "A1",
  },
  {
    id: "ja-g-2",
    prompt: "昨日、映画を ___。",
    options: ["見ます", "見ています", "見ました", "見よう"],
    answer: 2,
    explanation: "昨日表示过去，使用动词过去式 ました。",
    language: "ja",
    level: "A2",
  },
  {
    id: "ja-g-3",
    prompt: "もし雨が ___、傘を持っていきます。",
    options: ["降る", "降ったら", "降って", "降ります"],
    answer: 1,
    explanation: "たら形用于表示条件（如果……）。",
    language: "ja",
    level: "B1",
  },
  // Korean
  {
    id: "ko-g-1",
    prompt: "저는 학생 ___ 입니다.",
    options: ["이", "가", "은", "를"],
    answer: 2,
    explanation: "은/는 为主题助词，받침（辅音结尾）后用 은。",
    language: "ko",
    level: "A1",
  },
  {
    id: "ko-g-2",
    prompt: "어제 친구를 ___。",
    options: ["만나요", "만났어요", "만날 거예요", "만나고"],
    answer: 1,
    explanation: "어제 (昨天) 表示过去，用 았/었어요 过去式。",
    language: "ko",
    level: "A2",
  },
  {
    id: "ko-g-3",
    prompt: "시간이 ___ 같이 갑시다.",
    options: ["있으면", "있어", "있었고", "있다"],
    answer: 0,
    explanation: "-(으)면 表条件：如果……的话。",
    language: "ko",
    level: "B1",
  },
];

export function getGrammarByLanguage(language: string): GrammarQuestion[] {
  return GRAMMAR.filter((g) => g.language === language);
}
