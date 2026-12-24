import { Component, inject, input, output } from '@angular/core';

import { MessagesService } from '../../messages/messages-service';
import { ILesson } from '../../models/lesson';
import { LessonsService } from '../../services/lessons-service';

@Component({
  imports: [],
  selector: 'lesson-detail',
  styleUrl: './lesson-detail.scss',
  templateUrl: './lesson-detail.html',
})
export class LessonDetail {
  lessonsService = inject(LessonsService);
  messagesService = inject(MessagesService);

  readonly lesson = input.required<ILesson | null>();

  readonly lessonUpdated = output<ILesson>();
  readonly canceled = output();

  onCancel(): void {
    this.canceled.emit();
  }

  async onSave(description: string): Promise<void> {
    try {
      const lesson = this.lesson();

      const updatedLesson = await this.lessonsService.saveLesson(lesson!.id, { description });
      this.lessonUpdated.emit(updatedLesson);
    } catch (err) {
      console.error(err);
      this.messagesService.showMessage(`Error saving lesson!`, 'error');
    }
  }
}
