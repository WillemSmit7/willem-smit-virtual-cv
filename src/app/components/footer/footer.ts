import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  template: `
    <footer>
      <div class="container footer-inner">
        <a class="brand" href="#top" aria-label="Willem Smit — back to top">WS<span>.</span></a>
        <p>Designed & built by Willem Smit <span aria-hidden="true">/</span> {{ year }}</p>
        <a href="#top">Back to top <span aria-hidden="true">↑</span></a>
      </div>
    </footer>
  `,
  styleUrl: './footer.scss',
})
export class Footer {
  readonly year = new Date().getFullYear();
}
