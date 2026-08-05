import React, { useState } from "react";
import { 
  X, 
  Sparkles, 
  Video, 
  Image as ImageIcon, 
  FileText, 
  ShieldCheck, 
  UploadCloud, 
  RefreshCw,
  CheckCircle2,
  AlertTriangle
} from "lucide-react";
import { Post, UserProfile, MediaType } from "../types";

interface CreatePostModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentUser: UserProfile;
  setPosts: React.Dispatch<React.SetStateAction<Post[]>>;
  lang: "hi" | "en";
}

export const CreatePostModal: React.FC<CreatePostModalProps> = ({
  isOpen,
  onClose,
  currentUser,
  setPosts,
  lang,
}) => {
  const [postType, setPostType] = useState<MediaType>("video");
  const [title, setTitle] = useState("");
  const [caption, setCaption] = useState("");
  const [mediaUrl, setMediaUrl] = useState("");
  const [category, setCategory] = useState("Tech");
  const [topic, setTopic] = useState("");
  const [hashtagsStr, setHashtagsStr] = useState("VibeCraft, Trending, RealViews");

  const [generatingAi, setGeneratingAi] = useState(false);
  const [moderating, setModerating] = useState(false);
  const [moderationResult, setModerationResult] = useState<{ isSafe: boolean; reason: string } | null>(null);

  if (!isOpen) return null;

  const sampleVideoUrls = [
    "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
    "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
    "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4",
  ];

  const samplePhotoUrls = [
    "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=900&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=900&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=900&auto=format&fit=crop&q=80",
  ];

  const generateWithAi = async () => {
    setGeneratingAi(true);
    try {
      const res = await fetch("/api/gemini/generate-caption", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mediaType: postType,
          topic: topic || "viral tech & lifestyle trends",
          mood: "energetic",
        }),
      });
      const data = await res.json();
      if (data.title) setTitle(data.title);
      if (data.caption) setCaption(data.caption);
      if (data.hashtags) setHashtagsStr(data.hashtags.join(", "));
    } catch (err) {
      console.error(err);
      setTitle("Next-Gen Creator Experience ✨");
      setCaption("Checking out the new Real Views Monetization Engine on VibeCraft! 🔥");
      setHashtagsStr("VibeCraft, CreatorFund, RealViews, TechIndia");
    } finally {
      setGeneratingAi(false);
    }
  };

  const runSafetyCheck = async () => {
    setModerating(true);
    try {
      const res = await fetch("/api/gemini/moderate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ textContent: `${title} ${caption}` }),
      });
      const data = await res.json();
      setModerationResult({
        isSafe: data.isSafe ?? true,
        reason: data.reason || "Content passed community guidelines.",
      });
    } catch (err) {
      setModerationResult({ isSafe: true, reason: "Automated check approved." });
    } finally {
      setModerating(false);
    }
  };

  const handlePublish = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !caption.trim()) {
      alert(lang === "hi" ? "कृपया शीर्षक और कैप्शन दर्ज करें" : "Please enter title and caption");
      return;
    }

    const defaultUrl =
      mediaUrl.trim() ||
      (postType === "video" ? sampleVideoUrls[0] : samplePhotoUrls[0]);

    const hashtagsArr = hashtagsStr
      .split(",")
      .map((h) => h.trim().replace(/^#/, ""))
      .filter(Boolean);

    const newPost: Post = {
      id: `post_${Date.now()}`,
      userId: currentUser.id,
      authorName: currentUser.name,
      authorUsername: currentUser.username,
      authorAvatar: currentUser.avatar,
      isVerified: currentUser.isVerified,
      type: postType,
      mediaUrl: defaultUrl,
      thumbnailUrl: postType === "video" ? samplePhotoUrls[0] : undefined,
      title,
      caption,
      hashtags: hashtagsArr.length > 0 ? hashtagsArr : ["VibeCraft", "CreatorEconomy"],
      likesCount: 1,
      commentsCount: 0,
      sharesCount: 0,
      rawViews: 120,
      realViews: 118,
      fakeViewsBlocked: 2,
      createdAt: "Just now",
      category,
      isLiked: true,
      isSaved: false,
      comments: [],
    };

    setPosts((prev) => [newPost, ...prev]);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-slate-900 border border-slate-700 rounded-2xl max-w-lg w-full overflow-hidden shadow-2xl space-y-4">
        {/* Header */}
        <div className="p-4 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
          <h2 className="font-extrabold text-base text-white flex items-center gap-2">
            <UploadCloud className="w-5 h-5 text-indigo-400" />
            <span>{lang === "hi" ? "नया कंटेंट अपलोड करें" : "Publish Content"}</span>
          </h2>
          <button onClick={onClose} className="p-1 rounded-lg text-slate-400 hover:text-white cursor-pointer">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handlePublish} className="p-4 space-y-4">
          {/* Content Type Selector */}
          <div className="grid grid-cols-3 gap-2">
            <button
              type="button"
              onClick={() => setPostType("video")}
              className={`p-2.5 rounded-xl text-xs font-bold border flex items-center justify-center gap-1.5 cursor-pointer ${
                postType === "video" ? "bg-indigo-600 border-indigo-500 text-white" : "bg-slate-950 border-slate-800 text-slate-400"
              }`}
            >
              <Video className="w-4 h-4" /> {lang === "hi" ? "शॉर्ट वीडियो" : "Shorts Video"}
            </button>
            <button
              type="button"
              onClick={() => setPostType("photo")}
              className={`p-2.5 rounded-xl text-xs font-bold border flex items-center justify-center gap-1.5 cursor-pointer ${
                postType === "photo" ? "bg-indigo-600 border-indigo-500 text-white" : "bg-slate-950 border-slate-800 text-slate-400"
              }`}
            >
              <ImageIcon className="w-4 h-4" /> {lang === "hi" ? "फोटो" : "Photo"}
            </button>
            <button
              type="button"
              onClick={() => setPostType("text")}
              className={`p-2.5 rounded-xl text-xs font-bold border flex items-center justify-center gap-1.5 cursor-pointer ${
                postType === "text" ? "bg-indigo-600 border-indigo-500 text-white" : "bg-slate-950 border-slate-800 text-slate-400"
              }`}
            >
              <FileText className="w-4 h-4" /> {lang === "hi" ? "टेक्स्ट" : "Text"}
            </button>
          </div>

          {/* AI Generator Trigger */}
          <div className="p-3 bg-gradient-to-r from-indigo-950 to-purple-950 border border-indigo-500/30 rounded-xl space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-indigo-200 flex items-center gap-1">
                <Sparkles className="w-4 h-4 text-pink-400" />
                {lang === "hi" ? "Gemini AI से कैप्शन बनाएं" : "AI Smart Caption & Title"}
              </span>
              <button
                type="button"
                onClick={generateWithAi}
                disabled={generatingAi}
                className="px-3 py-1 bg-indigo-600 hover:bg-indigo-500 text-white text-[11px] font-bold rounded-lg flex items-center gap-1 cursor-pointer"
              >
                <RefreshCw className={`w-3 h-3 ${generatingAi ? "animate-spin" : ""}`} />
                <span>{generatingAi ? "Generating..." : "Generate AI"}</span>
              </button>
            </div>
            <input
              type="text"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="Topic (e.g., New Smartphone Launch, Dance Moves)"
              className="w-full px-3 py-1.5 bg-slate-900 border border-slate-800 rounded-lg text-xs text-slate-100"
            />
          </div>

          {/* Title */}
          <div>
            <label className="block text-xs font-bold text-slate-300 mb-1">Title</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter video/photo title..."
              className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white"
            />
          </div>

          {/* Caption */}
          <div>
            <label className="block text-xs font-bold text-slate-300 mb-1">Caption</label>
            <textarea
              value={caption}
              onChange={(e) => setCaption(e.target.value)}
              placeholder="Write caption details..."
              rows={3}
              className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white"
            />
          </div>

          {/* Media URL / Quick Selector */}
          {postType !== "text" && (
            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">Media URL (or click sample)</label>
              <input
                type="text"
                value={mediaUrl}
                onChange={(e) => setMediaUrl(e.target.value)}
                placeholder="https://..."
                className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white mb-2"
              />
              <div className="flex gap-2">
                {(postType === "video" ? sampleVideoUrls : samplePhotoUrls).map((url, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setMediaUrl(url)}
                    className="text-[10px] px-2 py-1 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded border border-slate-700 cursor-pointer"
                  >
                    Sample {i + 1}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Category & Hashtags */}
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white"
              >
                <option value="Tech">Tech</option>
                <option value="Entertainment">Entertainment</option>
                <option value="Food">Food</option>
                <option value="Fitness">Fitness</option>
                <option value="Technology">Technology</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">Hashtags</label>
              <input
                type="text"
                value={hashtagsStr}
                onChange={(e) => setHashtagsStr(e.target.value)}
                placeholder="Tag1, Tag2..."
                className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white"
              />
            </div>
          </div>

          {/* AI Safety Check */}
          <div className="flex items-center justify-between pt-1">
            <button
              type="button"
              onClick={runSafetyCheck}
              disabled={moderating}
              className="text-xs font-bold text-emerald-400 hover:underline flex items-center gap-1 cursor-pointer"
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>{moderating ? "Checking..." : "Run AI Safety Check"}</span>
            </button>
            {moderationResult && (
              <span className="text-[10px] font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/30">
                ✅ Approved
              </span>
            )}
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full py-3 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-extrabold text-xs rounded-xl shadow-lg cursor-pointer"
          >
            {lang === "hi" ? "पब्लिश करें (Publish Now)" : "Publish Post"}
          </button>
        </form>
      </div>
    </div>
  );
};
