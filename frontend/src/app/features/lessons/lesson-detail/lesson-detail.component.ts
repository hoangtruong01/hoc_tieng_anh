import { Component, inject, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { LessonsService } from '@core/services/lessons.service';
import { ProgressService } from '@core/services/progress.service';
import { Lesson } from '@shared/interfaces/models';

@Component({
  selector: 'app-lesson-detail',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="lesson-page fade-in" *ngIf="lesson">
      <div class="lesson-header">
        <a [routerLink]="['/courses', lesson.courseId]" class="back-link">← Back to Course</a>
        <h1>{{ lesson.title }}</h1>
      </div>

      <div class="lesson-content-grid">
        <div class="main-content">
          <!-- Video Player Placeholder -->
          <div class="video-container card" *ngIf="lesson.videoUrl; else contentOnly">
            <!-- Simulated video player -->
            <div class="sim-player">
              <div class="play-icon">▶</div>
              <p>Lesson Video Content</p>
            </div>
          </div>
          
          <ng-template #contentOnly>
            <div class="content-text card">
              <div [innerHTML]="lesson.content"></div>
            </div>
          </ng-template>

          <div class="content-text card" *ngIf="lesson.videoUrl">
            <div [innerHTML]="lesson.content"></div>
          </div>
        </div>

        <div class="side-panel">
          <div class="card study-actions">
            <h3>Study Tools</h3>
            <p>Master this lesson with these activities.</p>
            
            <div class="action-list">
              <a [routerLink]="['/vocabulary', lesson.id]" class="action-item">
                <span class="icon">📖</span>
                <div class="info">
                  <div class="title">Learn Vocabulary</div>
                  <div class="meta">{{ lesson._count?.vocabularies }} words</div>
                </div>
              </a>
              
              <a [routerLink]="['/flashcards', lesson.id]" class="action-item">
                <span class="icon">🎴</span>
                <div class="info">
                  <div class="title">Practice Flashcards</div>
                  <div class="meta">Study session</div>
                </div>
              </a>
              
              <a [routerLink]="['/quiz', lesson.id]" class="action-item">
                <span class="icon">📝</span>
                <div class="info">
                  <div class="title">Take a Quiz</div>
                  <div class="meta">{{ lesson._count?.quizzes }} questions</div>
                </div>
              </a>
            </div>

            <button (click)="markAsComplete()" class="btn btn-primary btn-full" style="margin-top: 24px;">
              Mark as Completed
            </button>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .lesson-header {
      margin-bottom: 32px;
      .back-link { font-size: 0.9rem; color: var(--text-muted); margin-bottom: 8px; display: block; }
      h1 { font-size: 2rem; }
    }
    .lesson-content-grid {
      display: grid;
      grid-template-columns: 1fr 350px;
      gap: 32px;
      @media (max-width: 1024px) { grid-template-columns: 1fr; }
    }
    .video-container {
      padding: 0;
      aspect-ratio: 16/9;
      background: #000;
      overflow: hidden;
      margin-bottom: 24px;
      .sim-player {
        height: 100%;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        background: linear-gradient(135deg, #1e1e2f, #11111d);
        .play-icon { font-size: 4rem; color: var(--primary); opacity: 0.8; margin-bottom: 16px; }
      }
    }
    .content-text {
      padding: 32px;
      line-height: 1.8;
      font-size: 1.1rem;
      h1, h2, h3 { color: var(--text-primary); margin-top: 1.5em; margin-bottom: 0.8em; }
      ul { padding-left: 1.5em; margin-bottom: 1em; }
      li { color: var(--text-secondary); margin-bottom: 0.5em; }
    }
    .action-list {
      display: flex;
      flex-direction: column;
      gap: 12px;
      margin-top: 20px;
    }
    .action-item {
      display: flex;
      align-items: center;
      gap: 16px;
      padding: 16px;
      border-radius: var(--radius);
      background: var(--bg-hover);
      border: 1px solid var(--border-light);
      text-decoration: none;
      transition: all 0.2s ease;
      &:hover { border-color: var(--primary); transform: translateX(4px); }
      .icon { font-size: 1.5rem; }
      .title { font-weight: 600; color: var(--text-primary); }
      .meta { font-size: 0.75rem; color: var(--text-muted); }
    }
  `]
})
export class LessonDetailComponent implements OnInit {
  @Input() id!: string;
  private lessonsService = inject(LessonsService);
  private progressService = inject(ProgressService);
  lesson?: Lesson;

  ngOnInit() {
    this.lessonsService.getById(this.id).subscribe(res => this.lesson = res);
  }

  markAsComplete() {
    if (!this.lesson) return;
    this.progressService.updateProgress(this.lesson.courseId, this.lesson.id, true).subscribe({
      next: () => alert('Lesson completed!'),
      error: () => alert('Failed to update progress')
    });
  }
}
