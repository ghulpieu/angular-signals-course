import { Component } from '@angular/core';

import { MessagesService } from '../../messages/messages-service';
import { ILesson } from '../../models/lesson';
import { LessonsService } from '../../services/lessons-service';

@Component({
  imports: [],
  selector: 'lesson-detail',
  styleUrl: './lesson-detail.scss',
  templateUrl: './lesson-detail.html',
})
export class LessonDetail {}
