import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map } from 'rxjs/operators';
import { environment } from '@env/environment';
import { ApiResponse, Vocabulary } from '@shared/interfaces/models';

@Injectable({ providedIn: 'root' })
export class VocabularyService {
  private api = environment.apiUrl;

  constructor(private http: HttpClient) {}

  getByLesson(lessonId: string) {
    return this.http.get<ApiResponse<Vocabulary[]>>(`${this.api}/vocabularies/lesson/${lessonId}`).pipe(map(r => r.data));
  }
}
