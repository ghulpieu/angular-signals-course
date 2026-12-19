import { Service } from '@angular/core';

import { environment } from '../../environments/environment';
import { ICourse } from '../models/course';

@Service()
export class CoursesFetchService {
  env = environment;

  // Uses native Node.js fetch
  //

  async loadAllCourses(): Promise<ICourse[]> {
    const response = await fetch(`${this.env.apiRoot}/courses`);
    const payload = await response.json();
    return payload.courses;
  }

  async createCourse(course: Partial<ICourse>): Promise<ICourse> {
    const response = await fetch(`${this.env.apiRoot}/courses`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(course),
    });

    // Return the Promise since there is no try-catch block
    return response.json();
  }

  async saveCourse(courseId: string, changes: Partial<ICourse>): Promise<ICourse> {
    const response = await fetch(`${this.env.apiRoot}/courses/${courseId}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(changes),
    });

    // Return the Promise since there is no try-catch block
    return response.json();
  }

  async deleteCourse(courseId: string): Promise<void> {
    await fetch(`${this.env.apiRoot}/courses/${courseId}`, {
      method: 'DELETE',
    });
  }
}
