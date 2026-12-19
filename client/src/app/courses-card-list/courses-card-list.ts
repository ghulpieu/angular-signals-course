import { NgOptimizedImage } from '@angular/common';
import { Component, inject, input, output } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { RouterLink } from '@angular/router';

import { ICourse } from '../models/course';

@Component({
  selector: 'courses-card-list',
  imports: [RouterLink, NgOptimizedImage],
  templateUrl: './courses-card-list.html',
  styleUrl: './courses-card-list.scss',
})
export class CoursesCardList {
  readonly courses = input.required<ICourse[]>();
}
