import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map } from 'rxjs/operators';
import { environment } from '@env/environment';
import { ApiResponse, Quiz, QuizResult } from '@shared/interfaces/models';

@Injectable({ providedIn: 'root' })
export class QuizService {
  private api = environment.apiUrl;

  constructor(private http: HttpClient) {}

  getByLesson(lessonId: string) {
    return this.http.get<ApiResponse<Quiz[]>>(`${this.api}/quizzes/lesson/${lessonId}`).pipe(map(r => r.data));
  }

  submitAnswer(quizId: string, answer: string) {
    return this.http.post<ApiResponse<QuizResult>>(`${this.api}/quizzes/submit`, { quizId, answer }).pipe(map(r => r.data));
  }

  getMyResults(lessonId?: string) {
    const params = lessonId ? `?lessonId=${lessonId}` : '';
    return this.http.get<ApiResponse<QuizResult[]>>(`${this.api}/quizzes/results/my${params}`).pipe(map(r => r.data));
  }
}
