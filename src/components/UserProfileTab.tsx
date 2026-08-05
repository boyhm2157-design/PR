import React, { useState } from "react";
import { 
  User, 
  CheckCircle2, 
  ShieldCheck, 
  Wallet, 
  Film, 
  LayoutGrid, 
  Bookmark, 
  Edit3, 
  Lock, 
  Smartphone, 
  Mail, 
  Building2,
  Award,
  TrendingUp,
  Eye,
  Heart,
  MessageCircle,
  DollarSign,
  BarChart2,
  Calendar
} from "lucide-react";
import { 
  ResponsiveContainer, 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  Tooltip, 
  CartesianGrid, 
  Legend 
} from "recharts";
import { UserProfile, Post } from "../types";

interface UserProfileTabProps {
  user: UserProfile;
  setUser: React.Dispatch<React.SetStateAction<UserProfile>>;
  posts: Post[];
  lang: "hi" | "en";
  openOtpModal: () => void;
  setActiveTab: (tab: string) => void;
}

const analyticsData7d = [
  { date: "Mon", realViews: 14500, rawViews: 15200, likes: 2300, comments: 410, earnings: 290 },
  { date: "Tue", realViews: 18200, rawViews: 19100, likes: 3100, comments: 520, earnings: 364 },
  { date: "Wed", realViews: 24000, rawViews: 25400, likes: 4500, comments: 830, earnings: 480 },
  { date: "Thu", realViews: 21500, rawViews: 22800, likes: 3800, comments: 640, earnings: 430 },
  { date: "Fri", realViews: 32000, rawViews: 33900, likes: 5900, comments: 1100, earnings: 640 },
  { date: "Sat", realViews: 45000, rawViews: 47200, likes: 8200, comments: 1650, earnings: 900 },
  { date: "Sun", realViews: 52000, rawViews: 54800, likes: 9600, comments: 1980, earnings: 1040 },
];

const analyticsData30d = [
  { date: "W1", realViews: 98000, rawViews: 103000, likes: 16400, comments: 3200, earnings: 1960 },
  { date: "W2", realViews: 135000, rawViews: 142000, likes: 22800, comments: 4500, earnings: 2700 },
  { date: "W3", realViews: 172000, rawViews: 181000, likes: 31000, comments: 6100, earnings: 3440 },
  { date: "W4", realViews: 210000, rawViews: 221000, likes: 38500, comments: 7900, earnings: 4200 },
];

const analyticsData6m = [
  { date: "Jan", realViews: 350000, rawViews: 368000, likes: 58000, comments: 12100, earnings: 7000 },
  { date: "Feb", realViews: 480000, rawViews: 504000, likes: 81000, comments: 16800, earnings: 9600 },
  { date: "Mar", realViews: 620000, rawViews: 651000, likes: 105000, comments: 22000, earnings: 12400 },
  { date: "Apr", realViews: 790000, rawViews: 830000, likes: 132000, comments: 28400, earnings: 15800 },
  { date: "May", realViews: 950000, rawViews: 998000, likes: 165000, comments: 34000, earnings: 19000 },
  { date: "Jun", realViews: 1200000, rawViews: 1260000, likes: 210000, comments: 42500, earnings: 24000 },
];

