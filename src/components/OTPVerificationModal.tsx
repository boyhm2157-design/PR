import React, { useState } from "react";
import { X, Lock, Smartphone, ShieldCheck, CheckCircle2, Sparkles, RefreshCw } from "lucide-react";
import { UserProfile } from "../types";

interface OTPVerificationModalProps {
  isOpen: boolean;
  onClose: () => void;
  user: UserProfile;
  lang: "hi" | "en";
}

export const OTPVerificationModal: React.FC<OTPVerificationModalProps> = ({
  isOpen,
  onClose,
  user,
  lang,
}) => {
  const [otp, setOtp] = useState(["2", "0", "2", "6", "8", "5"]);
  const [isVerifying, setIsVerifying] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  if (!isOpen) return null;

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    setIsVerifying(true);
    setTimeout(() => {
      setIsVerifying(false);
      setIsSuccess(true);
      setTimeout(() => {
        setIsSuccess(false);
        onClose();
      }, 2000);
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-slate-700 rounded-2xl max-w-sm w-full p-5 overflow-hidden shadow-2xl space-y-4 text-center">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <span className="font-extrabold text-xs text-white flex items-center gap-1.5">
            <Lock className="w-4 h-4 text-indigo-400" />
            <span>{lang === "hi" ? "2-फैक्टर OTP सुरक्षा सत्यापन" : "2FA OTP Security Verification"}</span>
          </span>
          <button onClick={onClose} className="p-1 text-slate-400 hover:text-white cursor-pointer">
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="w-12 h-12 rounded-full bg-indigo-600/20 border border-indigo-500/40 text-indigo-400 mx-auto flex items-center justify-center">
          <Smartphone className="w-6 h-6 animate-bounce" />
        </div>

        <div>
          <h3 className="font-bold text-sm text-white">
            {lang === "hi" ? "मोबाइल पर भेजा गया OTP कोड दर्ज करें" : "Enter 6-Digit Verification OTP"}
          </h3>
          <p className="text-xs text-slate-400 mt-1">
            Sent to <span className="text-indigo-300 font-semibold">{user.phone}</span>
          </p>
        </div>

        {isSuccess ? (
          <div className="p-4 bg-emerald-500/20 border border-emerald-500/40 rounded-xl text-emerald-300 text-xs font-bold space-y-1">
            <CheckCircle2 className="w-6 h-6 mx-auto text-emerald-400" />
            <div>{lang === "hi" ? "OTP सफलतापूर्वक सत्यापित हुआ!" : "OTP Successfully Verified!"}</div>
            <div className="text-[10px] text-emerald-400">Security Shield Activated</div>
          </div>
        ) : (
          <form onSubmit={handleVerify} className="space-y-4">
            <div className="flex justify-center gap-2">
              {otp.map((digit, idx) => (
                <input
                  key={idx}
                  type="text"
                  maxLength={1}
                  value={digit}
                  onChange={(e) => {
                    const newOtp = [...otp];
                    newOtp[idx] = e.target.value;
                    setOtp(newOtp);
                  }}
                  className="w-10 h-10 bg-slate-950 border border-slate-800 rounded-xl text-center text-sm font-black text-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              ))}
            </div>

            <button
              type="submit"
              disabled={isVerifying}
              className="w-full py-2.5 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold text-xs rounded-xl shadow-lg flex items-center justify-center gap-2 cursor-pointer"
            >
              {isVerifying ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>Verifying...</span>
                </>
              ) : (
                <span>{lang === "hi" ? "सत्यापित करें (Verify OTP)" : "Verify OTP Code"}</span>
              )}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
