import { Service } from '@angular/core';

import { environment } from '../../environments/environment';
import { ICourse } from '../models/course';

@Service()
export class CoursesFetchService {
  env = environment;
}
