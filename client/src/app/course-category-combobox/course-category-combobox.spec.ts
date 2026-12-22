// import { ComponentFixture, TestBed } from '@angular/core/testing';
// import { CourseCategoryCombobox } from './course-category-combobox';
// describe('CourseCategoryCombobox', () => {
//   let component: CourseCategoryCombobox;
//   let fixture: ComponentFixture<CourseCategoryCombobox>;
//   beforeEach(async () => {
//     await TestBed.configureTestingModule({
//       imports: [CourseCategoryCombobox],
//     }).compileComponents();
//     fixture = TestBed.createComponent(CourseCategoryCombobox);
//     component = fixture.componentInstance;
//     await fixture.whenStable();
//   });
//   it('should create', () => {
//     expect(component).toBeTruthy();
//   });
// });
import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { beforeEach, describe, expect, it } from 'vitest';

import { CourseCategory } from '../models/course-category';
import { CourseCategoryCombobox } from './course-category-combobox';

// Host component to cleanly test required inputs and two-way model() binding
@Component({
  imports: [CourseCategoryCombobox],
  template: ` <course-category-combobox [label]="label()" [(value)]="selectedCategory" /> `,
})
class TestHost {
  readonly label = signal('Course Category');
  readonly selectedCategory = signal<CourseCategory>('BEGINNER');
}

describe('CourseCategoryCombobox', () => {
  let hostFixture: ComponentFixture<TestHost>;
  let hostComponent: TestHost;
  let combobox: CourseCategoryCombobox;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TestHost],
    }).compileComponents();

    hostFixture = TestBed.createComponent(TestHost);
    hostComponent = hostFixture.componentInstance;
    await hostFixture.whenStable();

    combobox = hostFixture.debugElement.query(
      By.directive(CourseCategoryCombobox),
    ).componentInstance;
  });

  it('should create the component', () => {
    expect(combobox).toBeTruthy();
  });

  it('should receive the required label input', () => {
    expect(combobox.label()).toBe('Course Category');
  });

  it('should reflect initial and updated parent model values', async () => {
    expect(combobox.value()).toBe('BEGINNER');

    hostComponent.selectedCategory.set('ADVANCED');
    await hostFixture.whenStable();

    expect(combobox.value()).toBe('ADVANCED');
  });

  it('should update the model signal and notify the parent when onCategoryChanged is called', () => {
    combobox.onCategoryChanged('INTERMEDIATE');

    expect(combobox.value()).toBe('INTERMEDIATE');
    expect(hostComponent.selectedCategory()).toBe('INTERMEDIATE');
  });
});
