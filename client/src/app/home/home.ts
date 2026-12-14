import { Component, computed, effect, inject, Injector, signal } from '@angular/core';
import {
  outputFromObservable,
  outputToObservable,
  toObservable,
  toSignal,
} from '@angular/core/rxjs-interop';
import { MatDialog } from '@angular/material/dialog';
import { MatTab, MatTabGroup } from '@angular/material/tabs';
import { catchError, from, throwError } from 'rxjs';

import { CoursesCardList } from '../courses-card-list/courses-card-list';
import { MessagesService } from '../messages/messages-service';
import { ICourse, sortCoursesBySeqNo } from '../models/course';
import { CoursesService } from '../services/courses-service';

@Component({
  selector: 'home',
  imports: [MatTabGroup, MatTab, CoursesCardList],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {}
