import type { LeaderboardEntry } from '../types';

export const LEADERBOARD: LeaderboardEntry[] = [
  { userId: 'u1', points: 4800, rank: 1, badges: 2, appreciationsGiven: 18, appreciationsReceived: 45, postsCreated: 12, eventsAttended: 8, period: 'all-time' },
  { userId: 'u2', points: 3200, rank: 2, badges: 1, appreciationsGiven: 32, appreciationsReceived: 28, postsCreated: 15, eventsAttended: 12, period: 'all-time' },
  { userId: 'u7', points: 3100, rank: 3, badges: 1, appreciationsGiven: 14, appreciationsReceived: 22, postsCreated: 6, eventsAttended: 7, period: 'all-time' },
  { userId: 'u3', points: 2900, rank: 4, badges: 1, appreciationsGiven: 21, appreciationsReceived: 31, postsCreated: 9, eventsAttended: 10, period: 'all-time' },
  { userId: 'u10', points: 2300, rank: 5, badges: 1, appreciationsGiven: 16, appreciationsReceived: 18, postsCreated: 11, eventsAttended: 9, period: 'all-time' },
  { userId: 'u6', points: 2100, rank: 6, badges: 1, appreciationsGiven: 19, appreciationsReceived: 24, postsCreated: 7, eventsAttended: 11, period: 'all-time' },
  { userId: 'u14', points: 2050, rank: 7, badges: 0, appreciationsGiven: 11, appreciationsReceived: 13, postsCreated: 4, eventsAttended: 8, period: 'all-time' },
  { userId: 'u4', points: 1850, rank: 8, badges: 1, appreciationsGiven: 24, appreciationsReceived: 20, postsCreated: 14, eventsAttended: 7, period: 'all-time' },
  { userId: 'u9', points: 1600, rank: 9, badges: 0, appreciationsGiven: 8, appreciationsReceived: 9, postsCreated: 3, eventsAttended: 6, period: 'all-time' },
  { userId: 'u12', points: 1450, rank: 10, badges: 0, appreciationsGiven: 13, appreciationsReceived: 11, postsCreated: 5, eventsAttended: 9, period: 'all-time' },
  { userId: 'u5', points: 1420, rank: 11, badges: 0, appreciationsGiven: 17, appreciationsReceived: 14, postsCreated: 8, eventsAttended: 5, period: 'all-time' },
  { userId: 'u13', points: 1100, rank: 12, badges: 0, appreciationsGiven: 9, appreciationsReceived: 7, postsCreated: 3, eventsAttended: 4, period: 'all-time' },
  { userId: 'u8', points: 980, rank: 13, badges: 0, appreciationsGiven: 7, appreciationsReceived: 8, postsCreated: 4, eventsAttended: 6, period: 'all-time' },
  { userId: 'u11', points: 780, rank: 14, badges: 0, appreciationsGiven: 6, appreciationsReceived: 10, postsCreated: 2, eventsAttended: 4, period: 'all-time' },
  { userId: 'u15', points: 320, rank: 15, badges: 0, appreciationsGiven: 3, appreciationsReceived: 5, postsCreated: 1, eventsAttended: 2, period: 'all-time' },
];

export const MONTHLY_LEADERBOARD: LeaderboardEntry[] = [
  { userId: 'u4', points: 480, rank: 1, badges: 1, appreciationsGiven: 8, appreciationsReceived: 7, postsCreated: 5, eventsAttended: 3, period: 'monthly' },
  { userId: 'u2', points: 420, rank: 2, badges: 0, appreciationsGiven: 9, appreciationsReceived: 5, postsCreated: 6, eventsAttended: 4, period: 'monthly' },
  { userId: 'u7', points: 390, rank: 3, badges: 1, appreciationsGiven: 5, appreciationsReceived: 9, postsCreated: 2, eventsAttended: 3, period: 'monthly' },
  { userId: 'u6', points: 350, rank: 4, badges: 1, appreciationsGiven: 7, appreciationsReceived: 6, postsCreated: 3, eventsAttended: 4, period: 'monthly' },
  { userId: 'u10', points: 310, rank: 5, badges: 0, appreciationsGiven: 6, appreciationsReceived: 4, postsCreated: 4, eventsAttended: 3, period: 'monthly' },
  { userId: 'u3', points: 290, rank: 6, badges: 0, appreciationsGiven: 4, appreciationsReceived: 8, postsCreated: 2, eventsAttended: 4, period: 'monthly' },
  { userId: 'u5', points: 260, rank: 7, badges: 0, appreciationsGiven: 5, appreciationsReceived: 4, postsCreated: 3, eventsAttended: 2, period: 'monthly' },
  { userId: 'u14', points: 240, rank: 8, badges: 0, appreciationsGiven: 3, appreciationsReceived: 3, postsCreated: 2, eventsAttended: 3, period: 'monthly' },
  { userId: 'u12', points: 210, rank: 9, badges: 0, appreciationsGiven: 4, appreciationsReceived: 3, postsCreated: 2, eventsAttended: 3, period: 'monthly' },
  { userId: 'u13', points: 180, rank: 10, badges: 0, appreciationsGiven: 3, appreciationsReceived: 2, postsCreated: 1, eventsAttended: 2, period: 'monthly' },
];

export const BADGES_CATALOG = [
  { id: 'bc1', name: 'Culture Champion', icon: '🏆', color: '#f59e0b', description: 'Awarded to employees who embody ConnectHQ values consistently', pointsRequired: 5000 },
  { id: 'bc2', name: 'Innovator', icon: '💡', color: '#3b82f6', description: 'For employees who bring new ideas and creative solutions', pointsRequired: 2000 },
  { id: 'bc3', name: 'People Builder', icon: '🌟', color: '#8b5cf6', description: 'Recognizes those who invest in others\' growth', pointsRequired: 3000 },
  { id: 'bc4', name: 'Tech Guru', icon: '⚡', color: '#06b6d4', description: 'Deep technical expertise and knowledge sharing', pointsRequired: 2500 },
  { id: 'bc5', name: 'Code Wizard', icon: '🧙', color: '#10b981', description: 'Exceptional coding skills and clean code practices', pointsRequired: 1500 },
  { id: 'bc6', name: 'Creative Force', icon: '🎨', color: '#ec4899', description: 'Outstanding creative and design contributions', pointsRequired: 1800 },
  { id: 'bc7', name: 'Deal Closer', icon: '🎯', color: '#f97316', description: 'Exceptional sales performance and customer acquisition', pointsRequired: 3500 },
  { id: 'bc8', name: 'Product Star', icon: '⭐', color: '#eab308', description: 'Excellent product thinking and user advocacy', pointsRequired: 2200 },
  { id: 'bc9', name: 'Connector', icon: '🤝', color: '#6366f1', description: 'Breaking silos and fostering cross-team collaboration', pointsRequired: 1000 },
  { id: 'bc10', name: 'Knowledge Sharer', icon: '📚', color: '#14b8a6', description: 'Active contributor to knowledge base and forums', pointsRequired: 800 },
];
