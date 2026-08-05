import React from "react";
import { X, Gift, Sparkles, Wallet, CheckCircle2 } from "lucide-react";
import { Post, UserProfile } from "../types";

interface SendGiftModalProps {
  post: Post | null;
  onClose: () => void;
  currentUser: UserProfile;
  setCurrentUser: React.Dispatch<React.SetStateAction<UserProfile>>;
  lang: "hi" | "en";
}

export const SendGiftModal: React.FC<SendGiftModalProps> = ({
  post,
  onClose,
  currentUser,
  setCurrentUser,
  lang,
}) => {
  if (!post) return null;

  const gifts = [
    { name: "Red Rose 🌹", price: 50, icon: "🌹" },
    { name: "Fire Emoji 🔥", price: 100, icon: "🔥" },
    { name: "Super Star ⭐", price: 250, icon: "⭐" },
    { name: "Golden Crown 👑", price: 500, icon: "👑" },
    { name: "Diamond Trophy 💎", price: 1000, icon: "💎" },
  ];

  const handleSendGift = (gift: { name: string; price: number }) => {
    if (currentUser.walletBalance < gift.price) {
      alert(
        lang === "hi"
          ? `अपर्याप्त बैलेंस! ₹${gift.price} चाहिए। वर्तमान बैलेंस: ₹${currentUser.walletBalance}`
          : `Insufficient balance! You need ₹${gift.price}. Current: ₹${currentUser.walletBalance}`
      );
      return;
    }

    setCurrentUser((prev) => ({
      ...prev,
      walletBalance: prev.walletBalance - gift.price,
    }));

    alert(
      lang === "hi"
        ? `आपने @${post.authorUsername} को ${gift.name} (₹${gift.price}) भेजा!`
        : `Sent ${gift.name} (₹${gift.price}) to @${post.authorUsername}!`
    );

    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-slate-700 rounded-2xl max-w-sm w-full p-5 overflow-hidden shadow-2xl space-y-4">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <span className="font-extrabold text-sm text-white flex items-center gap-2">
            <Gift className="w-5 h-5 text-amber-400" />
            <span>{lang === "hi" ? "क्रिएटर को टिप/गिफ्ट भेजें" : "Send Creator Tip & Gift"}</span>
          </span>
          <button onClick={onClose} className="p-1 text-slate-400 hover:text-white cursor-pointer">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="text-xs text-slate-300">
          Sending gift to <span className="font-bold text-indigo-400">@{post.authorUsername}</span>
        </div>

        <div className="p-2.5 bg-slate-950 rounded-xl border border-slate-800 flex items-center justify-between text-xs">
          <span className="text-slate-400">Your Wallet Balance:</span>
          <span className="font-extrabold text-emerald-400">
            ₹{currentUser.walletBalance.toLocaleString("en-IN")}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {gifts.map((g, idx) => (
            <button
              key={idx}
              onClick={() => handleSendGift(g)}
              className="p-3 bg-slate-950 hover:bg-slate-800 border border-slate-800 hover:border-amber-500/50 rounded-xl flex flex-col items-center gap-1 transition-all cursor-pointer group"
            >
              <span className="text-2xl group-hover:scale-125 transition-transform">{g.icon}</span>
              <span className="font-bold text-xs text-slate-200">{g.name}</span>
              <span className="text-[11px] text-amber-400 font-extrabold">₹{g.price}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
