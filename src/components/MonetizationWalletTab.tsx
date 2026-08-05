import React, { useState } from "react";
import { 
  Wallet, 
  ShieldCheck, 
  ArrowUpRight, 
  Building2, 
  QrCode, 
  DollarSign, 
  TrendingUp, 
  Bot, 
  CheckCircle2, 
  History,
  AlertTriangle,
  Award,
  Sparkles,
  RefreshCw
} from "lucide-react";
import { UserProfile, WalletTransaction } from "../types";

interface MonetizationWalletTabProps {
  user: UserProfile;
  setUser: React.Dispatch<React.SetStateAction<UserProfile>>;
  transactions: WalletTransaction[];
  setTransactions: React.Dispatch<React.SetStateAction<WalletTransaction[]>>;
  lang: "hi" | "en";
}

export const MonetizationWalletTab: React.FC<MonetizationWalletTabProps> = ({
  user,
  setUser,
  transactions,
  setTransactions,
  lang,
}) => {
  const [withdrawAmount, setWithdrawAmount] = useState("");
  const [selectedMethod, setSelectedMethod] = useState<"BANK" | "UPI">("BANK");
  const [isProcessing, setIsProcessing] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");

  const handleWithdraw = (e: React.FormEvent) => {
    e.preventDefault();
    const amountNum = parseFloat(withdrawAmount);

    if (isNaN(amountNum) || amountNum < 1000) {
      alert(
        lang === "hi"
          ? "न्यूनतम निकासी राशि ₹1,000 है।"
          : "Minimum withdrawal threshold is ₹1,000."
      );
      return;
    }

    if (amountNum > user.walletBalance) {
      alert(
        lang === "hi"
          ? "अपर्याप्त वॉलेट संतुलन!"
          : "Insufficient wallet balance!"
      );
      return;
    }

    setIsProcessing(true);

    setTimeout(() => {
      // Deduct balance
      setUser((prev) => ({
        ...prev,
        walletBalance: prev.walletBalance - amountNum,
      }));

      // Add transaction log
      const newTx: WalletTransaction = {
        id: `tx_${Date.now()}`,
        type: "WITHDRAWAL",
        amount: amountNum,
        date: "Today",
        status: "COMPLETED",
        description:
          selectedMethod === "BANK"
            ? `Payout to ${user.bankAccount?.accountName} (HDFC Bank ending ${user.bankAccount?.accountNumber.slice(-4)})`
            : `Instant UPI Transfer to ${user.bankAccount?.upiId}`,
      };

      setTransactions((prev) => [newTx, ...prev]);
      setIsProcessing(false);
      setWithdrawAmount("");
      setSuccessMessage(
        lang === "hi"
          ? `सफलतापूर्वक ₹${amountNum.toLocaleString("en-IN")} आपके बैंक खाते में ट्रांसफर किए गए!`
          : `Successfully transferred ₹${amountNum.toLocaleString("en-IN")} to your bank account!`
      );

      setTimeout(() => setSuccessMessage(""), 5000);
    }, 1500);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-4 space-y-6">
      {/* Real Views & Monetization Policy Header */}
      <div className="p-5 bg-gradient-to-r from-emerald-950 via-slate-900 to-indigo-950 border border-emerald-500/40 rounded-2xl shadow-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400 shadow-lg shrink-0">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="font-extrabold text-lg text-white">
                {lang === "hi" ? "क्रिएटर वॉलेट व रियल व्यूज़ कमाई" : "Creator Wallet & Real-Views Engine"}
              </h2>
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-[10px] font-extrabold uppercase">
                100% Verified
              </span>
            </div>
            <p className="text-xs text-slate-300 mt-1 leading-relaxed max-w-2xl">
              {lang === "hi"
                ? "VibeCraft का विशेष AI सिस्टम फेक व्यूज़ व बोट्स को स्वचालित रूप से हटाता है, ताकि असली क्रिएटर्स को विज्ञापनों, क्रिएटर फंड और टिप्स से पूरी कमाई मिले।"
                : "VibeCraft AI automatically filters bot traffic & fake view farms. Real genuine views directly calculate your wallet earnings!"}
            </p>
          </div>
        </div>
      </div>

      {/* Metrics Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Wallet Balance Card */}
        <div className="p-4 bg-slate-900 border border-slate-800 rounded-2xl shadow-lg relative overflow-hidden">
          <div className="text-xs font-semibold text-slate-400 mb-1">
            {lang === "hi" ? "वर्तमान बैलेंस" : "Wallet Balance"}
          </div>
          <div className="text-2xl font-black text-emerald-400">
            ₹{user.walletBalance.toLocaleString("en-IN")}
          </div>
          <div className="text-[10px] text-emerald-500 font-semibold mt-2 flex items-center gap-1">
            <CheckCircle2 className="w-3 h-3" /> Ready for Instant Withdrawal
          </div>
        </div>

        {/* Total Real Views */}
        <div className="p-4 bg-slate-900 border border-slate-800 rounded-2xl shadow-lg">
          <div className="text-xs font-semibold text-slate-400 mb-1">
            {lang === "hi" ? "कुल रियल व्यूज़" : "Total Verified Real Views"}
          </div>
          <div className="text-2xl font-black text-slate-100">
            {(user.totalRealViews / 1000000).toFixed(2)}M
          </div>
          <div className="text-[10px] text-indigo-400 font-semibold mt-2 flex items-center gap-1">
            <Bot className="w-3 h-3" /> 62,500 Bot Views Filtered
          </div>
        </div>

        {/* Total Lifetime Earnings */}
        <div className="p-4 bg-slate-900 border border-slate-800 rounded-2xl shadow-lg">
          <div className="text-xs font-semibold text-slate-400 mb-1">
            {lang === "hi" ? "कुल जीवनकाल कमाई" : "Lifetime Creator Earnings"}
          </div>
          <div className="text-2xl font-black text-slate-100">
            ₹{user.totalEarnings.toLocaleString("en-IN")}
          </div>
          <div className="text-[10px] text-purple-400 font-semibold mt-2 flex items-center gap-1">
            <TrendingUp className="w-3 h-3" /> RPM: ₹20 / 1,000 Real Views
          </div>
        </div>

        {/* Creator Badge Status */}
        <div className="p-4 bg-slate-900 border border-slate-800 rounded-2xl shadow-lg">
          <div className="text-xs font-semibold text-slate-400 mb-1">
            {lang === "hi" ? "क्रिएटर टियर" : "Creator Badge Tier"}
          </div>
          <div className="text-2xl font-black text-amber-400 flex items-center gap-2">
            <Award className="w-6 h-6 text-amber-400" />
            <span>{user.creatorBadge}</span>
          </div>
          <div className="text-[10px] text-amber-300 font-semibold mt-2">
            Top 5% Revenue Share Qualified
          </div>
        </div>
      </div>

      {/* Main Action Section: Withdrawal Form & Earnings Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Payout Withdrawal Box */}
        <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-4">
          <h3 className="font-bold text-base text-slate-100 flex items-center gap-2">
            <Building2 className="w-5 h-5 text-indigo-400" />
            <span>{lang === "hi" ? "बैंक खाते में राशि निकालें" : "Withdraw Payout to Bank Account"}</span>
          </h3>

          {successMessage && (
            <div className="p-3 bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs font-bold rounded-xl flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>{successMessage}</span>
            </div>
          )}

          <form onSubmit={handleWithdraw} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                {lang === "hi" ? "निकासी राशि (INR ₹)" : "Withdrawal Amount (Min ₹1,000)"}
              </label>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 font-bold">
                  ₹
                </span>
                <input
                  type="number"
                  value={withdrawAmount}
                  onChange={(e) => setWithdrawAmount(e.target.value)}
                  placeholder="Enter amount (e.g. 10000)"
                  className="w-full pl-8 pr-4 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-sm font-bold text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>
            </div>

            {/* Payment Method Selector */}
            <div className="space-y-2">
              <label className="block text-xs font-semibold text-slate-300">
                {lang === "hi" ? "भुगतान विधि चुनें" : "Select Payment Destination"}
              </label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedMethod("BANK")}
                  className={`p-3 rounded-xl border flex items-center gap-3 transition-all cursor-pointer ${
                    selectedMethod === "BANK"
                      ? "bg-indigo-950/60 border-indigo-500 text-white"
                      : "bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700"
                  }`}
                >
                  <Building2 className="w-5 h-5 text-indigo-400" />
                  <div className="text-left">
                    <div className="text-xs font-bold">HDFC Bank</div>
                    <div className="text-[10px] opacity-70">A/C ending in 1234</div>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setSelectedMethod("UPI")}
                  className={`p-3 rounded-xl border flex items-center gap-3 transition-all cursor-pointer ${
                    selectedMethod === "UPI"
                      ? "bg-indigo-950/60 border-indigo-500 text-white"
                      : "bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700"
                  }`}
                >
                  <QrCode className="w-5 h-5 text-purple-400" />
                  <div className="text-left">
                    <div className="text-xs font-bold">UPI Transfer</div>
                    <div className="text-[10px] opacity-70">rajsharma@upi</div>
                  </div>
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={isProcessing}
              className="w-full py-3 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold text-sm rounded-xl shadow-lg shadow-emerald-600/20 flex items-center justify-center gap-2 transition-all cursor-pointer"
            >
              {isProcessing ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>Processing Transfer...</span>
                </>
              ) : (
                <>
                  <ArrowUpRight className="w-4 h-4" />
                  <span>
                    {lang === "hi" ? "बैंक में भेजें (Withdraw Now)" : "Withdraw to Bank Account"}
                  </span>
                </>
              )}
            </button>
          </form>
        </div>

        {/* Real-View Anti-Bot Safeguard Box */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-3">
          <h3 className="font-bold text-sm text-slate-100 flex items-center gap-2">
            <Bot className="w-4 h-4 text-pink-400" />
            <span>{lang === "hi" ? "फेक व्यूज़ सुरक्षा" : "AI Anti-Bot View Protection"}</span>
          </h3>

          <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 space-y-2 text-xs">
            <div className="flex justify-between text-slate-300">
              <span>Total Raw Views Received:</span>
              <span className="font-bold text-slate-100">1,342,500</span>
            </div>
            <div className="flex justify-between text-emerald-400 font-semibold">
              <span>Genuine Verified Views:</span>
              <span>1,280,000 (95.3%)</span>
            </div>
            <div className="flex justify-between text-pink-400 font-semibold">
              <span>Bot / Click Farm Filtered:</span>
              <span>62,500 (4.7%)</span>
            </div>
          </div>

          <p className="text-[11px] text-slate-400 leading-relaxed">
            {lang === "hi"
              ? "हमारा ऑटोमेटेड एल्गोरिदम हर व्यू का वॉच टाइम और IP चेक करता है। किसी भी बोट की वजह से आपका अकाउंट सस्पेंड नहीं होगा।"
              : "Our automated system verifies exact watch time per IP address to ensure valid payouts."}
          </p>
        </div>
      </div>

      {/* Transaction History Log */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-4">
        <h3 className="font-bold text-base text-slate-100 flex items-center gap-2">
          <History className="w-5 h-5 text-indigo-400" />
          <span>{lang === "hi" ? "कमाई व ट्रांसफर इतिहास" : "Earnings & Transaction History"}</span>
        </h3>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="bg-slate-950 text-slate-400 uppercase text-[10px] tracking-wider border-b border-slate-800">
              <tr>
                <th className="p-3">Type</th>
                <th className="p-3">Description</th>
                <th className="p-3">Date</th>
                <th className="p-3">Amount</th>
                <th className="p-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {transactions.map((tx) => (
                <tr key={tx.id} className="hover:bg-slate-800/40 transition-colors">
                  <td className="p-3 font-semibold text-slate-200">{tx.type}</td>
                  <td className="p-3 text-slate-300">{tx.description}</td>
                  <td className="p-3 text-slate-400 whitespace-nowrap">{tx.date}</td>
                  <td className={`p-3 font-bold ${
                    tx.type === "WITHDRAWAL" ? "text-pink-400" : "text-emerald-400"
                  }`}>
                    {tx.type === "WITHDRAWAL" ? "-" : "+"}₹{tx.amount.toLocaleString("en-IN")}
                  </td>
                  <td className="p-3">
                    <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 font-bold border border-emerald-500/20 text-[10px]">
                      {tx.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
