import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map } from 'rxjs/operators';
import { environment } from '@env/environment';
import { ApiResponse, AdminStats, PaginatedUsers } from '@shared/interfaces/models';

@Injectable({ providedIn: 'root' })
export class AdminService {
  private api = environment.apiUrl;

  constructor(private http: HttpClient) {}

  getDashboard() {
    return this.http.get<ApiResponse<AdminStats>>(`${this.api}/admin/dashboard`).pipe(map(r => r.data));
  }

  getUsers(page = 1, limit = 20) {
    return this.http.get<ApiResponse<PaginatedUsers>>(`${this.api}/admin/users?page=${page}&limit=${limit}`).pipe(map(r => r.data));
  }

  toggleUserActive(id: string) {
    return this.http.patch<ApiResponse<{ id: string; isActive: boolean }>>(`${this.api}/admin/users/${id}/toggle-active`, {}).pipe(map(r => r.data));
  }
}
