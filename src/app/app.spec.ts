import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { App } from './app';

describe('App', () => {
  it('shows the app name and links to both pages', async () => {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();

    const element = fixture.nativeElement as HTMLElement;
    expect(element.querySelector('header')?.textContent).toContain('Expense Tracker');
    const links = Array.from(element.querySelectorAll('nav a'));
    expect(links.map((link) => link.getAttribute('href'))).toEqual(['/expenses', '/monthly']);
  });
});
