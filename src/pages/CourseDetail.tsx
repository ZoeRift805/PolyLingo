import { useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { CheckCircle2, PlayCircle } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { getCourseById, getUnitsByCourse } from "@/data/courses";
import { cn } from "@/utils";
import { useUserStore } from "@/store/user";

export default function CourseDetail() {
  const { courseId } = useParams();
  const course = useMemo(() => (courseId ? getCourseById(courseId) : undefined), [courseId]);
  const units = useMemo(() => (courseId ? getUnitsByCourse(courseId) : []), [courseId]);
  const [completed, setCompleted] = useState<Record<string, boolean>>({});
  const { addXp } = useUserStore();

  if (!course) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1 flex items-center justify-center p-12">
          <div className="text-center">
            <div className="text-6xl mb-4">🗺️</div>
            <div className="text-white font-display text-2xl">课程不存在</div>
            <Link to="/courses" className="mt-6 inline-block btn-gradient px-6 py-2.5 rounded-2xl text-white">
              返回课程中心
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const toggleDone = (lessonId: string) => {
    setCompleted((prev) => {
      const done = !prev[lessonId];
      if (done) addXp(20);
      return { ...prev, [lessonId]: done };
    });
  };

  const linkByType = (type: string) => {
    switch (type) {
      case "vocabulary": return "/vocabulary";
      case "grammar": return "/grammar";
      case "listening": return "/listening";
      case "speaking": return "/speaking";
      default: return "/courses";
    }
  };

  const totalLessons = units.reduce((s, u) => s + u.lessons.length, 0);
  const doneCount = Object.values(completed).filter(Boolean).length;
  const progressPct = totalLessons ? Math.round((doneCount / totalLessons) * 100) : 0;

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1">
        <section className="relative overflow-hidden">
          <div className="absolute inset-0 -z-10">
            <div className="orb" style={{ background: "rgba(249,115,22,0.4)", top: "-5%", right: "5%", width: 360, height: 360 }} />
            <div className="orb" style={{ background: "rgba(139,92,246,0.4)", top: "10%", left: "-5%", width: 300, height: 300 }} />
          </div>

          <div className="container mx-auto px-4 pt-12 pb-6">
            <Link to="/courses" className="text-sm text-white/60 hover:text-white transition-colors">← 返回课程中心</Link>
            <div className="mt-6 grid lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-8 space-y-4">
                <div className="inline-flex items-center gap-2 text-xs text-white/70 chip">
                  <span>{course.emoji}</span> {course.language.toUpperCase()} · {course.level}
                </div>
                <h1 className="font-display text-4xl md:text-5xl text-white leading-tight">{course.title}</h1>
                <p className="text-white/60 leading-relaxed max-w-2xl">{course.description}</p>

                <div className="flex flex-wrap items-center gap-2 pt-2">
                  <span className="chip">⏱️ {course.duration}</span>
                  <span className="chip">🧩 {course.unitCount} 个单元</span>
                  <span className="chip">📚 {totalLessons} 节课</span>
                  <span className="chip">🎯 已完成 {doneCount}</span>
                </div>
              </div>

              <div className="lg:col-span-4">
                <div className="rounded-3xl border border-white/10 p-6 glass">
                  <div className="text-xs text-white/50 uppercase tracking-widest">学习进度</div>
                  <div className="mt-3 flex items-end justify-between">
                    <div className="font-display text-4xl text-white">{progressPct}%</div>
                    <div className="text-sm text-white/60">{doneCount}/{totalLessons}</div>
                  </div>
                  <div className="mt-4 h-2.5 rounded-full bg-white/10 overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-indigo-500 via-fuchsia-500 to-orange-400 transition-all"
                      style={{ width: `${progressPct}%` }}
                    />
                  </div>
                  <div className="mt-6 text-sm text-white/70">每完成一节课可获得 20 XP。</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="container mx-auto px-4 pb-16">
          <div className="space-y-5">
            {units.map((u, idx) => (
              <div key={u.id} className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 hover:bg-white/[0.05] transition-colors">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-indigo-500/40 to-fuchsia-500/30 text-white flex items-center justify-center font-display text-xl">
                      {idx + 1}
                    </div>
                    <div>
                      <div className="font-display text-xl text-white">{u.title}</div>
                      <div className="text-xs text-white/50 mt-0.5">{u.lessons.length} 节课</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="text-xs text-white/50 hidden sm:block">完成标记 →</div>
                  </div>
                </div>

                <div className="mt-5 grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  {u.lessons.map((lesson) => (
                    <div
                      key={lesson.id}
                      className={cn(
                        "rounded-2xl border p-4 flex flex-col justify-between gap-3 transition-all",
                        completed[lesson.id]
                          ? "bg-emerald-500/10 border-emerald-400/30"
                          : "bg-white/[0.03] border-white/10 hover:bg-white/[0.06]",
                      )}
                    >
                      <div>
                        <div className="text-sm text-white font-medium">{lesson.title}</div>
                        <div className="text-xs text-white/50 mt-1 uppercase tracking-wider">{lesson.type}</div>
                      </div>
                      <div className="flex items-center gap-2 mt-2">
                        <Link
                          to={linkByType(lesson.type)}
                          className="flex items-center gap-2 text-sm px-3 py-2 rounded-xl bg-white/5 border border-white/10 text-white/80 hover:text-white hover:bg-white/10"
                        >
                          <PlayCircle size={14} /> 开始
                        </Link>
                        <button
                          onClick={() => toggleDone(lesson.id)}
                          className={cn(
                            "flex items-center gap-1.5 text-xs px-2.5 py-2 rounded-xl border transition-colors",
                            completed[lesson.id]
                              ? "bg-emerald-500/20 border-emerald-400/40 text-emerald-200"
                              : "bg-white/5 border-white/10 text-white/70 hover:text-white hover:bg-white/10",
                          )}
                        >
                          <CheckCircle2 size={14} />
                          {completed[lesson.id] ? "已完成" : "标记完成"}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
