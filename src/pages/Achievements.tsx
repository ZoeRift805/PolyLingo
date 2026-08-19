import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { ACHIEVEMENTS } from "@/data/achievements";
import { useUserStore } from "@/store/user";
import { useProgressStore } from "@/store/progress";
import { cn } from "@/utils";
import { Star } from "lucide-react";

export default function Achievements() {
  const { user } = useUserStore();
  const unlocked = new Set(user?.unlockedAchievements ?? []);
  const totalXp = user?.xp ?? 0;
  const streak = Math.max(user?.streak ?? 0, useProgressStore.getState().getStats().streak);
  const totalLessons = useProgressStore.getState().getStats().totalLessons;

  const unlockedCount = ACHIEVEMENTS.filter((a) => unlocked.has(a.code)).length;
  const progressPct = Math.round((unlockedCount / ACHIEVEMENTS.length) * 100);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <section className="container mx-auto px-4 pt-12 pb-6">
          <div className="text-xs text-orange-300/90 tracking-widest uppercase">Achievements</div>
          <h1 className="font-display text-4xl md:text-5xl text-white mt-2">成就与勋章</h1>
          <p className="text-white/60 mt-3 max-w-2xl leading-relaxed">
            每一次坚持与进步都会留下痕迹，看看你已经点亮了哪些徽章。
          </p>
        </section>

        <section className="container mx-auto px-4 pb-8 grid md:grid-cols-3 gap-4">
          {[
            { label: "经验值", value: totalXp, sub: "总 XP", tone: "from-fuchsia-500/20 to-orange-500/10" },
            { label: "连续学习", value: streak, sub: "天", tone: "from-indigo-500/20 to-fuchsia-500/10" },
            { label: "已解锁", value: `${unlockedCount} / ${ACHIEVEMENTS.length}`, sub: `进度 ${progressPct}%`, tone: "from-emerald-500/20 to-indigo-500/10" },
          ].map((it) => (
            <div key={it.label} className={`rounded-3xl border border-white/10 p-6 bg-gradient-to-br ${it.tone}`}>
              <div className="text-xs text-white/60 uppercase tracking-widest">{it.label}</div>
              <div className="font-display text-4xl text-white mt-2">{it.value}</div>
              <div className="text-sm text-white/60 mt-1">{it.sub}</div>
              <div className="mt-4 h-2 rounded-full bg-white/10 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-indigo-400 via-fuchsia-400 to-orange-400 transition-all"
                  style={{ width: `${Math.min(100, progressPct)}%` }}
                />
              </div>
            </div>
          ))}
        </section>

        <section className="container mx-auto px-4 pb-16">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {ACHIEVEMENTS.map((a) => {
              const isUnlocked = unlocked.has(a.code);
              return (
                <div
                  key={a.code}
                  className={cn(
                    "rounded-3xl border p-6 flex flex-col items-center text-center transition-all",
                    isUnlocked
                      ? "bg-gradient-to-br from-white/[0.05] to-white/[0.02] border-white/15"
                      : "bg-white/[0.02] border-white/10 opacity-80",
                  )}
                >
                  <div
                    className={cn(
                      "relative w-20 h-20 rounded-3xl badge-shine flex items-center justify-center text-4xl shadow-lg",
                      isUnlocked
                        ? "bg-gradient-to-br from-amber-400/70 via-orange-500/60 to-fuchsia-500/60 shadow-fuchsia-500/20"
                        : "bg-white/[0.04] border border-white/10",
                    )}
                  >
                    {isUnlocked ? a.icon : <span className="text-white/30">🔒</span>}
                    {isUnlocked && (
                      <span className="absolute -top-2 -right-2">
                        <Star size={18} className="text-amber-300 fill-amber-300" />
                      </span>
                    )}
                  </div>
                  <div className={cn("mt-4 font-display text-xl", isUnlocked ? "text-white" : "text-white/70")}>{a.title}</div>
                  <div className="text-sm text-white/60 mt-2 leading-relaxed">{a.description}</div>
                  <div className="mt-auto pt-4 text-xs text-white/50">+{a.xpReward} XP · {a.unlockHint}</div>
                </div>
              );
            })}
          </div>
          <div className="mt-10 rounded-3xl border border-white/10 bg-white/[0.03] p-6 text-sm text-white/60">
            提示：成就条件基于前端累计数据，包括连续打卡、练习类型、正确率与累计 XP。请坚持每日学习，解锁更多徽章。当前累计课时 {totalLessons} 节。
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
