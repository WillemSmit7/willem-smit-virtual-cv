import { Component } from '@angular/core';
import { SectionHeading } from '../section-heading/section-heading';

@Component({
  selector: 'app-about',
  imports: [SectionHeading],
  template: `
    <section class="section section-lined" id="about" aria-labelledby="about-title">
      <div class="container about-grid">
        <app-section-heading number="01" eyebrow="About" title="Curious by nature. Accountable by choice." />
        <div class="about-content reveal">
          <p class="lead" id="about-title">
            I enjoy understanding how systems work, untangling difficult technical problems and turning what I learn into dependable software.
          </p>
          <div class="about-columns">
            <p>
              I began studying full-time in 2024, then moved to distance learning in 2025 so I could build professional experience while completing my degree. Today, I work permanently in fintech at IOIO and continue studying toward my BSc in Information Technology.
            </p>
            <p>
              My strongest interests are backend development, cloud infrastructure and data processing. I work primarily on Ubuntu Linux, contribute in Scrum and Agile teams, and value analytical thinking, ownership and steady independent learning.
            </p>
          </div>
          <div class="principles" aria-label="Professional qualities">
            <span><b>01</b> Own the outcome</span>
            <span><b>02</b> Understand the system</span>
            <span><b>03</b> Keep learning</span>
          </div>
          <p class="relocation"><i aria-hidden="true"></i> Based in Tzaneen, South Africa · Open to relocation</p>
        </div>
      </div>
    </section>
  `,
  styleUrl: './about.scss',
})
export class About {}
