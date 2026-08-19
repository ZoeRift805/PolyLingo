import { useEffect, useMemo, useRef, useState } from "react";
import { Mic, PlayCircle, RotateCcw, Volume2 } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { getSpeakingByLanguage } from "@/data/speaking";
import { cn, similarityScore } from "@/utils";
import { useUserStore } from "@/store/user";
import { recordLessonType, useProgressStore } from "@/store/progress";

type SpeechRecognizerLike = any;

export default function Speaking() {
  const { user } = useUserStore();
  const language = user?.language ?? "en";
  const items = useMemo(() => getSpeakingByLanguage(language), [language]);
  const [idx, setIdx] = useState(0);
  const [spoken, setSpoken] = useState("");
  const [listening, setListening] = useState(false);
  const [score, setScore] = useState<number | null>(null);
  const recognitionRef = useRef<SpeechRecognizerLike>(null);
  const [unsupported, setUnsupported] = useState(false);

  const item = items[idx];

  useEffect(() => {
    setSpoken("");
    setScore(null);
  }, [idx]);

  useEffect(() => {
    const SR =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SR) {
      setUnsupported(true);
      return;
    }
    const rec = new SR();
    rec.continuous = false;
    rec.interimResults = true;
    const langMap: Record<string, string> = { en: "en-US", ja: "ja-JP", ko: "ko-KR" };
    rec.lang = langMap[language] ?? "en-US";
    rec.onresult = (event: any) => {
      const finalText: string[] = [];
      let interim = "";
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const r = event.results[i];
        if (r.isFinal) finalText.push(r[0].transcript);
        else interim += r[0].transcript;
      }
      const current = (finalText.join(" ") + " " + interim).trim();
      setSpoken(current);
      if (finalText.length) setScore(similarityScore(item.sentence, finalText.join(" ")));
    };
    rec.onerror = () => setListening(false);
    rec.onend = () => setListening(false);
    recognitionRef.current = rec;
    return () => {
      try { rec.stop(); } catch { /* noop */ }
    };
  }, [idx, language, item]);

  const toggleListen = () => {
    if (unsupported) return;
    const rec = recognitionRef.current;
    if (!rec) return;
    if (listening) {
      try { rec.stop(); } catch { /* noop */ }
      setListening(false);
      return;
    }
    setSpoken("");
    setScore(null);
    try {
      rec.start();
      setListening(true);
    } catch {
      setListening(false);
    }
  };

  const speakSentence = () => {
    if (!("speechSynthesis" in window)) return;
    const utt = new SpeechSynthesisUtterance(item.sentence);
    const langMap: Record<string, string> = { en: "en-US", ja: "ja-JP", ko: "ko-KR" };
    utt.lang = langMap[language] ?? "en-US";
    utt.rate = 0.95;
    window.speechSynthesis.speak(utt);
  };

  const submitAndNext = () => {
    if (spoken) {
      const s = similarityScore(item.sentence, spoken);
      setScore(s);
      useProgressStore.getState().recordLesson(language, {
        correct: s >= 60 ? 1 : 0,
        total: 1,
      });
      recordLessonType("speaking");
      useUserStore.getState().addXp(Math.max(5, Math.round(s / 5)));
    }
  };

  const next = () => setIdx((i) => (i + 1) % items.length);

  const scoreColor =
    score === null ? "" :
    score >= 80 ? "text-emerald-300" :
    score >= 60 ? "text-amber-300" :
    "text-rose-300";

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1">
        <section className="container mx-auto px-4 pt-12 pb-6">
          <div className="text-xs text-orange-300/90 tracking-widest uppercase">Speaking</div>
          <h1 className="font-display text-4xl md:text-5xl text-white mt-2">口语跟读 · 发音评分</h1>
          <p className="text-white/60 mt-3 max-w-2xl leading-relaxed">
            听示范朗读 → 点击录音跟读 → 获得发音相似度评分。推荐使用 Chrome 浏览器，允许麦克风权限。
          </p>
        </section>

        <section className="container mx-auto px-4 pb-16">
          <div className="grid lg:grid-cols-12 gap-8">
            <div className="lg:col-span-8 space-y-4">
              {items.length === 0 ? (
                <div className="rounded-3xl border border-white/10 p-10 text-center">
                  <div className="text-5xl mb-4">🎤</div>
                  <div className="text-white font-display text-xl">暂无该语言的跟读素材</div>
                </div>
              ) : (
                <>
                  <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 md:p-8">
                    <div className="flex items-center justify-between">
                      <span className="chip">第 {idx + 1} / {items.length} 句</span>
                      <button onClick={speakSentence} className="chip hover:bg-white/10 transition-colors">
                        <Volume2 size={14} /> 听示范
                      </button>
                    </div>

                    <div className="mt-6 font-display text-3xl md:text-4xl text-white leading-relaxed">{item.sentence}</div>
                    <div className="mt-3 text-white/60">{item.translation}</div>

                    <div className="mt-8 rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                      <div className="text-xs uppercase tracking-[0.3em] text-white/40">你的跟读</div>
                      <div className="mt-3 min-h-[3rem] text-white/90 text-lg font-display">
                        {spoken || (listening ? "正在聆听..." : "点击下方麦克风开始跟读")}
                      </div>
                    </div>

                    <div className="mt-6 flex flex-wrap items-center gap-3">
                      <button
                        onClick={toggleListen}
                        disabled={unsupported}
                        className={cn(
                          "flex items-center gap-2 rounded-2xl px-6 py-3 text-white font-medium transition-all",
                          listening
                            ? "bg-rose-500 shadow-lg shadow-rose-500/30"
                            : "btn-gradient",
                          unsupported && "opacity-50 cursor-not-allowed",
                        )}
                      >
                        <span className={cn("relative inline-flex w-5 h-5 items-center justify-center", listening && "animate-pulse")}>
                          <Mic size={18} />
                        </span>
                        {listening ? "停止" : "开始跟读"}
                      </button>
                      <button onClick={submitAndNext} className="flex items-center gap-2 px-5 py-3 rounded-2xl bg-white/5 border border-white/10 text-white/80 hover:text-white hover:bg-white/10 transition-colors">
                        提交评分
                      </button>
                      <button onClick={() => { setSpoken(""); setScore(null); }} className="flex items-center gap-2 px-4 py-3 rounded-2xl text-white/60 hover:text-white hover:bg-white/5 transition-colors">
                        <RotateCcw size={14} /> 清空
                      </button>
                      <button onClick={next} className="ml-auto flex items-center gap-2 px-5 py-3 rounded-2xl bg-white/5 border border-white/10 text-white/80 hover:text-white hover:bg-white/10 transition-colors">
                        下一句 →
                      </button>
                    </div>

                    {unsupported && (
                      <div className="mt-6 rounded-2xl border border-amber-400/30 bg-amber-500/10 p-4 text-sm text-amber-200">
                        当前浏览器不支持语音识别。建议使用 Chrome / Edge，并允许麦克风权限。你仍可手动输入文本提交评分。
                      </div>
                    )}
                  </div>

                  {/* 手动输入备选（在 unsupported 时仍可用） */}
                  <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6">
                    <div className="text-sm text-white/70">或手动输入你想对比的句子（演示模式）</div>
                    <textarea
                      className="field mt-3 min-h-[80px] resize-none"
                      placeholder="输入你跟读的句子..."
                      value={spoken}
                      onChange={(e) => setSpoken(e.target.value)}
                    />
                  </div>
                </>
              )}
            </div>

            <aside className="lg:col-span-4 space-y-4">
              <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-5">
                <div className="text-xs text-white/50 uppercase tracking-widest">发音评分</div>
                <div className="flex items-end justify-between mt-3">
                  <div className={cn("font-display text-5xl", scoreColor ?? "text-white")}>
                    {score === null ? "--" : score}
                  </div>
                  <div className="text-xs text-white/50">0 - 100</div>
                </div>
                <div className="mt-4 h-2 rounded-full bg-white/10 overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-emerald-400 via-amber-300 to-rose-400 transition-all"
                    style={{ width: `${score ?? 0}%` }}
                  />
                </div>
                <div className="mt-4 text-xs text-white/50">
                  {score === null
                    ? "提交后获得基于 Levenshtein 的相似度评分。"
                    : score >= 80
                      ? "发音非常地道，继续保持 ✨"
                      : score >= 60
                        ? "不错！再放慢语速跟读几遍。"
                        : "再听几次示范，注意节奏和重音。"}
                </div>
              </div>

              <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-5">
                <div className="flex items-center gap-2 text-sm text-white/70">
                  <PlayCircle size={16} className="text-orange-300" /> 小技巧
                </div>
                <ul className="mt-3 space-y-2 text-sm text-white/60 leading-relaxed list-disc pl-5">
                  <li>先完整听一遍示范，感受节奏与语调。</li>
                  <li>跟读时语速放缓，发音清晰。</li>
                  <li>对照例句重复 3 遍后再提交评分。</li>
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
