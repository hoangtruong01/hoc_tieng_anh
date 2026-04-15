import { Component, inject, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { VocabularyService } from '@core/services/vocabulary.service';
import { Vocabulary } from '@shared/interfaces/models';

@Component({
  selector: 'app-flashcards',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="flashcards-page fade-in">
      <div class="page-header">
        <a [routerLink]="['/lessons', lessonId]" class="back-link">← Back to Lesson</a>
        <h1>Flashcards</h1>
        <p>Card {{ currentIdx + 1 }} of {{ vocabularies.length }}</p>
      </div>

      <div class="flashcard-container" *ngIf="vocabularies.length > 0">
        <div class="card flashcard" [class.flipped]="isFlipped" (click)="flip()">
          <div class="side front">
            <span class="label">WORD</span>
            <h2 class="word">{{ currentVocab.word }}</h2>
            <span class="ipa">{{ currentVocab.pronunciation }}</span>
            <div class="hint">Click to flip</div>
          </div>
          <div class="side back">
            <span class="label">MEANING</span>
            <h2 class="meaning">{{ currentVocab.meaning }}</h2>
            <div class="example" *ngIf="currentVocab.example">
              <span class="label-sm">EXAMPLE</span>
              <p>"{{ currentVocab.example }}"</p>
            </div>
            <div class="hint">Click to flip</div>
          </div>
        </div>

        <div class="controls">
          <button class="btn btn-secondary" (click)="prev()" [disabled]="currentIdx === 0">Prev</button>
          <button class="btn btn-primary" (click)="next()" [disabled]="currentIdx === vocabularies.length - 1">Next</button>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .flashcard-container { max-width: 500px; margin: 40px auto; perspective: 1000px; }
    .flashcard {
      height: 350px;
      position: relative;
      transform-style: preserve-3d;
      transition: transform 0.6s cubic-bezier(0.4, 0, 0.2, 1);
      cursor: pointer;
      padding: 0;
      &.flipped { transform: rotateY(180deg); }
    }
    .side {
      position: absolute;
      width: 100%;
      height: 100%;
      backface-visibility: hidden;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 40px;
      text-align: center;
      border-radius: var(--radius-xl);
      .label { font-size: 0.75rem; font-weight: 800; color: var(--text-muted); position: absolute; top: 32px; }
      .hint { font-size: 0.8rem; color: var(--text-muted); position: absolute; bottom: 32px; }
    }
    .front {
      background: var(--bg-card);
      .word { font-size: 3rem; color: var(--primary-light); }
      .ipa { color: var(--text-secondary); margin-top: 12px; }
    }
    .back {
      background: var(--bg-elevated);
      transform: rotateY(180deg);
      .meaning { font-size: 2.5rem; color: var(--cyan-light); }
      .example { margin-top: 32px; border-top: 1px solid var(--border-light); padding-top: 24px; }
      .label-sm { font-size: 0.65rem; color: var(--text-muted); display: block; margin-bottom: 8px; }
    }
    .controls { display: flex; justify-content: center; gap: 16px; margin-top: 32px; }
  `]
})
export class FlashcardsComponent implements OnInit {
  @Input() lessonId!: string;
  private vocabService = inject(VocabularyService);

  vocabularies: Vocabulary[] = [];
  currentIdx = 0;
  isFlipped = false;

  get currentVocab() { return this.vocabularies[this.currentIdx]; }

  ngOnInit() {
    this.vocabService.getByLesson(this.lessonId).subscribe(res => this.vocabularies = res);
  }

  flip() { this.isFlipped = !this.isFlipped; }
  
  next() {
    if (this.currentIdx < this.vocabularies.length - 1) {
      this.isFlipped = false;
      setTimeout(() => this.currentIdx++, 150);
    }
  }

  prev() {
    if (this.currentIdx > 0) {
      this.isFlipped = false;
      setTimeout(() => this.currentIdx--, 150);
    }
  }
}
