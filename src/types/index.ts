export type Role = 'employee' | 'manager' | 'hr' | 'admin';
export type Department = 'Engineering' | 'Marketing' | 'Sales' | 'Finance' | 'HR' | 'Operations' | 'Design' | 'Legal' | 'Product' | 'Leadership';

export interface User {
  id: string;
  name: string;
  email: string;
  password: string;
  role: Role;
  department: Department;
  designation: string;
  avatar: string;
  joinDate: string;
  location: string;
  phone: string;
  bio: string;
  skills: string[];
  manager?: string;
  points: number;
  badges: Badge[];
  isNewJoinee?: boolean;
}

export interface Badge {
  id: string;
  name: string;
  icon: string;
  color: string;
  earnedDate: string;
}

export interface Announcement {
  id: string;
  title: string;
  content: string;
  category: 'company' | 'policy' | 'event' | 'achievement' | 'urgent';
  authorId: string;
  publishedAt: string;
  pinned: boolean;
  tags: string[];
  reactions: Reaction[];
  comments: Comment[];
  attachments?: string[];
  visibleTo: Department[] | 'all';
}

export interface LeadershipMessage {
  id: string;
  authorId: string;
  title: string;
  content: string;
  type: 'vision' | 'monthly-update' | 'message' | 'milestone';
  publishedAt: string;
  videoUrl?: string;
  reactions: Reaction[];
  featured: boolean;
}

export interface MeetingOutcome {
  id: string;
  month: string;
  year: number;
  title: string;
  highlights: string[];
  decisions: string[];
  nextSteps: string[];
  publishedAt: string;
  authorId: string;
}

export interface Project {
  id: string;
  name: string;
  department: Department;
  status: 'ongoing' | 'completed' | 'milestone';
  description: string;
  impact: string;
  teamIds: string[];
  startDate: string;
  endDate?: string;
  tags: string[];
  metrics?: { label: string; value: string }[];
}

export interface Recognition {
  id: string;
  type: 'peer-appreciation' | 'achievement' | 'spotlight' | 'new-joinee' | 'work-anniversary' | 'birthday';
  fromId?: string;
  toId: string;
  title: string;
  message: string;
  publishedAt: string;
  reactions: Reaction[];
  comments: Comment[];
  approved: boolean;
  badge?: string;
  department?: Department;
}

export interface Reaction {
  emoji: string;
  label: string;
  userIds: string[];
}

export interface Comment {
  id: string;
  authorId: string;
  content: string;
  createdAt: string;
  likes: string[];
  replies?: Comment[];
}

export interface CalendarEvent {
  id: string;
  title: string;
  description: string;
  type: 'company' | 'team' | 'holiday' | 'training' | 'social' | 'milestone';
  date: string;
  endDate?: string;
  time?: string;
  location?: string;
  organizer: string;
  rsvp?: { going: string[]; maybe: string[]; notGoing: string[] };
  department?: Department | 'all';
  color: string;
}

export interface Document {
  id: string;
  title: string;
  category: 'policy' | 'handbook' | 'template' | 'guide' | 'compliance' | 'benefits';
  description: string;
  fileType: 'pdf' | 'doc' | 'xlsx' | 'ppt';
  fileSize: string;
  updatedAt: string;
  uploadedBy: string;
  downloads: number;
  tags: string[];
  visibleTo: Department[] | 'all';
}

export interface GalleryItem {
  id: string;
  title: string;
  type: 'image' | 'video';
  url: string;
  thumbnail: string;
  event: string;
  date: string;
  uploadedBy: string;
  tags: string[];
  likes: string[];
}

export interface ForumPost {
  id: string;
  authorId: string;
  title: string;
  content: string;
  category: 'general' | 'technical' | 'culture' | 'ideas' | 'announcements' | 'help';
  tags: string[];
  createdAt: string;
  updatedAt: string;
  views: number;
  votes: { up: string[]; down: string[] };
  comments: Comment[];
  pinned: boolean;
  solved?: boolean;
  department?: Department | 'all';
}

export interface LeaderboardEntry {
  userId: string;
  points: number;
  rank: number;
  badges: number;
  appreciationsGiven: number;
  appreciationsReceived: number;
  postsCreated: number;
  eventsAttended: number;
  period: 'weekly' | 'monthly' | 'all-time';
}

export interface Notification {
  id: string;
  type: 'recognition' | 'announcement' | 'comment' | 'mention' | 'event' | 'system';
  title: string;
  message: string;
  read: boolean;
  createdAt: string;
  link?: string;
  fromId?: string;
}
