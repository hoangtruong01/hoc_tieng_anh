import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from '@core/services/auth.service';
import { ProgressService } from '@core/services/progress.service';
import { Progress, ProgressStats } from '@shared/interfaces/models';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="profile-page fade-in">
      <div class="page-header">
        <h1>My <span class="gradient-text">Profile</span></h1>
        <p>Manage your account and view your progress</p>
      </div>

      <div class="grid grid-2">
        <div class="card profile-info">
          <div class="user-big-avatar">
            {{ user?.name?.charAt(0) }}
          </div>
          <div class="user-details">
            <h2>{{ user?.name }}</h2>
            <p>{{ user?.email }}</p>
            <div class="badge badge-primary">{{ user?.role }}</div>
          </div>
          <div class="divider"></div>
          <p class="member-since">Member since {{ user?.createdAt | date:'longDate' }}</p>
          <button class="btn btn-secondary btn-full">Edit Profile</button>
        </div>

        <div class="card progress-overview">
          <h3>Learning Stats</h3>
          <div class="stats-box">
            <div class="stat-item">
              <span class="stat-val">{{ stats?.completed }}</span>
              <span class="stat-lab">Completed</span>
            </div>
            <div class="stat-item">
              <span class="stat-val">{{ stats?.total }}</span>
              <span class="stat-lab">Total Lessons</span>
            </div>
            <div class="stat-item highlight">
              <span class="stat-val">{{ stats?.rate }}%</span>
              <span class="stat-lab">Rate</span>
            </div>
          </div>

          <div class="divider"></div>
          
          <h3>Recent Certificates</h3>
          <div class="empty-state">
            <p>Complete a course to earn a certificate!</p>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .profile-info { text-align: center; display: flex; flex-direction: column; align-items: center; gap: 16px; }
    .user-big-avatar {
      width: 100px;
      height: 100px;
      border-radius: 24px;
      background: linear-gradient(135deg, var(--primary), var(--cyan));
      color: white;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 3rem;
      font-weight: 800;
      box-shadow: var(--shadow-glow);
    }
    .user-details h2 { font-size: 1.5rem; margin-bottom: 4px; }
    .member-since { font-size: 0.85rem; color: var(--text-muted); margin-bottom: 24px; }
    
    .stats-box { margin-top: 24px; display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; }
    .stat-item {
      padding: 16px;
      background: var(--bg-hover);
      border-radius: var(--radius);
      display: flex;
      flex-direction: column;
      align-items: center;
      .stat-val { font-size: 1.5rem; font-weight: 800; }
      .stat-lab { font-size: 0.75rem; color: var(--text-muted); }
      &.highlight { background: rgba(6,182,212,0.1); .stat-val { color: var(--cyan-light); } }
    }
  `]
})
export class ProfileComponent implements OnInit {
  authService = inject(AuthService);
  progressService = inject(ProgressService);

  user = this.authService.currentUser();
  stats?: ProgressStats;

  ngOnInit() {
    this.progressService.getStats().subscribe(res => this.stats = res);
  }
}
