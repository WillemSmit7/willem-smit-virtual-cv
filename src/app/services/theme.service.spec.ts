import { TestBed } from '@angular/core/testing';
import { ThemeService } from './theme.service';

describe('ThemeService', () => {
  beforeEach(() => {
    localStorage.clear();
    document.documentElement.removeAttribute('data-theme');
    TestBed.configureTestingModule({});
  });

  it('toggles the theme and persists the preference', () => {
    const service = TestBed.inject(ThemeService);
    service.setTheme('dark');
    service.toggle();

    expect(service.theme()).toBe('light');
    expect(document.documentElement.dataset['theme']).toBe('light');
    expect(localStorage.getItem('willem-portfolio-theme')).toBe('light');
  });

  it('restores a valid saved preference', () => {
    TestBed.resetTestingModule();
    localStorage.setItem('willem-portfolio-theme', 'light');
    TestBed.configureTestingModule({});

    expect(TestBed.inject(ThemeService).theme()).toBe('light');
  });
});
