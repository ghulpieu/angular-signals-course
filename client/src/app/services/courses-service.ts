import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { firstValueFrom } from 'rxjs';

import { environment } from '../../environments/environment';
import { ICourse } from '../models/course';
import { IGetCoursesResponse } from '../models/get-courses-response';

@Service()
export class CoursesService {
  private readonly env = environment;

  // Uses Angular HttpClient
  //

  http = inject(HttpClient);

  async loadAllCourses(): Promise<ICourse[]> {
    const courses$ = this.http.get<IGetCoursesResponse>(`${this.env.apiRoot}/courses`);
    const response = await firstValueFrom(courses$);
    return response.courses;
  }

  async getCourseById(courseId: string): Promise<ICourse> {
    const course$ = this.http.get<ICourse>(`${this.env.apiRoot}/courses/${courseId}`);

    // Return the Promise since there is no try-catch block
    return await firstValueFrom(course$);
  }

  async createCourse(course: Partial<ICourse>): Promise<ICourse> {
    const course$ = this.http.post<ICourse>(`${this.env.apiRoot}/courses`, course);

    // Return the Promise since there is no try-catch block
    return firstValueFrom(course$);
  }

  async saveCourse(courseId: string, changes: Partial<ICourse>): Promise<ICourse> {
    const course$ = this.http.put<ICourse>(`${this.env.apiRoot}/courses/${courseId}`, changes);

    // Return the Promise since there is no try-catch block
    return firstValueFrom(course$);
  }

  async deleteCourse(courseId: string): Promise<object> {
    const delete$ = this.http.delete(`${this.env.apiRoot}/courses/${courseId}`);

    // Return the Promise since there is no try-catch block
    return firstValueFrom(delete$);
  }
}
