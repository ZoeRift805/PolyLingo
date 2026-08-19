import { SpeakingItem } from "@/types";

export const SPEAKING: SpeakingItem[] = [
  { id: "en-s-1", sentence: "Nice to meet you.", translation: "很高兴认识你。", language: "en", level: "A1" },
  { id: "en-s-2", sentence: "Could you please repeat that?", translation: "可以请你再说一遍吗？", language: "en", level: "A2" },
  { id: "en-s-3", sentence: "I'm really looking forward to our collaboration next month.", translation: "我非常期待下个月的合作。", language: "en", level: "B1" },
  { id: "en-s-4", sentence: "Learning a new language opens doors to different cultures and opportunities.", translation: "学习一门新语言能开启通往不同文化与机会的大门。", language: "en", level: "B2" },
  { id: "ja-s-1", sentence: "はじめまして、どうぞよろしくお願いします。", translation: "初次见面，请多关照。", language: "ja", level: "A1" },
  { id: "ja-s-2", sentence: "すみません、もう一度お願いできますか。", translation: "不好意思，可以再讲一次吗？", language: "ja", level: "A2" },
  { id: "ja-s-3", sentence: "来週のプレゼンテーションの準備はできていますか。", translation: "下周的演示准备完成了吗？", language: "ja", level: "B1" },
  { id: "ko-s-1", sentence: "안녕하세요, 처음 뵙겠습니다.", translation: "你好，初次见面。", language: "ko", level: "A1" },
  { id: "ko-s-2", sentence: "죄송하지만 다시 한번 말씀해 주시겠어요?", translation: "抱歉，能否再说一次？", language: "ko", level: "A2" },
  { id: "ko-s-3", sentence: "새로운 언어를 배우는 것은 정말 즐겁고 보람찬 일입니다.", translation: "学习一门新语言是一件非常愉快且有意义的事。", language: "ko", level: "B1" },
];

export function getSpeakingByLanguage(language: string): SpeakingItem[] {
  return SPEAKING.filter((s) => s.language === language);
}
