import { Component, effect, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import {
  MAT_DIALOG_DATA,
  MatDialog,
  MatDialogConfig,
  MatDialogRef,
} from '@angular/material/dialog';
import { firstValueFrom } from 'rxjs';

import { CourseCategoryCombobox } from '../course-category-combobox/course-category-combobox';
import { LoadingIndicator } from '../loading/loading';
import { MessagesService } from '../messages/messages-service';
import { ICourse } from '../models/course';
import { CourseCategory } from '../models/course-category';
import { IEditCourseDialogData } from '../models/edit-course-dialog-data';
import { CoursesService } from '../services/courses-service';
import { pxToRem } from '../shared/pipes/px-to-rem-pipe';

@Component({
  selector: 'edit-course-dialog',
  imports: [LoadingIndicator, ReactiveFormsModule, CourseCategoryCombobox],
  templateUrl: './edit-course-dialog.html',
  styleUrl: './edit-course-dialog.scss',
})
export class EditCourseDialog {
  private courseService = inject(CoursesService);
  private messagesService = inject(MessagesService);

  dialogRef = inject(MatDialogRef);

  data: IEditCourseDialogData = inject(MAT_DIALOG_DATA);

  fb = inject(FormBuilder);

  form = this.fb.group({
    title: [''],
    longDescription: [''],
    category: [''],
    iconUrl: [''],
  });

  readonly category = signal<CourseCategory>('BEGINNER');

  constructor() {
    this.form.patchValue({
      title: this.data.course?.title,
      longDescription: this.data.course?.longDescription,
      category: this.data.course?.category,
      iconUrl: this.data.course?.iconUrl,
    });
    // this.category.set(this.data.course?.category ?? 'BEGINNER');
    // effect(() => {
    //   console.log(`Course category bi-directional binding: ${this.category()}`);
    // });
  }

  onClose(): void {
    this.dialogRef.close();
  }

  async onSave(): Promise<void> {
    const courseProps = this.form.value as Partial<ICourse>;

    if (this.data.mode === 'update') {
      await this.saveCourse(this.data.course!.id, courseProps);
    } else if (this.data.mode === 'create') {
      await this.createCourse(courseProps);
    }
  }

  async createCourse(course: Partial<ICourse>): Promise<void> {
    try {
      const newCourse = await this.courseService.createCourse(course);
      this.dialogRef.close(newCourse);
    } catch (err) {
      console.error(err);
      this.messagesService.showMessage(`Error creating course!`, 'error');
    }
  }

  async saveCourse(courseId: string, changes: Partial<ICourse>): Promise<void> {
    try {
      const updatedCourse = await this.courseService.saveCourse(courseId, changes);
      this.dialogRef.close(updatedCourse);
    } catch (err: unknown) {
      console.error(err);
      this.messagesService.showMessage(`Failed to save the course!`, 'error');
    }
  }
}

export async function openEditCourseDialog(
  dialog: MatDialog,
  data: IEditCourseDialogData,
): Promise<ICourse> {
  const config = new MatDialogConfig();
  config.disableClose = true;
  config.autoFocus = true;
  config.width = pxToRem(400);
  config.data = data;

  const close$ = dialog.open(EditCourseDialog, config).afterClosed();

  return firstValueFrom(close$);
}
