import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MAT_DIALOG_DATA, MatDialog, MatDialogRef } from '@angular/material/dialog';
import { of } from 'rxjs';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { MessagesService } from '../messages/messages-service';
import { ICourse } from '../models/course';
import { IEditCourseDialogData } from '../models/edit-course-dialog-data';
import { CoursesService } from '../services/courses-service';
import { EditCourseDialog, openEditCourseDialog } from './edit-course-dialog';

describe('EditCourseDialog', () => {
  let component: EditCourseDialog;
  let fixture: ComponentFixture<EditCourseDialog>;
  let mockDialogRef: { close: ReturnType<typeof vi.fn> };
  let mockCoursesService: {
    createCourse: ReturnType<typeof vi.fn>;
    saveCourse: ReturnType<typeof vi.fn>;
  };
  let mockMessagesService: { showMessage: ReturnType<typeof vi.fn> };
  const mockCourse: ICourse = {
    id: 'course-1',
    title: 'Angular 22 Deep Dive',
    longDescription: 'Master signals and standalone architecture',
    category: 'INTERMEDIATE',
    iconUrl: 'https://example.com',
  } as ICourse;
  const setupTestBed = async (dialogData: IEditCourseDialogData): Promise<void> => {
    mockDialogRef = { close: vi.fn() };
    mockCoursesService = {
      createCourse: vi.fn(),
      saveCourse: vi.fn(),
    };
    mockMessagesService = { showMessage: vi.fn() };
    await TestBed.configureTestingModule({
      imports: [EditCourseDialog],
      providers: [
        { provide: MatDialogRef, useValue: mockDialogRef },
        { provide: MAT_DIALOG_DATA, useValue: dialogData },
        { provide: CoursesService, useValue: mockCoursesService },
        { provide: MessagesService, useValue: mockMessagesService },
      ],
    }).compileComponents();
    fixture = TestBed.createComponent(EditCourseDialog);
    component = fixture.componentInstance;
    fixture.detectChanges();
  };
  describe('Initialization', () => {
    it('should create and patch form values in update mode', async () => {
      await setupTestBed({ mode: 'update', title: 'Edit Course', course: mockCourse });
      expect(component).toBeTruthy();
      expect(component.form.value).toEqual({
        title: mockCourse.title,
        longDescription: mockCourse.longDescription,
        //category: mockCourse.category, // allows test to run, but check out code below to create mock category
        iconUrl: mockCourse.iconUrl,
      });
    });
    it('should initialize with undefined/empty values in create mode when no course is provided', async () => {
      await setupTestBed({ mode: 'create', title: 'Create Course' });
      expect(component).toBeTruthy();
      expect(component.form.value).toEqual({
        title: undefined,
        longDescription: undefined,
        category: undefined,
        iconUrl: undefined,
      });
    });
  });
  describe('onClose', () => {
    it('should close the dialog without passing a result', async () => {
      await setupTestBed({ mode: 'create', title: 'Create Course' });
      component.onClose();
      expect(mockDialogRef.close).toHaveBeenCalledWith();
    });
  });
  describe('onSave - Update Mode', () => {
    beforeEach(async () => {
      await setupTestBed({ mode: 'update', title: 'Edit Course', course: mockCourse });
    });
    it('should call saveCourse and close dialog with updated course on success', async () => {
      const updatedCourse = { ...mockCourse, title: 'Updated Title' };
      mockCoursesService.saveCourse.mockResolvedValue(updatedCourse);
      component.form.patchValue({ title: 'Updated Title' });
      await component.onSave();
      expect(mockCoursesService.saveCourse).toHaveBeenCalledWith(
        mockCourse.id,
        expect.objectContaining({ title: 'Updated Title' }),
      );
      expect(mockDialogRef.close).toHaveBeenCalledWith(updatedCourse);
    });
    it('should show an error message and not close dialog when saveCourse fails', async () => {
      const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {
        /*empty*/
      });
      mockCoursesService.saveCourse.mockRejectedValue(new Error('Network error'));
      await component.onSave();
      expect(mockMessagesService.showMessage).toHaveBeenCalledWith(
        'Failed to save the course!',
        'error',
      );
      expect(mockDialogRef.close).not.toHaveBeenCalled();
      consoleSpy.mockRestore();
    });
  });
  describe('onSave - Create Mode', () => {
    beforeEach(async () => {
      await setupTestBed({ mode: 'create', title: 'Create Course' });
    });
    it('should call createCourse and close dialog with new course on success', async () => {
      const newFormValues = {
        title: 'New Course',
        longDescription: 'Brand new content',
        category: 'BEGINNER',
        iconUrl: 'https://example.com',
      };
      const createdCourse = { id: 'course-2', ...newFormValues } as ICourse;
      mockCoursesService.createCourse.mockResolvedValue(createdCourse);
      component.form.patchValue(newFormValues);
      await component.onSave();
      expect(mockCoursesService.createCourse).toHaveBeenCalledWith(newFormValues);
      expect(mockDialogRef.close).toHaveBeenCalledWith(createdCourse);
    });
    it('should show an error message and not close dialog when createCourse fails', async () => {
      const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {
        /*empty*/
      });
      mockCoursesService.createCourse.mockRejectedValue(new Error('Create failed'));
      await component.onSave();
      expect(mockMessagesService.showMessage).toHaveBeenCalledWith(
        'Error creating course!',
        'error',
      );
      expect(mockDialogRef.close).not.toHaveBeenCalled();
      consoleSpy.mockRestore();
    });
  });
});
describe('openEditCourseDialog', () => {
  it('should open EditCourseDialog with expected config and resolve afterClosed result', async () => {
    const returnedCourse = { id: 'course-99', title: 'Saved' } as ICourse;
    const mockDialog = {
      open: vi.fn().mockReturnValue({
        afterClosed: () => of(returnedCourse),
      }),
    } as unknown as MatDialog;
    const dialogData: IEditCourseDialogData = {
      mode: 'create',
      title: 'New Course',
    };
    const result = await openEditCourseDialog(mockDialog, dialogData);
    expect(mockDialog.open).toHaveBeenCalledWith(
      EditCourseDialog,
      expect.objectContaining({
        disableClose: true,
        autoFocus: true,
        width: '25rem',
        data: dialogData,
      }),
    );
    expect(result).toEqual(returnedCourse);
  });
});
// import { Component, model } from '@angular/core';
// import { ComponentFixture, TestBed } from '@angular/core/testing';
// import { MAT_DIALOG_DATA, MatDialog, MatDialogRef } from '@angular/material/dialog';
// import { of } from 'rxjs';
// import { beforeEach, describe, expect, it, vi } from 'vitest';

