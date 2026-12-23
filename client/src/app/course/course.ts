import { NgOptimizedImage } from '@angular/common';
import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { ICourse } from '../models/course';
import { ILesson } from '../models/lesson';

@Component({
  imports: [NgOptimizedImage],
  selector: 'course',
  styleUrl: './course.scss',
  templateUrl: './course.html',
})
export class Course implements OnInit {
  readonly course = signal<ICourse | null>(null);

  readonly lessons = signal<ILesson[]>([]);

  route = inject(ActivatedRoute);

  ngOnInit(): void {
    this.course.set(this.route.snapshot.data['course']);
    this.lessons.set(this.route.snapshot.data['lessons']);
  }
}
