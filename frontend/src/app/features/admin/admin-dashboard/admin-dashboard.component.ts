import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AdminService } from '@core/services/admin.service';
import { AdminStats } from '@shared/interfaces/models';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="admin-page fade-in">
      <div class="page-header">
        <h1>Admin <span class="gradient-text">Dashboard</span></h1>
        <p>Overview of the platform performance</p>
      </div>

      <div class="grid grid-4" *ngIf="stats">
        <div class="stat-card">
          <div class="stat-icon indigo">👥</div>
          <div class="stat-info">
            <div class="stat-value">{{ stats.totalUsers }}</div>
            <div class="stat-label">Total Users</div>
          </div>
        </div>
        <div class="stat-card">
          <div class="stat-icon cyan">📚</div>
          <div class="stat-info">
            <div class="stat-value">{{ stats.totalCourses }}</div>
            <div class="stat-label">Courses</div>
          </div>
        </div>
        <div class="stat-card">
          <div class="stat-icon green">📖</div>
          <div class="stat-info">
            <div class="stat-value">{{ stats.totalLessons }}</div>
            <div class="stat-label">Lessons</div>
          </div>
        </div>
        <div class="stat-card">
          <div class="stat-icon amber">🔤</div>
          <div class="stat-info">
            <div class="stat-value">{{ stats.totalVocabs }}</div>
            <div class="stat-label">Vocabularies</div>
          </div>
        </div>
      </div>

      <div class="card" style="margin-top: 32px;" *ngIf="stats">
        <h3>New Users</h3>
        <div class="user-table-wrap">
          <table class="user-table">
            <thead>
              <tr>
                <th>User</th>
                <th>Email</th>
                <th>Role</th>
                <th>Joined</th>
              </tr>
            </thead>
            <tbody>
              <tr *ngFor="let u of stats.recentUsers">
                <td>
                  <div class="user-cell">
                    <div class="avatar-sm">{{ u.name.charAt(0) }}</div>
                    <span>{{ u.name }}</span>
                  </div>
                </td>
                <td>{{ u.email }}</td>
                <td><span class="badge" [class.badge-primary]="u.role === 'ADMIN'" [class.badge-cyan]="u.role === 'USER'">{{ u.role }}</span></td>
                <td>{{ u.createdAt | date:'mediumDate' }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .user-table-wrap { overflow-x: auto; margin-top: 24px; }
    .user-table {
      width: 100%;
      border-collapse: collapse;
      text-align: left;
      th { padding: 12px 16px; font-size: 0.75rem; color: var(--text-muted); text-transform: uppercase; border-bottom: 1px solid var(--border-light); }
      td { padding: 16px; border-bottom: 1px solid var(--border-light); font-size: 0.9rem; }
      tr:last-child td { border-bottom: none; }
    }
    .user-cell { display: flex; align-items: center; gap: 12px; }
    .avatar-sm { width: 32px; height: 32px; border-radius: 8px; background: var(--bg-hover); display: flex; align-items: center; justify-content: center; font-size: 0.8rem; font-weight: 700; color: var(--primary-light); }
  `]
})
export class AdminDashboardComponent implements OnInit {
  private adminService = inject(AdminService);
  stats?: AdminStats;

  ngOnInit() {
    this.adminService.getDashboard().subscribe(res => this.stats = res);
  }
}
