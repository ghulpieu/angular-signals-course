import { Component, effect, inject, signal } from '@angular/core';
import { FormBuilder /* , ReactiveFormsModule */ } from '@angular/forms';
import {
  MAT_DIALOG_DATA,
  MatDialog,
  MatDialogConfig,
  MatDialogRef,
} from '@angular/material/dialog';

import { CourseCategoryCombobox } from '../course-category-combobox/course-category-combobox';
import { LoadingIndicator } from '../loading/loading';
import { ICourse } from '../models/course';
import { CourseCategory } from '../models/course-category';
import { IEditCourseDialogData } from '../models/edit-course-dialog-data';
import { CoursesService } from '../services/courses-service';

@Component({
  selector: 'edit-course-dialog',
  standalone: true,
  imports: [
    LoadingIndicator,
    // ReactiveFormsModule,
    CourseCategoryCombobox,
  ],
  templateUrl: './edit-course-dialog.html',
  styleUrl: './edit-course-dialog.scss',
})
export class EditCourseDialog {}
