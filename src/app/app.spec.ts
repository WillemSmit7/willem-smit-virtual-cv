import { TestBed } from '@angular/core/testing';
import { App } from './app';
import { CONTACT, NAVIGATION_ITEMS, PROJECTS } from './data/portfolio.data';

class IntersectionObserverMock implements IntersectionObserver {
  readonly root = null;
  readonly rootMargin = '';
  readonly thresholds = [];
  disconnect(): void {}
  observe(): void {}
  takeRecords(): IntersectionObserverEntry[] { return []; }
  unobserve(): void {}
}

describe('Portfolio app', () => {
  beforeEach(async () => {
    vi.stubGlobal('IntersectionObserver', IntersectionObserverMock);
    await TestBed.configureTestingModule({ imports: [App] }).compileComponents();
  });

  afterEach(() => vi.unstubAllGlobals());

  it('renders Willem’s portfolio shell', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    await fixture.whenStable();

    const page = fixture.nativeElement as HTMLElement;
    expect(page.querySelector('h1')?.textContent).toContain('Willem');
    expect(page.querySelector('main')).toBeTruthy();
    expect(page.querySelector('.skip-link')?.getAttribute('href')).toBe('#main-content');
  });

  it('renders every navigation item and project from typed data', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    await fixture.whenStable();

    const page = fixture.nativeElement as HTMLElement;
    expect(page.querySelectorAll('.nav-links a')).toHaveLength(NAVIGATION_ITEMS.length);
    expect(page.querySelectorAll('.project-card')).toHaveLength(PROJECTS.length);
    expect(page.textContent).toContain('Mitserie Development');
  });

  it('uses the correct contact links', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    await fixture.whenStable();

    const page = fixture.nativeElement as HTMLElement;
    expect(page.querySelector(`a[href="mailto:${CONTACT.email}"]`)).toBeTruthy();
    expect(page.querySelector(`a[href="${CONTACT.phoneHref}"]`)?.textContent).toContain(CONTACT.phoneDisplay);
    expect(page.querySelector(`a[href="${CONTACT.github}"]`)?.getAttribute('rel')).toContain('noopener');
  });
});
