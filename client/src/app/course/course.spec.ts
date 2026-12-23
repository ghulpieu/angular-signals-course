import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';
import { beforeEach, describe, expect, it } from 'vitest';

import { ICourse } from '../models/course';
import { ILesson } from '../models/lesson';
import { Course } from './course';

describe('Course', () => {
  let component: Course;
  let fixture: ComponentFixture<Course>;

  const mockCourse: Partial<ICourse> = {
    id: '1',
    title: 'Angular 22 Testing Mastery',
    iconUrl: 'https://example.com',
    longDescription: 'Complete guide to Vitest in Angular 22',
    category: 'BEGINNER',
    lessonsCount: 2,
  };

  const mockLessons: ILesson[] = [
    {
      id: '101',
      description: 'Intro to Vitest',
      duration: '05:00',
      seqNo: 1,
      courseId: 1,
      videoId: '1',
    },
    {
      id: '102',
      description: 'Testing Route Resolvers',
      duration: '08:30',
      seqNo: 2,
      courseId: 1,
      videoId: '2',
    },
  ];

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Course],
      providers: [
        {
          provide: ActivatedRoute,
          useValue: {
            snapshot: {
              data: {
                course: mockCourse,
                lessons: mockLessons,
              },
            },
          },
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(Course);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should populate course and lessons signals from route snapshot data on init', () => {
    expect(component.course()).toEqual(mockCourse);
    expect(component.lessons()).toEqual(mockLessons);
    expect(component.lessons().length).toBe(2);
  });
});
