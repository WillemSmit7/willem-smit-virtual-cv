import { Component, input } from '@angular/core';

@Component({
  selector: 'app-section-heading',
  template: `
    <div class="section-heading">
      <p class="eyebrow"><span aria-hidden="true">{{ number() }}</span> {{ eyebrow() }}</p>
      <h2>{{ title() }}</h2>
      @if (description()) {
        <p class="section-intro">{{ description() }}</p>
      }
    </div>
  `,
})
export class SectionHeading {
  readonly number = input.required<string>();
  readonly eyebrow = input.required<string>();
  readonly title = input.required<string>();
  readonly description = input<string>('');
}
