import { DOCUMENT } from '@angular/common';
import { Inject, Injectable, signal } from '@angular/core';

export type Theme = 'dark' | 'light';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly storageKey = 'willem-portfolio-theme';
  readonly theme = signal<Theme>('dark');

  constructor(@Inject(DOCUMENT) private readonly document: Document) {
    const storedTheme = this.readStoredTheme();
    const preferredTheme: Theme = this.document.defaultView?.matchMedia?.('(prefers-color-scheme: light)').matches
      ? 'light'
      : 'dark';

    this.setTheme(storedTheme ?? preferredTheme, false);
  }

  toggle(): void {
    this.setTheme(this.theme() === 'dark' ? 'light' : 'dark');
  }

  setTheme(theme: Theme, persist = true): void {
    this.theme.set(theme);
    this.document.documentElement.dataset['theme'] = theme;
    this.document.documentElement.style.colorScheme = theme;

    if (persist) {
      this.document.defaultView?.localStorage?.setItem(this.storageKey, theme);
    }
  }

  private readStoredTheme(): Theme | null {
    const value = this.document.defaultView?.localStorage?.getItem(this.storageKey);
    return value === 'dark' || value === 'light' ? value : null;
  }
}
