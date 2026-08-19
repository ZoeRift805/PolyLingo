import { ListeningItem } from "@/types";

export const LISTENING: ListeningItem[] = [
  {
    id: "en-l-1",
    transcript: "Hi, I'm Emma. I love reading books and drinking coffee in the morning.",
    translation: "你好，我是 Emma。我喜欢在早上看书、喝咖啡。",
    question: "What does Emma love doing in the morning?",
    options: ["Running and swimming", "Reading books and drinking coffee", "Watching TV", "Cooking breakfast"],
    answer: 1,
    language: "en",
    level: "A1",
  },
  {
    id: "en-l-2",
    transcript: "The meeting has been rescheduled to next Wednesday at 2 p.m. Please confirm your attendance by email.",
    translation: "会议已改期至下周三下午 2 点，请通过邮件确认出席。",
    question: "When is the rescheduled meeting?",
    options: ["This Monday", "Next Wednesday", "Next Friday", "Tomorrow"],
    answer: 1,
    language: "en",
    level: "B1",
  },
  {
    id: "ja-l-1",
    transcript: "今日はいい天気ですね。散歩に行きましょう。",
    translation: "今天天气真好呢，一起去散步吧。",
    question: "何に行きましょうか。",
    options: ["映画", "散歩", "買い物", "レストラン"],
    answer: 1,
    language: "ja",
    level: "A1",
  },
  {
    id: "ja-l-2",
    transcript: "来週の金曜日、仕事が終わったら一緒に食事に行きませんか。",
    translation: "下周五下班后要不要一起去吃饭？",
    question: "いつ行きますか。",
    options: ["今週の金曜日", "来週の月曜日", "来週の金曜日", "明日"],
    answer: 2,
    language: "ja",
    level: "A2",
  },
  {
    id: "ko-l-1",
    transcript: "오늘 저녁에 같이 영화 보러 갈래요?",
    translation: "今天晚上一起去看电影吗？",
    question: "무엇을 하러 갑니까?",
    options: ["식사", "영화", "쇼핑", "여행"],
    answer: 1,
    language: "ko",
    level: "A1",
  },
  {
    id: "ko-l-2",
    transcript: "저는 주말에 친구들과 함께 등산을 가는 것을 좋아해요.",
    translation: "我周末喜欢和朋友们一起去登山。",
    question: "무엇을 좋아합니까?",
    options: ["요리", "등산", "독서", "음악 감상"],
    answer: 1,
    language: "ko",
    level: "A2",
  },
];

export function getListeningByLanguage(language: string): ListeningItem[] {
  return LISTENING.filter((l) => l.language === language);
}
