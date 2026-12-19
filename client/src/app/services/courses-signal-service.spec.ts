import { TestBed } from '@angular/core/testing';

import { CoursesSignalService } from './courses-signal-service';

describe('CoursesSignalService', () => {
  let service: CoursesSignalService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CoursesSignalService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
