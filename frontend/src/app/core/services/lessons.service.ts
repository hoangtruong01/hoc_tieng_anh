import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map } from 'rxjs/operators';
import { environment } from '@env/environment';
import { ApiResponse, Lesson } from '@shared/interfaces/models';

@Injectable({ providedIn: 'root' })
export class LessonsService {
  private api = environment.apiUrl;

  constructor(private http: HttpClient) {}

  getByCourse(courseId: string) {
    return this.http.get<ApiResponse<Lesson[]>>(`${this.api}/lessons/course/${courseId}`).pipe(map(r => r.data));
  }

  getById(id: string) {
    return this.http.get<ApiResponse<Lesson>>(`${this.api}/lessons/${id}`).pipe(map(r => r.data));
  }
}
