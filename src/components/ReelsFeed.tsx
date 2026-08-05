import React, { useState, useRef, useEffect } from "react";
import { 
  Heart, 
  MessageCircle, 
  Share2, 
  Bookmark, 
  ShieldCheck, 
  Sparkles, 
  Gift, 
  Music2, 
  Volume2, 
  VolumeX, 
  Play, 
  Pause, 
  CheckCircle2, 
  ChevronUp, 
  ChevronDown, 
  Bot, 
  Eye,
  Info,
  Film
} from "lucide-react";
import { Post, Comment, UserProfile } from "../types";

interface ReelsFeedProps {
  posts: Post[];
  setPosts: React.Dispatch<React.SetStateAction<Post[]>>;
  currentUser: UserProfile;
  lang: "hi" | "en";
  openCommentDrawer: (post: Post) => void;
  openGiftModal: (post: Post) => void;
  openBotInspectModal: (post: Post) => void;
}

export const ReelsFeed: React.FC<ReelsFeedProps> = ({
  posts,
  setPosts,
  currentUser,
  lang,
  openCommentDrawer,
  openGiftModal,
  openBotInspectModal,
}) => {
  const reelPosts = posts.filter((p) => p.type === "video");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [followingMap, setFollowingMap] = useState<Record<string, boolean>>({});
  const [likeAnimations, setLikeAnimations] = useState<{ id: number; x: number; y: number }[]>([]);

  const currentPost = reelPosts[currentIndex] || reelPosts[0];
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.play().catch(() => {});
      } else {
        videoRef.current.pause();
      }
    }
  }, [currentIndex, isPlaying]);

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  const toggleMute = () => {
    setIsMuted(!isMuted);
  };

  const handleNext = () => {
    if (currentIndex < reelPosts.length - 1) {
      setCurrentIndex((prev) => prev + 1);
      setIsPlaying(true);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
      setIsPlaying(true);
    }
  };

  const toggleLike = (postId: string, e?: React.MouseEvent) => {
    if (e) {
      const rect = e.currentTarget.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      setLikeAnimations((prev) => [...prev, { id: Date.now(), x, y }]);
      setTimeout(() => {
        setLikeAnimations((prev) => prev.filter((a) => a.id !== Date.now()));
      }, 1000);
    }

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

  const toggleFollow = (authorId: string) => {
    setFollowingMap((prev) => ({ ...prev, [authorId]: !prev[authorId] }));
  };

  const handleShare = (post: Post) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      alert(lang === "hi" ? "वीडियो लिंक कॉपी हो गया!" : "Video link copied to clipboard!");
    }
  };

  if (!currentPost) {
    return (
      <div className="flex flex-col items-center justify-center h-[70vh] text-slate-400 text-sm">
        <Film className="w-12 h-12 mb-2 text-slate-600" />
        <span>{lang === "hi" ? "कोई शॉर्ट वीडियो उपलब्ध नहीं है" : "No short videos available"}</span>
      </div>
    );
  }

  const isFollowing = followingMap[currentPost.userId] ?? false;

  return (
    <div className="relative w-full max-w-md mx-auto h-[calc(100vh-8.5rem)] sm:h-[680px] bg-black rounded-3xl overflow-hidden shadow-2xl border border-slate-800 flex flex-col justify-between my-2 select-none">
      {/* Top Header Bar Overlay */}
      <div className="absolute top-0 left-0 right-0 z-20 p-4 bg-gradient-to-b from-black/80 via-black/40 to-transparent flex items-center justify-between text-white">
        {/* Real Views AI Verification Pill */}
        <button
          onClick={() => openBotInspectModal(currentPost)}
          className="flex items-center gap-1.5 px-3 py-1 bg-slate-900/80 hover:bg-slate-800 backdrop-blur-md rounded-full border border-emerald-500/40 text-[11px] font-semibold text-emerald-300 transition-all cursor-pointer shadow-lg"
          title="Click to view Real-View & Anti-Bot AI Audit"
        >
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
          <span>
            {currentPost.realViews.toLocaleString("en-IN")} {lang === "hi" ? "रियल व्यूज़" : "Real Views"}
          </span>
          <span className="bg-emerald-500/20 px-1.5 py-0.5 rounded text-[9px] text-emerald-400 font-bold ml-1">
            AI Clean
          </span>
        </button>

        {/* Audio Mute & Navigation controls */}
        <div className="flex items-center gap-2">
          <button
            onClick={toggleMute}
            className="p-2 rounded-full bg-slate-900/60 hover:bg-slate-800 text-white backdrop-blur-md border border-slate-700 transition-all cursor-pointer"
          >
            {isMuted ? <VolumeX className="w-4 h-4 text-pink-400" /> : <Volume2 className="w-4 h-4 text-slate-200" />}
          </button>
        </div>
      </div>

      {/* Main HTML5 Video Player */}
      <div
        className="relative flex-1 w-full h-full bg-slate-950 flex items-center justify-center cursor-pointer overflow-hidden"
        onClick={togglePlay}
        onDoubleClick={(e) => toggleLike(currentPost.id, e)}
      >
        <video
          ref={videoRef}
          src={currentPost.mediaUrl}
          poster={currentPost.thumbnailUrl}
          loop
          muted={isMuted}
          playsInline
          className="w-full h-full object-cover"
        />

        {/* Play/Pause Overlay indicator */}
        {!isPlaying && (
          <div className="absolute inset-0 bg-black/30 flex items-center justify-center z-10">
            <div className="w-16 h-16 rounded-full bg-slate-900/80 backdrop-blur-md flex items-center justify-center text-white border border-slate-700 shadow-xl">
              <Play className="w-8 h-8 ml-1 text-indigo-400 fill-indigo-400" />
            </div>
          </div>
        )}

        {/* Floating Heart Click Animations */}
        {likeAnimations.map((anim) => (
          <div
            key={anim.id}
            style={{ left: anim.x - 24, top: anim.y - 24 }}
            className="absolute z-30 pointer-events-none animate-ping"
          >
            <Heart className="w-12 h-12 text-pink-500 fill-pink-500 drop-shadow-lg" />
          </div>
        ))}
      </div>

      {/* Right Floating Actions Column */}
      <div className="absolute right-3 bottom-24 z-30 flex flex-col items-center gap-4 text-white">
        {/* Creator Avatar & Follow Button */}
        <div className="relative mb-2">
          <img
            src={currentPost.authorAvatar}
            alt={currentPost.authorName}
            className="w-11 h-11 rounded-full border-2 border-indigo-500 object-cover shadow-lg"
          />
          {currentPost.userId !== currentUser.id && (
            <button
              onClick={() => toggleFollow(currentPost.userId)}
              className={`absolute -bottom-1.5 left-1/2 -translate-x-1/2 text-[10px] font-extrabold px-1.5 py-0.5 rounded-full shadow transition-all cursor-pointer ${
                isFollowing
                  ? "bg-slate-700 text-slate-300"
                  : "bg-gradient-to-r from-pink-500 to-indigo-600 text-white"
              }`}
            >
              {isFollowing ? (lang === "hi" ? "फॉलोइंग" : "Following") : "+"}
            </button>
          )}
        </div>

        {/* Like Button */}
        <button
          onClick={() => toggleLike(currentPost.id)}
          className="flex flex-col items-center gap-1 group cursor-pointer"
        >
          <div className={`p-3 rounded-full backdrop-blur-md border transition-all ${
            currentPost.isLiked
              ? "bg-pink-500/30 border-pink-500 text-pink-500 scale-110"
              : "bg-slate-900/60 border-slate-700/80 text-slate-200 group-hover:bg-slate-800"
          }`}>
            <Heart className={`w-6 h-6 ${currentPost.isLiked ? "fill-pink-500" : ""}`} />
          </div>
          <span className="text-[11px] font-bold tracking-tight">
            {currentPost.likesCount.toLocaleString("en-IN")}
          </span>
        </button>

        {/* Comment Button */}
        <button
          onClick={() => openCommentDrawer(currentPost)}
          className="flex flex-col items-center gap-1 group cursor-pointer"
        >
          <div className="p-3 rounded-full bg-slate-900/60 backdrop-blur-md border border-slate-700/80 text-slate-200 group-hover:bg-slate-800 transition-all">
            <MessageCircle className="w-6 h-6" />
          </div>
          <span className="text-[11px] font-bold tracking-tight">
            {currentPost.commentsCount.toLocaleString("en-IN")}
          </span>
        </button>

        {/* Send Gift / Tip Button */}
        <button
          onClick={() => openGiftModal(currentPost)}
          className="flex flex-col items-center gap-1 group cursor-pointer"
          title="Send Tip or Gift to Creator"
        >
          <div className="p-3 rounded-full bg-gradient-to-tr from-amber-500 to-yellow-400 text-slate-950 shadow-lg shadow-amber-500/20 group-hover:scale-110 transition-all">
            <Gift className="w-6 h-6" />
          </div>
          <span className="text-[10px] font-bold tracking-tight text-amber-300">
            {lang === "hi" ? "गिफ्ट" : "Gift"}
          </span>
        </button>

        {/* Save Bookmark */}
        <button
          onClick={() => toggleSave(currentPost.id)}
          className="flex flex-col items-center gap-1 cursor-pointer"
        >
          <div className={`p-3 rounded-full backdrop-blur-md border transition-all ${
            currentPost.isSaved
              ? "bg-amber-500/30 border-amber-500 text-amber-400"
              : "bg-slate-900/60 border-slate-700/80 text-slate-200"
          }`}>
            <Bookmark className={`w-5 h-5 ${currentPost.isSaved ? "fill-amber-400" : ""}`} />
          </div>
        </button>

        {/* Share Button */}
        <button
          onClick={() => handleShare(currentPost)}
          className="flex flex-col items-center gap-1 cursor-pointer"
        >
          <div className="p-3 rounded-full bg-slate-900/60 backdrop-blur-md border border-slate-700/80 text-slate-200 hover:bg-slate-800 transition-all">
            <Share2 className="w-5 h-5" />
          </div>
          <span className="text-[10px] font-bold">
            {currentPost.sharesCount.toLocaleString("en-IN")}
          </span>
        </button>
      </div>

      {/* Reel Scroll Next / Prev Arrow Navigation */}
      <div className="absolute right-3 top-1/2 -translate-y-1/2 z-30 flex flex-col gap-2">
        <button
          disabled={currentIndex === 0}
          onClick={handlePrev}
          className="p-1.5 rounded-full bg-slate-900/60 text-slate-300 hover:bg-slate-800 disabled:opacity-30 disabled:cursor-not-allowed border border-slate-700 backdrop-blur-md cursor-pointer"
        >
          <ChevronUp className="w-4 h-4" />
        </button>
        <button
          disabled={currentIndex === reelPosts.length - 1}
          onClick={handleNext}
          className="p-1.5 rounded-full bg-slate-900/60 text-slate-300 hover:bg-slate-800 disabled:opacity-30 disabled:cursor-not-allowed border border-slate-700 backdrop-blur-md cursor-pointer"
        >
          <ChevronDown className="w-4 h-4" />
        </button>
      </div>

      {/* Bottom Information Overlay (Author, Title, Caption, Music Track) */}
      <div className="absolute bottom-0 left-0 right-16 z-20 p-4 bg-gradient-to-t from-black via-black/80 to-transparent text-white">
        <div className="flex items-center gap-2 mb-2">
          <span className="font-bold text-sm text-white drop-shadow">
            @{currentPost.authorUsername}
          </span>
          {currentPost.isVerified && (
            <CheckCircle2 className="w-4 h-4 text-indigo-400 fill-indigo-400" />
          )}
          <span className="text-[10px] px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
            {currentPost.category}
          </span>
        </div>

        <h3 className="text-xs font-bold text-slate-100 mb-1 line-clamp-1">
          {currentPost.title}
        </h3>
        <p className="text-xs text-slate-300 line-clamp-2 leading-relaxed mb-2">
          {currentPost.caption}
        </p>

        {/* Hashtags */}
        <div className="flex flex-wrap gap-1 mb-2">
          {currentPost.hashtags.map((tag, idx) => (
            <span
              key={idx}
              className="text-[10px] text-indigo-300 font-semibold hover:underline cursor-pointer"
            >
              #{tag}
            </span>
          ))}
        </div>

        {/* Audio Track Info */}
        <div className="flex items-center gap-2 text-[11px] text-slate-300">
          <Music2 className="w-3.5 h-3.5 text-pink-400 animate-spin" style={{ animationDuration: '4s' }} />
          <span className="truncate max-w-[200px] font-medium">
            {currentPost.audioTitle || "Original Audio • VibeCraft"}
          </span>
        </div>
      </div>
    </div>
  );
};
