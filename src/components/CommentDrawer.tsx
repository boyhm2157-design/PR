import React, { useState } from "react";
import { X, Send, Heart, CheckCircle2 } from "lucide-react";
import { Post, Comment, UserProfile } from "../types";

interface CommentDrawerProps {
  post: Post | null;
  onClose: () => void;
  currentUser: UserProfile;
  setPosts: React.Dispatch<React.SetStateAction<Post[]>>;
  lang: "hi" | "en";
}

export const CommentDrawer: React.FC<CommentDrawerProps> = ({
  post,
  onClose,
  currentUser,
  setPosts,
  lang,
}) => {
  const [text, setText] = useState("");

  if (!post) return null;

  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;

    const newComment: Comment = {
      id: `c_${Date.now()}`,
      postId: post.id,
      userId: currentUser.id,
      userName: currentUser.name,
      userAvatar: currentUser.avatar,
      text,
      timestamp: "Just now",
      likesCount: 0,
    };

    setPosts((prev) =>
      prev.map((p) => {
        if (p.id === post.id) {
          return {
            ...p,
            commentsCount: p.commentsCount + 1,
            comments: [newComment, ...p.comments],
          };
        }
        return p;
      })
    );

    setText("");
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-end justify-center sm:items-center p-0 sm:p-4">
      <div className="bg-slate-900 border border-slate-700 rounded-t-3xl sm:rounded-2xl max-w-lg w-full h-[80vh] sm:h-[600px] flex flex-col overflow-hidden shadow-2xl">
        {/* Header */}
        <div className="p-4 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
          <span className="font-bold text-sm text-slate-100">
            {lang === "hi" ? "कमेंट्स" : "Comments"} ({post.commentsCount})
          </span>
          <button onClick={onClose} className="p-1 text-slate-400 hover:text-white cursor-pointer">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Comments list */}
        <div className="flex-1 p-4 overflow-y-auto space-y-3 divide-y divide-slate-800/50">
          {post.comments.length > 0 ? (
            post.comments.map((c) => (
              <div key={c.id} className="pt-3 first:pt-0 flex items-start gap-3">
                <img
                  src={c.userAvatar}
                  alt={c.userName}
                  className="w-8 h-8 rounded-full object-cover shrink-0"
                />
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-xs text-slate-200">{c.userName}</span>
                    <span className="text-[10px] text-slate-400">{c.timestamp}</span>
                  </div>
                  <p className="text-xs text-slate-300 mt-1">{c.text}</p>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-10 text-xs text-slate-400">
              {lang === "hi" ? "अभी कोई कमेंट नहीं है। पहला कमेंट करें!" : "No comments yet. Be the first to comment!"}
            </div>
          )}
        </div>

        {/* Form */}
        <form onSubmit={handleAddComment} className="p-3 bg-slate-950 border-t border-slate-800 flex gap-2">
          <input
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder={lang === "hi" ? "कमेंट लिखें..." : "Add a comment..."}
            className="flex-1 bg-slate-900 border border-slate-800 rounded-full px-4 py-2 text-xs text-slate-100 focus:outline-none focus:ring-1 focus:ring-indigo-500"
          />
          <button
            type="submit"
            disabled={!text.trim()}
            className="p-2.5 rounded-full bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 text-white cursor-pointer"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
};
