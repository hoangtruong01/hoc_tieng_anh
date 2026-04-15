import { Component, inject, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { VocabularyService } from '@core/services/vocabulary.service';
import { Vocabulary } from '@shared/interfaces/models';

@Component({
  selector: 'app-vocabulary',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="vocab-page fade-in">
      <div class="page-header">
        <a [routerLink]="['/lessons', lessonId]" class="back-link">← Back to Lesson</a>
        <h1>Vocabulary List</h1>
        <p>Learn new words from this lesson</p>
      </div>

      <div class="vocab-list">
        <div class="vocab-item card" *ngFor="let v of vocabularies">
          <div class="vocab-main">
            <div class="word-group">
              <h2 class="word">{{ v.word }}</h2>
              <span class="ipa" *ngIf="v.pronunciation">{{ v.pronunciation }}</span>
            </div>
            <button class="audio-btn">🔊</button>
          </div>
          
          <div class="divider"></div>
          
          <div class="vocab-details">
            <div class="detail">
              <span class="label">MEANING</span>
              <p class="value">{{ v.meaning }}</p>
            </div>
            <div class="detail" *ngIf="v.example">
              <span class="label">EXAMPLE</span>
              <p class="value italic">"{{ v.example }}"</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .back-link { color: var(--text-muted); font-size: 0.9rem; margin-bottom: 8px; display: block; }
    .vocab-list { display: grid; gap: 24px; max-width: 800px; margin: 0 auto; }
    .vocab-item { padding: 32px; border-left: 4px solid var(--primary); }
    .vocab-main { display: flex; align-items: center; justify-content: space-between; }
    .word-group {
      display: flex;
      align-items: baseline;
      gap: 16px;
      .word { font-size: 2rem; color: var(--primary-light); }
      .ipa { color: var(--text-muted); font-family: 'Inter', sans-serif; font-size: 1.1rem; }
    }
    .audio-btn {
      width: 44px;
      height: 44px;
      border-radius: 50%;
      background: var(--bg-hover);
      border: 1px solid var(--border);
      color: var(--text-primary);
      cursor: pointer;
      &:hover { background: var(--primary); border-color: var(--primary); }
    }
    .vocab-details {
      display: flex;
      flex-direction: column;
      gap: 16px;
      .detail {
        .label { font-size: 0.7rem; font-weight: 800; color: var(--text-muted); letter-spacing: 0.1em; }
        .value { color: var(--text-secondary); font-size: 1.1rem; margin-top: 4px; }
        .italic { font-style: italic; color: var(--cyan-light); }
      }
    }
  `]
})
export class VocabularyComponent implements OnInit {
  @Input() lessonId!: string;
  private vocabService = inject(VocabularyService);
  vocabularies: Vocabulary[] = [];

  ngOnInit() {
    this.vocabService.getByLesson(this.lessonId).subscribe(res => this.vocabularies = res);
  }
}
