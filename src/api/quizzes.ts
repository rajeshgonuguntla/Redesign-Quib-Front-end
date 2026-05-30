import axios from 'axios';

export interface QuizQuestion {
  id: number;
  type: 'mcq' | 'trueFalse' | 'shortAnswer';
  question: string;
  options?: string[];
  answer?: string;
  explanation?: string;
  questionUuid?: string;
}

export interface QuizMeta {
  title: string;
  channelName: string;
  videoLength: string;
  youtubeUrl: string;
}

export interface QuizAttemptResult {
  attemptId: string;
  quizId: string;
  scorePercent: number;
  correctCount: number;
  totalCount: number;
  passed: boolean;
  questionReview: Array<{
    questionId: string;
    sortOrder: number;
    type: string;
    question: string;
    userAnswer: string;
    correctAnswer: string;
    correct: boolean;
    explanation?: string;
  }>;
  certificate?: {
    id: string;
    certificateCode: string;
    title: string;
    scorePercent: number;
  };
}

function mapQuestionType(type: string): QuizQuestion['type'] {
  if (type === 'true_false') return 'trueFalse';
  if (type === 'short_answer') return 'shortAnswer';
  return 'mcq';
}

function mapQuestion(q: {
  id: string;
  sortOrder: number;
  type: string;
  question: string;
  options?: string[];
  correctAnswer?: string;
  correctAnswerIndex?: number;
  explanation?: string;
}): QuizQuestion {
  let answer = q.correctAnswer ?? '';
  if (!answer && q.options && typeof q.correctAnswerIndex === 'number') {
    answer = q.options[q.correctAnswerIndex] ?? '';
  }
  return {
    id: q.sortOrder,
    questionUuid: q.id,
    type: mapQuestionType(q.type),
    question: q.question,
    options: q.options,
    answer,
    explanation: q.explanation,
  };
}

export async function fetchQuiz(quizId: string): Promise<{ questions: QuizQuestion[]; meta: QuizMeta }> {
  const res = await axios.get(`/api/quizzes/${quizId}`, { params: { includeAnswers: false } });
  const data = res.data;
  return {
    questions: (data.questions ?? []).map(mapQuestion),
    meta: {
      title: data.title ?? 'Quiz',
      channelName: data.channelName ?? 'Unknown Channel',
      videoLength: data.durationLabel ?? '--:--',
      youtubeUrl: data.youtubeUrl ?? '',
    },
  };
}

export async function submitQuiz(
  quizId: string,
  answers: Record<number, string | string[]>,
  questions: QuizQuestion[],
  timeSpentSeconds: number,
): Promise<QuizAttemptResult> {
  const payload: Record<string, string> = {};
  questions.forEach((q) => {
    const key = q.questionUuid ?? String(q.id);
    const value = answers[q.id];
    payload[key] = Array.isArray(value) ? value.join(', ') : (value ?? '');
  });
  const res = await axios.post<QuizAttemptResult>(`/api/quizzes/${quizId}/submit`, {
    answers: payload,
    timeSpentSeconds,
  });
  return res.data;
}
