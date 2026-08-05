import React, { useState } from "react";
import { 
  Video, 
  PlusSquare, 
  Bell, 
  Wallet, 
  ShieldCheck, 
  Languages, 
  Search, 
  User, 
  SlidersHorizontal,
  Sparkles,
  CheckCircle2
} from "lucide-react";
import { UserProfile, NotificationItem } from "../types";

interface NavbarProps {
  user: UserProfile;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  lang: "hi" | "en";
  setLang: (lang: "hi" | "en") => void;
  openCreateModal: () => void;
  openOtpModal: () => void;
  isAdminView: boolean;
  setIsAdminView: (val: boolean) => void;
  notifications: NotificationItem[];
  setNotifications: React.Dispatch<React.SetStateAction<NotificationItem[]>>;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  user,
  activeTab,
  setActiveTab,
  lang,
  setLang,
  openCreateModal,
  openOtpModal,
  isAdminView,
  setIsAdminView,
  notifications,
  setNotifications,
  searchQuery,
  setSearchQuery,
}) => {
  const [showNotifications, setShowNotifications] = useState(false);
  const unreadCount = notifications.filter((n) => !n.isRead).length;

  const markAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
  };

  return (
    <header className="sticky top-0 z-40 bg-slate-900/95 backdrop-blur-md border-b border-slate-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <div 
          onClick={() => { setActiveTab("reels"); setIsAdminView(false); }}
          className="flex items-center gap-2.5 cursor-pointer group select-none shrink-0"
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 via-purple-600 to-pink-500 flex items-center justify-center shadow-lg shadow-indigo-500/20 group-hover:scale-105 transition-transform">
            <Video className="w-5 h-5 text-white" />
          </div>
          <div className="flex flex-col">
            <span className="font-extrabold text-xl tracking-tight bg-gradient-to-r from-white via-slate-100 to-indigo-200 bg-clip-text text-transparent">
              VibeCraft
            </span>
            <span className="text-[10px] font-semibold tracking-wider text-pink-400 uppercase -mt-1 flex items-center gap-1">
              <ShieldCheck className="w-2.5 h-2.5" /> Real Views Monetization
            </span>
          </div>
        </div>

        {/* Global Search Input */}
        <div className="hidden md:flex flex-1 max-w-md relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onFocus={() => {
              if (activeTab !== "discover") setActiveTab("discover");
            }}
            placeholder={
              lang === "hi"
                ? "वीडियो, क्रिएटर्स या #हैशटैग खोजें..."
                : "Search videos, creators or #trending..."
            }
            className="w-full pl-10 pr-4 py-2 bg-slate-800/80 border border-slate-700 rounded-full text-sm text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all"
          />
        </div>

        {/* Right Actions & Navigation */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Language Switcher */}
          <button
            onClick={() => setLang(lang === "hi" ? "en" : "hi")}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200 border border-slate-700 transition-all cursor-pointer"
            title="भाषा बदलें / Toggle Language"
          >
            <Languages className="w-3.5 h-3.5 text-indigo-400" />
            <span>{lang === "hi" ? "हिंदी" : "English"}</span>
          </button>

          {/* Create Post Button */}
          <button
            onClick={openCreateModal}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white text-xs font-semibold shadow-md shadow-indigo-600/20 transition-all cursor-pointer shrink-0"
          >
            <PlusSquare className="w-4 h-4" />
            <span className="hidden sm:inline">
              {lang === "hi" ? "बनाएं" : "Create"}
            </span>
          </button>

          {/* Wallet Balance Display */}
          <button
            onClick={() => { setActiveTab("wallet"); setIsAdminView(false); }}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-bold transition-all cursor-pointer ${
              activeTab === "wallet"
                ? "bg-emerald-500/20 border-emerald-500/50 text-emerald-300"
                : "bg-slate-800 border-slate-700 text-emerald-400 hover:border-emerald-500/40"
            }`}
          >
            <Wallet className="w-4 h-4 text-emerald-400" />
            <span>₹{user.walletBalance.toLocaleString("en-IN")}</span>
          </button>

          {/* Notifications Dropdown */}
          <div className="relative">
            <button
              onClick={() => setShowNotifications(!showNotifications)}
              className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 relative transition-all cursor-pointer"
            >
              <Bell className="w-4 h-4" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-pink-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center animate-pulse">
                  {unreadCount}
                </span>
              )}
            </button>

            {/* Notification Popover */}
            {showNotifications && (
              <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl z-50 overflow-hidden">
                <div className="p-3 bg-slate-800/80 border-b border-slate-700 flex items-center justify-between">
                  <span className="font-semibold text-sm text-slate-100 flex items-center gap-2">
                    <Bell className="w-4 h-4 text-indigo-400" />
                    {lang === "hi" ? "नोटिफिकेशन्स" : "Notifications"}
                  </span>
                  {unreadCount > 0 && (
                    <button
                      onClick={markAllRead}
                      className="text-[11px] font-medium text-indigo-400 hover:underline cursor-pointer"
                    >
                      {lang === "hi" ? "सभी पढ़े हुए मार्क करें" : "Mark all read"}
                    </button>
                  )}
                </div>
                <div className="max-h-80 overflow-y-auto divide-y divide-slate-800">
                  {notifications.map((n) => (
                    <div
                      key={n.id}
                      className={`p-3 text-xs flex gap-3 items-start transition-colors ${
                        n.isRead ? "bg-slate-900/50 text-slate-300" : "bg-indigo-950/30 text-white font-medium"
                      }`}
                    >
                      {n.actorAvatar ? (
                        <img
                          src={n.actorAvatar}
                          alt="avatar"
                          className="w-8 h-8 rounded-full object-cover shrink-0"
                        />
                      ) : (
                        <div className="w-8 h-8 rounded-full bg-indigo-600/30 flex items-center justify-center shrink-0 text-indigo-400">
                          <Sparkles className="w-4 h-4" />
                        </div>
                      )}
                      <div className="flex-1">
                        <div className="font-semibold text-slate-100 mb-0.5">{n.title}</div>
                        <div className="text-slate-300 text-[11px] leading-relaxed">{n.message}</div>
                        <div className="text-[10px] text-slate-400 mt-1">{n.timestamp}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Admin Panel Toggle */}
          <button
            onClick={() => {
              setIsAdminView(!isAdminView);
              if (!isAdminView) setActiveTab("admin");
              else setActiveTab("reels");
            }}
            className={`flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition-all cursor-pointer ${
              isAdminView
                ? "bg-purple-600 border-purple-400 text-white"
                : "bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700"
            }`}
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span className="hidden lg:inline">
              {isAdminView ? "Admin Exit" : "Admin Panel"}
            </span>
          </button>

          {/* User Profile Avatar */}
          <button
            onClick={() => { setActiveTab("profile"); setIsAdminView(false); }}
            className={`w-9 h-9 rounded-full p-0.5 transition-all cursor-pointer ${
              activeTab === "profile" ? "ring-2 ring-indigo-500" : "hover:ring-2 hover:ring-slate-600"
            }`}
          >
            <img
              src={user.avatar}
              alt={user.name}
              className="w-full h-full rounded-full object-cover"
            />
          </button>
        </div>
      </div>
    </header>
  );
};
