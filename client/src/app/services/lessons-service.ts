import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { firstValueFrom } from 'rxjs';

import { environment } from '../../environments/environment';
import { IGetLessonsResponse } from '../models/get-lessons-response';
import { ILesson } from '../models/lesson';

@Service()
export class LessonsService {
  env = environment;
}
