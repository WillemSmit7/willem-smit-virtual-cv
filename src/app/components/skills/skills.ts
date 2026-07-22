import { Component } from '@angular/core';
import { SKILL_GROUPS } from '../../data/portfolio.data';
import { SectionHeading } from '../section-heading/section-heading';

@Component({
  selector: 'app-skills',
  imports: [SectionHeading],
  template: `
    <section class="section" id="skills" aria-labelledby="skills-title">
      <div class="container skills-layout">
        <div class="skills-intro">
          <app-section-heading number="04" eyebrow="Toolkit" title="Technical skills" />
          <p id="skills-title">A practical toolkit shaped by professional product work, university study and deliberate experimentation.</p>
        </div>
        <div class="skill-groups">
          @for (group of skillGroups; track group.title) {
            <article class="skill-group reveal">
              <div class="skill-number">{{ group.icon }}</div>
              <h3>{{ group.title }}</h3>
              <ul>
                @for (skill of group.skills; track skill) { <li>{{ skill }}</li> }
              </ul>
            </article>
          }
        </div>
      </div>
    </section>
  `,
  styleUrl: './skills.scss',
})
export class Skills {
  readonly skillGroups = SKILL_GROUPS;
}
