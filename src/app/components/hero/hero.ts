import { Component } from '@angular/core';

@Component({
  selector: 'app-hero',
  template: `
    <section class="hero container" id="top" aria-labelledby="hero-title">
      <div class="hero-copy reveal is-visible">
        <p class="eyebrow"><span aria-hidden="true">//</span> Hello, I’m</p>
        <h1 id="hero-title">Willem <span>Smit.</span></h1>
        <p class="hero-role">Full-Stack Developer <i></i> Backend-Focused</p>
        <p class="hero-intro">
          Full-stack developer and third-year BSc Information Technology student with professional fintech experience. I build dependable cloud applications with a particular interest in backend systems, infrastructure and data-driven products.
        </p>
        <div class="hero-actions">
          <a class="button" href="#projects">View my work <span aria-hidden="true">↘</span></a>
          <a class="button button-secondary" href="#contact">Contact me</a>
        </div>
        <div class="hero-links" aria-label="Professional profiles and CV">
          <a href="assets/Willem_Smit_CV.pdf" download>Download CV <span aria-hidden="true">↓</span></a>
          <a href="https://github.com/DieWillemSmit" target="_blank" rel="noopener noreferrer">GitHub <span aria-hidden="true">↗</span></a>
          <a href="https://www.linkedin.com/in/willem-smit-475980361/" target="_blank" rel="noopener noreferrer">LinkedIn <span aria-hidden="true">↗</span></a>
        </div>
      </div>

      <div class="system-card reveal is-visible" aria-label="Developer profile summary">
        <div class="terminal-bar"><span></span><span></span><span></span><small>profile.ts</small></div>
        <div class="code" aria-hidden="true">
          <p><b>const</b> developer = &#123;</p>
          <p class="indent"><em>name:</em> <q>Willem Smit</q>,</p>
          <p class="indent"><em>focus:</em> [<q>backend</q>, <q>cloud</q>],</p>
          <p class="indent"><em>stack:</em> &#123;</p>
          <p class="indent-2"><em>client:</em> <q>Angular</q>,</p>
          <p class="indent-2"><em>runtime:</em> <q>Node.js</q>,</p>
          <p class="indent-2"><em>platform:</em> <q>Google Cloud</q></p>
          <p class="indent">&#125;,</p>
          <p class="indent"><em>status:</em> <q class="online">open_to_work</q></p>
          <p>&#125;;</p>
        </div>
        <div class="system-footer"><span><i></i> Systems operational</span><span>TZA / UTC+2</span></div>
      </div>
      <a class="scroll-cue" href="#about"><span>Scroll to explore</span><i aria-hidden="true"></i></a>
    </section>
  `,
  styleUrl: './hero.scss',
})
export class Hero {}
