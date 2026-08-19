import { Link } from "react-router-dom";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 flex items-center justify-center px-4 py-12">
        <div className="text-center max-w-md">
          <div className="font-display text-7xl text-white">404</div>
          <div className="mt-4 text-xl text-white/80">你好像走错了语言分支</div>
          <p className="text-white/50 mt-3">找不到你要的页面，但你可以回到首页继续学习。</p>
          <Link to="/" className="mt-8 inline-block btn-gradient px-6 py-3 rounded-2xl text-white">
            回到首页 →
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
}