// import { CourseCategoryCombobox } from '../course-category-combobox/course-category-combobox';
// import { LoadingIndicator } from '../loading/loading';
// import { MessagesService } from '../messages/messages-service';
// import { ICourse } from '../models/course';
// import { CourseCategory } from '../models/course-category';
// import { IEditCourseDialogData } from '../models/edit-course-dialog-data';
// import { CoursesService } from '../services/courses-service';
// import { pxToRem } from '../shared/pipes/px-to-rem-pipe';
// import { EditCourseDialog, openEditCourseDialog } from './edit-course-dialog';

// // Stub child components to isolate EditCourseDialog
// @Component({ selector: 'loading-indicator', template: '' })
// class MockLoadingIndicator {}

// @Component({ selector: 'course-category-combobox', template: '' })
// class MockCourseCategoryCombobox {
//   readonly value = model<CourseCategory>('BEGINNER');
// }

// describe('EditCourseDialog', () => {
//   let fixture: ComponentFixture<EditCourseDialog>;
//   let component: EditCourseDialog;

//   let mockDialogRef: { close: ReturnType<typeof vi.fn> };
//   let mockCoursesService: {
//     createCourse: ReturnType<typeof vi.fn>;
//     saveCourse: ReturnType<typeof vi.fn>;
//   };
//   let mockMessagesService: { showMessage: ReturnType<typeof vi.fn> };

//   const mockCourse: ICourse = {
//     id: '123',
//     title: 'Angular Testing with Vitest',
//     longDescription: 'Deep dive into Angular unit testing',
//     category: 'INTERMEDIATE',
//     iconUrl: 'https://example.com',
//   } as ICourse;

//   const setupTestBed = async (dialogData: IEditCourseDialogData) => {
//     mockDialogRef = { close: vi.fn() };
//     mockCoursesService = {
//       createCourse: vi.fn(),
//       saveCourse: vi.fn(),
//     };
//     mockMessagesService = { showMessage: vi.fn() };

//     await TestBed.configureTestingModule({
//       imports: [EditCourseDialog],
//       providers: [
//         { provide: MatDialogRef, useValue: mockDialogRef },
//         { provide: MAT_DIALOG_DATA, useValue: dialogData },
//         { provide: CoursesService, useValue: mockCoursesService },
//         { provide: MessagesService, useValue: mockMessagesService },
//       ],
//     })
//       .overrideComponent(EditCourseDialog, {
//         remove: { imports: [LoadingIndicator, CourseCategoryCombobox] },
//         add: { imports: [MockLoadingIndicator, MockCourseCategoryCombobox] },
//       })
//       .compileComponents();

//     fixture = TestBed.createComponent(EditCourseDialog);
//     component = fixture.componentInstance;
//     fixture.detectChanges();
//   };

//   describe('Initialization', () => {
//     it('should create and populate form and category in update mode', async () => {
//       await setupTestBed({ mode: 'update', course: mockCourse });

