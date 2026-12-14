import { ICourse } from '../models/course';

export interface IEditCourseDialogData {
  mode: 'create' | 'update';
  title: string;
  course?: ICourse;
}
