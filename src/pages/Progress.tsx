import { useMemo, useState } from "react";
import { Flame, Sparkles, Trophy, BookOpen } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import StatCard from "@/components/common/StatCard";
import { useProgressStore } from "@/store/progress";
import { useUserStore } from "@/store/user";
import { LanguageCode } from "@/types";
import { LANGUAGES } from "@/data/courses";

function HeatmapGrid({ data }: { data: { date: string; value: number }[] }) {
  // 取最近 63 天 (9 周 x 7 天)
  const days: { date: string; value: number; day: string }[] = [];
  for (let i = 62; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    const key = `${y}-${m}-${day}`;
    const value = data.find((x) => x.date === key)?.value ?? 0;
    days.push({ date: key, value, day: String(d.getDay()) });
  }
  const weeks = [] as typeof days[];
  for (let i = 0; i < days.length; i += 7) {
    weeks.push(days.slice(i, i + 7));
  }
  const colorOf = (v: number) => {
    if (v === 0) return "heat-0";
    if (v <= 1) return "heat-1";
    if (v <= 2) return "heat-2";
    if (v <= 4) return "heat-3";
    return "heat-4";
  };
  return (
    <div className="overflow-x-auto">
      <div className="inline-flex gap-1">
        <div className="flex flex-col gap-1 text-[10px] text-white/40 pr-2 py-1">
          <span>一</span><span>三</span><span>五</span><span>日</span>
        </div>
        {weeks.map((week, wi) => (
          <div key={wi} className="flex flex-col gap-1">
            {[0, 1, 2, 3, 4, 5, 6].map((d) => {
              const cell = week[d];
              if (!cell) return <div key={d} className="w-4 h-4" />;
              return (
                <div
                  key={d}
                  className={`w-4 h-4 rounded-md ${colorOf(cell.value)} border border-white/5`}
                  title={`${cell.date} · 完成 ${cell.value} 节课`}
                />
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Progress() {
  const { user } = useUserStore();
  const { getStats } = useProgressStore();
  const [lang, setLang] = useState<LanguageCode | "all">(user?.language ?? "en");

  const all = useMemo(() => getStats(), [getStats]);
  const stats = useMemo(() => (lang === "all" ? all : getStats(lang)), [lang, all]);

  // 聚合热力图
  const heatmap = Object.entries(stats.heatmap ?? {}).map(([date, value]) => ({ date, value }));

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <section className="container mx-auto px-4 pt-12 pb-6">
          <div className="text-xs text-orange-300/90 tracking-widest uppercase">Progress</div>
          <h1 className="font-display text-4xl md:text-5xl text-white mt-2">学习进度仪表盘</h1>
          <p className="text-white/60 mt-3 max-w-2xl leading-relaxed">
            追踪你的学习天数、完成课时与正确率，直观查看每日热力图。
          </p>
        </section>

        <section className="container mx-auto px-4 pb-4">
          <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-4 flex flex-wrap items-center gap-2">
            <span className="text-sm text-white/60 mr-2">按语言筛选：</span>
            <button
              onClick={() => setLang("all")}
              className={`chip ${lang === "all" ? "bg-white/15 border-white/30 text-white" : ""}`}
            >
              全部
            </button>
            {LANGUAGES.map((l) => (
              <button
                key={l.code}
                onClick={() => setLang(l.code)}
                className={`chip ${lang === l.code ? "bg-gradient-to-r from-indigo-500/40 to-fuchsia-500/40 border-white/30 text-white" : ""}`}
              >
                <span>{l.flag}</span> {l.native}
              </button>
            ))}
          </div>
        </section>

        <section className="container mx-auto px-4 pb-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            <StatCard icon={<Flame size={18} className="text-orange-300" />} label="连续学习" value={`${stats.streak} 天`} tone="orange" />
            <StatCard icon={<BookOpen size={18} className="text-indigo-300" />} label="完成课时" value={`${stats.totalLessons} 节`} tone="indigo" />
            <StatCard icon={<Trophy size={18} className="text-yellow-200" />} label="经验值" value={`${user?.xp ?? 0} XP`} tone="fuchsia" />
            <StatCard icon={<Sparkles size={18} className="text-emerald-300" />} label="正确率" value={`${stats.correctRate * 100 | 0}%`} />
          </div>
        </section>

        <section className="container mx-auto px-4 pb-8">
          <div className="rounded-3xl border border-white/10 p-6 md:p-8 bg-white/[0.03]">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="font-display text-2xl text-white">学习热力图</div>
                <div className="text-sm text-white/60 mt-1">最近 9 周 · 每天完成的课程数</div>
              </div>
              <div className="flex items-center gap-2 text-xs text-white/60">
                <span>少</span>
                <span className="w-4 h-4 rounded-md heat-0 border border-white/5" />
                <span className="w-4 h-4 rounded-md heat-1" />
                <span className="w-4 h-4 rounded-md heat-2" />
                <span className="w-4 h-4 rounded-md heat-3" />
                <span className="w-4 h-4 rounded-md heat-4" />
                <span>多</span>
              </div>
            </div>
            <div className="mt-6">
              <HeatmapGrid data={heatmap} />
            </div>
          </div>
        </section>

        <section className="container mx-auto px-4 pb-20">
          <div className="grid md:grid-cols-2 gap-4">
            <div className="rounded-3xl border border-white/10 p-6 bg-white/[0.03]">
              <div className="font-display text-2xl text-white">学习总量</div>
              <div className="mt-6 grid grid-cols-3 gap-3 text-center">
                <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-4">
                  <div className="text-xs text-white/50 uppercase tracking-wider">累计课时</div>
                  <div className="font-display text-3xl text-white mt-2">{stats.totalLessons}</div>
                </div>
                <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-4">
                  <div className="text-xs text-white/50 uppercase tracking-wider">掌握单词</div>
                  <div className="font-display text-3xl text-white mt-2">{stats.totalWords}</div>
                </div>
                <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-4">
                  <div className="text-xs text-white/50 uppercase tracking-wider">正确率</div>
                  <div className="font-display text-3xl text-white mt-2">{stats.correctRate * 100 | 0}%</div>
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-white/10 p-6 bg-white/[0.03]">
              <div className="font-display text-2xl text-white">下一个目标</div>
              <ul className="mt-4 space-y-3 text-sm text-white/70 list-disc pl-5 leading-relaxed">
                <li>连续学习达到 7 天，解锁"一周之星"徽章。</li>
                <li>累计 XP 达到 500，解锁"勤学奖"。</li>
                <li>在两种语言中各完成 1 节课，解锁"多语探索者"。</li>
              </ul>
              <div className="mt-6 text-xs text-white/50">当前 XP：{user?.xp ?? 0} · 连续天数：{stats.streak}</div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
