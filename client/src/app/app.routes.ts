import { Routes } from '@angular/router';

// import { HomeComponent } from './home/home.component';
import { Login } from './login/login';

// import { LessonsComponent } from './lessons/lessons.component';
// import { ResourceDemoComponent } from './resource-demo/resource-demo.component';
// import { LinkedSignalDemoComponent } from './linked-signal/linked-signal-demo.component';

export const routes: Routes = [
  // {
  //   path: '',
  //   component: HomeComponent,
  // },
  {
    path: 'login',
    component: Login,
  },
  // {
  //   path: 'lessons',
  //   component: LessonsComponent,
  // },
  // {
  //   path: 'shopping-cart',
  //   component: LinkedSignalDemoComponent,
  // },
  // {
  //   path: 'resource-demo',
  //   component: ResourceDemoComponent,
  // },
  {
    path: '**',
    redirectTo: '/',
  },
];
