import { Component, effect, linkedSignal, signal } from '@angular/core';

@Component({
  selector: 'linked-signal-demo',
  templateUrl: './linked-signal-demo.html',
  styleUrl: './linked-signal-demo.scss',
})
export class LinkedSignalDemo {
  courses = [
    {
      code: 'BEGINNERS',
      title: 'Angular for Beginners',
      defaultQuantity: 10,
    },
    {
      code: 'SIGNALS',
      title: 'Angular Signals In Depth',
      defaultQuantity: 20,
    },
    {
      code: 'SSR',
      title: 'Angular SSR In Depth',
      defaultQuantity: 30,
    },
  ];

  readonly selectedCourse = signal<string | null>('BEGINNERS');

  readonly quantity = signal(1);

  constructor() {
    /*empty*/
  }

  onQuantityChanged(quantity: string): void {
    this.quantity.set(parseInt(quantity));
  }

  onArticleAdded(): void {
    alert(`${this.quantity()} licenses added for ${this.selectedCourse()}`);
  }

  onCourseSelected(courseCode: string): void {
    this.selectedCourse.set(courseCode);
  }
}
