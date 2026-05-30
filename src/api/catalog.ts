import axios from 'axios';
import type { Creator, CourseSummary, Interest } from './types';
import { mapCreatorFromApi } from './types';

export async function fetchInterests(): Promise<Interest[]> {
  const res = await axios.get<Interest[]>('/api/catalog/interests');
  return res.data;
}

function mapCourseSummary(c: {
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
}): CourseSummary {
  return {
    courseId: c.courseId,
    title: c.title,
    description: c.description,
    difficulty: c.difficulty,
    category: c.category,
    categoryColor: c.categoryColor,
    channelName: c.channelName,
    youtubeVideoId: c.youtubeVideoId,
    durationLabel: c.durationLabel ?? '',
    moduleCount: c.moduleCount,
  };
}

export async function fetchCoursesByCategory(category: string, limit = 12): Promise<CourseSummary[]> {
  const res = await axios.get('/api/catalog/courses', { params: { category, limit } });
  return res.data.map(mapCourseSummary);
}

export async function fetchCoursesByInterest(interestId: string, limit = 12): Promise<CourseSummary[]> {
  const res = await axios.get('/api/catalog/courses', { params: { interestId, limit } });
  return res.data.map(mapCourseSummary);
}

export async function fetchCoursesByInterests(interestIds: string[], limit = 12): Promise<CourseSummary[]> {
  if (interestIds.length === 0) return [];
  const res = await axios.get('/api/catalog/courses', {
    params: { interestIds, limit },
    paramsSerializer: { indexes: null },
  });
  return res.data.map(mapCourseSummary);
}

export async function fetchAllCreators(): Promise<Creator[]> {
  const res = await axios.get('/api/catalog/creators');
  return res.data.map(mapCreatorFromApi);
}

export async function fetchPopularCreators(): Promise<Creator[]> {
  const res = await axios.get('/api/catalog/creators/popular');
  return res.data.map(mapCreatorFromApi);
}

export async function fetchCreatorsByCategory(category: string): Promise<Creator[]> {
  const res = await axios.get('/api/catalog/creators', { params: { category } });
  return res.data.map(mapCreatorFromApi);
}

export async function fetchCreator(creatorId: string): Promise<Creator> {
  const res = await axios.get(`/api/catalog/creators/${creatorId}`);
  return mapCreatorFromApi(res.data);
}

export async function fetchFollowedCreators(): Promise<Creator[]> {
  const res = await axios.get('/api/users/me/followed-creators');
  return res.data.map(mapCreatorFromApi);
}
