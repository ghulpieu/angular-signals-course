import { inputBinding } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CoursesCardList } from './courses-card-list';

describe('CoursesCardList', () => {
  let component: CoursesCardList;
  let fixture: ComponentFixture<CoursesCardList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CoursesCardList],
    }).compileComponents();

    fixture = TestBed.createComponent(CoursesCardList, {
      bindings: [inputBinding('courses', () => [])],
    });
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
