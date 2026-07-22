import { Component } from '@angular/core';
import { PROJECTS } from '../../data/portfolio.data';
import { SectionHeading } from '../section-heading/section-heading';

@Component({
  selector: 'app-projects',
  imports: [SectionHeading],
  template: `
    <section class="section section-lined" id="projects" aria-labelledby="projects-title">
      <div class="container">
        <app-section-heading
          number="03"
          eyebrow="Selected work"
          title="Things I’ve helped build"
          description="A considered selection of professional contributions and personal exploration. Company work is described at a deliberately safe level."
        />
        <h2 class="visually-hidden" id="projects-title">Selected projects</h2>
        <div class="projects-grid">
          @for (project of projects; track project.title) {
            <article class="project-card reveal" [class.featured]="$index === 0">
              <div class="project-top">
                <span class="project-index">{{ project.index }}</span>
                <span class="project-type">{{ project.type }}</span>
              </div>
              <h3>{{ project.title }}</h3>
              <p>{{ project.description }}</p>
              <ul aria-label="Technologies used">
                @for (technology of project.technologies; track technology) { <li>{{ technology }}</li> }
              </ul>
              @if (project.link) {
                <a [href]="project.link" target="_blank" rel="noopener noreferrer">
                  {{ project.linkLabel }} <span aria-hidden="true">↗</span>
                </a>
              } @else {
                <span class="private-label"><i aria-hidden="true"></i> Private work</span>
              }
            </article>
          }
        </div>
      </div>
    </section>
  `,
  styleUrl: './projects.scss',
})
export class Projects {
  readonly projects = PROJECTS;
}
