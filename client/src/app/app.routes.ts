import { Routes } from '@angular/router';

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
