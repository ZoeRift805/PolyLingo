import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, RotateCcw } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { getVocabByLanguage } from "@/data/vocabulary";
import { cn } from "@/utils";
import { VocabItem } from "@/types";
import { useUserStore } from "@/store/user";
import { useVocabStore } from "@/store/vocab";
import { useProgressStore, recordLessonType } from "@/store/progress";

function FlipCard({ item }: { item: VocabItem }) {
  const [flipped, setFlipped] = useState(false);
  const { mark } = useVocabStore();
  const { recordWords } = useProgressStore();
  const language = useUserStore.getState().user?.language ?? "en";

  useEffect(() => setFlipped(false), [item.id]);

  const onMark = (result: "mastered" | "fuzzy" | "weak") => {
    mark(item.id, result);
    if (result === "mastered") recordWords(language, 1);
    setFlipped(false);
  };

  return (
    <div className="flip-scene">
      <div
        className={cn("flip-card min-h-[340px] cursor-pointer", flipped && "is-flipped")}
        onClick={() => setFlipped((v) => !v)}
      >
        {/* Front */}
        <div className="flip-face rounded-3xl border border-white/10 bg-gradient-to-br from-indigo-500/20 via-fuchsia-500/10 to-orange-500/15 p-8 flex flex-col items-center justify-center text-center">
          <div className="text-xs uppercase tracking-[0.3em] text-white/50">Word</div>
          <div className="font-display text-5xl md:text-6xl text-white mt-4">{item.word}</div>
          <div className="text-sm text-white/60 mt-4 tracking-wider">{item.phonetic}</div>
          <div className="text-xs text-white/40 mt-10">点击卡片查看释义</div>
        </div>
        {/* Back */}
        <div className="flip-face flip-back rounded-3xl border border-white/10 bg-white/[0.04] p-8 flex flex-col items-center justify-center text-center">
          <div className="text-xs uppercase tracking-[0.3em] text-white/50">Meaning</div>
          <div className="font-display text-3xl md:text-4xl text-white mt-4">{item.meaning}</div>
          <div className="text-sm text-white/60 mt-6 leading-relaxed max-w-md">"{item.example}"</div>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-3 mt-5">
        <button
          onClick={(e) => { e.stopPropagation(); onMark("weak"); }}
          className="py-3 rounded-2xl bg-rose-500/10 border border-rose-500/30 text-rose-200 hover:bg-rose-500/20 transition-colors text-sm"
        >
          😅 不熟
        </button>
        <button
          onClick={(e) => { e.stopPropagation(); onMark("fuzzy"); }}
          className="py-3 rounded-2xl bg-amber-500/10 border border-amber-400/30 text-amber-200 hover:bg-amber-500/20 transition-colors text-sm"
        >
          🤔 有点印象
        </button>
        <button
          onClick={(e) => { e.stopPropagation(); onMark("mastered"); }}
          className="py-3 rounded-2xl bg-emerald-500/10 border border-emerald-400/30 text-emerald-200 hover:bg-emerald-500/20 transition-colors text-sm"
        >
          🎉 记住了
        </button>
      </div>
    </div>
  );
}

export default function Vocabulary() {
  const { user } = useUserStore();
  const language = user?.language ?? "en";
  const items = getVocabByLanguage(language);
  const [idx, setIdx] = useState(0);
  const { mastered, fuzzy, weak } = useVocabStore();
  const [saved, setSaved] = useState(false);

  useEffect(() => setIdx(0), [language]);

  const item = items[idx];
  const next = () => setIdx((i) => (i + 1) % items.length);
  const prev = () => setIdx((i) => (i - 1 + items.length) % items.length);

  const markAll = () => {
    // 一键保存当前会话，仅用于体验
    setSaved(true);
    recordLessonType("vocabulary");
    useUserStore.getState().addXp(15);
    useProgressStore.getState().recordLesson(language, { words: 1 });
    setTimeout(() => setSaved(false), 1500);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1">
        <section className="container mx-auto px-4 pt-12 pb-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="text-xs text-orange-300/90 tracking-widest uppercase">Vocabulary</div>
              <h1 className="font-display text-4xl md:text-5xl text-white mt-2">单词闪卡 · 翻转记忆</h1>
              <p className="text-white/60 mt-3 max-w-2xl leading-relaxed">
                点击卡片查看释义与例句；根据熟练度标记，形成个性化复习列表。
              </p>
            </div>
            <div className="flex items-center gap-3">
              <button onClick={prev} className="p-3 rounded-2xl bg-white/5 border border-white/10 text-white hover:bg-white/10 transition-colors" aria-label="上一张">
                <ChevronLeft size={18} />
              </button>
              <button onClick={next} className="p-3 rounded-2xl bg-white/5 border border-white/10 text-white hover:bg-white/10 transition-colors" aria-label="下一张">
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </section>

        <section className="container mx-auto px-4 pb-12">
          <div className="grid lg:grid-cols-12 gap-8">
            <div className="lg:col-span-8">
              {items.length === 0 ? (
                <div className="rounded-3xl border border-white/10 p-10 text-center">
                  <div className="text-5xl mb-4">🌊</div>
                  <div className="text-white font-display text-xl">暂无该语言的单词</div>
                </div>
              ) : (
                <>
                  <FlipCard key={item.id + idx} item={item} />
                  <div className="flex items-center justify-between mt-5 text-sm text-white/60">
                    <div className="chip">第 {idx + 1} / {items.length} 张</div>
                    <button onClick={markAll} className={cn("chip hover:bg-white/10 transition-colors", saved && "text-emerald-300 border-emerald-400/40")}>
                      <RotateCcw size={12} />
                      {saved ? "已记录 +15 XP" : "完成本轮练习"}
                    </button>
                  </div>
                </>
              )}
            </div>

            <aside className="lg:col-span-4 space-y-4">
              <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-5">
                <div className="text-xs text-white/50 uppercase tracking-widest">我的熟练度</div>
                <div className="mt-4 space-y-3 text-sm">
                  {[
                    { label: "已掌握", count: mastered.length, tone: "bg-emerald-500/20 text-emerald-200 border-emerald-400/30" },
                    { label: "模糊", count: fuzzy.length, tone: "bg-amber-500/20 text-amber-200 border-amber-400/30" },
                    { label: "不熟", count: weak.length, tone: "bg-rose-500/20 text-rose-200 border-rose-400/30" },
                  ].map((row) => (
                    <div key={row.label} className="flex items-center justify-between">
                      <span className="text-white/70">{row.label}</span>
                      <span className={cn("px-2.5 py-1 rounded-xl border text-xs", row.tone)}>{row.count}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-4 text-xs text-white/40">标记即保存，刷新也不会丢失。</div>
              </div>

              <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-5">
                <div className="text-xs text-white/50 uppercase tracking-widest mb-3">小技巧</div>
                <ul className="space-y-2 text-sm text-white/70 leading-relaxed list-disc pl-5">
                  <li>看到单词先想想释义，再翻卡确认。</li>
                  <li>对"模糊"的单词，建议 24 小时后再复习。</li>
                  <li>读一遍例句，用在日常对话中效果更好。</li>
                </ul>
              </div>
            </aside>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
