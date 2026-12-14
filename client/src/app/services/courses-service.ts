import { HttpClient } from '@angular/common/http';
import { Service } from '@angular/core';
import { firstValueFrom } from 'rxjs';

import { environment } from '../../environments/environment';
import { ICourse } from '../models/course';
import { IGetCoursesResponse } from '../models/get-courses-response';

@Service()
export class CoursesService {}
