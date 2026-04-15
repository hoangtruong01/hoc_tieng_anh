import { Component, inject, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { QuizService } from '@core/services/quiz.service';
import { Quiz, QuizResult } from '@shared/interfaces/models';

@Component({
  selector: 'app-quiz',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="quiz-page fade-in">
      <div class="page-header" *ngIf="!showResult">
        <a [routerLink]="['/lessons', lessonId]" class="back-link">← Back to Lesson</a>
        <h1>Knowledge Quiz</h1>
        <p>Question {{ currentIdx + 1 }} of {{ quizzes.length }}</p>
      </div>

      <div class="quiz-container" *ngIf="quizzes.length > 0 && !showResult">
        <div class="card quiz-card">
          <div class="progress-bar">
            <div class="progress-fill" [style.width.%]="(currentIdx / quizzes.length) * 100"></div>
          </div>
          
          <h2 class="question">{{ currentQuiz.question }}</h2>
          
          <div class="options">
            <button 
              *ngFor="let opt of currentQuiz.options" 
              class="option-btn"
              [class.selected]="selectedAnswer === opt"
              (click)="selectOption(opt)"
            >
              {{ opt }}
            </button>
          </div>

          <button 
            class="btn btn-primary btn-full btn-lg" 
            [disabled]="!selectedAnswer || loading"
            (click)="submitAnswer()"
          >
            {{ loading ? 'Checking...' : 'Check Answer' }}
          </button>
        </div>
      </div>

      <!-- Result View -->
      <div class="result-container fade-in" *ngIf="showResult">
        <div class="card result-card">
          <div class="result-header">
            <div class="score-circle">
              <span class="score-val">{{ score }}</span>
              <span class="score-total">/ {{ quizzes.length }}</span>
            </div>
            <h2>Quiz Completed!</h2>
            <p>You've earned {{ (score / quizzes.length) * 100 }} points.</p>
          </div>

          <div class="result-actions">
            <button (click)="restart()" class="btn btn-secondary">Try Again</button>
            <a [routerLink]="['/lessons', lessonId]" class="btn btn-primary">Back to Lesson</a>
          </div>
        </div>
      </div>

      <div class="loading" *ngIf="quizzes.length === 0 && !showResult">
        <div class="spinner"></div>
      </div>
    </div>
  `,
  styles: [`
    .quiz-container { max-width: 680px; margin: 0 auto; }
    .quiz-card { padding: 48px; border-top: 4px solid var(--primary); }
    .progress-bar { height: 6px; background: var(--bg-hover); border-radius: 3px; margin-bottom: 32px; overflow: hidden; }
    .progress-fill { height: 100%; background: var(--primary); transition: width 0.3s ease; }
    .question { margin-bottom: 32px; line-height: 1.4; color: var(--text-primary); }
    .options { display: flex; flex-direction: column; gap: 12px; margin-bottom: 32px; }
    .option-btn {
      padding: 16px 24px;
      border-radius: var(--radius);
      background: var(--bg-hover);
      border: 1px solid var(--border-light);
      color: var(--text-secondary);
      text-align: left;
      font-size: 1rem;
      cursor: pointer;
      transition: all 0.2s ease;
      &:hover { border-color: var(--primary); background: var(--bg-elevated); }
      &.selected { border-color: var(--primary); background: rgba(99,102,241,0.1); color: var(--primary-light); }
    }
    .result-card { text-align: center; padding: 60px; max-width: 500px; margin: 0 auto; }
    .score-circle {
      width: 120px;
      height: 120px;
      border-radius: 50%;
      background: linear-gradient(135deg, var(--primary), var(--cyan));
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      margin: 0 auto 24px;
      box-shadow: 0 0 30px rgba(99,102,241,0.3);
      .score-val { font-size: 2.5rem; font-weight: 800; color: white; line-height: 1; }
      .score-total { font-size: 1rem; color: rgba(255,255,255,0.7); }
    }
    .result-actions { margin-top: 40px; display: flex; gap: 16px; justify-content: center; }
  `]
})
export class QuizComponent implements OnInit {
  @Input() lessonId!: string;
  private quizService = inject(QuizService);

  quizzes: Quiz[] = [];
  currentIdx = 0;
  selectedAnswer = '';
  loading = false;
  score = 0;
  showResult = false;

  get currentQuiz() { return this.quizzes[this.currentIdx]; }

  ngOnInit() {
    this.quizService.getByLesson(this.lessonId).subscribe(res => this.quizzes = res);
  }

  selectOption(opt: string) { this.selectedAnswer = opt; }

  submitAnswer() {
    this.loading = true;
    this.quizService.submitAnswer(this.currentQuiz.id, this.selectedAnswer).subscribe(res => {
      if (res.isCorrect) this.score++;
      
      setTimeout(() => {
        this.loading = false;
        this.selectedAnswer = '';
        if (this.currentIdx < this.quizzes.length - 1) {
          this.currentIdx++;
        } else {
          this.showResult = true;
        }
      }, 500);
    });
  }

  restart() {
    this.currentIdx = 0;
    this.score = 0;
    this.showResult = false;
  }
}
