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
export class Lessons {}