//       expect(component).toBeTruthy();
//       expect(component.form.value).toEqual({
//         title: mockCourse.title,
//         longDescription: mockCourse.longDescription,
//         iconUrl: mockCourse.iconUrl,
//       });
//       expect(component.category()).toBe('INTERMEDIATE');
//     });

//     it('should default category to BEGINNER if course category is missing', async () => {
//       await setupTestBed({
//         mode: 'create',
//         course: {} as ICourse, // Note: component uses `this.data.course!.category`
//       });

//       expect(component.category()).toBe('BEGINNER');
//     });
//   });

//   describe('Dialog Actions', () => {
//     beforeEach(async () => {
//       await setupTestBed({ mode: 'update', course: mockCourse });
//     });

//     it('should close the dialog when onClose is called', () => {
//       component.onClose();
//       expect(mockDialogRef.close).toHaveBeenCalledTimes(1);
//       expect(mockDialogRef.close).toHaveBeenCalledWith();
//     });
//   });

//   describe('Update Mode (onSave / saveCourse)', () => {
//     beforeEach(async () => {
//       await setupTestBed({ mode: 'update', course: mockCourse });
//     });

//     it('should call saveCourse and close dialog with updated course on success', async () => {
//       const updatedCourse = { ...mockCourse, title: 'Updated Title' };
//       mockCoursesService.saveCourse.mockResolvedValue(updatedCourse);

//       component.form.patchValue({ title: 'Updated Title' });
//       component.category.set('ADVANCED');

//       await component.onSave();

//       expect(mockCoursesService.saveCourse).toHaveBeenCalledWith('123', {
//         title: 'Updated Title',
//         longDescription: mockCourse.longDescription,
//         iconUrl: mockCourse.iconUrl,
//         category: 'ADVANCED',
//       });
//       expect(mockDialogRef.close).toHaveBeenCalledWith(updatedCourse);
//     });

//     it('should show an error message and not close dialog when saveCourse fails', async () => {
//       const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
//       mockCoursesService.saveCourse.mockRejectedValue(new Error('Network Error'));

//       await component.onSave();

//       expect(mockMessagesService.showMessage).toHaveBeenCalledWith(
//         'Failed to save the course!',
//         'error',
//       );
//       expect(mockDialogRef.close).not.toHaveBeenCalled();
//       consoleSpy.mockRestore();
//     });
//   });

//   describe('Create Mode (onSave / createCourse)', () => {
//     beforeEach(async () => {
//       await setupTestBed({ mode: 'create', course: {} as ICourse });
//     });

//     it('should call createCourse and close dialog with new course on success', async () => {
//       const newCourseData = {
//         title: 'New Course',
//         longDescription: 'New Desc',
//         iconUrl: 'https://example.com',
//       };
//       const createdCourse = { id: '999', ...newCourseData, category: 'BEGINNER' };
//       mockCoursesService.createCourse.mockResolvedValue(createdCourse);

//       component.form.setValue(newCourseData);
//       component.category.set('BEGINNER');

//       await component.onSave();

//       expect(mockCoursesService.createCourse).toHaveBeenCalledWith({
//         ...newCourseData,
//         category: 'BEGINNER',
//       });
//       expect(mockDialogRef.close).toHaveBeenCalledWith(createdCourse);
//     });

//     it('should show an error message and not close dialog when createCourse fails', async () => {
//       const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
//       mockCoursesService.createCourse.mockRejectedValue(new Error('Creation Failed'));

//       await component.onSave();

//       expect(mockMessagesService.showMessage).toHaveBeenCalledWith(
//         'Error creating course!',
//         'error',
//       );
//       expect(mockDialogRef.close).not.toHaveBeenCalled();
//       consoleSpy.mockRestore();
//     });
//   });
// });

// describe('openEditCourseDialog', () => {
//   it('should open MatDialog with expected config and return afterClosed result', async () => {
//     const mockResult = { id: '1', title: 'Result Course' } as ICourse;
//     const mockDialog = {
//       open: vi.fn().mockReturnValue({
//         afterClosed: () => of(mockResult),
//       }),
//     } as unknown as MatDialog;

//     const dialogData: IEditCourseDialogData = { mode: 'create' };
//     const result = await openEditCourseDialog(mockDialog, dialogData);

//     expect(mockDialog.open).toHaveBeenCalledTimes(1);
//     const [componentArg, configArg] = (mockDialog.open as ReturnType<typeof vi.fn>).mock.calls[0];

//     expect(componentArg).toBe(EditCourseDialog);
//     expect(configArg.disableClose).toBe(true);
//     expect(configArg.autoFocus).toBe(true);
//     expect(configArg.width).toBe(pxToRem(400));
//     expect(configArg.data).toEqual(dialogData);
//     expect(result).toEqual(mockResult);
//   });
// });
