import { Component } from '@angular/core';
import { EDUCATION } from '../../data/portfolio.data';
import { SectionHeading } from '../section-heading/section-heading';

@Component({
  selector: 'app-education',
  imports: [SectionHeading],
  template: `
    <section class="section section-lined" id="education" aria-labelledby="education-title">
      <div class="container">
        <app-section-heading
          number="05"
          eyebrow="Education"
          title="Learning, applied"
          description="Formal study balanced with full-time engineering work and continuous independent learning."
        />
        <h2 class="visually-hidden" id="education-title">Education and achievements</h2>
        <div class="education-grid">
          @for (item of education; track item.institution) {
            <article class="education-card reveal">
              <div class="education-top">
                <span class="education-index">0{{ $index + 1 }}</span>
                <span>{{ item.dates }}</span>
              </div>
              <p class="institution">{{ item.institution }}</p>
              <h3>{{ item.qualification }}</h3>
              @if (item.status) { <p class="status">{{ item.status }}</p> }
              <ul>
                @for (detail of item.details; track detail) { <li>{{ detail }}</li> }
              </ul>
            </article>
          }
          <aside class="achievement reveal" aria-label="Academic achievement">
            <span class="achievement-value">75.93<small>%</small></span>
            <div><b>Overall academic average</b><p>Maintained while working full-time.</p></div>
          </aside>
          <aside class="languages reveal" aria-label="Languages">
            <p>Languages</p>
            <div><span>Afrikaans</span><b>Fluent</b></div>
            <div><span>English</span><b>Fluent</b></div>
          </aside>
        </div>
      </div>
    </section>
  `,
  styleUrl: './education.scss',
})
export class EducationComponent {
  readonly education = EDUCATION;
}
