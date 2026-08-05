import React, { useState } from "react";
import { Navbar } from "./components/Navbar";
import { BottomNav } from "./components/BottomNav";
import { ReelsFeed } from "./components/ReelsFeed";
import { PostsFeed } from "./components/PostsFeed";
import { DiscoverTab } from "./components/DiscoverTab";
import { DirectMessagesTab } from "./components/DirectMessagesTab";
import { LiveStreamTab } from "./components/LiveStreamTab";
import { MonetizationWalletTab } from "./components/MonetizationWalletTab";
import { AdminPanelTab } from "./components/AdminPanelTab";
import { UserProfileTab } from "./components/UserProfileTab";

import { CreatePostModal } from "./components/CreatePostModal";
import { CommentDrawer } from "./components/CommentDrawer";
import { SendGiftModal } from "./components/SendGiftModal";
import { BotInspectModal } from "./components/BotInspectModal";
import { OTPVerificationModal } from "./components/OTPVerificationModal";

import {
  INITIAL_CURRENT_USER,
  INITIAL_POSTS,
  INITIAL_CHAT_THREADS,
  INITIAL_LIVE_STREAMS,
  INITIAL_TRANSACTIONS,
  INITIAL_NOTIFICATIONS,
  INITIAL_AD_CAMPAIGNS,
} from "./data/initialData";
import { Post, UserProfile, ChatThread, LiveStream, WalletTransaction, NotificationItem, AdCampaign } from "./types";

export default function App() {
  const [currentUser, setCurrentUser] = useState<UserProfile>(INITIAL_CURRENT_USER);
  const [posts, setPosts] = useState<Post[]>(INITIAL_POSTS);
  const [chatThreads, setChatThreads] = useState<ChatThread[]>(INITIAL_CHAT_THREADS);
  const [liveStreams, setLiveStreams] = useState<LiveStream[]>(INITIAL_LIVE_STREAMS);
  const [transactions, setTransactions] = useState<WalletTransaction[]>(INITIAL_TRANSACTIONS);
  const [notifications, setNotifications] = useState<NotificationItem[]>(INITIAL_NOTIFICATIONS);
  const [adCampaigns, setAdCampaigns] = useState<AdCampaign[]>(INITIAL_AD_CAMPAIGNS);

  const [activeTab, setActiveTab] = useState<string>("reels");
  const [lang, setLang] = useState<"hi" | "en">("hi");
  const [isAdminView, setIsAdminView] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>("");

  // Modals state
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isOtpModalOpen, setIsOtpModalOpen] = useState(false);
  const [activeCommentPost, setActiveCommentPost] = useState<Post | null>(null);
  const [activeGiftPost, setActiveGiftPost] = useState<Post | null>(null);
  const [activeBotInspectPost, setActiveBotInspectPost] = useState<Post | null>(null);

  const unreadMessagesCount = chatThreads.reduce((acc, t) => acc + t.unreadCount, 0);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-indigo-500 selection:text-white pb-20">
      {/* Top Navbar */}
      <Navbar
        user={currentUser}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        lang={lang}
        setLang={setLang}
        openCreateModal={() => setIsCreateModalOpen(true)}
        openOtpModal={() => setIsOtpModalOpen(true)}
        isAdminView={isAdminView}
        setIsAdminView={setIsAdminView}
        notifications={notifications}
        setNotifications={setNotifications}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
      />

      {/* Main View Area */}
      <main className="transition-all duration-300">
        {isAdminView || activeTab === "admin" ? (
          <AdminPanelTab
            posts={posts}
            setPosts={setPosts}
            currentUser={currentUser}
            lang={lang}
            adCampaigns={adCampaigns}
            setAdCampaigns={setAdCampaigns}
          />
        ) : (
          <>
            {activeTab === "reels" && (
              <ReelsFeed
                posts={posts}
                setPosts={setPosts}
                currentUser={currentUser}
                lang={lang}
                openCommentDrawer={(p) => setActiveCommentPost(p)}
                openGiftModal={(p) => setActiveGiftPost(p)}
                openBotInspectModal={(p) => setActiveBotInspectPost(p)}
              />
            )}

            {activeTab === "posts" && (
              <PostsFeed
                posts={posts}
                setPosts={setPosts}
                currentUser={currentUser}
                lang={lang}
                openCommentDrawer={(p) => setActiveCommentPost(p)}
                openBotInspectModal={(p) => setActiveBotInspectPost(p)}
              />
            )}

            {activeTab === "discover" && (
              <DiscoverTab
                posts={posts}
                lang={lang}
                searchQuery={searchQuery}
                setSearchQuery={setSearchQuery}
                setActiveTab={setActiveTab}
              />
            )}

            {activeTab === "messages" && (
              <DirectMessagesTab
                chatThreads={chatThreads}
                setChatThreads={setChatThreads}
                currentUser={currentUser}
                lang={lang}
              />
            )}

            {activeTab === "live" && (
              <LiveStreamTab
                liveStreams={liveStreams}
                setLiveStreams={setLiveStreams}
                currentUser={currentUser}
                setCurrentUser={setCurrentUser}
                lang={lang}
              />
            )}

            {activeTab === "wallet" && (
              <MonetizationWalletTab
                user={currentUser}
                setUser={setCurrentUser}
                transactions={transactions}
                setTransactions={setTransactions}
                lang={lang}
              />
            )}

            {activeTab === "profile" && (
              <UserProfileTab
                user={currentUser}
                setUser={setCurrentUser}
                posts={posts}
                lang={lang}
                openOtpModal={() => setIsOtpModalOpen(true)}
                setActiveTab={setActiveTab}
              />
            )}
          </>
        )}
      </main>

      {/* Navigation Bar at Bottom */}
      <BottomNav
        activeTab={activeTab}
        setActiveTab={(tab) => {
          setIsAdminView(false);
          setActiveTab(tab);
        }}
        lang={lang}
        unreadMessagesCount={unreadMessagesCount}
      />

      {/* Global Modals & Drawers */}
      <CreatePostModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        currentUser={currentUser}
        setPosts={setPosts}
        lang={lang}
      />

      <CommentDrawer
        post={activeCommentPost}
        onClose={() => setActiveCommentPost(null)}
        currentUser={currentUser}
        setPosts={setPosts}
        lang={lang}
      />

      <SendGiftModal
        post={activeGiftPost}
        onClose={() => setActiveGiftPost(null)}
        currentUser={currentUser}
        setCurrentUser={setCurrentUser}
        lang={lang}
      />

      <BotInspectModal
        post={activeBotInspectPost}
        onClose={() => setActiveBotInspectPost(null)}
        lang={lang}
      />

      <OTPVerificationModal
        isOpen={isOtpModalOpen}
        onClose={() => setIsOtpModalOpen(false)}
        user={currentUser}
        lang={lang}
      />
    </div>
  );
}
