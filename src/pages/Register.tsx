import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff, Mail, User } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { useUserStore } from "@/store/user";
import { cn } from "@/utils";

export default function Register() {
  const { register } = useUserStore();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [nickname, setNickname] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    setTimeout(() => {
      const result = register(email, nickname, password);
      setLoading(false);
      if (!result.ok) {
        setError(result.message ?? "注册失败");
        return;
      }
      navigate("/", { replace: true });
    }, 300);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-md">
          <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-8 md:p-10 backdrop-blur-xl shadow-glow">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br from-orange-400 via-fuchsia-500 to-indigo-500 text-white font-display text-2xl shadow-lg shadow-indigo-500/30">
                ✨
              </div>
              <h1 className="font-display text-3xl text-white mt-5">开启多语旅程</h1>
              <p className="text-white/60 mt-2 text-sm">创建账号，保存你的学习进度与成就</p>
            </div>

            <form onSubmit={onSubmit} className="mt-8 space-y-4">
              <div>
                <label className="text-sm text-white/70 block mb-2">昵称</label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40" size={16} />
                  <input
                    type="text"
                    value={nickname}
                    onChange={(e) => setNickname(e.target.value)}
                    className="field !pl-11"
                    placeholder="你希望被怎么称呼"
                    minLength={2}
                    required
                  />
                </div>
              </div>
              <div>
                <label className="text-sm text-white/70 block mb-2">邮箱</label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40" size={16} />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="field !pl-11"
                    placeholder="you@example.com"
                    required
                  />
                </div>
              </div>
              <div>
                <label className="text-sm text-white/70 block mb-2">密码</label>
                <div className="relative">
                  <input
                    type={show ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="field !pr-11"
                    placeholder="至少 6 位字符"
                    minLength={6}
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShow((v) => !v)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-white/40 hover:text-white/80"
                    aria-label="切换密码可见性"
                  >
                    {show ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>

              {error && (
                <div className="rounded-2xl border border-rose-400/30 bg-rose-500/10 text-rose-200 text-sm px-4 py-3">{error}</div>
              )}

              <button
                type="submit"
                className={cn("w-full btn-gradient text-white font-medium py-3 rounded-2xl", loading && "opacity-80")}
                disabled={loading}
              >
                {loading ? "注册中..." : "注册并开始"}
              </button>
            </form>

            <div className="mt-6 text-center text-sm text-white/60">
              已经有账号了？{" "}
              <Link to="/login" className="text-orange-300 hover:text-orange-200">返回登录</Link>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
