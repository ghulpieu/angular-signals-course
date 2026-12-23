import { Routes } from '@angular/router';

import { Course } from './course/course';
import { courseLessonsResolver } from './course/course-lessons-resolver';
import { courseResolver } from './course/course-resolver';
import { isUserAuthenticated } from './guards/auth-guard';
import { Home } from './home/home';
import { Lessons } from './lessons/lessons';
import { LinkedSignalDemo } from './linked-signal-demo/linked-signal-demo';
import { Login } from './login/login';
import { ResourceDemo } from './resource-demo/resource-demo';

export const routes: Routes = [
  {
    path: '',
    component: Home,
    canActivate: [isUserAuthenticated],
  },
  {
    path: 'courses/:courseId',
    component: Course,
    canActivate: [isUserAuthenticated],
    resolve: { course: courseResolver, lessons: courseLessonsResolver },
  },
  {
    path: 'login',
    component: Login,
  },
  {
    path: 'lessons',
    component: Lessons,
  },
  {
    path: 'shopping-cart',
    component: LinkedSignalDemo,
  },
  {
    path: 'resource-demo',
    component: ResourceDemo,
  },
  {
    path: '**',
    redirectTo: '/',
  },
];
