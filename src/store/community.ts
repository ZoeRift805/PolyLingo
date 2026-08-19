import { create } from "zustand";
import { persist } from "zustand/middleware";
import { Post, Comment } from "@/types";
import { uid, todayKey } from "@/utils";
import { useUserStore } from "./user";
import { ACHIEVEMENTS } from "@/data/achievements";

interface CommunityState {
  posts: Post[];
  addPost: (content: string, tags?: string[]) => void;
  toggleLike: (postId: string) => void;
  addComment: (postId: string, content: string) => void;
}

function seedPosts(): Post[] {
  return [
    {
      id: uid("p"),
      userId: "seed-1",
      author: "Lina",
      content: "坚持学习 14 天啦，每天哪怕 10 分钟，也在慢慢靠近目标 ✨",
      tags: ["学习日常", "坚持"],
      likes: 23,
      likedBy: ["seed-2"],
      comments: [
        { id: uid("c"), postId: "", author: "Yuki", content: "一起加油！", createdAt: todayKey() },
      ],
      createdAt: todayKey(),
    },
    {
      id: uid("p"),
      userId: "seed-2",
      author: "Alex",
      content: "刚完成英语 B2 语法练习，分数 85 分。大家都来试试吧～",
      tags: ["英语", "语法"],
      likes: 11,
      likedBy: [],
      comments: [],
      createdAt: todayKey(),
    },
  ];
}

export const useCommunityStore = create<CommunityState>()(
  persist(
    (set, get) => ({
      posts: seedPosts(),
      addPost(content, tags = []) {
        const user = useUserStore.getState().user;
        if (!user || user.id === "guest") return;
        const post: Post = {
          id: uid("p"),
          userId: user.id,
          author: user.nickname,
          content: content.trim(),
          tags,
          likes: 0,
          likedBy: [],
          comments: [],
          createdAt: todayKey(),
        };
        set({ posts: [post, ...get().posts] });
        // 成就：community-first
        const unlocked = user.unlockedAchievements ?? [];
        if (!unlocked.includes("community-first")) {
          const a = ACHIEVEMENTS.find((x) => x.code === "community-first");
          if (a && useUserStore.getState().unlockAchievement("community-first")) {
            useUserStore.getState().addXp(a.xpReward);
          }
        }
      },
      toggleLike(postId) {
        const user = useUserStore.getState().user;
        const uid_ = user?.id ?? "guest";
        set({
          posts: get().posts.map((p) => {
            if (p.id !== postId) return p;
            const liked = p.likedBy.includes(uid_);
            return {
              ...p,
              likedBy: liked ? p.likedBy.filter((x) => x !== uid_) : [...p.likedBy, uid_],
              likes: liked ? p.likes - 1 : p.likes + 1,
            };
          }),
        });
      },
      addComment(postId, content) {
        const user = useUserStore.getState().user;
        if (!user) return;
        const comment: Comment = {
          id: uid("c"),
          postId,
          author: user.nickname,
          content: content.trim(),
          createdAt: todayKey(),
        };
        set({
          posts: get().posts.map((p) => (p.id === postId ? { ...p, comments: [...p.comments, comment] } : p)),
        });
      },
    }),
    {
      name: "polylingo:v1:community",
      partialize: (state) => ({ posts: state.posts }),
    },
  ),
);
