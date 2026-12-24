import {
  Component,
  computed,
  effect,
  inject,
  Injector,
  OnInit,
  signal,
  viewChild,
} from '@angular/core';
import {
  outputFromObservable,
  outputToObservable,
  toObservable,
  toSignal,
} from '@angular/core/rxjs-interop';
import { MatDialog } from '@angular/material/dialog';
import { MatTab, MatTabContent, MatTabGroup } from '@angular/material/tabs';
import { catchError, from, throwError } from 'rxjs';

import { CoursesCardList } from '../courses-card-list/courses-card-list';
import { openEditCourseDialog } from '../edit-course-dialog/edit-course-dialog';
import { LoadingService } from '../loading/loading-service';
import { MessagesService } from '../messages/messages-service';
import { ICourse, sortCoursesBySeqNo } from '../models/course';
import { CoursesService } from '../services/courses-service';

// import { CoursesSignalService } from '../services/courses-signal-service';
// import { CoursesFetchService } from '../services/courses-fetch-service';

@Component({
  selector: 'home',
  imports: [MatTabGroup, MatTab, CoursesCardList, MatTabContent],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {
  // // Uses latest signal based httpResource to fetch backend data
  /*   
  private readonly coursesService = inject(CoursesSignalService);

  readonly coursesResource = this.coursesService.coursesResource;
  readonly courses = this.coursesResource.value;

  constructor() {
    effect(() => {
      const err = this.coursesResource.error();
      if (err) {
        alert('Error loading courses!');
        console.error(err);
        return;
      }
      if (!this.coursesResource.isLoading()) {
        console.log('All courses loaded:', this.courses());
      }
    });
  }
 */

  // Uses HttpClient to fetch backend data
  private coursesService = inject(CoursesService);
  private messagesService = inject(MessagesService);

  readonly #courses = signal<ICourse[]>([]);

  dialog = inject(MatDialog);

  readonly beginnerCourses = computed(() => {
    const courses = this.#courses();
    return courses.filter((course) => course.category === 'BEGINNER');
  });

  readonly advancedCourses = computed(() => {
    const courses = this.#courses();
    return courses.filter((course) => course.category === 'ADVANCED');
  });

  readonly beginnersList = viewChild<CoursesCardList>('beginnersList');

  constructor() {
    effect(() => {
      console.log(`beginnersList: `, this.beginnersList());
    });

    effect(() => {
      console.log(`Beginner courses: `, this.beginnerCourses());
      console.log(`Advanced courses: `, this.advancedCourses());
    });

    void this.loadCourses().then(() => console.log('All courses loaded:', this.#courses()));
  }

  async loadCourses(): Promise<void> {
    try {
      const courses = await this.coursesService.loadAllCourses();
      this.#courses.set(courses.sort(sortCoursesBySeqNo));
    } catch (err) {
      console.error(err);
      this.messagesService.showMessage(`Error loading courses!`, 'error');
    }
  }

  onCourseUpdated(updatedCourse: ICourse): void {
    const courses = this.#courses();
    const newCourses = courses.map((course) =>
      course.id === updatedCourse.id ? updatedCourse : course,
    );
    this.#courses.set(newCourses);
  }

  async onCourseDeleted(courseId: string): Promise<void> {
    try {
      await this.coursesService.deleteCourse(courseId);
      const courses = this.#courses();
      const newCourses = courses.filter((course) => course.id !== courseId);
      this.#courses.set(newCourses);
    } catch (err) {
      console.error(err);
      this.messagesService.showMessage(`Error deleting course!`, 'error');
    }
  }

  async onAddCourse(): Promise<void> {
    const newCourse = await openEditCourseDialog(this.dialog, {
      mode: 'create',
      title: 'Create New Course',
    });
    if (!newCourse) {
      return;
    }

    const newCourses = [...this.#courses(), newCourse];
    this.#courses.set(newCourses);
  }
}
