export interface CreatorCourse {
  id: string;
  title: string;
  videoId: string;
  duration: string;
  views: string;
}

export interface Creator {
  id: string;
  name: string;
  color: string;
  tagline: string;
  videoId: string;
  category: string;
  bio: string;
  videoCount: number;
  courses: CreatorCourse[];
}

export interface Interest {
  id: string;
  label: string;
  description: string;
  color: string;
  categories: string[];
}

export interface CourseSummary {
  courseId: string;
  title: string;
  description: string;
  difficulty: string;
  category: string;
  categoryColor: string;
  channelName: string;
  youtubeVideoId: string;
  durationLabel: string;
  moduleCount: number;
}

export interface UserProfile {
  id: string;
  email: string;
  displayName?: string;
  avatarUrl?: string;
  firstName?: string;
  lastName?: string;
  bio?: string;
  theme?: string;
  interestIds?: string[];
  followedEducatorIds?: string[];
}

export interface OnboardingState {
  interestIds: string[];
  followedCreatorIds: string[];
  completed: boolean;
}

export interface EnrollmentCourse {
  id: string;
  enrollmentId: string;
  courseId: string;
  title: string;
  channel: string;
  channelInitials: string;
  channelColor: string;
  category: string;
  categoryColor: string;
  videoId: string;
  status: 'completed' | 'in-progress' | 'not-started';
  progress: number;
  score: number | null;
  quizzes: number;
  duration: string;
  lastActivity: string;
}

export interface EnrollmentStats {
  total: number;
  inProgress: number;
  completed: number;
  avgScore: number;
}

export interface CertificateItem {
  id: string;
  title: string;
  issueDate: string;
  score: number;
  certificateId: string;
  skills: string[];
}

export function mapCreatorFromApi(c: {
  id: string;
  name: string;
  color: string;
  tagline: string;
  youtubeVideoId: string;
  category: string;
  bio: string;
  videoCount: number;
  courses?: Array<{
    id: string;
    title: string;
    youtubeVideoId: string;
    durationLabel?: string;
    viewsLabel?: string;
  }>;
}): Creator {
  return {
    id: c.id,
    name: c.name,
    color: c.color,
    tagline: c.tagline,
    videoId: c.youtubeVideoId,
    category: c.category,
    bio: c.bio,
    videoCount: c.videoCount,
    courses: (c.courses ?? []).map((v) => ({
      id: v.id,
      title: v.title,
      videoId: v.youtubeVideoId,
      duration: v.durationLabel ?? '',
      views: v.viewsLabel ?? '',
    })),
  };
}

export function formatRelativeTime(iso?: string | null): string {
  if (!iso) return 'Recently';
  const date = new Date(iso);
  const diffMs = Date.now() - date.getTime();
  const days = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  if (days <= 0) return 'Today';
  if (days === 1) return '1 day ago';
  if (days < 7) return `${days} days ago`;
  const weeks = Math.floor(days / 7);
  if (weeks === 1) return '1 week ago';
  if (weeks < 5) return `${weeks} weeks ago`;
  const months = Math.floor(days / 30);
  return months <= 1 ? '1 month ago' : `${months} months ago`;
}

export function userInitials(profile?: UserProfile | null): string {
  if (profile?.firstName && profile?.lastName) {
    return `${profile.firstName[0]}${profile.lastName[0]}`.toUpperCase();
  }
  if (profile?.displayName) {
    const parts = profile.displayName.trim().split(/\s+/);
    if (parts.length >= 2) return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
    return parts[0].slice(0, 2).toUpperCase();
  }
  return '?';
}

export function userDisplayName(profile?: UserProfile | null): string {
  if (profile?.firstName || profile?.lastName) {
    return [profile.firstName, profile.lastName].filter(Boolean).join(' ');
  }
  return profile?.displayName ?? 'Learner';
}
