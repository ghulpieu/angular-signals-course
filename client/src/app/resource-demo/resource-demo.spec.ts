import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ResourceDemo } from './resource-demo';

describe('ResourceDemo', () => {
  let component: ResourceDemo;
  let fixture: ComponentFixture<ResourceDemo>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ResourceDemo],
    }).compileComponents();

    fixture = TestBed.createComponent(ResourceDemo);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
