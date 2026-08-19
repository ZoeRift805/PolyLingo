import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import {
  BookOpen,
  Flame,
  GraduationCap,
  LayoutDashboard,
  LogOut,
  Menu,
  MessageSquare,
  Sparkles,
  X,
} from "lucide-react";
import { cn } from "@/utils";
import { LANGUAGES } from "@/data/courses";
import { useUserStore } from "@/store/user";

const NAV_ITEMS = [
  { to: "/", label: "首页", icon: LayoutDashboard },
  { to: "/courses", label: "课程中心", icon: BookOpen },
  { to: "/vocabulary", label: "单词闪卡", icon: Sparkles },
  { to: "/grammar", label: "语法练习", icon: GraduationCap },
  { to: "/speaking", label: "口语跟读", icon: MessageSquare },
  { to: "/listening", label: "听力训练", icon: Flame },
  { to: "/progress", label: "学习进度", icon: Flame },
  { to: "/community", label: "社区", icon: MessageSquare },
  { to: "/achievements", label: "成就", icon: GraduationCap },
];

export default function Navbar() {
  const { user, isLoggedIn, logout, updateLanguage } = useUserStore();
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();

  const onLogout = () => {
    logout();
    navigate("/");
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 backdrop-blur-lg bg-[#0b0720]/70 border-b border-white/5">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between gap-6">
        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-indigo-500 via-fuchsia-500 to-orange-400 flex items-center justify-center shadow-lg shadow-fuchsia-500/20 group-hover:scale-105 transition-transform">
            <span className="text-white text-lg font-bold">语</span>
          </div>
          <div className="leading-tight">
            <div className="font-display text-xl text-white">PolyLingo</div>
            <div className="text-[11px] text-white/50 tracking-widest uppercase">Immersive Learning</div>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-1 text-sm">
          {NAV_ITEMS.slice(0, 6).map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === "/"}
              className={({ isActive }) =>
                cn(
                  "px-3 py-2 rounded-xl transition-colors flex items-center gap-2",
                  isActive
                    ? "text-white bg-white/10"
                    : "text-white/70 hover:text-white hover:bg-white/5",
                )
              }
            >
              <item.icon size={16} />
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          {/* 语言切换 */}
          <div className="hidden md:flex items-center gap-1 rounded-2xl bg-white/5 p-1 border border-white/10">
            {LANGUAGES.map((l) => (
              <button
                key={l.code}
                onClick={() => updateLanguage(l.code)}
                className={cn(
                  "px-3 py-1.5 rounded-xl text-xs transition-all flex items-center gap-1.5",
                  user?.language === l.code
                    ? "bg-gradient-to-r from-indigo-500 to-fuchsia-500 text-white shadow"
                    : "text-white/60 hover:text-white hover:bg-white/10",
                )}
                title={l.native}
              >
                <span className="text-base leading-none">{l.flag}</span>
                <span className="hidden xl:inline">{l.native}</span>
                <span className="uppercase">{l.code}</span>
              </button>
            ))}
          </div>

          {/* 用户信息 */}
          {isLoggedIn && user ? (
            <div className="hidden sm:flex items-center gap-3 pl-3 border-l border-white/10">
              <div className="text-right">
                <div className="text-sm text-white font-medium">{user.nickname}</div>
                <div className="text-xs text-white/50 flex items-center gap-1 justify-end">
                  <Flame size={12} className="text-orange-400" />
                  {user.streak} 天 · {user.xp} XP
                </div>
              </div>
              <div className="w-9 h-9 rounded-full bg-gradient-to-br from-orange-400 to-fuchsia-500 text-white flex items-center justify-center font-bold">
                {user.nickname.slice(0, 1).toUpperCase()}
              </div>
              <button
                onClick={onLogout}
                className="p-2 rounded-xl text-white/60 hover:text-white hover:bg-white/5"
                title="退出登录"
              >
                <LogOut size={16} />
              </button>
            </div>
          ) : (
            <div className="hidden sm:flex items-center gap-2">
              <Link
                to="/login"
                className="px-4 py-2 rounded-xl text-sm text-white/80 hover:text-white hover:bg-white/5 transition-colors"
              >
                登录
              </Link>
              <Link
                to="/register"
                className="px-4 py-2 rounded-xl text-sm btn-gradient text-white font-medium"
              >
                免费注册
              </Link>
            </div>
          )}

          <button
            onClick={() => setMobileOpen((s) => !s)}
            className="lg:hidden p-2 rounded-xl text-white/80 hover:text-white hover:bg-white/5"
            aria-label="菜单"
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden border-t border-white/5 bg-[#0b0720]/95 backdrop-blur-xl">
          <div className="container mx-auto px-4 py-4 grid grid-cols-2 gap-2">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  cn(
                    "flex items-center gap-2 px-3 py-3 rounded-xl text-sm transition-colors",
                    isActive ? "bg-white/10 text-white" : "text-white/70 hover:bg-white/5 hover:text-white",
                  )
                }
              >
                <item.icon size={16} />
                {item.label}
              </NavLink>
            ))}
            <div className="col-span-2 mt-2 pt-3 border-t border-white/5 flex items-center justify-between">
              <div className="flex items-center gap-2">
                {LANGUAGES.map((l) => (
                  <button
                    key={l.code}
                    onClick={() => updateLanguage(l.code)}
                    className={cn(
                      "px-3 py-1.5 rounded-xl text-xs",
                      user?.language === l.code
                        ? "bg-gradient-to-r from-indigo-500 to-fuchsia-500 text-white"
                        : "text-white/60 bg-white/5",
                    )}
                  >
                    {l.flag} {l.code.toUpperCase()}
                  </button>
                ))}
              </div>
              {isLoggedIn ? (
                <button onClick={onLogout} className="px-4 py-2 rounded-xl text-white/70 hover:text-white bg-white/5">
                  退出
                </button>
              ) : (
                <Link to="/login" className="px-4 py-2 rounded-xl text-white btn-gradient text-sm">
                  登录
                </Link>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