export const UserProfileTab: React.FC<UserProfileTabProps> = ({
  user,
  setUser,
  posts,
  lang,
  openOtpModal,
  setActiveTab,
}) => {
  const [activeProfileTab, setActiveProfileTab] = useState<"reels" | "posts" | "saved" | "analytics">("analytics");
  const [timeRange, setTimeRange] = useState<"7d" | "30d" | "6m">("7d");
  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState(user.name);
  const [editBio, setEditBio] = useState(user.bio);

  const myPosts = posts.filter((p) => p.userId === user.id || p.userId === "user_me");
  const myReels = myPosts.filter((p) => p.type === "video");
  const savedPosts = posts.filter((p) => p.isSaved);

  const currentAnalyticsData = 
    timeRange === "7d" ? analyticsData7d : timeRange === "30d" ? analyticsData30d : analyticsData6m;

  const totalViews = currentAnalyticsData.reduce((acc, curr) => acc + curr.realViews, 0);
  const totalLikes = currentAnalyticsData.reduce((acc, curr) => acc + curr.likes, 0);
  const totalComments = currentAnalyticsData.reduce((acc, curr) => acc + curr.comments, 0);
  const totalEarnedPeriod = currentAnalyticsData.reduce((acc, curr) => acc + curr.earnings, 0);

  const saveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    setUser((prev) => ({
      ...prev,
      name: editName,
      bio: editBio,
    }));
    setIsEditing(false);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-4 space-y-6">
      {/* Profile Header Card */}
      <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl shadow-xl space-y-5">
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5">
          {/* Avatar */}
          <div className="relative">
            <img
              src={user.avatar}
              alt={user.name}
              className="w-24 h-24 rounded-full object-cover ring-4 ring-indigo-500/40 shadow-xl"
            />
            <span className="absolute bottom-1 right-1 p-1 bg-emerald-500 rounded-full text-white border-2 border-slate-900" title="OTP Security Active">
              <ShieldCheck className="w-4 h-4" />
            </span>
          </div>

          {/* User Bio & Details */}
          <div className="flex-1 text-center sm:text-left space-y-2">
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
              <h1 className="text-xl font-extrabold text-white">{user.name}</h1>
              {user.isVerified && (
                <CheckCircle2 className="w-5 h-5 text-indigo-400 fill-indigo-400" />
              )}
              <span className="px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30 text-xs font-bold flex items-center gap-1">
                <Award className="w-3.5 h-3.5" /> {user.creatorBadge} Creator
              </span>
            </div>

            <div className="text-xs text-indigo-400 font-semibold">@{user.username}</div>

            {isEditing ? (
              <form onSubmit={saveProfile} className="space-y-3 pt-2">
                <input
                  type="text"
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  className="w-full px-3 py-1.5 bg-slate-950 border border-slate-800 rounded-lg text-xs text-white"
                  placeholder="Full Name"
                />
                <textarea
                  value={editBio}
                  onChange={(e) => setEditBio(e.target.value)}
                  className="w-full px-3 py-1.5 bg-slate-950 border border-slate-800 rounded-lg text-xs text-white"
                  rows={2}
                  placeholder="Bio"
                />
                <div className="flex gap-2">
                  <button type="submit" className="px-3 py-1 bg-indigo-600 text-white text-xs font-bold rounded-lg cursor-pointer">
                    Save Profile
                  </button>
                  <button type="button" onClick={() => setIsEditing(false)} className="px-3 py-1 bg-slate-800 text-slate-300 text-xs rounded-lg cursor-pointer">
                    Cancel
                  </button>
                </div>
              </form>
            ) : (
              <p className="text-xs text-slate-300 leading-relaxed">{user.bio}</p>
            )}

            {/* Quick Action Buttons */}
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3 pt-2">
              <button
                onClick={() => setIsEditing(!isEditing)}
                className="px-3.5 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold rounded-xl border border-slate-700 flex items-center gap-1.5 transition-all cursor-pointer"
              >
                <Edit3 className="w-3.5 h-3.5" />
                <span>{lang === "hi" ? "प्रोफाइल एडिट करें" : "Edit Profile"}</span>
              </button>

              <button
                onClick={openOtpModal}
                className="px-3.5 py-1.5 bg-emerald-950/60 hover:bg-emerald-900/60 text-emerald-300 text-xs font-bold rounded-xl border border-emerald-500/40 flex items-center gap-1.5 transition-all cursor-pointer"
              >
                <Lock className="w-3.5 h-3.5" />
                <span>{lang === "hi" ? "OTP सुरक्षा (OTP Verified)" : "OTP Security Status"}</span>
              </button>

              <button
                onClick={() => setActiveTab("wallet")}
                className="px-3.5 py-1.5 bg-gradient-to-r from-emerald-600 to-teal-600 text-white text-xs font-bold rounded-xl shadow-md flex items-center gap-1.5 transition-all cursor-pointer"
              >
                <Wallet className="w-3.5 h-3.5" />
                <span>₹{user.walletBalance.toLocaleString("en-IN")} Wallet</span>
              </button>
            </div>
          </div>
        </div>

        {/* User Stats Counter Bar */}
        <div className="grid grid-cols-3 gap-3 p-4 bg-slate-950 rounded-xl border border-slate-800 text-center">
          <div>
            <div className="text-lg font-black text-white">{user.followersCount.toLocaleString("en-IN")}</div>
            <div className="text-[10px] text-slate-400 font-semibold uppercase">{lang === "hi" ? "फॉलोअर्स" : "Followers"}</div>
          </div>
          <div className="border-x border-slate-800">
            <div className="text-lg font-black text-indigo-400">{(user.totalRealViews / 1000000).toFixed(2)}M</div>
            <div className="text-[10px] text-slate-400 font-semibold uppercase">{lang === "hi" ? "रियल व्यूज़" : "Real Views"}</div>
          </div>
          <div>
            <div className="text-lg font-black text-emerald-400">₹{user.totalEarnings.toLocaleString("en-IN")}</div>
            <div className="text-[10px] text-slate-400 font-semibold uppercase">{lang === "hi" ? "कुल कमाई" : "Total Earned"}</div>
          </div>
        </div>
      </div>

      {/* Content Tabs (Analytics | Reels | Posts | Saved) */}
      <div className="space-y-4">
        <div className="flex justify-around border-b border-slate-800 pb-2 overflow-x-auto">
          <button
            onClick={() => setActiveProfileTab("analytics")}
            className={`flex items-center gap-1.5 text-xs font-bold pb-2 transition-all cursor-pointer whitespace-nowrap ${
              activeProfileTab === "analytics" ? "text-indigo-400 border-b-2 border-indigo-500" : "text-slate-400"
            }`}
          >
            <TrendingUp className="w-4 h-4 text-emerald-400" />
            <span>{lang === "hi" ? "एनालिटिक्स" : "Analytics & Performance"}</span>
          </button>
          <button
            onClick={() => setActiveProfileTab("reels")}
            className={`flex items-center gap-1.5 text-xs font-bold pb-2 transition-all cursor-pointer whitespace-nowrap ${
              activeProfileTab === "reels" ? "text-indigo-400 border-b-2 border-indigo-500" : "text-slate-400"
            }`}
          >
            <Film className="w-4 h-4" />
            <span>{lang === "hi" ? "मेरी रील्स" : "My Reels"} ({myReels.length})</span>
          </button>
          <button
            onClick={() => setActiveProfileTab("posts")}
            className={`flex items-center gap-1.5 text-xs font-bold pb-2 transition-all cursor-pointer whitespace-nowrap ${
              activeProfileTab === "posts" ? "text-indigo-400 border-b-2 border-indigo-500" : "text-slate-400"
            }`}
          >
            <LayoutGrid className="w-4 h-4" />
            <span>{lang === "hi" ? "मेरी पोस्ट्स" : "All Posts"} ({myPosts.length})</span>
          </button>
          <button
            onClick={() => setActiveProfileTab("saved")}
            className={`flex items-center gap-1.5 text-xs font-bold pb-2 transition-all cursor-pointer whitespace-nowrap ${
              activeProfileTab === "saved" ? "text-indigo-400 border-b-2 border-indigo-500" : "text-slate-400"
            }`}
          >
            <Bookmark className="w-4 h-4" />
            <span>{lang === "hi" ? "सेव की गई" : "Saved"} ({savedPosts.length})</span>
          </button>
        </div>

        {/* 1. Creator Performance Analytics View */}
        {activeProfileTab === "analytics" && (
          <div className="space-y-6">
            {/* Analytics Header & Time-range Selector */}
            <div className="p-4 bg-slate-900 border border-slate-800 rounded-2xl shadow-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <BarChart2 className="w-5 h-5 text-indigo-400" />
                <h2 className="font-extrabold text-sm text-white">
                  {lang === "hi" ? "क्रिएटर परफॉरमेंस एनालिटिक्स" : "Creator Performance Overview"}
                </h2>
              </div>

              <div className="flex items-center gap-1.5 bg-slate-950 p-1 rounded-xl border border-slate-800">
                <button
                  onClick={() => setTimeRange("7d")}
                  className={`px-3 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    timeRange === "7d"
                      ? "bg-indigo-600 text-white shadow-sm"
                      : "text-slate-400 hover:text-slate-200"
                  }`}
                >
                  7 Days
                </button>
                <button
                  onClick={() => setTimeRange("30d")}
                  className={`px-3 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    timeRange === "30d"
                      ? "bg-indigo-600 text-white shadow-sm"
                      : "text-slate-400 hover:text-slate-200"
                  }`}
                >
                  30 Days
                </button>
                <button
                  onClick={() => setTimeRange("6m")}
                  className={`px-3 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    timeRange === "6m"
                      ? "bg-indigo-600 text-white shadow-sm"
                      : "text-slate-400 hover:text-slate-200"
                  }`}
                >
                  6 Months
                </button>
              </div>
            </div>

            {/* Quick Period Summary Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-4 bg-slate-900 border border-slate-800 rounded-2xl shadow-lg space-y-1">
                <div className="flex items-center justify-between text-xs text-slate-400 font-semibold">
                  <span className="flex items-center gap-1.5">
                    <Eye className="w-3.5 h-3.5 text-indigo-400" /> Real Views
                  </span>
                  <span className="text-emerald-400 text-[10px] font-extrabold bg-emerald-500/10 px-1.5 py-0.5 rounded border border-emerald-500/20">
                    +18.4%
                  </span>
                </div>
                <div className="text-xl font-black text-white">
                  {totalViews.toLocaleString("en-IN")}
                </div>
                <div className="text-[10px] text-slate-500">Verified bot-filtered traffic</div>
              </div>

              <div className="p-4 bg-slate-900 border border-slate-800 rounded-2xl shadow-lg space-y-1">
                <div className="flex items-center justify-between text-xs text-slate-400 font-semibold">
                  <span className="flex items-center gap-1.5">
                    <Heart className="w-3.5 h-3.5 text-rose-400" /> Total Likes
                  </span>
                  <span className="text-emerald-400 text-[10px] font-extrabold bg-emerald-500/10 px-1.5 py-0.5 rounded border border-emerald-500/20">
                    +12.8%
                  </span>
                </div>
                <div className="text-xl font-black text-white">
                  {totalLikes.toLocaleString("en-IN")}
                </div>
                <div className="text-[10px] text-slate-500">{totalComments.toLocaleString("en-IN")} comments received</div>
              </div>

              <div className="p-4 bg-slate-900 border border-slate-800 rounded-2xl shadow-lg space-y-1">
                <div className="flex items-center justify-between text-xs text-slate-400 font-semibold">
                  <span className="flex items-center gap-1.5">
                    <DollarSign className="w-3.5 h-3.5 text-emerald-400" /> Revenue Earned
                  </span>
                  <span className="text-emerald-400 text-[10px] font-extrabold bg-emerald-500/10 px-1.5 py-0.5 rounded border border-emerald-500/20">
                    +24.2%
                  </span>
                </div>
                <div className="text-xl font-black text-emerald-400">
                  ₹{totalEarnedPeriod.toLocaleString("en-IN")}
                </div>
                <div className="text-[10px] text-slate-500">Estimated ad share & live tips</div>
              </div>
            </div>

            {/* Line Chart 1: Real Views vs Raw Views Over Time */}
            <div className="p-5 bg-slate-900 border border-slate-800 rounded-2xl shadow-xl space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-bold text-sm text-white flex items-center gap-2">
                    <Eye className="w-4 h-4 text-indigo-400" />
                    <span>{lang === "hi" ? "व्यूज़ ट्रेंड्स (Real vs Raw Views)" : "Views Over Time"}</span>
                  </h3>
                  <p className="text-[11px] text-slate-400">Comparing total raw traffic vs verified human real views</p>
                </div>
              </div>

              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={currentAnalyticsData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                    <XAxis dataKey="date" stroke="#64748b" fontSize={11} tickLine={false} />
                    <YAxis stroke="#64748b" fontSize={11} tickLine={false} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#0f172a",
                        borderColor: "#334155",
                        borderRadius: "12px",
                        color: "#f8fafc",
                        fontSize: "12px",
                      }}
                    />
                    <Legend wrapperStyle={{ fontSize: "11px", paddingTop: "10px" }} />
                    <Line
                      type="monotone"
                      dataKey="realViews"
                      name="Verified Real Views"
                      stroke="#6366f1"
                      strokeWidth={3}
                      dot={{ r: 4, fill: "#6366f1" }}
                      activeDot={{ r: 6 }}
                    />
                    <Line
                      type="monotone"
                      dataKey="rawViews"
                      name="Raw Total Traffic"
                      stroke="#ec4899"
                      strokeWidth={2}
                      strokeDasharray="4 4"
                      dot={false}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Line Chart 2: Engagement Trends (Likes & Comments) */}
            <div className="p-5 bg-slate-900 border border-slate-800 rounded-2xl shadow-xl space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-bold text-sm text-white flex items-center gap-2">
                    <Heart className="w-4 h-4 text-rose-400" />
                    <span>{lang === "hi" ? "एंगेजमेंट ट्रेंड्स (Likes & Comments)" : "Engagement Over Time"}</span>
                  </h3>
                  <p className="text-[11px] text-slate-400">Audience interactions and conversation activity</p>
                </div>
              </div>

              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={currentAnalyticsData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                    <XAxis dataKey="date" stroke="#64748b" fontSize={11} tickLine={false} />
                    <YAxis stroke="#64748b" fontSize={11} tickLine={false} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#0f172a",
                        borderColor: "#334155",
                        borderRadius: "12px",
                        color: "#f8fafc",
                        fontSize: "12px",
                      }}
                    />
                    <Legend wrapperStyle={{ fontSize: "11px", paddingTop: "10px" }} />
                    <Line
                      type="monotone"
                      dataKey="likes"
                      name="Likes"
                      stroke="#f43f5e"
                      strokeWidth={2.5}
                      dot={{ r: 4, fill: "#f43f5e" }}
                    />
                    <Line
                      type="monotone"
                      dataKey="comments"
                      name="Comments"
                      stroke="#06b6d4"
                      strokeWidth={2.5}
                      dot={{ r: 4, fill: "#06b6d4" }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Line Chart 3: Earnings Over Time */}
            <div className="p-5 bg-slate-900 border border-slate-800 rounded-2xl shadow-xl space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-bold text-sm text-white flex items-center gap-2">
                    <DollarSign className="w-4 h-4 text-emerald-400" />
                    <span>{lang === "hi" ? "कमाई की समय-रेखा (Creator Revenue INR ₹)" : "Earnings Over Time"}</span>
                  </h3>
                  <p className="text-[11px] text-slate-400">Daily/weekly ad revenue distribution and viewer tips</p>
                </div>
              </div>

              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={currentAnalyticsData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                    <XAxis dataKey="date" stroke="#64748b" fontSize={11} tickLine={false} />
                    <YAxis stroke="#64748b" fontSize={11} tickLine={false} unit="₹" />
                    <Tooltip
                      formatter={(val: number) => [`₹${val.toLocaleString("en-IN")}`, "Earnings"]}
                      contentStyle={{
                        backgroundColor: "#0f172a",
                        borderColor: "#334155",
                        borderRadius: "12px",
                        color: "#f8fafc",
                        fontSize: "12px",
                      }}
                    />
                    <Legend wrapperStyle={{ fontSize: "11px", paddingTop: "10px" }} />
                    <Line
                      type="monotone"
                      dataKey="earnings"
                      name="Creator Revenue (₹)"
                      stroke="#10b981"
                      strokeWidth={3}
                      dot={{ r: 4, fill: "#10b981" }}
                      activeDot={{ r: 6 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        )}

        {/* Media Grid Display for Reels/Posts/Saved */}
        {activeProfileTab !== "analytics" && (
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {(activeProfileTab === "reels" ? myReels : activeProfileTab === "posts" ? myPosts : savedPosts).map((p) => (
              <div key={p.id} className="relative h-48 bg-slate-900 rounded-xl overflow-hidden border border-slate-800 group">
                <img
                  src={p.thumbnailUrl || p.mediaUrl || "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe"}
                  alt={p.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity p-3 flex flex-col justify-end text-white">
                  <span className="font-bold text-xs line-clamp-1">{p.title}</span>
                  <div className="text-[10px] text-emerald-400 flex items-center gap-1 mt-1">
                    <ShieldCheck className="w-3 h-3" /> {p.realViews.toLocaleString("en-IN")} Real Views
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

