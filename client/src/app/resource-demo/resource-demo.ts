import { Component, effect, inject, resource, signal } from '@angular/core';
import { MatProgressSpinner } from '@angular/material/progress-spinner';

import { environment } from '../../environments/environment';
import { ILesson } from '../models/lesson';

@Component({
  selector: 'resource-demo',
  templateUrl: './resource-demo.html',
  styleUrls: ['./resource-demo.scss'],
  imports: [MatProgressSpinner],
})
export class ResourceDemo {
  env = environment;

  readonly search = signal<string>('');

  readonly lessons = signal<ILesson[]>([]);

  constructor() {
    effect(() => {
      console.log('searching lessons:', this.search());
    });
  }

  searchLessons(search: string): void {
    this.search.set(search);
  }

  reset(): void {
    /*empty*/
  }

  reload(): void {
    /*empty*/
  }
}
