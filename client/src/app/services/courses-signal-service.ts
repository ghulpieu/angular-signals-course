import { httpResource } from '@angular/common/http';
import { Service } from '@angular/core';

import { environment } from '../../environments/environment';
import { ICourse } from '../models/course';
import { IGetCoursesResponse } from '../models/get-courses-response';

@Service()
export class CoursesSignalService {
  private readonly env = environment;

  readonly coursesResource = httpResource<ICourse[]>(() => `${this.env.apiRoot}/courses`, {
    defaultValue: [],
    parse: (response) => (response as IGetCoursesResponse).courses,
  });

  // Optional: Convenience method to trigger a manual refresh
  refreshCourses(): void {
    this.coursesResource.reload();
  }
}
