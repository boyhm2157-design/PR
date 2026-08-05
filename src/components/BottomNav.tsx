import React from "react";
import { 
  Film, 
  LayoutGrid, 
  Compass, 
  MessageSquare, 
  Radio, 
  Wallet, 
  ShieldCheck, 
  User 
} from "lucide-react";

interface BottomNavProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  lang: "hi" | "en";
  unreadMessagesCount: number;
}

export const BottomNav: React.FC<BottomNavProps> = ({
  activeTab,
  setActiveTab,
  lang,
  unreadMessagesCount,
}) => {
  const tabs = [
    {
      id: "reels",
      labelHi: "रील्स",
      labelEn: "Shorts",
      icon: Film,
      color: "text-pink-500",
    },
    {
      id: "posts",
      labelHi: "पोस्ट्स",
      labelEn: "Posts",
      icon: LayoutGrid,
      color: "text-indigo-400",
    },
    {
      id: "discover",
      labelHi: "ट्रेंडिंग",
      labelEn: "Trending",
      icon: Compass,
      color: "text-purple-400",
    },
    {
      id: "messages",
      labelHi: "चैट्स",
      labelEn: "Messages",
      icon: MessageSquare,
      color: "text-blue-400",
      badge: unreadMessagesCount > 0 ? unreadMessagesCount : undefined,
    },
    {
      id: "live",
      labelHi: "लाइव",
      labelEn: "Live",
      icon: Radio,
      color: "text-red-500",
      pulse: true,
    },
    {
      id: "wallet",
      labelHi: "कमाई",
      labelEn: "Wallet",
      icon: Wallet,
      color: "text-emerald-400",
    },
    {
      id: "profile",
      labelHi: "प्रोफाइल",
      labelEn: "Profile",
      icon: User,
      color: "text-amber-400",
    },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 bg-slate-950/95 backdrop-blur-md border-t border-slate-800 py-1.5 px-2">
      <div className="max-w-3xl mx-auto flex items-center justify-around">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex flex-col items-center justify-center py-1 px-2 rounded-xl transition-all cursor-pointer relative ${
                isActive
                  ? "text-white font-bold bg-slate-800/80 scale-105"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              <div className="relative">
                <Icon
                  className={`w-5 h-5 transition-transform ${
                    isActive ? `${tab.color} scale-110` : ""
                  }`}
                />
                {tab.badge && (
                  <span className="absolute -top-1 -right-2 px-1 min-w-[16px] h-4 bg-indigo-600 text-white text-[9px] font-extrabold rounded-full flex items-center justify-center">
                    {tab.badge}
                  </span>
                )}
                {tab.pulse && (
                  <span className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-red-500 rounded-full animate-ping" />
                )}
              </div>
              <span className="text-[10px] mt-0.5 tracking-tight">
                {lang === "hi" ? tab.labelHi : tab.labelEn}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
