import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map } from 'rxjs/operators';
import { environment } from '@env/environment';
import { ApiResponse, Progress, ProgressStats } from '@shared/interfaces/models';

@Injectable({ providedIn: 'root' })
export class ProgressService {
  private api = environment.apiUrl;

  constructor(private http: HttpClient) {}

  getMyProgress() {
    return this.http.get<ApiResponse<Progress[]>>(`${this.api}/progress`).pipe(map(r => r.data));
  }

  getStats() {
    return this.http.get<ApiResponse<ProgressStats>>(`${this.api}/progress/stats`).pipe(map(r => r.data));
  }

  updateProgress(courseId: string, lessonId?: string, isCompleted = false, score?: number) {
    return this.http.post<ApiResponse<Progress>>(`${this.api}/progress`, { courseId, lessonId, isCompleted, score }).pipe(map(r => r.data));
  }
}
