export type MediaType = "video" | "photo" | "text";

export interface Comment {
  id: string;
  postId: string;
  userId: string;
  userName: string;
  userAvatar: string;
  text: string;
  timestamp: string;
  likesCount: number;
  isLiked?: boolean;
}

export interface Post {
  id: string;
  userId: string;
  authorName: string;
  authorUsername: string;
  authorAvatar: string;
  isVerified: boolean;
  type: MediaType;
  mediaUrl: string;
  thumbnailUrl?: string;
  title: string;
  caption: string;
  hashtags: string[];
  likesCount: number;
  commentsCount: number;
  sharesCount: number;
  rawViews: number;
  realViews: number;
  fakeViewsBlocked: number;
  createdAt: string;
  category: string;
  isLiked?: boolean;
  isSaved?: boolean;
  comments: Comment[];
  audioTitle?: string;
  adInfo?: {
    isSponsored: boolean;
    brandName: string;
    actionUrl?: string;
  };
}

export interface UserProfile {
  id: string;
  username: string;
  name: string;
  avatar: string;
  bio: string;
  followersCount: number;
  followingCount: number;
  isVerified: boolean;
  walletBalance: number;
  totalRealViews: number;
  totalEarnings: number;
  creatorBadge: "Bronze" | "Silver" | "Gold" | "Platinum" | "Diamond";
  email: string;
  phone: string;
  isBanned: boolean;
  bankAccount?: {
    accountName: string;
    accountNumber: string;
    ifscCode: string;
    upiId: string;
  };
}

export interface DirectMessage {
  id: string;
  senderId: string;
  senderName: string;
  senderAvatar: string;
  text: string;
  mediaUrl?: string;
  timestamp: string;
  isMine: boolean;
}

export interface ChatThread {
  id: string;
  participantId: string;
  participantName: string;
  participantUsername: string;
  participantAvatar: string;
  isVerified: boolean;
  lastMessage: string;
  lastTimestamp: string;
  unreadCount: number;
  messages: DirectMessage[];
}

export interface LiveStream {
  id: string;
  hostId: string;
  hostName: string;
  hostUsername: string;
  hostAvatar: string;
  isVerified: boolean;
  title: string;
  category: string;
  viewerCount: number;
  isLive: boolean;
  streamUrl: string;
  thumbnailUrl: string;
  chatMessages: { id: string; user: string; text: string; isGift?: boolean; giftName?: string }[];
  giftTotal: number;
}

export interface WalletTransaction {
  id: string;
  type: "CREATOR_FUND" | "AD_REVENUE" | "BRAND_DEAL" | "TIPS" | "WITHDRAWAL";
  amount: number;
  date: string;
  status: "COMPLETED" | "PENDING" | "PROCESSING" | "FAILED";
  description: string;
  viewsCount?: number;
}

export interface NotificationItem {
  id: string;
  type: "LIKE" | "COMMENT" | "FOLLOW" | "PAYOUT" | "SECURITY" | "AI_ALERT";
  title: string;
  message: string;
  timestamp: string;
  isRead: boolean;
  actorAvatar?: string;
}

export interface AdCampaign {
  id: string;
  title: string;
  brandName: string;
  budget: number;
  spent: number;
  impressions: number;
  clicks: number;
  status: "ACTIVE" | "PAUSED" | "COMPLETED";
  bannerUrl: string;
  category: string;
}

export interface BotAuditResult {
  genuineViews: number;
  fakeViewsDetected: number;
  botConfidenceScore: number;
  status: "CLEAN" | "FLAGGED_MODERATE" | "HIGH_BOT_ACTIVITY";
  auditSummary: string;
}
