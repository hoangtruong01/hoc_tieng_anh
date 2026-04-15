export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  role: 'USER' | 'ADMIN';
  isActive: boolean;
  createdAt: string;
}

export interface Course {
  id: string;
  title: string;
  description: string;
  thumbnail?: string;
  level: 'BEGINNER' | 'ELEMENTARY' | 'INTERMEDIATE' | 'UPPER_INTERMEDIATE' | 'ADVANCED';
  isPublished: boolean;
  order: number;
  createdAt: string;
  _count?: { lessons: number };
  lessons?: LessonSummary[];
}

export interface LessonSummary {
  id: string;
  title: string;
  duration: number;
  order: number;
}

export interface Lesson {
  id: string;
  courseId: string;
  title: string;
  content: string;
  videoUrl?: string;
  duration: number;
  order: number;
  isPublished: boolean;
  vocabularies?: Vocabulary[];
  quizzes?: Quiz[];
  _count?: { vocabularies: number; quizzes: number };
}

export interface Vocabulary {
  id: string;
  lessonId: string;
  word: string;
  pronunciation?: string;
  meaning: string;
  example?: string;
  imageUrl?: string;
  audioUrl?: string;
}

export interface Quiz {
  id: string;
  lessonId: string;
  question: string;
  type: 'MULTIPLE_CHOICE' | 'TRUE_FALSE' | 'FILL_IN_BLANK';
  options: string[];
  answer: string;
  explain?: string;
  order: number;
}

export interface QuizResult {
  id: string;
  quizId: string;
  userAnswer: string;
  isCorrect: boolean;
  correctAnswer?: string;
  explain?: string;
}

export interface Progress {
  id: string;
  userId: string;
  courseId: string;
  lessonId?: string;
  isCompleted: boolean;
  score?: number;
  completedAt?: string;
  course?: Partial<Course>;
  lesson?: Partial<Lesson>;
}

export interface ProgressStats {
  total: number;
  completed: number;
  rate: number;
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message: string;
  statusCode: number;
}

export interface AuthResponse {
  user: User;
  token: string;
}

export interface AdminStats {
  totalUsers: number;
  totalCourses: number;
  totalLessons: number;
  totalVocabs: number;
  recentUsers: User[];
}

export interface PaginatedUsers {
  users: User[];
  total: number;
  page: number;
  limit: number;
  pages: number;
}
