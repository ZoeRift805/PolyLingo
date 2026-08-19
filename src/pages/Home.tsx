import { Link } from "react-router-dom";
import { BookOpen, Flame, MessageSquare, Sparkles, Trophy, Volume2 } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import StatCard from "@/components/common/StatCard";
import { LANGUAGES, COURSES } from "@/data/courses";
import { useUserStore } from "@/store/user";
import { useProgressStore } from "@/store/progress";
import { cn } from "@/utils";

export default function Home() {
  const { user, isLoggedIn } = useUserStore();
  const { getStats, languagesTouched } = useProgressStore();
  const language = user?.language ?? "en";
  const stats = getStats(language);
  const totalStats = getStats();

  const recommended = COURSES.filter((c) => c.language === language).slice(0, 3);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1">
        {/* Hero */}
        <section className="relative overflow-hidden">
          <div className="absolute inset-0 -z-10">
            <div className="orb" style={{ background: "rgba(139,92,246,0.55)", top: "-5%", left: "5%", width: 360, height: 360 }} />
            <div className="orb" style={{ background: "rgba(249,115,22,0.45)", top: "20%", right: "-5%", width: 420, height: 420 }} />
            <div className="orb" style={{ background: "rgba(59,130,246,0.4)", bottom: "-10%", left: "30%", width: 500, height: 300 }} />
          </div>

          <div className="container mx-auto px-4 py-16 md:py-24">
            <div className="grid lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-7 space-y-6">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs text-white/70">
                  <Sparkles size={14} className="text-orange-300" />
                  沉浸式多语种学习 · English / 日本語 / 한국어
                </div>
                <h1 className="font-display text-5xl md:text-6xl leading-tight text-white">
                  让语言学习，
                  <span className="text-gradient">自然流淌</span>
                  <br />
                  在每一次对话与书写里。
                </h1>
                <p className="text-white/70 max-w-xl leading-relaxed">
                  分级课程 · 单词闪卡 · 语法精练 · 口语跟读 · 听力训练，搭配学习进度追踪、个性化推荐与社区激励，让坚持变得简单。
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  {isLoggedIn ? (
                    <>
                      <Link to="/courses" className="btn-gradient px-6 py-3 rounded-2xl text-white font-medium shadow-lg shadow-fuchsia-500/20">
                        开始学习 →
                      </Link>
                      <Link to="/progress" className="px-6 py-3 rounded-2xl text-white/80 border border-white/15 hover:text-white hover:bg-white/5 transition-colors">
                        查看我的进度
                      </Link>
                    </>
                  ) : (
                    <>
                      <Link to="/register" className="btn-gradient px-6 py-3 rounded-2xl text-white font-medium shadow-lg shadow-fuchsia-500/20">
                        免费注册 · 立即开始
                      </Link>
                      <Link to="/courses" className="px-6 py-3 rounded-2xl text-white/80 border border-white/15 hover:text-white hover:bg-white/5 transition-colors">
                        浏览全部课程
                      </Link>
                    </>
                  )}
                </div>

                {/* 语言切换卡片 */}
                <div className="grid grid-cols-3 gap-3 max-w-xl pt-6">
                  {LANGUAGES.map((l) => (
                    <button
                      key={l.code}
                      onClick={() => useUserStore.getState().updateLanguage(l.code)}
                      className={cn(
                        "rounded-2xl p-4 text-left border transition-all",
                        language === l.code
                          ? "bg-gradient-to-br from-white/10 to-white/5 border-white/20 shadow-lg shadow-fuchsia-500/10"
                          : "bg-white/[0.03] border-white/10 hover:border-white/20 hover:bg-white/5",
                      )}
                    >
                      <div className="text-2xl">{l.flag}</div>
                      <div className="mt-2 text-white font-medium">{l.native}</div>
                      <div className="text-xs text-white/50">{l.name}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* 右侧数据卡 */}
              <div className="lg:col-span-5">
                <div className="rounded-3xl p-6 md:p-8 glass border border-white/10">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-xs text-white/50 uppercase tracking-widest">当前语言</div>
                      <div className="text-white text-xl font-display mt-1">
                        {LANGUAGES.find((l) => l.code === language)?.native} · {user?.level ?? "A1"}
                      </div>
                    </div>
                    <div className="text-4xl">{LANGUAGES.find((l) => l.code === language)?.flag}</div>
                  </div>

                  <div className="grid grid-cols-2 gap-3 mt-6">
                    <StatCard icon={<Flame size={18} className="text-orange-400" />} label="连续学习" value={`${totalStats.streak || user?.streak || 0} 天`} tone="orange" />
                    <StatCard icon={<Trophy size={18} className="text-yellow-300" />} label="经验值 XP" value={user?.xp ?? 0} tone="fuchsia" />
                    <StatCard icon={<BookOpen size={18} className="text-indigo-300" />} label="已学课程" value={`${totalStats.totalLessons} 节`} tone="indigo" />
                    <StatCard icon={<Volume2 size={18} className="text-emerald-300" />} label="掌握单词" value={`${totalStats.totalWords} 个`} />
                  </div>

                  <div className="mt-6 pt-6 border-t border-white/10 flex items-center justify-between text-sm">
                    <div className="text-white/60">推荐学习路径</div>
                    <div className="flex items-center gap-2 text-xs text-white/40">
                      <MessageSquare size={12} />
                      基于你的掌握度
                    </div>
                  </div>
                  <div className="space-y-3 mt-4">
                    {(recommended.length ? recommended : COURSES.slice(0, 3)).map((c) => (
                      <Link
                        to={`/courses/${c.id}`}
                        key={c.id}
                        className="flex items-center justify-between gap-3 rounded-2xl bg-white/[0.04] border border-white/10 p-3 hover:bg-white/[0.07] hover:border-white/20 transition-colors group"
                      >
                        <div className="flex items-center gap-3">
                          <div className="text-2xl">{c.emoji}</div>
                          <div>
                            <div className="text-white text-sm">{c.title}</div>
                            <div className="text-xs text-white/50">{c.level} · {c.duration}</div>
                          </div>
                        </div>
                        <div className="text-white/40 group-hover:text-white group-hover:translate-x-1 transition-all">→</div>
                      </Link>
                    ))}
                  </div>

                  {languagesTouched.length >= 2 && (
                    <div className="mt-4 text-xs text-orange-200/90 flex items-center gap-2">
                      <Sparkles size={12} /> 已探索 {languagesTouched.length} 种语言
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 互动模块入口 */}
        <section className="container mx-auto px-4 py-12">
          <div className="flex items-end justify-between mb-6">
            <div>
              <div className="text-xs text-orange-300/90 tracking-widest uppercase">Modules</div>
              <h2 className="font-display text-3xl text-white mt-1">五大互动模块</h2>
            </div>
            <div className="hidden md:block text-sm text-white/50">每日 20 分钟，沉浸语言环境</div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { to: "/vocabulary", title: "单词闪卡", desc: "翻转记忆、标记熟练度", emoji: "🔠", tone: "from-indigo-500/20 to-fuchsia-500/10" },
              { to: "/grammar", title: "语法练习", desc: "选择题即时判分与解析", emoji: "✍️", tone: "from-fuchsia-500/20 to-orange-500/10" },
              { to: "/speaking", title: "口语跟读", desc: "语音识别、发音评分", emoji: "🎤", tone: "from-orange-500/20 to-rose-500/10" },
              { to: "/listening", title: "听力训练", desc: "精听、反复播放、题目练习", emoji: "🎧", tone: "from-emerald-500/20 to-indigo-500/10" },
            ].map((m) => (
              <Link
                key={m.to}
                to={m.to}
                className={cn(
                  "group rounded-3xl p-6 border border-white/10 bg-gradient-to-br transition-all hover:-translate-y-1 hover:shadow-lg hover:shadow-fuchsia-500/10",
                  m.tone,
                )}
              >
                <div className="text-4xl">{m.emoji}</div>
                <div className="mt-4 font-display text-2xl text-white">{m.title}</div>
                <p className="mt-2 text-sm text-white/60 leading-relaxed">{m.desc}</p>
                <div className="mt-6 text-sm text-white/70 group-hover:text-white transition-colors">进入练习 →</div>
              </Link>
            ))}
          </div>
        </section>

        {/* 语言选择 */}
        <section className="container mx-auto px-4 pb-16">
          <div className="rounded-3xl border border-white/10 p-8 md:p-12 bg-gradient-to-br from-white/[0.04] to-white/[0.02] relative overflow-hidden">
            <div className="absolute -right-20 -top-20 w-60 h-60 rounded-full bg-orange-500/20 blur-3xl pointer-events-none" />
            <div className="relative grid md:grid-cols-2 gap-8 items-center">
              <div>
                <div className="text-xs text-orange-300/90 tracking-widest uppercase">Languages</div>
                <h2 className="font-display text-3xl md:text-4xl text-white mt-2">三种语言，一个入口</h2>
                <p className="text-white/60 mt-4 leading-relaxed">
                  英语 · 日语 · 韩语，各自配备分级课程、语法、跟读与听力素材。随时切换语言，持续记录学习足迹，让多语探索更自在。
                </p>
                <div className="flex flex-wrap gap-3 mt-6">
                  {LANGUAGES.map((l) => (
                    <button
                      key={l.code}
                      onClick={() => useUserStore.getState().updateLanguage(l.code)}
                      className={cn(
                        "px-4 py-2.5 rounded-2xl border text-sm flex items-center gap-2 transition-all",
                        language === l.code
                          ? "bg-gradient-to-r from-indigo-500/40 to-fuchsia-500/40 border-white/20 text-white"
                          : "bg-white/5 border-white/10 text-white/70 hover:text-white hover:bg-white/10",
                      )}
                    >
                      <span className="text-lg">{l.flag}</span>
                      {l.native} · {l.name}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                {COURSES.map((c) => (
                  <Link
                    key={c.id}
                    to={`/courses/${c.id}`}
                    className="rounded-2xl p-4 bg-white/[0.04] border border-white/10 hover:bg-white/[0.07] hover:border-white/20 transition-colors"
                  >
                    <div className="text-2xl">{c.emoji}</div>
                    <div className="mt-3 text-xs text-white/50">{c.level}</div>
                    <div className="text-white text-sm mt-1 leading-snug line-clamp-2">{c.title}</div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
