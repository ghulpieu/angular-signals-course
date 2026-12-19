import { Service } from '@angular/core';

import { environment } from '../../environments/environment';
import { ICourse } from '../models/course';

@Service()
export class CoursesFetchService {
  env = environment;

  async loadAllCourses(): Promise<ICourse[]> {
    // Use native Node.js fetch
    const response = await fetch(`${this.env.apiRoot}/courses`);
    const payload = await response.json();
    return payload.courses;
  }
}
