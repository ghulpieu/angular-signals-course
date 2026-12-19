import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { firstValueFrom } from 'rxjs';

import { environment } from '../../environments/environment';
import { ICourse } from '../models/course';
import { IGetCoursesResponse } from '../models/get-courses-response';

@Service()
export class CoursesService {
  private readonly env = environment;

  http = inject(HttpClient);

  // Uses Angular HttpClient
  async loadAllCourses(): Promise<ICourse[]> {
    const courses$ = this.http.get<IGetCoursesResponse>(`${this.env.apiRoot}/courses`);
    const response = await firstValueFrom(courses$);
    return response.courses;
  }
}
