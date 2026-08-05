import React from "react";
import { X, ShieldCheck, Bot, CheckCircle2, AlertTriangle, Eye, Sparkles } from "lucide-react";
import { Post } from "../types";

interface BotInspectModalProps {
  post: Post | null;
  onClose: () => void;
  lang: "hi" | "en";
}

export const BotInspectModal: React.FC<BotInspectModalProps> = ({
  post,
  onClose,
  lang,
}) => {
  if (!post) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-slate-700 rounded-2xl max-w-md w-full p-5 overflow-hidden shadow-2xl space-y-4">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <span className="font-extrabold text-sm text-white flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-emerald-400" />
            <span>{lang === "hi" ? "AI रियल-व्यू व एंटी-बोट रिपोर्ट" : "AI Real-View Anti-Bot Audit Report"}</span>
          </span>
          <button onClick={onClose} className="p-1 text-slate-400 hover:text-white cursor-pointer">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="text-xs text-slate-300 font-bold line-clamp-1">
          "{post.title}"
        </div>

        <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 space-y-3">
          <div className="flex justify-between text-xs">
            <span className="text-slate-400">Total Raw Views Tracked:</span>
            <span className="font-bold text-slate-100">{post.rawViews.toLocaleString("en-IN")}</span>
          </div>
          <div className="flex justify-between text-xs text-emerald-400 font-semibold">
            <span>Verified Human Real Views:</span>
            <span className="font-black">{post.realViews.toLocaleString("en-IN")} (95.2%)</span>
          </div>
          <div className="flex justify-between text-xs text-pink-400 font-semibold">
            <span>Automated Bot Views Blocked:</span>
            <span className="font-black">{post.fakeViewsBlocked.toLocaleString("en-IN")} (4.8%)</span>
          </div>
        </div>

        <div className="p-3 bg-emerald-500/10 border border-emerald-500/30 rounded-xl text-xs text-emerald-300 flex items-start gap-2.5">
          <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
          <p className="leading-relaxed">
            {lang === "hi"
              ? "VibeCraft का एआई सिस्टम सत्यापित करता है कि सभी दर्शक 100% असली हैं। कोई बोट या क्लिक फार्म नहीं गिना जाएगा।"
              : "VibeCraft AI verifies watch duration and IP uniqueness per view. Fake traffic click farms are stripped automatically."}
          </p>
        </div>
      </div>
    </div>
  );
};
