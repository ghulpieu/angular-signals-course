import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should have the expected title in index.html', () => {
    // 1. Read src/index.html from disk
    const indexPath = resolve(process.cwd(), 'src/index.html');
    const htmlContent = readFileSync(indexPath, 'utf-8');

    // 2. Parse the HTML string into a DOM element
    const doc = new DOMParser().parseFromString(htmlContent, 'text/html');
    const indexTitle = doc.querySelector('title')?.textContent;

    expect(indexTitle).toBe('Modern Angular With Signals');
  });
});
