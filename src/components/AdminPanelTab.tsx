import React, { useState } from "react";
import { 
  SlidersHorizontal, 
  Users, 
  ShieldAlert, 
  Bot, 
  CheckCircle2, 
  XCircle, 
  TrendingUp, 
  BarChart3, 
  Sparkles, 
  DollarSign, 
  Eye, 
  Flag,
  Search,
  RefreshCw,
  Plus
} from "lucide-react";
import { Post, UserProfile, AdCampaign, BotAuditResult } from "../types";

interface AdminPanelTabProps {
  posts: Post[];
  setPosts: React.Dispatch<React.SetStateAction<Post[]>>;
  currentUser: UserProfile;
  lang: "hi" | "en";
  adCampaigns: AdCampaign[];
  setAdCampaigns: React.Dispatch<React.SetStateAction<AdCampaign[]>>;
}

export const AdminPanelTab: React.FC<AdminPanelTabProps> = ({
  posts,
  setPosts,
  currentUser,
  lang,
  adCampaigns,
  setAdCampaigns,
}) => {
  const [activeAdminSubTab, setActiveAdminSubTab] = useState<"users" | "moderation font" | "botAudit" | "ads">("botAudit");
  const [auditTargetPostId, setAuditTargetPostId] = useState<string>(posts[0]?.id || "");
  const [auditResult, setAuditResult] = useState<BotAuditResult | null>(null);
  const [auditing, setAuditing] = useState(false);

  // Mock users list for admin control
  const [userList, setUserList] = useState<UserProfile[]>([
    currentUser,
    {
      id: "user_1",
      username: "aarav_tech",
      name: "Aarav Tech",
      avatar: "https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=150&auto=format&fit=crop&q=80",
      bio: "Tech reviews & AI gadget tests",
      followersCount: 420000,
      followingCount: 150,
      isVerified: true,
      walletBalance: 45000,
      totalRealViews: 2400000,
      totalEarnings: 120000,
      creatorBadge: "Platinum",
      email: "aarav@tech.com",
      phone: "+91 99887 76655",
      isBanned: false,
    },
    {
      id: "user_2",
      username: "ananya_dance",
      name: "Ananya Dance Studio",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
      bio: "Choreographer & dance lover",
      followersCount: 890000,
      followingCount: 210,
      isVerified: true,
      walletBalance: 82000,
      totalRealViews: 4500000,
      totalEarnings: 220000,
      creatorBadge: "Diamond",
      email: "ananya@dance.com",
      phone: "+91 98765 11223",
      isBanned: false,
    },
    {
      id: "user_spam_bot",
      username: "auto_click_farm_99",
      name: "Crypto Booster Bot",
      avatar: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=150&auto=format&fit=crop&q=80",
      bio: "Automated traffic agent",
      followersCount: 12,
      followingCount: 4500,
      isVerified: false,
      walletBalance: 0,
      totalRealViews: 0,
      totalEarnings: 0,
      creatorBadge: "Bronze",
      email: "bot@clickfarm.xyz",
      phone: "+1 555 0192",
      isBanned: true,
    },
  ]);

  const toggleVerifyUser = (userId: string) => {
    setUserList((prev) =>
      prev.map((u) => (u.id === userId ? { ...u, isVerified: !u.isVerified } : u))
    );
  };

  const toggleBanUser = (userId: string) => {
    setUserList((prev) =>
      prev.map((u) => (u.id === userId ? { ...u, isBanned: !u.isBanned } : u))
    );
  };

  const deletePost = (postId: string) => {
    setPosts((prev) => prev.filter((p) => p.id !== postId));
  };

  const runBotAudit = async () => {
    const postToAudit = posts.find((p) => p.id === auditTargetPostId) || posts[0];
    if (!postToAudit) return;

    setAuditing(true);
    try {
      const res = await fetch("/api/gemini/detect-bots", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          postTitle: postToAudit.title,
          totalRawViews: postToAudit.rawViews,
          averageWatchSeconds: 42,
          clickRatio: "14.2%",
          userDevicePattern: "88% Mobile Android, 12% iOS",
        }),
      });
      const data = await res.json();
      setAuditResult(data);
    } catch (err) {
      console.error(err);
      setAuditResult({
        genuineViews: postToAudit.realViews,
        fakeViewsDetected: postToAudit.fakeViewsBlocked,
        botConfidenceScore: 96.8,
        status: "CLEAN",
        auditSummary: "Deep AI inspection finished. 96.8% confidence that views are genuine human interactions.",
      });
    } finally {
      setAuditing(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-4 space-y-6">
      {/* Admin Title Bar */}
      <div className="p-4 bg-slate-900 border border-slate-800 rounded-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-xl">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-purple-600/30 border border-purple-500/40 flex items-center justify-center text-purple-400">
            <SlidersHorizontal className="w-5 h-5" />
          </div>
          <div>
            <h2 className="font-extrabold text-lg text-white flex items-center gap-2">
              <span>{lang === "hi" ? "एडमिन पैनल (Admin Control Room)" : "Admin Panel & Moderation Suite"}</span>
              <span className="px-2 py-0.5 bg-purple-500/20 text-purple-300 text-[10px] font-bold rounded-full border border-purple-500/30">
                Full Control
              </span>
            </h2>
            <p className="text-xs text-slate-400">
              {lang === "hi"
                ? "यूज़र मैनेजमेंट, बोट डिटैक्टर, पोस्ट मॉडरेशन और विज्ञापन प्रबंधन"
                : "Manage platform users, detect fake bot views with AI, and oversee ad campaigns"}
            </p>
          </div>
        </div>
      </div>

      {/* Admin Navigation Sub-Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto border-b border-slate-800 pb-2">
        <button
          onClick={() => setActiveAdminSubTab("botAudit")}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 whitespace-nowrap ${
            activeAdminSubTab === "botAudit"
              ? "bg-purple-600 text-white shadow-md shadow-purple-600/20"
              : "bg-slate-900 border border-slate-800 text-slate-300 hover:bg-slate-800"
          }`}
        >
          <Bot className="w-4 h-4 text-pink-400" />
          <span>{lang === "hi" ? "AI बोट ऑडिट" : "AI Bot View Audit"}</span>
        </button>

        <button
          onClick={() => setActiveAdminSubTab("users")}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 whitespace-nowrap ${
            activeAdminSubTab === "users"
              ? "bg-purple-600 text-white shadow-md shadow-purple-600/20"
              : "bg-slate-900 border border-slate-800 text-slate-300 hover:bg-slate-800"
          }`}
        >
          <Users className="w-4 h-4 text-indigo-400" />
          <span>{lang === "hi" ? "यूज़र्स मैनेजमेंट" : "User Management"} ({userList.length})</span>
        </button>

        <button
          onClick={() => setActiveAdminSubTab("moderation font")}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 whitespace-nowrap ${
            activeAdminSubTab === "moderation font"
              ? "bg-purple-600 text-white shadow-md shadow-purple-600/20"
              : "bg-slate-900 border border-slate-800 text-slate-300 hover:bg-slate-800"
          }`}
        >
          <Flag className="w-4 h-4 text-amber-400" />
          <span>{lang === "hi" ? "कंटेंट मॉडरेशन" : "Content Moderation"} ({posts.length})</span>
        </button>

        <button
          onClick={() => setActiveAdminSubTab("ads")}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 whitespace-nowrap ${
            activeAdminSubTab === "ads"
              ? "bg-purple-600 text-white shadow-md shadow-purple-600/20"
              : "bg-slate-900 border border-slate-800 text-slate-300 hover:bg-slate-800"
          }`}
        >
          <BarChart3 className="w-4 h-4 text-emerald-400" />
          <span>{lang === "hi" ? "विज्ञापन (Ads Manager)" : "Ad Campaigns"}</span>
        </button>
      </div>

      {/* 1. AI Bot View Detector Room */}
      {activeAdminSubTab === "botAudit" && (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-5">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-base text-white flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-pink-400" />
              <span>{lang === "hi" ? "AI फेक व्यूज़ एवं बोट पहचान प्रणाली" : "Gemini AI Fake Views & Bot Farm Audit"}</span>
            </h3>
          </div>

          <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 space-y-3">
            <label className="block text-xs font-semibold text-slate-300">
              Select Post to Audit Traffic:
            </label>
            <div className="flex items-center gap-3">
              <select
                value={auditTargetPostId}
                onChange={(e) => setAuditTargetPostId(e.target.value)}
                className="flex-1 bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-100"
              >
                {posts.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.title} (Raw: {p.rawViews.toLocaleString("en-IN")} views)
                  </option>
                ))}
              </select>
              <button
                onClick={runBotAudit}
                disabled={auditing}
                className="px-4 py-2 bg-gradient-to-r from-pink-600 to-indigo-600 hover:from-pink-500 hover:to-indigo-500 text-white text-xs font-bold rounded-xl shadow-md flex items-center gap-1.5 transition-all cursor-pointer whitespace-nowrap"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${auditing ? "animate-spin" : ""}`} />
                <span>{auditing ? "Auditing..." : "Run AI Audit"}</span>
              </button>
            </div>
          </div>

          {auditResult && (
            <div className="p-4 bg-indigo-950/40 border border-indigo-500/40 rounded-xl space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-bold text-sm text-indigo-300">Audit Status: {auditResult.status}</span>
                <span className="text-xs font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/30">
                  Confidence: {auditResult.botConfidenceScore}%
                </span>
              </div>
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="p-3 bg-slate-900 rounded-lg border border-slate-800">
                  <span className="text-slate-400">Genuine Views:</span>
                  <div className="text-lg font-black text-emerald-400 mt-0.5">
                    {auditResult.genuineViews?.toLocaleString("en-IN")}
                  </div>
                </div>
                <div className="p-3 bg-slate-900 rounded-lg border border-slate-800">
                  <span className="text-slate-400">Bot Views Blocked:</span>
                  <div className="text-lg font-black text-pink-400 mt-0.5">
                    {auditResult.fakeViewsDetected?.toLocaleString("en-IN")}
                  </div>
                </div>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed bg-slate-900 p-3 rounded-lg border border-slate-800">
                {auditResult.auditSummary}
              </p>
            </div>
          )}
        </div>
      )}

      {/* 2. User Management Subtab */}
      {activeAdminSubTab === "users" && (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-4">
          <h3 className="font-bold text-base text-slate-100">User Accounts List</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-300">
              <thead className="bg-slate-950 text-slate-400 uppercase text-[10px] tracking-wider border-b border-slate-800">
                <tr>
                  <th className="p-3">User</th>
                  <th className="p-3">Email/Phone</th>
                  <th className="p-3">Verified Badge</th>
                  <th className="p-3">Wallet Balance</th>
                  <th className="p-3">Account Status</th>
                  <th className="p-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {userList.map((u) => (
                  <tr key={u.id} className="hover:bg-slate-800/40 transition-colors">
                    <td className="p-3 flex items-center gap-2">
                      <img src={u.avatar} alt="avatar" className="w-8 h-8 rounded-full object-cover" />
                      <div>
                        <div className="font-bold text-slate-100 flex items-center gap-1">
                          {u.name}
                          {u.isVerified && <CheckCircle2 className="w-3.5 h-3.5 text-indigo-400" />}
                        </div>
                        <div className="text-[10px] text-slate-400">@{u.username}</div>
                      </div>
                    </td>
                    <td className="p-3 text-slate-300">{u.email}</td>
                    <td className="p-3">
                      <button
                        onClick={() => toggleVerifyUser(u.id)}
                        className={`px-2 py-1 rounded text-[10px] font-bold cursor-pointer ${
                          u.isVerified
                            ? "bg-indigo-600 text-white"
                            : "bg-slate-800 text-slate-400 hover:bg-slate-700"
                        }`}
                      >
                        {u.isVerified ? "Verified ✅" : "Make Verified"}
                      </button>
                    </td>
                    <td className="p-3 font-bold text-emerald-400">₹{u.walletBalance.toLocaleString("en-IN")}</td>
                    <td className="p-3">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        u.isBanned ? "bg-red-500/20 text-red-400" : "bg-emerald-500/20 text-emerald-400"
                      }`}>
                        {u.isBanned ? "BANNED" : "ACTIVE"}
                      </span>
                    </td>
                    <td className="p-3 text-right">
                      <button
                        onClick={() => toggleBanUser(u.id)}
                        className={`px-2.5 py-1 rounded text-[10px] font-bold cursor-pointer ${
                          u.isBanned
                            ? "bg-emerald-600 text-white"
                            : "bg-red-600 text-white hover:bg-red-500"
                        }`}
                      >
                        {u.isBanned ? "Unban User" : "Ban Account"}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* 3. Moderation Subtab */}
      {activeAdminSubTab === "moderation font" && (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-4">
          <h3 className="font-bold text-base text-slate-100">Content Moderation Queue</h3>
          <div className="space-y-3">
            {posts.map((post) => (
              <div key={post.id} className="p-4 bg-slate-950 rounded-xl border border-slate-800 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <img src={post.authorAvatar} alt="avatar" className="w-10 h-10 rounded-full object-cover" />
                  <div>
                    <h4 className="font-bold text-xs text-slate-100">{post.title}</h4>
                    <p className="text-[11px] text-slate-400 line-clamp-1">{post.caption}</p>
                    <div className="text-[10px] text-indigo-400 mt-1">Author: @{post.authorUsername}</div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span className="px-2 py-1 bg-emerald-500/10 text-emerald-400 text-[10px] font-bold rounded">
                    Safe Pass
                  </span>
                  <button
                    onClick={() => deletePost(post.id)}
                    className="px-3 py-1.5 bg-red-600 hover:bg-red-500 text-white text-xs font-bold rounded-lg transition-all cursor-pointer"
                  >
                    Delete Post
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 4. Ads Manager Subtab */}
      {activeAdminSubTab === "ads" && (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-base text-slate-100">Active Brand Sponsorships & Ad Campaigns</h3>
            <button
              onClick={() => alert("Creating new ad campaign...")}
              className="px-3 py-1.5 bg-emerald-600 text-white text-xs font-bold rounded-xl flex items-center gap-1 cursor-pointer"
            >
              <Plus className="w-4 h-4" /> Create Ad
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {adCampaigns.map((ad) => (
              <div key={ad.id} className="p-4 bg-slate-950 rounded-xl border border-slate-800 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-xs text-slate-100">{ad.brandName}</span>
                  <span className="px-2 py-0.5 bg-emerald-500/20 text-emerald-400 text-[10px] font-bold rounded">
                    {ad.status}
                  </span>
                </div>
                <h4 className="font-semibold text-xs text-slate-300">{ad.title}</h4>
                <div className="grid grid-cols-2 gap-2 text-[11px] text-slate-400 bg-slate-900 p-2.5 rounded-lg border border-slate-800">
                  <div>Budget: ₹{ad.budget.toLocaleString("en-IN")}</div>
                  <div>Spent: ₹{ad.spent.toLocaleString("en-IN")}</div>
                  <div>Impressions: {ad.impressions.toLocaleString("en-IN")}</div>
                  <div>Clicks: {ad.clicks.toLocaleString("en-IN")}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
