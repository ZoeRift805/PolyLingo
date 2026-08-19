import { VocabItem } from "@/types";

export const VOCAB: VocabItem[] = [
  // English
  { id: "en-v-1", word: "greeting", phonetic: "/ˈɡriːtɪŋ/", meaning: "n. 问候；打招呼", example: "She gave me a warm greeting.", language: "en", level: "A1" },
  { id: "en-v-2", word: "introduce", phonetic: "/ˌɪntrəˈdjuːs/", meaning: "v. 介绍；引荐", example: "Let me introduce myself.", language: "en", level: "A1" },
  { id: "en-v-3", word: "journey", phonetic: "/ˈdʒɜːni/", meaning: "n. 旅程；旅行", example: "The journey took three hours.", language: "en", level: "A1" },
  { id: "en-v-4", word: "curious", phonetic: "/ˈkjʊəriəs/", meaning: "adj. 好奇的", example: "I'm curious about your story.", language: "en", level: "A2" },
  { id: "en-v-5", word: "accomplish", phonetic: "/əˈkʌmplɪʃ/", meaning: "v. 完成；实现", example: "We accomplished the goal.", language: "en", level: "B1" },
  { id: "en-v-6", word: "perspective", phonetic: "/pəˈspektɪv/", meaning: "n. 观点；视角", example: "Try a new perspective.", language: "en", level: "B1" },
  { id: "en-v-7", word: "substantial", phonetic: "/səbˈstænʃl/", meaning: "adj. 大量的；实质的", example: "A substantial amount of work.", language: "en", level: "B2" },
  { id: "en-v-8", word: "contemporary", phonetic: "/kənˈtemprəri/", meaning: "adj. 当代的", example: "Contemporary art is fascinating.", language: "en", level: "B2" },
  // Japanese
  { id: "ja-v-1", word: "こんにちは", phonetic: "kon-ni-chi-wa", meaning: "你好（白天问候）", example: "こんにちは、田中さん。", language: "ja", level: "A1" },
  { id: "ja-v-2", word: "ありがとう", phonetic: "a-ri-ga-tō", meaning: "谢谢", example: "どうもありがとうございます。", language: "ja", level: "A1" },
  { id: "ja-v-3", word: "食べる", phonetic: "ta-be-ru", meaning: "v. 吃", example: "朝ごはんを食べる。", language: "ja", level: "A1" },
  { id: "ja-v-4", word: "勉強", phonetic: "ben-kyō", meaning: "n. 学习；用功", example: "毎日日本語を勉強しています。", language: "ja", level: "A2" },
  { id: "ja-v-5", word: "挑戦", phonetic: "chō-sen", meaning: "n. 挑战", example: "新しいことに挑戦する。", language: "ja", level: "B1" },
  { id: "ja-v-6", word: "継続", phonetic: "kei-zoku", meaning: "n. 继续；持续", example: "継続は力なり。", language: "ja", level: "B2" },
  // Korean
  { id: "ko-v-1", word: "안녕하세요", phonetic: "an-nyeong-ha-se-yo", meaning: "你好（敬体）", example: "안녕하세요, 저는 리나예요.", language: "ko", level: "A1" },
  { id: "ko-v-2", word: "감사합니다", phonetic: "gam-sa-ham-ni-da", meaning: "谢谢（正式）", example: "정말 감사합니다!", language: "ko", level: "A1" },
  { id: "ko-v-3", word: "먹다", phonetic: "meok-da", meaning: "v. 吃", example: "밥을 먹다.", language: "ko", level: "A1" },
  { id: "ko-v-4", word: "공부", phonetic: "gong-bu", meaning: "n. 学习", example: "한국어 공부를 해요.", language: "ko", level: "A2" },
  { id: "ko-v-5", word: "도전", phonetic: "do-jeon", meaning: "n. 挑战", example: "새로운 도전을 시작하다.", language: "ko", level: "B1" },
  { id: "ko-v-6", word: "열정", phonetic: "yeol-jeong", meaning: "n. 热情；热忱", example: "열정적으로 임하다.", language: "ko", level: "B2" },
];

export function getVocabByLanguage(language: string): VocabItem[] {
  return VOCAB.filter((v) => v.language === language);
}
