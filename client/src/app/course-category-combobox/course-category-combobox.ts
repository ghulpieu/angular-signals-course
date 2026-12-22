import { Component, input, model } from '@angular/core';

import { CourseCategory } from '../models/course-category';

@Component({
  imports: [],
  selector: 'course-category-combobox',
  styleUrl: './course-category-combobox.scss',
  templateUrl: './course-category-combobox.html',
})
export class CourseCategoryCombobox {
  readonly label = input.required<string>();

  readonly value = model.required<CourseCategory>();

  onCategoryChanged(category: string): void {
    this.value.set(category as CourseCategory);
  }
}
