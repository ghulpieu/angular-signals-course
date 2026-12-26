import { Component, effect, resource, signal } from '@angular/core';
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

  readonly lessons = resource<ILesson[], { search: string }>({
    params: () => ({
      search: this.search(),
    }),
    loader: async ({ params, abortSignal }) => {
      const response = await fetch(
        `${this.env.apiRoot}/search-lessons?query=${params.search}&courseId=18`,
        { signal: abortSignal },
      );
      const json = await response.json();
      return json.lessons;
    },
  });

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
