import { Component, ElementRef, inject, signal, viewChild } from '@angular/core';

import { ILesson } from '../models/lesson';
import { LessonsService } from '../services/lessons-service';
import { LessonDetail } from './lesson-detail/lesson-detail';

@Component({
  selector: 'lessons',
  imports: [LessonDetail],
  templateUrl: './lessons.html',
  styleUrl: './lessons.scss',
})
export class Lessons {
  lessonsService = inject(LessonsService);
  readonly mode = signal<'master' | 'detail'>('master');
  readonly lessons = signal<ILesson[]>([]);
  readonly selectedLesson = signal<ILesson | null>(null);
  readonly searchInput = viewChild.required<ElementRef>('search');

  async onSearch(): Promise<void> {
    const query = this.searchInput()?.nativeElement.value;
    console.log('search query', query);

    const results = await this.lessonsService.loadLessons({ query });

    this.lessons.set(results);
  }

  onLessonSelected(lesson: ILesson): void {
    this.mode.set('detail');
    this.selectedLesson.set(lesson);
  }

  onCancel(): void {
    this.mode.set('master');
  }

  onLessonUpdated(lesson: ILesson): void {
    this.lessons.update((lessons) => lessons.map((l) => (l.id === lesson.id ? lesson : l)));
  }
}
