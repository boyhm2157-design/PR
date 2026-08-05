import React, { useState } from "react";
import { 
  Send, 
  Image as ImageIcon, 
  CheckCircle2, 
  Search, 
  MessageSquare, 
  User, 
  Sparkles,
  Phone,
  Video
} from "lucide-react";
import { ChatThread, UserProfile } from "../types";

interface DirectMessagesTabProps {
  chatThreads: ChatThread[];
  setChatThreads: React.Dispatch<React.SetStateAction<ChatThread[]>>;
  currentUser: UserProfile;
  lang: "hi" | "en";
}

export const DirectMessagesTab: React.FC<DirectMessagesTabProps> = ({
  chatThreads,
  setChatThreads,
  currentUser,
  lang,
}) => {
  const [selectedThreadId, setSelectedThreadId] = useState<string>(
    chatThreads[0]?.id || "thread_1"
  );
  const [inputText, setInputText] = useState("");

  const activeThread = chatThreads.find((t) => t.id === selectedThreadId) || chatThreads[0];

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim() || !activeThread) return;

    const newMessage = {
      id: `m_${Date.now()}`,
      senderId: currentUser.id,
      senderName: currentUser.name,
      senderAvatar: currentUser.avatar,
      text: inputText,
      timestamp: "Just now",
      isMine: true,
    };

    setChatThreads((prev) =>
      prev.map((thread) => {
        if (thread.id === activeThread.id) {
          return {
            ...thread,
            lastMessage: inputText,
            lastTimestamp: "Just now",
            messages: [...thread.messages, newMessage],
          };
        }
        return thread;
      })
    );

    const sentText = inputText;
    setInputText("");

    // Simulate response after 1.5 seconds
    setTimeout(() => {
      const replyMessage = {
        id: `reply_${Date.now()}`,
        senderId: activeThread.participantId,
        senderName: activeThread.participantName,
        senderAvatar: activeThread.participantAvatar,
        text: `Hey Raj! Got your message: "${sentText.substring(0, 20)}..." Thanks for connecting on VibeCraft! 🚀`,
        timestamp: "Just now",
        isMine: false,
      };

      setChatThreads((prev) =>
        prev.map((thread) => {
          if (thread.id === activeThread.id) {
            return {
              ...thread,
              lastMessage: replyMessage.text,
              lastTimestamp: "Just now",
              messages: [...thread.messages, replyMessage],
            };
          }
          return thread;
        })
      );
    }, 1500);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-4">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl grid grid-cols-1 md:grid-cols-3 h-[calc(100vh-10rem)] min-h-[500px]">
        {/* Left Column: Thread List */}
        <div className="border-r border-slate-800 flex flex-col bg-slate-950/60">
          <div className="p-4 border-b border-slate-800">
            <h2 className="font-bold text-base text-slate-100 flex items-center gap-2">
              <MessageSquare className="w-5 h-5 text-indigo-400" />
              <span>{lang === "hi" ? "डायरेक्ट मैसेज" : "Direct Messages"}</span>
            </h2>
          </div>

          <div className="p-3 border-b border-slate-800/80">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder={lang === "hi" ? "चैट्स खोजें..." : "Search chats..."}
                className="w-full pl-9 pr-3 py-1.5 bg-slate-900 border border-slate-800 rounded-xl text-xs text-slate-200 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-indigo-500"
              />
            </div>
          </div>

          <div className="flex-1 overflow-y-auto divide-y divide-slate-800/50">
            {chatThreads.map((thread) => (
              <div
                key={thread.id}
                onClick={() => setSelectedThreadId(thread.id)}
                className={`p-3.5 flex items-center gap-3 cursor-pointer transition-colors ${
                  selectedThreadId === thread.id
                    ? "bg-indigo-950/40 border-l-4 border-indigo-500"
                    : "hover:bg-slate-900/60"
                }`}
              >
                <div className="relative">
                  <img
                    src={thread.participantAvatar}
                    alt={thread.participantName}
                    className="w-11 h-11 rounded-full object-cover"
                  />
                  <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 border-2 border-slate-900 rounded-full" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-0.5">
                    <span className="font-bold text-xs text-slate-100 truncate flex items-center gap-1">
                      {thread.participantName}
                      {thread.isVerified && (
                        <CheckCircle2 className="w-3.5 h-3.5 text-indigo-400 fill-indigo-400 inline" />
                      )}
                    </span>
                    <span className="text-[10px] text-slate-400 shrink-0">{thread.lastTimestamp}</span>
                  </div>
                  <p className="text-xs text-slate-400 truncate">{thread.lastMessage}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Active Conversation */}
        <div className="md:col-span-2 flex flex-col h-full bg-slate-900">
          {activeThread ? (
            <>
              {/* Header */}
              <div className="p-3.5 bg-slate-950/80 border-b border-slate-800 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <img
                    src={activeThread.participantAvatar}
                    alt={activeThread.participantName}
                    className="w-9 h-9 rounded-full object-cover"
                  />
                  <div>
                    <div className="font-bold text-sm text-slate-100 flex items-center gap-1">
                      {activeThread.participantName}
                      {activeThread.isVerified && (
                        <CheckCircle2 className="w-3.5 h-3.5 text-indigo-400 fill-indigo-400" />
                      )}
                    </div>
                    <span className="text-[10px] text-emerald-400 font-medium">Online • Active Now</span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button 
                    onClick={() => alert("Starting voice call...")}
                    className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 cursor-pointer"
                  >
                    <Phone className="w-4 h-4" />
                  </button>
                  <button 
                    onClick={() => alert("Starting video call...")}
                    className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 cursor-pointer"
                  >
                    <Video className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Messages Container */}
              <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-slate-900/50">
                {activeThread.messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex gap-2 max-w-[80%] ${
                      msg.isMine ? "ml-auto flex-row-reverse" : ""
                    }`}
                  >
                    {!msg.isMine && (
                      <img
                        src={msg.senderAvatar}
                        alt="avatar"
                        className="w-7 h-7 rounded-full object-cover shrink-0 mt-1"
                      />
                    )}
                    <div>
                      <div
                        className={`p-3 rounded-2xl text-xs leading-relaxed ${
                          msg.isMine
                            ? "bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-br-none shadow-md shadow-indigo-600/10"
                            : "bg-slate-800 text-slate-200 border border-slate-700 rounded-bl-none"
                        }`}
                      >
                        {msg.text}
                      </div>
                      <span className="text-[9px] text-slate-400 mt-1 block px-1">
                        {msg.timestamp}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Input Form */}
              <form
                onSubmit={handleSendMessage}
                className="p-3 bg-slate-950 border-t border-slate-800 flex items-center gap-2"
              >
                <button
                  type="button"
                  onClick={() => alert("Media upload feature active")}
                  className="p-2 text-slate-400 hover:text-indigo-400 cursor-pointer"
                >
                  <ImageIcon className="w-5 h-5" />
                </button>
                <input
                  type="text"
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  placeholder={
                    lang === "hi" ? "संदेश लिखें..." : "Type a message..."
                  }
                  className="flex-1 bg-slate-900 border border-slate-800 rounded-full px-4 py-2 text-xs text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
                <button
                  type="submit"
                  disabled={!inputText.trim()}
                  className="p-2.5 rounded-full bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 text-white shadow-md shadow-indigo-600/20 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center text-slate-500 text-xs">
              Select a conversation to start chatting
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
