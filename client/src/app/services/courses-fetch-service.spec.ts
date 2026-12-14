import { TestBed } from '@angular/core/testing';

import { CoursesFetchService } from './courses-fetch-service';

describe('CoursesFetchService', () => {
  let service: CoursesFetchService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CoursesFetchService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
