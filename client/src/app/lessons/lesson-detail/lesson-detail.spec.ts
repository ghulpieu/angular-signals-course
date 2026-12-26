// import { ComponentFixture, TestBed } from '@angular/core/testing';
// import { LessonDetail } from './lesson-detail';
// describe('LessonDetail', () => {
//   let component: LessonDetail;
//   let fixture: ComponentFixture<LessonDetail>;
//   beforeEach(async () => {
//     await TestBed.configureTestingModule({
//       imports: [LessonDetail],
//     }).compileComponents();
//     fixture = TestBed.createComponent(LessonDetail);
//     component = fixture.componentInstance;
//     await fixture.whenStable();
//   });
//   it('should create', () => {
//     expect(component).toBeTruthy();
//   });
// });
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { MessagesService } from '../../messages/messages-service';
import { ILesson } from '../../models/lesson';
import { LessonsService } from '../../services/lessons-service';
import { LessonDetail } from './lesson-detail';

describe('LessonDetail', () => {
  let component: LessonDetail;
  let fixture: ComponentFixture<LessonDetail>;
  let lessonsServiceMock: { saveLesson: ReturnType<typeof vi.fn> };
  let messagesServiceMock: { showMessage: ReturnType<typeof vi.fn> };

  const mockLesson: Partial<ILesson> = {
    id: '101',
    description: 'Intro to Angular Signals',
    duration: '05:30',
    seqNo: 1,
    courseId: 1,
  };

  beforeEach(async () => {
    lessonsServiceMock = {
      saveLesson: vi.fn(),
    };

    messagesServiceMock = {
      showMessage: vi.fn(),
    };

    await TestBed.configureTestingModule({
      imports: [LessonDetail],
      providers: [
        { provide: LessonsService, useValue: lessonsServiceMock },
        { provide: MessagesService, useValue: messagesServiceMock },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(LessonDetail);
    component = fixture.componentInstance;

    // Provide the required signal input before triggering change detection
    fixture.componentRef.setInput('lesson', mockLesson);
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should emit canceled when onCancel is called', () => {
    const canceledSpy = vi.fn();
    component.canceled.subscribe(canceledSpy);

    component.onCancel();

    expect(canceledSpy).toHaveBeenCalledOnce();
  });

  describe('onSave', () => {
    it('should save the lesson and emit lessonUpdated on success', async () => {
      const updatedDescription = 'Updated Lesson Description';
      const updatedLesson: Partial<ILesson> = {
        ...mockLesson,
        description: updatedDescription,
      };
      lessonsServiceMock.saveLesson.mockResolvedValue(updatedLesson);

      const lessonUpdatedSpy = vi.fn();
      component.lessonUpdated.subscribe(lessonUpdatedSpy);

      await component.onSave(updatedDescription);

      expect(lessonsServiceMock.saveLesson).toHaveBeenCalledWith(mockLesson.id, {
        description: updatedDescription,
      });
      expect(lessonUpdatedSpy).toHaveBeenCalledWith(updatedLesson);
      expect(messagesServiceMock.showMessage).not.toHaveBeenCalled();
    });

    it('should log the error and show an error message when saving fails', async () => {
      const error = new Error('Network error');
      lessonsServiceMock.saveLesson.mockRejectedValue(error);
      const consoleErrorSpy = vi.spyOn(console, 'error').mockImplementation(() => {
        /*empty*/
      });

      const lessonUpdatedSpy = vi.fn();
      component.lessonUpdated.subscribe(lessonUpdatedSpy);

      await component.onSave('Failed Description');

      expect(consoleErrorSpy).toHaveBeenCalledWith(error);
      expect(messagesServiceMock.showMessage).toHaveBeenCalledWith('Error saving lesson!', 'error');
      expect(lessonUpdatedSpy).not.toHaveBeenCalled();

      consoleErrorSpy.mockRestore();
    });
  });
});
