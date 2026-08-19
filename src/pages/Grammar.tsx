import { useMemo, useState } from "react";
import { CheckCircle2, Lightbulb, XCircle } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { getGrammarByLanguage } from "@/data/grammar";
import { cn } from "@/utils";
import { useUserStore } from "@/store/user";
import { useProgressStore, recordLessonType } from "@/store/progress";

export default function Grammar() {
  const { user } = useUserStore();
  const language = user?.language ?? "en";
  const questions = useMemo(() => getGrammarByLanguage(language), [language]);
  const [idx, setIdx] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [showExplain, setShowExplain] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);
  const [totalCount, setTotalCount] = useState(0);

  const q = questions[idx];

  const submit = (option: number) => {
    if (selected !== null) return;
    setSelected(option);
    setShowExplain(true);
    const correct = option === q.answer;
    setCorrectCount((c) => c + (correct ? 1 : 0));
    setTotalCount((c) => c + 1);
    useProgressStore.getState().recordLesson(language, {
      correct: correct ? 1 : 0,
      total: 1,
    });
    recordLessonType("grammar");
    useUserStore.getState().addXp(correct ? 20 : 5);
  };

  const next = () => {
    setIdx((i) => (i + 1) % questions.length);
    setSelected(null);
    setShowExplain(false);
  };

  const reset = () => {
    setIdx(0);
    setSelected(null);
    setShowExplain(false);
    setCorrectCount(0);
    setTotalCount(0);
  };

  const correctPct = totalCount ? Math.round((correctCount / totalCount) * 100) : 0;

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1">
        <section className="container mx-auto px-4 pt-12 pb-6">
          <div className="text-xs text-orange-300/90 tracking-widest uppercase">Grammar</div>
          <h1 className="font-display text-4xl md:text-5xl text-white mt-2">语法精练</h1>
          <p className="text-white/60 mt-3 max-w-2xl leading-relaxed">选择最合适的答案，即时获得解析与分数。</p>
        </section>

        <section className="container mx-auto px-4 pb-16">
          <div className="grid lg:grid-cols-12 gap-8">
            <div className="lg:col-span-8">
              {questions.length === 0 ? (
                <div className="rounded-3xl border border-white/10 p-10 text-center">
                  <div className="text-5xl mb-4">📚</div>
                  <div className="text-white font-display text-xl">暂无该语言的语法题</div>
                </div>
              ) : (
                <div className="rounded-3xl border border-white/10 p-6 md:p-8 bg-white/[0.03]">
                  <div className="flex items-center justify-between text-sm text-white/60">
                    <span className="chip">题目 {idx + 1} / {questions.length}</span>
                    <span className="chip">{q.level}</span>
                  </div>

                  <div className="mt-6 font-display text-2xl md:text-3xl text-white leading-relaxed">{q.prompt}</div>

                  <div className="mt-6 grid gap-3">
                    {q.options.map((opt, i) => {
                      const isAnswer = i === q.answer;
                      const isSelected = selected === i;
                      const base = "rounded-2xl border px-4 py-4 text-left flex items-center justify-between transition-all";
                      let tone = "border-white/10 bg-white/[0.03] text-white hover:bg-white/[0.06]";
                      if (selected !== null) {
                        if (isAnswer) tone = "border-emerald-400/40 bg-emerald-500/10 text-emerald-100";
                        else if (isSelected) tone = "border-rose-400/40 bg-rose-500/10 text-rose-100";
                        else tone = "border-white/10 bg-white/[0.03] text-white/60";
                      }
                      return (
                        <button key={i} disabled={selected !== null} onClick={() => submit(i)} className={cn(base, tone)}>
                          <div className="flex items-center gap-3">
                            <span className="w-8 h-8 rounded-xl bg-white/5 border border-white/10 text-white/70 text-sm flex items-center justify-center">
                              {String.fromCharCode(65 + i)}
                            </span>
                            <span>{opt}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            {selected !== null && isAnswer && <CheckCircle2 size={18} className="text-emerald-300" />}
                            {selected !== null && isSelected && !isAnswer && <XCircle size={18} className="text-rose-300" />}
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  {showExplain && (
                    <div className="mt-6 rounded-2xl border border-white/10 bg-white/[0.02] p-5">
                      <div className="flex items-center gap-2 text-sm text-amber-200">
                        <Lightbulb size={16} /> 解析
                      </div>
                      <p className="text-white/80 mt-2 text-sm leading-relaxed">{q.explanation}</p>
                      <div className="mt-5 flex items-center justify-between">
                        <button onClick={reset} className="text-sm text-white/60 hover:text-white">重置答题</button>
                        <button onClick={next} className="btn-gradient px-5 py-2.5 rounded-2xl text-sm text-white">下一题 →</button>
                      </div>
                    </div>
                  )}
                </div>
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
                  <li>先通读整句，判断句子缺少什么成分。</li>
                  <li>留意时态、人称、单复数等一致性。</li>
                  <li>做完每一道题都要查看解析。</li>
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
