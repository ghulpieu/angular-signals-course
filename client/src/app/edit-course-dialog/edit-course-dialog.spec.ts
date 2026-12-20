import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MAT_DIALOG_DATA, MatDialog, MatDialogRef } from '@angular/material/dialog';
import { of } from 'rxjs';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { ICourse } from '../models/course';
import { CourseCategory } from '../models/course-category';
import { IEditCourseDialogData } from '../models/edit-course-dialog-data';
import { CoursesService } from '../services/courses-service';
import { EditCourseDialog, openEditCourseDialog } from './edit-course-dialog';

describe('EditCourseDialog', () => {
  let component: EditCourseDialog;
  let fixture: ComponentFixture<EditCourseDialog>;

  let dialogRefMock: { close: ReturnType<typeof vi.fn> };
  let coursesServiceMock: { saveCourse: ReturnType<typeof vi.fn> };

  const mockCourse: ICourse = {
    id: 'course-1',
    title: 'Angular 22 Deep Dive',
    longDescription: 'Master signals and standalone components.',
    category: 'BEGINNER' as CourseCategory,
    iconUrl: 'https://example.com',
  } as ICourse;

  const mockDialogData: IEditCourseDialogData = {
    mode: 'update',
    title: 'Edit Course',
    course: mockCourse,
  };

  beforeEach(async () => {
    dialogRefMock = {
      close: vi.fn(),
    };

    coursesServiceMock = {
      saveCourse: vi.fn(),
    };

    await TestBed.configureTestingModule({
      // Standalone components go in `imports`, NOT `declarations` or `providers`
      imports: [EditCourseDialog],
      providers: [
        { provide: MatDialogRef, useValue: dialogRefMock },
        { provide: MAT_DIALOG_DATA, useValue: mockDialogData },
        { provide: CoursesService, useValue: coursesServiceMock },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(EditCourseDialog);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create and patch form values from MAT_DIALOG_DATA', () => {
    expect(component).toBeTruthy();
    expect(component.form.value).toEqual({
      title: mockCourse.title,
      longDescription: mockCourse.longDescription,
      category: mockCourse.category,
      iconUrl: mockCourse.iconUrl,
    });
  });

  it('should close the dialog without data when onClose is called', () => {
    component.onClose();

    expect(dialogRefMock.close).toHaveBeenCalledTimes(1);
    expect(dialogRefMock.close).toHaveBeenCalledWith();
  });

  it('should save the course and close the dialog with the updated course on success', async () => {
    const updatedChanges = { title: 'Updated Angular Title' };
    const updatedCourse: ICourse = { ...mockCourse, ...updatedChanges };

    component.form.patchValue(updatedChanges);
    coursesServiceMock.saveCourse.mockResolvedValue(updatedCourse);

    await component.onSave();

    expect(coursesServiceMock.saveCourse).toHaveBeenCalledWith(
      mockCourse.id,
      expect.objectContaining(updatedChanges),
    );
    expect(dialogRefMock.close).toHaveBeenCalledWith(updatedCourse);
  });

  it('should alert and not close the dialog if saveCourse fails', async () => {
    const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {
      /*empty*/
    });
    const alertSpy = vi.spyOn(window, 'alert').mockImplementation(() => {
      /*empty*/
    });
    const error = new Error('Network error');

    coursesServiceMock.saveCourse.mockRejectedValue(error);

    await component.onSave();

    expect(consoleSpy).toHaveBeenCalledWith(error);
    expect(alertSpy).toHaveBeenCalledWith('Failed to save the course.');
    expect(dialogRefMock.close).not.toHaveBeenCalled();

    consoleSpy.mockRestore();
    alertSpy.mockRestore();
  });

  it('should not call saveCourse if mode is not update', async () => {
    component.data = { ...mockDialogData, mode: 'create' };

    await component.onSave();

    expect(coursesServiceMock.saveCourse).not.toHaveBeenCalled();
  });
});

describe('openEditCourseDialog', () => {
  it('should open MatDialog with expected config and return the closed result', async () => {
    const expectedResult = { id: 'course-1', title: 'Saved Course' } as ICourse;
    const dialogData: IEditCourseDialogData = {
      mode: 'update',
      title: 'Edit Course',
      course: expectedResult,
    };

    const matDialogMock = {
      open: vi.fn().mockReturnValue({
        afterClosed: () => of(expectedResult),
      }),
    } as unknown as MatDialog;

    const result = await openEditCourseDialog(matDialogMock, dialogData);

    expect(matDialogMock.open).toHaveBeenCalledWith(
      EditCourseDialog,
      expect.objectContaining({
        disableClose: true,
        autoFocus: true,
        width: '25rem', // 400px / 16 = 25rem
        data: dialogData,
      }),
    );
    expect(result).toEqual(expectedResult);
  });
});
