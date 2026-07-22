import { DOCUMENT } from '@angular/common';
import { afterNextRender, Component, HostListener, Inject, signal } from '@angular/core';
import { NAVIGATION_ITEMS } from '../../data/portfolio.data';
import { ThemeService } from '../../services/theme.service';

@Component({
  selector: 'app-navigation',
  template: `
    <header class="site-header" [class.menu-open]="menuOpen()">
      <nav class="nav container" aria-label="Primary navigation">
        <a class="brand" href="#top" aria-label="Willem Smit — back to top" (click)="closeMenu()">
          <span>WS</span><i aria-hidden="true"></i>
        </a>

        <button
          class="menu-toggle icon-button"
          type="button"
          [attr.aria-expanded]="menuOpen()"
          aria-controls="site-menu"
          [attr.aria-label]="menuOpen() ? 'Close navigation menu' : 'Open navigation menu'"
          (click)="menuOpen.set(!menuOpen())"
        >
          <span></span><span></span>
        </button>

        <div class="nav-panel" id="site-menu">
          <ul class="nav-links">
            @for (item of items; track item.sectionId) {
              <li>
                <a
                  [href]="'#' + item.sectionId"
                  [class.active]="activeSection() === item.sectionId"
                  [attr.aria-current]="activeSection() === item.sectionId ? 'location' : null"
                  (click)="closeMenu()"
                >{{ item.label }}</a>
              </li>
            }
          </ul>

          <button
            class="theme-toggle icon-button"
            type="button"
            (click)="themeService.toggle()"
            [attr.aria-label]="themeService.theme() === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'"
          >
            @if (themeService.theme() === 'dark') {
              <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.42-1.42M17.66 6.34l1.41-1.41"/></svg>
            } @else {
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79Z"/></svg>
            }
          </button>
          <a class="button button-small" href="assets/Willem_Smit_CV.pdf" download>Download CV</a>
        </div>
      </nav>
    </header>
  `,
  styleUrl: './navigation.scss',
})
export class Navigation {
  readonly items = NAVIGATION_ITEMS;
  readonly menuOpen = signal(false);
  readonly activeSection = signal('about');

  constructor(
    readonly themeService: ThemeService,
    @Inject(DOCUMENT) private readonly document: Document,
  ) {
    afterNextRender(() => this.observeSections());
  }

  @HostListener('document:keydown.escape')
  closeMenu(): void {
    this.menuOpen.set(false);
  }

  private observeSections(): void {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) this.activeSection.set(visible.target.id);
      },
      { rootMargin: '-25% 0px -60% 0px', threshold: [0, 0.2, 0.6] },
    );

    this.items.forEach((item) => {
      const section = this.document.getElementById(item.sectionId);
      if (section) observer.observe(section);
    });
  }
}
