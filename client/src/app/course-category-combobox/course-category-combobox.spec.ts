import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CourseCategoryCombobox } from './course-category-combobox';

describe('CourseCategoryCombobox', () => {
  let component: CourseCategoryCombobox;
  let fixture: ComponentFixture<CourseCategoryCombobox>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CourseCategoryCombobox],
    }).compileComponents();

    fixture = TestBed.createComponent(CourseCategoryCombobox);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
