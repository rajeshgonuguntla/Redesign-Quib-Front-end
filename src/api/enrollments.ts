import axios from 'axios';
import type { EnrollmentCourse, EnrollmentStats } from './types';
import { formatRelativeTime } from './types';

interface EnrollmentSummaryDto {
  enrollmentId: string;
  courseId: string;
  title: string;
  channel: string;
  channelInitials: string;
  channelColor: string;
  category: string;
  categoryColor: string;
  youtubeVideoId: string;
  status: string;
  progress: number;
  score: number | null;
  moduleQuizCount: number;
  durationLabel?: string;
  lastActivity?: string;
}

interface EnrollmentStatsDto {
  total: number;
  inProgress: number;
  completed: number;
  avgScore: number;
}

function mapEnrollment(item: EnrollmentSummaryDto): EnrollmentCourse {
  return {
    enrollmentId: item.enrollmentId,
    courseId: item.courseId,
    id: item.courseId,
    title: item.title,
    channel: item.channel,
    channelInitials: item.channelInitials,
    channelColor: item.channelColor,
    category: item.category,
    categoryColor: item.categoryColor,
    videoId: item.youtubeVideoId,
    status: item.status as EnrollmentCourse['status'],
    progress: item.progress,
    score: item.score,
    quizzes: item.moduleQuizCount,
    duration: item.durationLabel ?? '',
    lastActivity: formatRelativeTime(item.lastActivity),
  };
}

export async function fetchEnrollments(): Promise<EnrollmentCourse[]> {
  const res = await axios.get<EnrollmentSummaryDto[]>('/api/users/me/enrollments');
  return res.data.map(mapEnrollment);
}

export async function fetchEnrollmentStats(): Promise<EnrollmentStats> {
  const res = await axios.get<EnrollmentStatsDto>('/api/users/me/enrollments/stats');
  return {
    total: res.data.total,
    inProgress: res.data.inProgress,
    completed: res.data.completed,
    avgScore: res.data.avgScore,
  };
}
