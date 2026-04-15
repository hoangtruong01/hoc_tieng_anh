import { Component, inject, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CoursesService } from '@core/services/courses.service';
import { Course } from '@shared/interfaces/models';

@Component({
  selector: 'app-course-detail',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="course-detail fade-in" *ngIf="course">
      <div class="detail-header card">
        <div class="header-content">
          <div class="badge badge-cyan">{{ course.level }}</div>
          <h1>{{ course.title }}</h1>
          <p>{{ course.description }}</p>
          <div class="header-meta">
            <span>{{ course._count?.lessons }} Lessons</span> • 
            <span>Intermediate Level</span> • 
            <span>120 mins content</span>
          </div>
        </div>
        <div class="header-img">
          <img [src]="course.thumbnail || 'https://images.unsplash.com/photo-1546410531-bb4caa6b424d?w=800&q=80'" alt="course">
        </div>
      </div>

      <div class="lesson-list-section">
        <div class="section-title">
          <h3>Course Curriculum</h3>
          <p>Master these lessons to complete the course</p>
        </div>

        <div class="lessons-grid">
          <div class="lesson-card card" *ngFor="let lesson of course.lessons; let i = index">
            <div class="lesson-num">0{{ i + 1 }}</div>
            <div class="lesson-info">
              <h4>{{ lesson.title }}</h4>
              <p>{{ lesson.duration }} mins • Video & Quiz</p>
            </div>
            <a [routerLink]="['/lessons', lesson.id]" class="btn btn-secondary btn-sm">Start Lesson</a>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .detail-header {
      display: grid;
      grid-template-columns: 1fr 300px;
      gap: 40px;
      padding: 48px;
      background: linear-gradient(135deg, var(--bg-card), rgba(99,102,241,0.1));
      @media (max-width: 768px) { grid-template-columns: 1fr; }
    }
    .header-content {
      display: flex;
      flex-direction: column;
      gap: 16px;
      h1 { font-size: 2.5rem; }
      p { font-size: 1.1rem; }
    }
    .header-img {
      border-radius: var(--radius-lg);
      overflow: hidden;
      border: 1px solid var(--border);
      img { width: 100%; height: 100%; object-fit: cover; }
    }
    .lesson-list-section {
      margin-top: 48px;
      .section-title { margin-bottom: 32px; }
    }
    .lessons-grid {
      display: flex;
      flex-direction: column;
      gap: 16px;
    }
    .lesson-card {
      display: flex;
      align-items: center;
      gap: 24px;
      padding: 20px 32px;
      &:hover { border-color: var(--primary); }
    }
    .lesson-num {
      font-size: 2rem;
      font-weight: 800;
      color: var(--bg-hover);
      -webkit-text-stroke: 1px var(--border);
    }
    .lesson-info {
      flex: 1;
      h4 { margin-bottom: 4px; }
      p { font-size: 0.85rem; }
    }
  `]
})
export class CourseDetailComponent implements OnInit {
  @Input() id!: string;
  private coursesService = inject(CoursesService);
  course?: Course;

  ngOnInit() {
    this.coursesService.getById(this.id).subscribe(res => this.course = res);
  }
}
