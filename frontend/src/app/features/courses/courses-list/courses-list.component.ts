import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CoursesService } from '@core/services/courses.service';
import { Course } from '@shared/interfaces/models';

@Component({
  selector: 'app-courses-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="courses-page fade-in">
      <div class="page-header">
        <h1>Explore <span class="gradient-text">Courses</span></h1>
        <p>Choose a course that fits your current English level.</p>
      </div>

      <div class="grid grid-3" *ngIf="!loading; else loadingTpl">
        <div class="card course-card" *ngFor="let course of courses">
          <div class="course-thumb">
            <img [src]="course.thumbnail || 'https://images.unsplash.com/photo-1546410531-bb4caa6b424d?w=800&q=80'" alt="course">
            <div class="course-badge">{{ course.level }}</div>
          </div>
          <div class="course-body">
            <h3>{{ course.title }}</h3>
            <p>{{ course.description }}</p>
            <div class="course-meta">
              <span>📖 {{ course._count?.lessons || 0 }} Lessons</span>
              <span>⭐ Featured</span>
            </div>
            <a [routerLink]="['/courses', course.id]" class="btn btn-primary btn-full">View Course</a>
          </div>
        </div>
      </div>

      <ng-template #loadingTpl>
        <div class="loading">
          <div class="spinner"></div>
          <span>Loading courses...</span>
        </div>
      </ng-template>

      <div class="empty-state" *ngIf="!loading && courses.length === 0">
        <div class="icon">🔍</div>
        <p>No courses found. Check back later!</p>
      </div>
    </div>
  `,
  styles: [`
    .course-card {
      padding: 0;
      overflow: hidden;
      display: flex;
      flex-direction: column;
      &:hover { .course-thumb img { transform: scale(1.05); } }
    }
    .course-thumb {
      height: 180px;
      overflow: hidden;
      position: relative;
      img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.5s ease; }
      .course-badge {
        position: absolute;
        top: 12px;
        right: 12px;
        background: rgba(0,0,0,0.6);
        backdrop-filter: blur(8px);
        padding: 4px 12px;
        border-radius: 100px;
        font-size: 0.75rem;
        font-weight: 700;
        color: var(--cyan-light);
        border: 1px solid var(--border);
      }
    }
    .course-body {
      padding: 24px;
      flex: 1;
      display: flex;
      flex-direction: column;
      gap: 12px;
      h3 { font-size: 1.25rem; }
      p { font-size: 0.9rem; line-height: 1.5; height: 3em; overflow: hidden; }
    }
    .course-meta {
      display: flex;
      gap: 16px;
      font-size: 0.8rem;
      color: var(--text-muted);
      margin-top: auto;
    }
  `]
})
export class CoursesListComponent implements OnInit {
  private coursesService = inject(CoursesService);
  courses: Course[] = [];
  loading = true;

  ngOnInit() {
    this.coursesService.getAll().subscribe({
      next: (res) => {
        this.courses = res;
        this.loading = false;
      },
      error: () => this.loading = false
    });
  }
}
