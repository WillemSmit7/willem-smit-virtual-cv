import { DOCUMENT } from '@angular/common';
import { afterNextRender, Component, HostListener, Inject, signal } from '@angular/core';
import { About } from './components/about/about';
import { Contact } from './components/contact/contact';
import { EducationComponent } from './components/education/education';
import { ExperienceComponent } from './components/experience/experience';
import { Footer } from './components/footer/footer';
import { Hero } from './components/hero/hero';
import { Navigation } from './components/navigation/navigation';
import { Projects } from './components/projects/projects';
import { Skills } from './components/skills/skills';

@Component({
  selector: 'app-root',
  imports: [Navigation, Hero, About, ExperienceComponent, Projects, Skills, EducationComponent, Contact, Footer],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  readonly showBackToTop = signal(false);

  constructor(@Inject(DOCUMENT) private readonly document: Document) {
    afterNextRender(() => this.initializeRevealAnimations());
  }

  @HostListener('window:scroll')
  onWindowScroll(): void {
    this.showBackToTop.set((this.document.defaultView?.scrollY ?? 0) > 700);
  }

  scrollToTop(): void {
    this.document.getElementById('top')?.scrollIntoView({ behavior: 'smooth' });
  }

  private initializeRevealAnimations(): void {
    if (this.document.defaultView?.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      this.document.querySelectorAll('.reveal').forEach((element) => element.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, revealObserver) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 },
    );
    this.document.querySelectorAll('.reveal').forEach((element) => observer.observe(element));
  }
}
