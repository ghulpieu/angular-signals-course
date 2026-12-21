import { NgOptimizedImage, NgTemplateOutlet } from '@angular/common';
import { Component, inject, input, output } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { RouterLink } from '@angular/router';

import { openEditCourseDialog } from '../edit-course-dialog/edit-course-dialog';
import { ICourse } from '../models/course';

@Component({
  selector: 'courses-card-list',
  imports: [RouterLink, NgOptimizedImage, NgTemplateOutlet],
  templateUrl: './courses-card-list.html',
  styleUrl: './courses-card-list.scss',
})
export class CoursesCardList {
  readonly courses = input.required<ICourse[]>();

  readonly courseUpdated = output<ICourse>();

  readonly courseDeleted = output<string>();

  dialog = inject(MatDialog);

  async onEditCourse(course: ICourse): Promise<void> {
    const newCourse = await openEditCourseDialog(this.dialog, {
      mode: 'update',
      title: 'Update Existing Course',
      course,
    });
    if (!newCourse) {
      return;
    }
    console.log(`Course edited:`, newCourse);
    this.courseUpdated.emit(newCourse);
  }

  onCourseDeleted(course: ICourse): void {
    this.courseDeleted.emit(course.id);
  }
}
