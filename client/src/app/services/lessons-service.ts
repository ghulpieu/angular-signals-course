import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { firstValueFrom } from 'rxjs';

import { environment } from '../../environments/environment';
import { IGetLessonsResponse } from '../models/get-lessons-response';
import { ILesson } from '../models/lesson';

@Service()
export class LessonsService {
  env = environment;

  http = inject(HttpClient);

  async loadLessons(config: { courseId?: string; query?: string }): Promise<ILesson[]> {
    const { courseId, query } = config;

    let params = new HttpParams();
    if (courseId) {
      params = params.set('courseId', courseId);
    }
    if (query) {
      params = params.set('query', query);
    }

    const lessons$ = this.http.get<IGetLessonsResponse>(`${this.env.apiRoot}/search-lessons`, {
      params,
    });
    const response = await firstValueFrom(lessons$);
    return response.lessons;
  }
}
