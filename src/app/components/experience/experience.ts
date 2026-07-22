import { Component } from '@angular/core';
import { EXPERIENCE } from '../../data/portfolio.data';
import { SectionHeading } from '../section-heading/section-heading';

@Component({
  selector: 'app-experience',
  imports: [SectionHeading],
  template: `
    <section class="section" id="experience" aria-labelledby="experience-title">
      <div class="container">
        <app-section-heading
          number="02"
          eyebrow="Experience"
          title="Professional experience"
          description="Hands-on product work across the application stack in a collaborative fintech environment."
        />

        <article class="experience-card reveal">
          <div class="experience-marker" aria-hidden="true"><span></span></div>
          <div class="experience-side">
            <p class="company">{{ experience.company }}</p>
            <p>{{ experience.dates }}</p>
            <div class="meta">
              @for (item of experience.meta; track item) { <span>{{ item }}</span> }
            </div>
          </div>
          <div class="experience-main">
            <p class="role-label">Current role</p>
            <h3 id="experience-title">{{ experience.role }}</h3>
            <p class="summary">{{ experience.summary }}</p>
            <ul>
              @for (item of experience.responsibilities; track item) {
                <li><span aria-hidden="true">↳</span>{{ item }}</li>
              }
            </ul>
          </div>
        </article>
      </div>
    </section>
  `,
  styleUrl: './experience.scss',
})
export class ExperienceComponent {
  readonly experience = EXPERIENCE;
}
