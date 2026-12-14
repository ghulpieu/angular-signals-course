import { CourseCategory } from './course-category';

export interface ICourse {
  id: string;
  title: string;
  longDescription: string;
  seqNo: number;
  iconUrl: string;
  price: number;
  uploadedImageUrl: string;
  courseListIcon: string;
  category: CourseCategory;
  lessonsCount: number;
}

export function sortCoursesBySeqNo(c1: ICourse, c2: ICourse): number {
  return c1.seqNo - c2.seqNo;
}
