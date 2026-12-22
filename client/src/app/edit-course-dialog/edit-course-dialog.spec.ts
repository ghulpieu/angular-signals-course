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
        category: mockCourse.category,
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
