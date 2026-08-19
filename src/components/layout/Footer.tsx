import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="border-t border-white/5 bg-[#0b0720]/80 mt-20">
      <div className="container mx-auto px-4 py-10 grid gap-8 md:grid-cols-3">
        <div>
          <div className="font-display text-2xl text-white mb-2">PolyLingo</div>
          <p className="text-sm text-white/50 leading-relaxed max-w-xs">
            沉浸式多语种学习平台，分级课程 + 互动训练 + 社区激励，让语言学习自然有趣。
          </p>
        </div>
        <div>
          <div className="text-sm text-white/80 mb-3 font-medium">快速导航</div>
          <div className="flex flex-col gap-2 text-sm text-white/60">
            <Link to="/courses" className="hover:text-white transition-colors">课程中心</Link>
            <Link to="/vocabulary" className="hover:text-white transition-colors">单词闪卡</Link>
            <Link to="/progress" className="hover:text-white transition-colors">学习进度</Link>
            <Link to="/community" className="hover:text-white transition-colors">社区动态</Link>
          </div>
        </div>
        <div>
          <div className="text-sm text-white/80 mb-3 font-medium">多语种</div>
          <div className="flex flex-wrap gap-2 text-sm text-white/70">
            <span className="px-3 py-1.5 rounded-full bg-white/5 border border-white/10">🇬🇧 English</span>
            <span className="px-3 py-1.5 rounded-full bg-white/5 border border-white/10">🇯🇵 日本語</span>
            <span className="px-3 py-1.5 rounded-full bg-white/5 border border-white/10">🇰🇷 한국어</span>
          </div>
          <p className="text-xs text-white/40 mt-4 leading-relaxed">
            本平台为前端演示项目，注册账户与学习记录均保存在浏览器本地存储。
          </p>
        </div>
      </div>
      <div className="border-t border-white/5">
        <div className="container mx-auto px-4 py-4 text-xs text-white/40 flex flex-wrap items-center justify-between gap-2">
          <span>© {new Date().getFullYear()} PolyLingo · Immerse yourself</span>
          <span>Made with ✨ for language learners</span>
        </div>
      </div>
    </footer>
  );
}
