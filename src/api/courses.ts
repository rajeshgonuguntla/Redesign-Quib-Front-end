import axios from 'axios';

export interface CourseLesson {
  id: string;
  title: string;
  duration: string;
  type: string;
}

export interface CourseModuleQuiz {
  question: string;
  options: string[];
  answer: number;
}

export interface CourseModule {
  id: string;
  title: string;
  description: string;
  lessons: CourseLesson[];
  quiz: CourseModuleQuiz[];
}

export interface Course {
  id?: string;
  title: string;
  description: string;
  difficulty: string;
  category?: string;
  date: string;
  videoTitle: string;
  channelName: string;
  videoLength: string;
  modules: CourseModule[];
}

export async function fetchCourse(courseId: string): Promise<Course> {
  const res = await axios.get<Course>(`/api/course/${courseId}`);
  return { ...res.data, id: courseId };
}
