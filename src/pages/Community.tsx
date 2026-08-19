import { useState } from "react";
import { Heart, MessageCircle } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { useCommunityStore } from "@/store/community";
import { useUserStore } from "@/store/user";
import { cn } from "@/utils";

export default function Community() {
  const { posts, addPost, toggleLike, addComment } = useCommunityStore();
  const { user, isLoggedIn } = useUserStore();
  const [text, setText] = useState("");
  const [tagFilter, setTagFilter] = useState<string | null>(null);

  const tags = Array.from(new Set(posts.flatMap((p) => p.tags)));
  const visible = tagFilter ? posts.filter((p) => p.tags.includes(tagFilter)) : posts;

  const onPost = () => {
    if (!isLoggedIn) return;
    if (!text.trim()) return;
    const extracted = Array.from(new Set(text.match(/#[\w\u4e00-\u9fa5]+/g) ?? [])).map((t) =>
      t.replace(/^#/, ""),
    );
    addPost(text.trim(), extracted);
    setText("");
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <section className="container mx-auto px-4 pt-12 pb-6">
          <div className="text-xs text-orange-300/90 tracking-widest uppercase">Community</div>
          <h1 className="font-display text-4xl md:text-5xl text-white mt-2">学习社区</h1>
          <p className="text-white/60 mt-3 max-w-2xl leading-relaxed">
            分享你的语言学习心得，为他人点赞，一起坚持走得更远。
          </p>
        </section>

        <section className="container mx-auto px-4 pb-8">
          <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-full bg-gradient-to-br from-orange-400 to-fuchsia-500 text-white font-bold flex items-center justify-center shrink-0">
                {user?.nickname?.slice(0, 1).toUpperCase() ?? "你"}
              </div>
              <div className="flex-1">
                <textarea
                  className="field min-h-[80px] resize-none"
                  placeholder={isLoggedIn ? "分享一句今日所学... (使用 #标签 可以归类)" : "登录后即可发布动态"}
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  disabled={!isLoggedIn}
                />
                <div className="flex items-center justify-between mt-3">
                  <div className="text-xs text-white/40">支持 #中文标签，用于分类和筛选。</div>
                  <button
                    onClick={onPost}
                    disabled={!isLoggedIn || !text.trim()}
                    className={cn(
                      "btn-gradient px-5 py-2.5 rounded-2xl text-white text-sm",
                      (!isLoggedIn || !text.trim()) && "opacity-50 cursor-not-allowed",
                    )}
                  >
                    发布
                  </button>
                </div>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              <button
                onClick={() => setTagFilter(null)}
                className={cn("chip", !tagFilter && "bg-white/15 border-white/30 text-white")}
              >
                全部
              </button>
              {tags.map((t) => (
                <button
                  key={t}
                  onClick={() => setTagFilter(t === tagFilter ? null : t)}
                  className={cn("chip", t === tagFilter && "bg-white/15 border-white/30 text-white")}
                >
                  #{t}
                </button>
              ))}
            </div>
          </div>
        </section>

        <section className="container mx-auto px-4 pb-20 space-y-4">
          {visible.length === 0 && (
            <div className="rounded-3xl border border-white/10 p-10 text-center bg-white/[0.03]">
              <div className="text-5xl mb-4">🪶</div>
              <div className="text-white font-display text-xl">还没有动态</div>
              <div className="text-white/50 mt-2 text-sm">成为第一个分享学习心得的人吧！</div>
            </div>
          )}
          {visible.map((p) => (
            <article key={p.id} className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 hover:bg-white/[0.05] transition-colors">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-fuchsia-500 text-white font-bold flex items-center justify-center shrink-0">
                  {p.author.slice(0, 1).toUpperCase()}
                </div>
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-white font-medium">{p.author}</span>
                    <span className="text-xs text-white/40">· {p.createdAt}</span>
                  </div>
                  <p className="mt-2 text-white/85 leading-relaxed">{p.content}</p>
                  {p.tags.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-2">
                      {p.tags.map((t) => (
                        <button
                          key={t}
                          onClick={() => setTagFilter(t)}
                          className="text-xs px-2.5 py-1 rounded-xl bg-white/5 border border-white/10 text-white/70 hover:text-white hover:bg-white/10"
                        >
                          #{t}
                        </button>
                      ))}
                    </div>
                  )}
                  <div className="mt-4 flex items-center gap-4 text-sm text-white/60">
                    <button
                      onClick={() => toggleLike(p.id)}
                      className={cn("flex items-center gap-2 hover:text-white transition-colors", p.likes > 0 && "text-rose-300")}
                    >
                      <Heart size={16} className={cn(p.likedBy.includes(user?.id ?? "") && "fill-rose-300")} />
                      {p.likes}
                    </button>
                    <button className="flex items-center gap-2 hover:text-white transition-colors">
                      <MessageCircle size={16} /> {p.comments.length}
                    </button>
                  </div>

                  {p.comments.length > 0 && (
                    <div className="mt-4 space-y-2 border-t border-white/5 pt-4">
                      {p.comments.map((c) => (
                        <div key={c.id} className="text-sm">
                          <span className="text-white/80 font-medium">{c.author}</span>
                          <span className="text-white/40"> · {c.createdAt}</span>
                          <div className="text-white/70 mt-1">{c.content}</div>
                        </div>
                      ))}
                    </div>
                  )}

                  {isLoggedIn && (
                    <CommentComposer onSubmit={(content) => addComment(p.id, content)} />
                  )}
                </div>
              </div>
            </article>
          ))}
        </section>
      </main>
      <Footer />
    </div>
  );
}

function CommentComposer({ onSubmit }: { onSubmit: (content: string) => void }) {
  const [open, setOpen] = useState(false);
  const [content, setContent] = useState("");
  const submit = () => {
    if (!content.trim()) return;
    onSubmit(content.trim());
    setContent("");
    setOpen(false);
  };
  return (
    <div className="mt-3">
      {!open ? (
        <button onClick={() => setOpen(true)} className="text-xs text-white/60 hover:text-white">写一条评论</button>
      ) : (
        <div className="mt-2 flex flex-wrap items-center gap-2">
          <input
            className="field flex-1 min-w-[180px] !py-2"
            placeholder="说点什么..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
          />
          <button onClick={submit} className="px-4 py-2 rounded-2xl btn-gradient text-white text-sm">评论</button>
          <button onClick={() => setOpen(false)} className="px-3 py-2 rounded-2xl bg-white/5 border border-white/10 text-white/70 text-sm">取消</button>
        </div>
      )}
    </div>
  );
}
