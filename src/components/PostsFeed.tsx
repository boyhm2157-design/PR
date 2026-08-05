import React, { useState } from "react";
import { 
  Heart, 
  MessageCircle, 
  Share2, 
  Bookmark, 
  ShieldCheck, 
  CheckCircle2, 
  Image as ImageIcon, 
  Sparkles, 
  SlidersHorizontal,
  ExternalLink,
  Eye,
  Bot
} from "lucide-react";
import { Post, UserProfile } from "../types";

interface PostsFeedProps {
  posts: Post[];
  setPosts: React.Dispatch<React.SetStateAction<Post[]>>;
  currentUser: UserProfile;
  lang: "hi" | "en";
  openCommentDrawer: (post: Post) => void;
  openBotInspectModal: (post: Post) => void;
}

export const PostsFeed: React.FC<PostsFeedProps> = ({
  posts,
  setPosts,
  currentUser,
  lang,
  openCommentDrawer,
  openBotInspectModal,
}) => {
  const [filterType, setFilterType] = useState<"all" | "photo" | "text" | "video">("all");

  const filteredPosts = posts.filter((p) => {
    if (filterType === "all") return true;
    return p.type === filterType;
  });

  const toggleLike = (postId: string) => {
    setPosts((prev) =>
      prev.map((p) => {
        if (p.id === postId) {
          const newIsLiked = !p.isLiked;
          return {
            ...p,
            isLiked: newIsLiked,
            likesCount: newIsLiked ? p.likesCount + 1 : p.likesCount - 1,
          };
        }
        return p;
      })
    );
  };

  const toggleSave = (postId: string) => {
    setPosts((prev) =>
      prev.map((p) => {
        if (p.id === postId) {
          return { ...p, isSaved: !p.isSaved };
        }
        return p;
      })
    );
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-4 space-y-6">
      {/* Category Filter Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        <button
          onClick={() => setFilterType("all")}
          className={`px-4 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
            filterType === "all"
              ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/20"
              : "bg-slate-800 text-slate-300 hover:bg-slate-700"
          }`}
        >
          {lang === "hi" ? "सभी पोस्ट" : "All Feeds"}
        </button>
        <button
          onClick={() => setFilterType("photo")}
          className={`px-4 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
            filterType === "photo"
              ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/20"
              : "bg-slate-800 text-slate-300 hover:bg-slate-700"
          }`}
        >
          {lang === "hi" ? "फोटो" : "Photos"}
        </button>
        <button
          onClick={() => setFilterType("video")}
          className={`px-4 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
            filterType === "video"
              ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/20"
              : "bg-slate-800 text-slate-300 hover:bg-slate-700"
          }`}
        >
          {lang === "hi" ? "वीडियोज़" : "Videos"}
        </button>
        <button
          onClick={() => setFilterType("text")}
          className={`px-4 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
            filterType === "text"
              ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/20"
              : "bg-slate-800 text-slate-300 hover:bg-slate-700"
          }`}
        >
          {lang === "hi" ? "टेक्स्ट पोस्ट्स" : "Text Posts"}
        </button>
      </div>

      {/* Feed Posts List */}
      <div className="space-y-6">
        {filteredPosts.map((post) => (
          <article
            key={post.id}
            className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-xl hover:border-slate-700 transition-all"
          >
            {/* Author Header */}
            <div className="p-4 flex items-center justify-between border-b border-slate-800/60">
              <div className="flex items-center gap-3">
                <img
                  src={post.authorAvatar}
                  alt={post.authorName}
                  className="w-10 h-10 rounded-full object-cover ring-2 ring-indigo-500/30"
                />
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="font-bold text-sm text-slate-100">{post.authorName}</span>
                    {post.isVerified && (
                      <CheckCircle2 className="w-4 h-4 text-indigo-400 fill-indigo-400" />
                    )}
                  </div>
                  <div className="flex items-center gap-2 text-xs text-slate-400">
                    <span>@{post.authorUsername}</span>
                    <span>•</span>
                    <span>{post.createdAt}</span>
                  </div>
                </div>
              </div>

              {/* Real View Verification Pill */}
              <button
                onClick={() => openBotInspectModal(post)}
                className="flex items-center gap-1.5 px-2.5 py-1 bg-emerald-500/10 border border-emerald-500/30 rounded-full text-[11px] font-semibold text-emerald-400 hover:bg-emerald-500/20 transition-all cursor-pointer"
                title="AI Anti-Bot Audit"
              >
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>{post.realViews.toLocaleString("en-IN")} Real</span>
              </button>
            </div>

            {/* Post Content Body */}
            <div className="p-4 space-y-3">
              <h2 className="text-base font-bold text-slate-100 leading-snug">{post.title}</h2>
              <p className="text-sm text-slate-300 leading-relaxed">{post.caption}</p>

              {/* Media Container */}
              {post.type === "photo" && post.mediaUrl && (
                <div className="mt-3 rounded-xl overflow-hidden max-h-[480px] bg-slate-950 flex items-center justify-center border border-slate-800">
                  <img
                    src={post.mediaUrl}
                    alt={post.title}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
              )}

              {post.type === "video" && post.mediaUrl && (
                <div className="mt-3 rounded-xl overflow-hidden max-h-[450px] bg-black border border-slate-800">
                  <video
                    src={post.mediaUrl}
                    controls
                    poster={post.thumbnailUrl}
                    className="w-full max-h-[450px] object-contain"
                  />
                </div>
              )}

              {/* Hashtags */}
              <div className="flex flex-wrap gap-1.5 pt-1">
                {post.hashtags.map((tag, idx) => (
                  <span
                    key={idx}
                    className="text-xs font-medium text-indigo-400 hover:text-indigo-300 cursor-pointer"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Sponsored Ad Badge if applicable */}
            {post.adInfo && (
              <div className="px-4 py-2 bg-indigo-950/40 border-y border-indigo-900/40 flex items-center justify-between text-xs text-indigo-200">
                <span className="font-semibold flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-amber-400" /> Sponsored by {post.adInfo.brandName}
                </span>
                <button className="text-[11px] font-bold text-indigo-400 hover:underline flex items-center gap-1 cursor-pointer">
                  Learn More <ExternalLink className="w-3 h-3" />
                </button>
              </div>
            )}

            {/* Action Bar */}
            <div className="px-4 py-3 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
              <div className="flex items-center gap-4">
                {/* Like Button */}
                <button
                  onClick={() => toggleLike(post.id)}
                  className={`flex items-center gap-1.5 transition-colors cursor-pointer ${
                    post.isLiked ? "text-pink-500 font-bold" : "hover:text-pink-400"
                  }`}
                >
                  <Heart className={`w-4 h-4 ${post.isLiked ? "fill-pink-500" : ""}`} />
                  <span>{post.likesCount.toLocaleString("en-IN")}</span>
                </button>

                {/* Comment Button */}
                <button
                  onClick={() => openCommentDrawer(post)}
                  className="flex items-center gap-1.5 hover:text-indigo-400 transition-colors cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>{post.commentsCount.toLocaleString("en-IN")}</span>
                </button>

                {/* Share Button */}
                <button 
                  onClick={() => {
                    if (navigator.clipboard) {
                      navigator.clipboard.writeText(window.location.href);
                      alert(lang === "hi" ? "पोस्ट का लिंक कॉपी हुआ!" : "Post link copied!");
                    }
                  }}
                  className="flex items-center gap-1.5 hover:text-slate-200 transition-colors cursor-pointer"
                >
                  <Share2 className="w-4 h-4" />
                  <span>{post.sharesCount.toLocaleString("en-IN")}</span>
                </button>
              </div>

              {/* Bookmark Save */}
              <button
                onClick={() => toggleSave(post.id)}
                className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                  post.isSaved ? "text-amber-400 bg-amber-500/10" : "hover:text-slate-200"
                }`}
              >
                <Bookmark className={`w-4 h-4 ${post.isSaved ? "fill-amber-400" : ""}`} />
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};
