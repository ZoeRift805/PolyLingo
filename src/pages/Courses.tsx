import { useState } from "react";
import { Link } from "react-router-dom";
import { Clock, Flame, Sparkles } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { COURSES, LANGUAGES } from "@/data/courses";
import { LanguageCode, LevelCode } from "@/types";
import { cn } from "@/utils";
import { useUserStore } from "@/store/user";

const LEVELS: LevelCode[] = ["A1", "A2", "B1", "B2", "C1", "C2"];

export default function Courses() {
  const { user, updateLanguage } = useUserStore();
  const [lang, setLang] = useState<LanguageCode>(user?.language ?? "en");
  const [level, setLevel] = useState<LevelCode | "all">("all");

  const list = COURSES.filter(
    (c) => c.language === lang && (level === "all" || c.level === level),
  );

  const applyLang = (l: LanguageCode) => {
    setLang(l);
    updateLanguage(l);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1">
        <section className="relative overflow-hidden">
          <div className="absolute inset-0 -z-10">
            <div className="orb" style={{ background: "rgba(139,92,246,0.5)", top: "-10%", left: "10%", width: 360, height: 360 }} />
          </div>
          <div className="container mx-auto px-4 pt-12 pb-8">
            <div className="text-xs text-orange-300/90 tracking-widest uppercase">Courses</div>
            <h1 className="font-display text-4xl md:text-5xl text-white mt-2">分级课程中心</h1>
            <p className="text-white/60 mt-3 max-w-2xl leading-relaxed">
              选择语言与等级，进入沉浸式学习路径。每个单元包含单词、语法、口语与听力四部分内容。
            </p>
          </div>
        </section>

        <section className="container mx-auto px-4 pb-8">
          <div className="rounded-3xl border border-white/10 glass p-5">
            <div className="flex items-center justify-between mb-4">
              <div className="text-sm text-white/70">语言</div>
              <div className="text-xs text-white/40">点击切换</div>
            </div>
            <div className="flex flex-wrap gap-2">
              {LANGUAGES.map((l) => (
                <button
                  key={l.code}
                  onClick={() => applyLang(l.code)}
                  className={cn(
                    "px-4 py-2.5 rounded-2xl text-sm flex items-center gap-2 border transition-all",
                    lang === l.code
                      ? "bg-gradient-to-r from-indigo-500 to-fuchsia-500 border-white/20 text-white shadow-lg shadow-fuchsia-500/20"
                      : "bg-white/5 border-white/10 text-white/70 hover:text-white hover:bg-white/10",
                  )}
                >
                  <span className="text-lg">{l.flag}</span>
                  {l.native}
                </button>
              ))}
            </div>

            <div className="flex items-center justify-between mt-6 mb-3">
              <div className="text-sm text-white/70">等级</div>
              <div className="text-xs text-white/40">A1 入门 → C2 精通</div>
            </div>
            <div className="flex flex-wrap gap-2">
              {(["all", ...LEVELS] as const).map((lv) => (
                <button
                  key={lv}
                  onClick={() => setLevel(lv)}
                  className={cn(
                    "px-4 py-2 rounded-xl text-sm border transition-all",
                    level === lv
                      ? "bg-white/10 border-white/25 text-white"
                      : "bg-white/[0.03] border-white/10 text-white/60 hover:text-white hover:bg-white/5",
                  )}
                >
                  {lv === "all" ? "全部等级" : lv}
                </button>
              ))}
            </div>
          </div>
        </section>

        <section className="container mx-auto px-4 pb-20">
          {list.length === 0 ? (
            <div className="rounded-3xl border border-white/10 p-12 text-center">
              <div className="text-5xl mb-4">🌱</div>
              <div className="text-white font-display text-xl">该等级的课程正在精心准备中</div>
              <div className="text-white/50 mt-2 text-sm">尝试选择其他语言或等级开始学习。</div>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
              {list.map((c) => (
                <Link
                  to={`/courses/${c.id}`}
                  key={c.id}
                  className="group rounded-3xl p-6 border border-white/10 bg-gradient-to-br from-white/[0.04] to-white/[0.02] hover:from-white/[0.08] hover:to-white/[0.04] hover:border-white/20 transition-all hover:-translate-y-1"
                >
                  <div className="flex items-start justify-between">
                    <div className="text-4xl">{c.emoji}</div>
                    <div className="flex items-center gap-2 text-xs">
                      <span className="chip">
                        <Sparkles size={12} /> {c.level}
                      </span>
                      <span className="chip">
                        <Clock size={12} /> {c.duration}
                      </span>
                    </div>
                  </div>
                  <div className="font-display text-2xl text-white mt-4">{c.title}</div>
                  <p className="text-white/60 text-sm mt-2 leading-relaxed">{c.description}</p>
                  <div className="mt-6 flex items-center justify-between">
                    <div className="text-xs text-white/50">{c.unitCount} 个单元 · 每单元 4 节课</div>
                    <div className="text-sm text-white/70 group-hover:text-white group-hover:translate-x-1 transition-all">进入 →</div>
                  </div>
                  <div className="mt-4 h-1.5 rounded-full bg-white/5 overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-indigo-500 via-fuchsia-500 to-orange-400"
                      style={{ width: `${15 + ((c.title.length * 7) % 70)}%` }}
                    />
                  </div>
                </Link>
              ))}
            </div>
          )}
        </section>

        <section className="container mx-auto px-4 pb-16">
          <div className="grid md:grid-cols-3 gap-4">
            {[
              { icon: "🎯", title: "个性化推荐", desc: "依据你的练习正确率与薄弱项，自动推荐下一单元。" },
              { icon: "🔥", title: "坚持激励", desc: "连续学习日、经验值、徽章，让坚持有迹可循。" },
              { icon: "🧭", title: "随时切换", desc: "多语言无缝切换，学习数据各自保留并整合展示。" },
            ].map((it) => (
              <div key={it.title} className="rounded-3xl border border-white/10 p-6 bg-white/[0.03]">
                <div className="text-3xl">{it.icon}</div>
                <div className="mt-3 font-display text-xl text-white">{it.title}</div>
                <div className="text-sm text-white/60 mt-2 leading-relaxed">{it.desc}</div>
              </div>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
