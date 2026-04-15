import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ProgressService } from '@core/services/progress.service';
import { AuthService } from '@core/services/auth.service';
import { Progress, ProgressStats } from '@shared/interfaces/models';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="dashboard fade-in">
      <div class="page-header">
        <h1>Welcome Back, <span class="gradient-text">{{ authService.currentUser()?.name }}</span>! 👋</h1>
        <p>You've completed {{ stats?.rate }}% of your learning goals this week.</p>
      </div>

      <!-- Stats Grid -->
      <div class="grid grid-3">
        <div class="stat-card">
          <div class="stat-icon indigo">📚</div>
          <div class="stat-info">
            <div class="stat-value">{{ stats?.total || 0 }}</div>
            <div class="stat-label">Total Lessons</div>
          </div>
        </div>
        <div class="stat-card">
          <div class="stat-icon green">✅</div>
          <div class="stat-info">
            <div class="stat-value">{{ stats?.completed || 0 }}</div>
            <div class="stat-label">Lessons Completed</div>
          </div>
        </div>
        <div class="stat-card">
          <div class="stat-icon cyan">⚡</div>
          <div class="stat-info">
            <div class="stat-value">{{ stats?.rate || 0 }}%</div>
            <div class="stat-label">Completion Rate</div>
          </div>
        </div>
      </div>

      <div class="grid grid-2" style="margin-top: 32px;">
        <!-- Recent Progress -->
        <div class="card">
          <div class="card-header">
            <h3>Recent Activity</h3>
            <a routerLink="/courses" class="btn btn-ghost btn-sm">View All</a>
          </div>
          
          <div class="activity-list" *ngIf="recentProgress.length > 0; else emptyActivity">
            <div class="activity-item" *ngFor="let p of recentProgress">
              <div class="activity-icon" [class.completed]="p.isCompleted">
                {{ p.isCompleted ? '✓' : '▶' }}
              </div>
              <div class="activity-content">
                <div class="activity-title">{{ p.lesson?.title || p.course?.title }}</div>
                <div class="activity-meta">
                  {{ p.isCompleted ? 'Completed' : 'Started' }} • {{ p.completedAt | date:'mediumDate' }}
                </div>
              </div>
              <a [routerLink]="['/lessons', p.lessonId]" class="btn btn-ghost btn-sm">Resume</a>
            </div>
          </div>
          <ng-template #emptyActivity>
            <div class="empty-state">
              <div class="icon">🚀</div>
              <p>No activity yet. Start your first course!</p>
              <a routerLink="/courses" class="btn btn-primary" style="margin-top: 16px;">Browse Courses</a>
            </div>
          </ng-template>
        </div>

        <!-- Goals / Streak -->
        <div class="card streak-card">
          <div class="streak-header">
            <div class="streak-icon">🔥</div>
            <div class="streak-info">
              <div class="streak-value">4 Days</div>
              <div class="streak-label">Current Streak</div>
            </div>
          </div>
          
          <div class="divider"></div>
          
          <div class="learning-tips">
            <h4>Tip of the day</h4>
            <p>"Consistency is better than intensity. Study 15 minutes every day to see real progress."</p>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .activity-list {
      display: flex;
      flex-direction: column;
      gap: 16px;
    }
    .activity-item {
      display: flex;
      align-items: center;
      gap: 16px;
      padding: 12px;
      border-radius: var(--radius);
      background: var(--bg-hover);
      border: 1px solid var(--border-light);
    }
    .activity-icon {
      width: 32px;
      height: 32px;
      border-radius: 50%;
      background: var(--bg-elevated);
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 0.8rem;
      &.completed { background: rgba(16,185,129,0.2); color: var(--success); }
    }
    .activity-title { font-weight: 600; font-size: 0.95rem; }
    .activity-meta { font-size: 0.8rem; color: var(--text-muted); }

    .streak-card {
      background: linear-gradient(135deg, var(--bg-card), rgba(99,102,241,0.1));
    }
    .streak-header {
      display: flex;
      align-items: center;
      gap: 20px;
      .streak-icon { font-size: 3rem; }
      .streak-value { font-size: 2rem; font-weight: 800; }
      .streak-label { color: var(--text-muted); }
    }
    .learning-tips {
      h4 { margin-bottom: 8px; color: var(--cyan-light); }
      p { font-style: italic; font-size: 0.95rem; }
    }
  `]
})
export class DashboardComponent implements OnInit {
  progressService = inject(ProgressService);
  authService = inject(AuthService);

  stats?: ProgressStats;
  recentProgress: Progress[] = [];

  ngOnInit() {
    this.progressService.getStats().subscribe(res => this.stats = res);
    this.progressService.getMyProgress().subscribe(res => this.recentProgress = res.slice(0, 5));
  }
}
