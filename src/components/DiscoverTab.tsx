import React, { useState } from "react";
import { 
  Compass, 
  Flame, 
  Sparkles, 
  Search, 
  UserPlus, 
  TrendingUp, 
  CheckCircle2, 
  ShieldCheck, 
  RefreshCw,
  Cpu,
  ArrowRight
} from "lucide-react";
import { Post, UserProfile } from "../types";

interface DiscoverTabProps {
  posts: Post[];
  lang: "hi" | "en";
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  setActiveTab: (tab: string) => void;
}

export const DiscoverTab: React.FC<DiscoverTabProps> = ({
  posts,
  lang,
  searchQuery,
  setSearchQuery,
  setActiveTab,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [aiRecommendation, setAiRecommendation] = useState<{
    recommendedCategories?: string[];
    curationTip?: string;
    viralHashtags?: string[];
  } | null>(null);
  const [loadingAi, setLoadingAi] = useState(false);

  const categories = ["All", "Tech", "Entertainment", "Food", "Fitness", "Technology"];

  const trendingHashtags = [
    { tag: "TechHindi", views: "4.2M Real Views", growth: "+45%" },
    { tag: "RealViewsMonetization", views: "3.8M Real Views", growth: "+80%" },
    { tag: "BollywoodFusion", views: "2.5M Real Views", growth: "+30%" },
    { tag: "ChefRanveerSecrets", views: "1.9M Real Views", growth: "+22%" },
    { tag: "VibeCraftCreators", views: "5.1M Real Views", growth: "+95%" },
  ];

  const featuredCreators = [
    {
      name: "Aarav Tech",
      username: "aarav_tech",
      avatar: "https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=150&auto=format&fit=crop&q=80",
      category: "Tech & AI",
      followers: "420K",
    },
    {
      name: "Ananya Dance Studio",
      username: "ananya_dance",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
      category: "Dance & Music",
      followers: "890K",
    },
    {
      name: "Chef Ranveer Kitchen",
      username: "chef_ranveer",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80",
      category: "Food & Recipes",
      followers: "1.2M",
    },
    {
      name: "Fitness Coach Rohan",
      username: "fit_rohan",
      avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&auto=format&fit=crop&q=80",
      category: "Fitness & Health",
      followers: "240K",
    },
  ];

  const fetchAiRecommendation = async () => {
    setLoadingAi(true);
    try {
      const res = await fetch("/api/gemini/recommend", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userInterests: ["Tech", "Dance", "Food"],
          preferredLanguage: lang === "hi" ? "Hindi" : "English",
        }),
      });
      const data = await res.json();
      setAiRecommendation(data);
    } catch (err) {
      console.error(err);
      setAiRecommendation({
        curationTip: lang === "hi" 
          ? "आपकी पसंद के अनुसार AI ने AI Tech और शॉर्ट कॉमेडी ट्रेंड्स चुने हैं!"
          : "Based on your watch pattern, AI recommends AI Tech and Comedy Shorts!",
        viralHashtags: ["#AIGadgets", "#VibeCraftDaily", "#ViralShorts2026", "#CreatorWallet"],
      });
    } finally {
      setLoadingAi(false);
    }
  };

  const filteredPosts = posts.filter((post) => {
    const matchesCategory = selectedCategory === "All" || post.category === selectedCategory;
    const matchesQuery =
      searchQuery === "" ||
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.caption.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.authorName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.hashtags.some((h) => h.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesQuery;
  });

  return (
    <div className="max-w-4xl mx-auto px-4 py-4 space-y-6">
      {/* Search Bar (Mobile & Expanded) */}
      <div className="relative">
        <Search className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder={
            lang === "hi"
              ? "सर्च करें: टेक, डांस, रेसिपी, या #ट्रेंडिंग..."
              : "Search videos, hashtags, or creators..."
          }
          className="w-full pl-12 pr-4 py-3 bg-slate-900 border border-slate-700 rounded-2xl text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
        />
      </div>

      {/* AI Personalized Recommendation Banner */}
      <div className="p-4 bg-gradient-to-r from-indigo-900/60 via-purple-900/60 to-slate-900 border border-indigo-500/40 rounded-2xl shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="p-2.5 rounded-xl bg-indigo-600/30 border border-indigo-500/40 text-indigo-400 shrink-0">
            <Sparkles className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <h3 className="font-bold text-sm text-white flex items-center gap-1.5">
              <span>{lang === "hi" ? "AI वीडियो क्यूरेशन इंजन" : "AI Video Curation Engine"}</span>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                Gemini 3.6
              </span>
            </h3>
            <p className="text-xs text-slate-300 mt-0.5">
              {aiRecommendation?.curationTip ||
                (lang === "hi"
                  ? "अपनी पसंद के अनुसार नया AI फ़ीड सुझाव पाने के लिए बटन दबाएं!"
                  : "Click to generate personalized AI recommendation feed & hashtags!")}
            </p>
            {aiRecommendation?.viralHashtags && (
              <div className="flex flex-wrap gap-1.5 mt-2">
                {aiRecommendation.viralHashtags.map((h, i) => (
                  <span key={i} className="text-[10px] px-2 py-0.5 bg-purple-500/20 text-purple-300 rounded-full font-semibold">
                    {h}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
        <button
          onClick={fetchAiRecommendation}
          disabled={loadingAi}
          className="px-4 py-2 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white text-xs font-semibold rounded-xl shadow-md shadow-indigo-600/20 flex items-center gap-1.5 transition-all cursor-pointer whitespace-nowrap shrink-0"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${loadingAi ? "animate-spin" : ""}`} />
          <span>{loadingAi ? "Analyzing..." : lang === "hi" ? "AI सुझाव लें" : "Get AI Suggestion"}</span>
        </button>
      </div>

      {/* Categories Chips */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
              selectedCategory === cat
                ? "bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-md shadow-indigo-600/20"
                : "bg-slate-900 border border-slate-800 text-slate-300 hover:bg-slate-800"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Trending Hashtags Section */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4">
        <h3 className="font-bold text-sm text-slate-100 flex items-center gap-2 mb-3">
          <Flame className="w-4 h-4 text-pink-500" />
          <span>{lang === "hi" ? "ट्रेंडिंग हैशटैग्स (रियल व्यूज़ द्वारा)" : "Trending Hashtags (Ranked by Real Views)"}</span>
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {trendingHashtags.map((item, idx) => (
            <div
              key={idx}
              onClick={() => setSearchQuery(item.tag)}
              className="p-3 bg-slate-950/60 hover:bg-slate-800/80 rounded-xl border border-slate-800 flex items-center justify-between cursor-pointer transition-colors"
            >
              <div>
                <span className="font-bold text-sm text-indigo-400">#{item.tag}</span>
                <div className="text-xs text-slate-400 mt-0.5">{item.views}</div>
              </div>
              <span className="text-xs font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20">
                {item.growth}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Top Creators Grid */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4">
        <h3 className="font-bold text-sm text-slate-100 flex items-center gap-2 mb-3">
          <TrendingUp className="w-4 h-4 text-indigo-400" />
          <span>{lang === "hi" ? "लोकप्रिय क्रिएटर" : "Top Verified Creators"}</span>
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {featuredCreators.map((creator, i) => (
            <div
              key={i}
              className="p-3 bg-slate-950/60 rounded-xl border border-slate-800 flex flex-col items-center text-center space-y-2"
            >
              <img
                src={creator.avatar}
                alt={creator.name}
                className="w-14 h-14 rounded-full object-cover ring-2 ring-indigo-500/40"
              />
              <div>
                <div className="font-bold text-xs text-slate-100 line-clamp-1">{creator.name}</div>
                <div className="text-[10px] text-slate-400">@{creator.username}</div>
                <div className="text-[10px] text-indigo-400 font-semibold mt-1">{creator.followers} followers</div>
              </div>
              <button
                onClick={() => alert(`Following @${creator.username}`)}
                className="w-full py-1 bg-indigo-600 hover:bg-indigo-500 text-white text-[11px] font-semibold rounded-lg transition-all cursor-pointer"
              >
                + Follow
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Filtered Content Grid Preview */}
      <div className="space-y-3">
        <h3 className="font-bold text-sm text-slate-100 flex items-center gap-2">
          <Compass className="w-4 h-4 text-purple-400" />
          <span>{lang === "hi" ? "वीडियो व पोस्ट खोज परिणाम" : "Discovered Posts & Videos"} ({filteredPosts.length})</span>
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {filteredPosts.map((post) => (
            <div
              key={post.id}
              onClick={() => setActiveTab(post.type === "video" ? "reels" : "posts")}
              className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden shadow-lg hover:border-slate-700 transition-all cursor-pointer group"
            >
              <div className="relative h-44 bg-slate-950 overflow-hidden">
                <img
                  src={post.thumbnailUrl || post.mediaUrl || "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe"}
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-2 left-2 px-2 py-0.5 bg-black/70 backdrop-blur-md text-emerald-400 text-[10px] font-bold rounded flex items-center gap-1">
                  <ShieldCheck className="w-3 h-3" /> {post.realViews.toLocaleString("en-IN")} Real
                </div>
              </div>
              <div className="p-3">
                <h4 className="font-bold text-xs text-slate-100 line-clamp-1">{post.title}</h4>
                <div className="flex items-center justify-between text-[11px] text-slate-400 mt-2">
                  <span>@{post.authorUsername}</span>
                  <span>❤️ {post.likesCount.toLocaleString("en-IN")}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
