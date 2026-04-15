import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map } from 'rxjs/operators';
import { environment } from '@env/environment';
import { ApiResponse, Course } from '@shared/interfaces/models';

@Injectable({ providedIn: 'root' })
export class CoursesService {
  private api = environment.apiUrl;

  constructor(private http: HttpClient) {}

  getAll() {
    return this.http.get<ApiResponse<Course[]>>(`${this.api}/courses`).pipe(map(r => r.data));
  }

  getById(id: string) {
    return this.http.get<ApiResponse<Course>>(`${this.api}/courses/${id}`).pipe(map(r => r.data));
  }

  create(data: Partial<Course>) {
    return this.http.post<ApiResponse<Course>>(`${this.api}/courses`, data).pipe(map(r => r.data));
  }

  update(id: string, data: Partial<Course>) {
    return this.http.patch<ApiResponse<Course>>(`${this.api}/courses/${id}`, data).pipe(map(r => r.data));
  }

  delete(id: string) {
    return this.http.delete<ApiResponse<null>>(`${this.api}/courses/${id}`);
  }
}
