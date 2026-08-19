import { useMemo, useState } from "react";
import { PlayCircle, RotateCcw } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { getListeningByLanguage } from "@/data/listening";
import { cn } from "@/utils";
import { useUserStore } from "@/store/user";
import { useProgressStore, recordLessonType } from "@/store/progress";

export default function Listening() {
  const { user } = useUserStore();
  const language = user?.language ?? "en";
  const items = useMemo(() => getListeningByLanguage(language), [language]);
  const [idx, setIdx] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [showTranscript, setShowTranscript] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);
  const [totalCount, setTotalCount] = useState(0);
  const [playCount, setPlayCount] = useState(0);

  const q = items[idx];

  const submit = (opt: number) => {
    if (selected !== null) return;
    setSelected(opt);
    const correct = opt === q.answer;
    setCorrectCount((c) => c + (correct ? 1 : 0));
    setTotalCount((c) => c + 1);
    useProgressStore.getState().recordLesson(language, {
      correct: correct ? 1 : 0,
      total: 1,
    });
    recordLessonType("listening");
    useUserStore.getState().addXp(correct ? 15 : 5);
  };

  const speak = (text: string) => {
    if (!("speechSynthesis" in window)) return;
    const utt = new SpeechSynthesisUtterance(text);
    const langMap: Record<string, string> = { en: "en-US", ja: "ja-JP", ko: "ko-KR" };
    utt.lang = langMap[language] ?? "en-US";
    utt.rate = 0.9;
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utt);
    setPlayCount((c) => c + 1);
  };

  const next = () => {
    setIdx((i) => (i + 1) % items.length);
    setSelected(null);
    setShowTranscript(false);
    setPlayCount(0);
  };
  const reset = () => {
    setIdx(0);
    setSelected(null);
    setShowTranscript(false);
    setCorrectCount(0);
    setTotalCount(0);
    setPlayCount(0);
  };

  const correctPct = totalCount ? Math.round((correctCount / totalCount) * 100) : 0;

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1">
        <section className="container mx-auto px-4 pt-12 pb-6">
          <div className="text-xs text-orange-300/90 tracking-widest uppercase">Listening</div>
          <h1 className="font-display text-4xl md:text-5xl text-white mt-2">听力训练</h1>
          <p className="text-white/60 mt-3 max-w-2xl leading-relaxed">
            点击播放音频，根据理解选择答案。可随时查看原文与翻译。
          </p>
        </section>

        <section className="container mx-auto px-4 pb-16">
          <div className="grid lg:grid-cols-12 gap-8">
            <div className="lg:col-span-8 space-y-4">
              {items.length === 0 ? (
                <div className="rounded-3xl border border-white/10 p-10 text-center">
                  <div className="text-5xl mb-4">🎧</div>
                  <div className="text-white font-display text-xl">暂无该语言的听力题</div>
                </div>
              ) : (
                <>
                  <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 md:p-8">
                    <div className="flex items-center justify-between text-sm text-white/60">
                      <span className="chip">题目 {idx + 1} / {items.length}</span>
                      <span className="chip">▶️ 已播放 {playCount} 次</span>
                    </div>

                    <div className="mt-6 rounded-3xl border border-white/10 bg-gradient-to-br from-emerald-500/15 via-teal-500/10 to-indigo-500/10 p-6 md:p-8">
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="text-xs text-white/60 uppercase tracking-widest">Audio</div>
                          <div className="font-display text-2xl text-white mt-1">点击下方按钮播放</div>
                        </div>
                        <button
                          onClick={() => speak(q.transcript)}
                          className="flex items-center gap-2 rounded-2xl btn-gradient px-5 py-3 text-white"
                        >
                          <PlayCircle size={18} /> 播放
                        </button>
                      </div>
                      <div className="mt-4 flex gap-2 text-xs text-white/60">
                        <button onClick={() => speak(q.transcript)} className="chip hover:bg-white/10 transition-colors">重复播放</button>
                        <button onClick={() => setShowTranscript((v) => !v)} className="chip hover:bg-white/10 transition-colors">
                          {showTranscript ? "隐藏原文" : "显示原文"}
                        </button>
                      </div>
                      {showTranscript && (
                        <div className="mt-5 rounded-2xl bg-white/[0.03] border border-white/10 p-5">
                          <div className="text-white/80 text-lg font-display leading-relaxed">"{q.transcript}"</div>
                          <div className="mt-3 text-white/50 text-sm">{q.translation}</div>
                        </div>
                      )}
                    </div>

                    <div className="mt-6">
                      <div className="text-white font-display text-xl">问题</div>
                      <div className="text-white/80 mt-2 text-lg">{q.question}</div>
                    </div>

                    <div className="mt-4 grid gap-3">
                      {q.options.map((opt, i) => {
                        const isAnswer = i === q.answer;
                        const isSelected = selected === i;
                        const base = "rounded-2xl border px-4 py-4 text-left transition-all flex items-center justify-between";
                        let tone = "border-white/10 bg-white/[0.03] text-white hover:bg-white/[0.06]";
                        if (selected !== null) {
                          if (isAnswer) tone = "border-emerald-400/40 bg-emerald-500/10 text-emerald-100";
                          else if (isSelected) tone = "border-rose-400/40 bg-rose-500/10 text-rose-100";
                          else tone = "border-white/10 bg-white/[0.03] text-white/60";
                        }
                        return (
                          <button key={i} disabled={selected !== null} onClick={() => submit(i)} className={cn(base, tone)}>
                            <span className="flex items-center gap-3">
                              <span className="w-8 h-8 rounded-xl bg-white/5 border border-white/10 text-white/70 text-sm flex items-center justify-center">
                                {String.fromCharCode(65 + i)}
                              </span>
                              <span>{opt}</span>
                            </span>
                            {selected !== null && (isAnswer ? <span className="text-sm">✅</span> : isSelected ? <span className="text-sm">❌</span> : null)}
                          </button>
                        );
                      })}
                    </div>

                    <div className="mt-6 flex items-center justify-between">
                      <button onClick={reset} className="flex items-center gap-2 text-sm text-white/60 hover:text-white">
                        <RotateCcw size={14} /> 重新开始
                      </button>
                      {selected !== null && (
                        <button onClick={next} className="btn-gradient px-5 py-2.5 rounded-2xl text-sm text-white">下一题 →</button>
                      )}
                    </div>
                  </div>
                </>
              )}
            </div>

            <aside className="lg:col-span-4 space-y-4">
              <div className="rounded-3xl border border-white/10 p-5 bg-white/[0.03]">
                <div className="text-xs text-white/50 uppercase tracking-widest">本次得分</div>
                <div className="mt-3 flex items-end justify-between">
                  <div className="font-display text-5xl text-white">{correctPct}<span className="text-xl text-white/40">%</span></div>
                  <div className="text-xs text-white/60">{correctCount} / {totalCount} 题正确</div>
                </div>
                <div className="mt-4 h-2 rounded-full bg-white/10 overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-emerald-400 to-orange-400" style={{ width: `${correctPct}%` }} />
                </div>
              </div>

              <div className="rounded-3xl border border-white/10 p-5 bg-white/[0.03]">
                <div className="text-xs text-white/50 uppercase tracking-widest mb-3">小提示</div>
                <ul className="space-y-2 text-sm text-white/70 leading-relaxed list-disc pl-5">
                  <li>至少完整听一遍再作答。</li>
                  <li>注意关键名词、动词和数字。</li>
                  <li>多次播放并对照原文提升理解。</li>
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
