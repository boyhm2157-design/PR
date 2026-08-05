import React, { useState, useRef } from "react";
import { 
  Radio, 
  Users, 
  Gift, 
  Send, 
  Video, 
  Mic, 
  MicOff, 
  VideoOff, 
  Sparkles, 
  Heart, 
  CheckCircle2, 
  Eye, 
  Volume2, 
  VolumeX,
  Play
} from "lucide-react";
import { LiveStream, UserProfile } from "../types";

interface LiveStreamTabProps {
  liveStreams: LiveStream[];
  setLiveStreams: React.Dispatch<React.SetStateAction<LiveStream[]>>;
  currentUser: UserProfile;
  setCurrentUser: React.Dispatch<React.SetStateAction<UserProfile>>;
  lang: "hi" | "en";
}

export const LiveStreamTab: React.FC<LiveStreamTabProps> = ({
  liveStreams,
  setLiveStreams,
  currentUser,
  setCurrentUser,
  lang,
}) => {
  const [activeStreamId, setActiveStreamId] = useState<string>(liveStreams[0]?.id || "live_1");
  const [chatInput, setChatInput] = useState("");
  const [isBroadcasting, setIsBroadcasting] = useState(false);
  const [broadcastTitle, setBroadcastTitle] = useState("");
  const [broadcastCategory, setBroadcastCategory] = useState("Tech");
  const [hasMic, setHasMic] = useState(true);
  const [hasCam, setHasCam] = useState(true);
  const [viewerHearts, setViewerHearts] = useState<number[]>([]);

  const webcamRef = useRef<HTMLVideoElement | null>(null);
  const activeStream = liveStreams.find((s) => s.id === activeStreamId) || liveStreams[0];

  const handleSendChat = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim() || !activeStream) return;

    const newMsg = {
      id: `lc_${Date.now()}`,
      user: currentUser.name,
      text: chatInput,
    };

    setLiveStreams((prev) =>
      prev.map((s) => {
        if (s.id === activeStream.id) {
          return {
            ...s,
            chatMessages: [...s.chatMessages, newMsg],
          };
        }
        return s;
      })
    );

    setChatInput("");
  };

  const sendGiftToHost = (giftName: string, amount: number) => {
    if (currentUser.walletBalance < amount) {
      alert(
        lang === "hi"
          ? `अपर्याप्त वॉलेट बैलेंस! यह गिफ्ट भेजने के लिए ₹${amount} चाहिए।`
          : `Insufficient balance! You need ₹${amount} in your wallet.`
      );
      return;
    }

    // Deduct from current user wallet balance
    setCurrentUser((prev) => ({
      ...prev,
      walletBalance: prev.walletBalance - amount,
    }));

    // Add to stream gift total and chat notification
    setLiveStreams((prev) =>
      prev.map((s) => {
        if (s.id === activeStream.id) {
          return {
            ...s,
            giftTotal: s.giftTotal + amount,
            chatMessages: [
              ...s.chatMessages,
              {
                id: `gift_${Date.now()}`,
                user: currentUser.name,
                text: `Sent ${giftName} gift worth ₹${amount}! 🎁`,
                isGift: true,
                giftName,
              },
            ],
          };
        }
        return s;
      })
    );

    // Trigger flying heart animation
    setViewerHearts((prev) => [...prev, Date.now()]);
  };

  const startMyBroadcast = async () => {
    if (!broadcastTitle.trim()) {
      alert(lang === "hi" ? "कृपया लाइव स्ट्रीम का शीर्षक दर्ज करें" : "Please enter a broadcast title");
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
      if (webcamRef.current) {
        webcamRef.current.srcObject = stream;
      }
      setIsBroadcasting(true);
    } catch (err) {
      console.warn("Camera permissions not granted, proceeding with simulation stream:", err);
      setIsBroadcasting(true);
    }
  };

  const stopMyBroadcast = () => {
    if (webcamRef.current && webcamRef.current.srcObject) {
      const stream = webcamRef.current.srcObject as MediaStream;
      stream.getTracks().forEach((track) => track.stop());
    }
    setIsBroadcasting(false);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-4 space-y-6">
      {/* Top Banner & Go Live Toggle */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-4 bg-slate-900 border border-slate-800 rounded-2xl shadow-xl">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-red-500/20 border border-red-500/40 flex items-center justify-center text-red-500 shadow-lg">
            <Radio className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <h2 className="font-bold text-base text-slate-100 flex items-center gap-2">
              <span>{lang === "hi" ? "लाइव स्ट्रीमिंग हब" : "Live Streaming Hub"}</span>
              <span className="px-2 py-0.5 rounded-full bg-red-500 text-white text-[10px] font-extrabold uppercase animate-pulse">
                Live
              </span>
            </h2>
            <p className="text-xs text-slate-400">
              {lang === "hi"
                ? "क्रिएटर्स को लाइव देखें, रियल-टाइम चैट करें और गिफ्ट्स भेजें!"
                : "Watch live creators, send real-time gifts, or start your own stream!"}
            </p>
          </div>
        </div>

        <button
          onClick={() => setIsBroadcasting(!isBroadcasting)}
          className="px-4 py-2 bg-gradient-to-r from-red-600 to-pink-600 hover:from-red-500 hover:to-pink-500 text-white text-xs font-bold rounded-xl shadow-lg shadow-red-600/20 flex items-center gap-2 transition-all cursor-pointer whitespace-nowrap"
        >
          <Radio className="w-4 h-4" />
          <span>{isBroadcasting ? (lang === "hi" ? "लाइव बंद करें" : "Stop Broadcast") : (lang === "hi" ? "गो लाइव (Go LIVE)" : "Go LIVE Now")}</span>
        </button>
      </div>

      {/* Broadcast Modal / Streamer Setup */}
      {isBroadcasting && (
        <div className="p-4 bg-slate-900 border-2 border-red-500/50 rounded-2xl space-y-4 shadow-2xl">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h3 className="font-bold text-sm text-red-400 flex items-center gap-2">
              <Radio className="w-4 h-4 animate-ping" />
              <span>{lang === "hi" ? "आपकी लाइव स्ट्रीम चालू है!" : "Broadcasting Live to VibeCraft Viewers!"}</span>
            </h3>
            <span className="text-xs text-emerald-400 font-bold flex items-center gap-1">
              <Users className="w-4 h-4" /> 1,420 Viewers
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="md:col-span-2 relative h-72 bg-black rounded-xl overflow-hidden border border-slate-800 flex items-center justify-center">
              <video ref={webcamRef} autoPlay muted playsInline className="w-full h-full object-cover" />
              <div className="absolute top-3 left-3 px-3 py-1 bg-red-600 text-white text-xs font-bold rounded-full flex items-center gap-1">
                🔴 LIVE • 00:04:12
              </div>
              <div className="absolute bottom-3 left-3 right-3 flex justify-center gap-3">
                <button onClick={() => setHasMic(!hasMic)} className="p-2.5 rounded-full bg-slate-900/80 text-white border border-slate-700">
                  {hasMic ? <Mic className="w-4 h-4" /> : <MicOff className="w-4 h-4 text-red-400" />}
                </button>
                <button onClick={() => setHasCam(!hasCam)} className="p-2.5 rounded-full bg-slate-900/80 text-white border border-slate-700">
                  {hasCam ? <Video className="w-4 h-4" /> : <VideoOff className="w-4 h-4 text-red-400" />}
                </button>
                <button onClick={stopMyBroadcast} className="px-4 py-2 bg-red-600 text-white font-bold text-xs rounded-full">
                  End Stream
                </button>
              </div>
            </div>

            <div className="space-y-3 bg-slate-950 p-3 rounded-xl border border-slate-800 text-xs">
              <label className="block font-bold text-slate-200">Stream Title</label>
              <input
                type="text"
                value={broadcastTitle}
                onChange={(e) => setBroadcastTitle(e.target.value)}
                placeholder="e.g. Q&A and Tech Talk Live!"
                className="w-full px-3 py-2 bg-slate-900 border border-slate-800 rounded-lg text-slate-100"
              />
              <label className="block font-bold text-slate-200">Category</label>
              <select
                value={broadcastCategory}
                onChange={(e) => setBroadcastCategory(e.target.value)}
                className="w-full px-3 py-2 bg-slate-900 border border-slate-800 rounded-lg text-slate-100"
              >
                <option value="Tech">Tech</option>
                <option value="Dance">Dance</option>
                <option value="Gaming">Gaming</option>
                <option value="Music">Music</option>
              </select>
            </div>
          </div>
        </div>
      )}

      {/* Main Stream Viewer Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Stream Video Player & Live Controls */}
        <div className="lg:col-span-2 space-y-4">
          <div className="relative w-full h-[400px] sm:h-[480px] bg-black rounded-2xl overflow-hidden shadow-2xl border border-slate-800 group">
            <video
              src={activeStream.streamUrl}
              poster={activeStream.thumbnailUrl}
              controls
              autoPlay
              muted
              loop
              className="w-full h-full object-cover"
            />

            {/* Live Indicator Overlay */}
            <div className="absolute top-4 left-4 z-10 flex items-center gap-2">
              <span className="px-3 py-1 bg-red-600 text-white text-xs font-extrabold rounded-full flex items-center gap-1.5 shadow-lg">
                <span className="w-2 h-2 bg-white rounded-full animate-ping" />
                LIVE
              </span>
              <span className="px-3 py-1 bg-slate-900/80 backdrop-blur-md text-slate-200 text-xs font-semibold rounded-full border border-slate-700 flex items-center gap-1">
                <Users className="w-3.5 h-3.5 text-indigo-400" />
                {activeStream.viewerCount.toLocaleString("en-IN")} Viewers
              </span>
            </div>

            {/* Host Details Overlay */}
            <div className="absolute bottom-4 left-4 right-4 z-10 p-3 bg-gradient-to-t from-black via-black/80 to-transparent rounded-xl flex items-center justify-between text-white">
              <div className="flex items-center gap-3">
                <img
                  src={activeStream.hostAvatar}
                  alt={activeStream.hostName}
                  className="w-10 h-10 rounded-full object-cover ring-2 ring-red-500"
                />
                <div>
                  <div className="font-bold text-sm flex items-center gap-1">
                    {activeStream.hostName}
                    {activeStream.isVerified && (
                      <CheckCircle2 className="w-4 h-4 text-indigo-400 fill-indigo-400" />
                    )}
                  </div>
                  <div className="text-xs text-slate-300">{activeStream.title}</div>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Gift Sending Bar */}
          <div className="p-4 bg-slate-900 border border-slate-800 rounded-2xl flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-slate-300 flex items-center gap-1.5">
              <Gift className="w-4 h-4 text-amber-400" />
              {lang === "hi" ? "होस्ट को सपोर्ट करें:" : "Send Creator Gift:"}
            </span>
            <div className="flex items-center gap-2">
              <button
                onClick={() => sendGiftToHost("Red Rose 🌹", 50)}
                className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 border border-rose-500/40 rounded-xl text-xs font-bold text-rose-300 transition-all cursor-pointer flex items-center gap-1"
              >
                🌹 Rose ₹50
              </button>
              <button
                onClick={() => sendGiftToHost("Crown 👑", 500)}
                className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 border border-amber-500/40 rounded-xl text-xs font-bold text-amber-300 transition-all cursor-pointer flex items-center gap-1"
              >
                👑 Crown ₹500
              </button>
              <button
                onClick={() => sendGiftToHost("Super Star ⭐", 1000)}
                className="px-3 py-1.5 bg-gradient-to-r from-amber-500 to-yellow-400 text-slate-950 text-xs font-extrabold rounded-xl shadow-md transition-all cursor-pointer flex items-center gap-1"
              >
                ⭐ Star ₹1000
              </button>
            </div>
          </div>
        </div>

        {/* Live Chat Drawer Column */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl flex flex-col h-[520px] shadow-xl overflow-hidden">
          <div className="p-3.5 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
            <span className="font-bold text-xs text-slate-100 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-pink-400" />
              {lang === "hi" ? "लाइव चैट व गिफ्ट्स" : "Live Chat Stream"}
            </span>
            <span className="text-[11px] text-amber-400 font-bold">
              🎁 ₹{activeStream.giftTotal.toLocaleString("en-IN")} Gifts
            </span>
          </div>

          <div className="flex-1 p-3 overflow-y-auto space-y-2.5">
            {activeStream.chatMessages.map((msg) => (
              <div
                key={msg.id}
                className={`p-2 rounded-xl text-xs ${
                  msg.isGift
                    ? "bg-amber-500/20 border border-amber-500/40 text-amber-200 font-bold"
                    : "bg-slate-950/60 text-slate-200 border border-slate-800/80"
                }`}
              >
                <span className="font-bold text-indigo-400 mr-1.5">{msg.user}:</span>
                <span>{msg.text}</span>
              </div>
            ))}
          </div>

          {/* Chat Form */}
          <form
            onSubmit={handleSendChat}
            className="p-3 bg-slate-950 border-t border-slate-800 flex items-center gap-2"
          >
            <input
              type="text"
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              placeholder={lang === "hi" ? "लाइव मैसेज भेजें..." : "Type live comment..."}
              className="flex-1 bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-100 focus:outline-none focus:ring-1 focus:ring-red-500"
            />
            <button
              type="submit"
              disabled={!chatInput.trim()}
              className="p-2 bg-red-600 hover:bg-red-500 disabled:opacity-40 text-white rounded-xl cursor-pointer"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
