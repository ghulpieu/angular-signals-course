import { TestBed } from '@angular/core/testing';
import { ResolveFn } from '@angular/router';

import { ILesson } from '../models/lesson';
import { courseLessonsResolver } from './course-lessons-resolver';

describe('courseLessonsResolver', () => {
  const executeResolver: ResolveFn<ILesson[]> = (...resolverParameters) =>
    TestBed.runInInjectionContext(() => courseLessonsResolver(...resolverParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeResolver).toBeTruthy();
  });
});
