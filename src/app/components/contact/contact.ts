import { Component, signal } from '@angular/core';
import { CONTACT } from '../../data/portfolio.data';

@Component({
  selector: 'app-contact',
  template: `
    <section class="contact section" id="contact" aria-labelledby="contact-title">
      <div class="container contact-grid">
        <div class="contact-copy reveal">
          <p class="eyebrow"><span aria-hidden="true">06</span> Contact</p>
          <h2 id="contact-title">Let’s build something <span>useful.</span></h2>
          <p>
            I’m interested in thoughtful engineering work, especially where backend systems, cloud infrastructure and real product problems meet.
          </p>
          <a class="button" [href]="'mailto:' + contact.email">Start a conversation <span aria-hidden="true">↗</span></a>
        </div>

        <address class="contact-details reveal">
          <div class="detail-row">
            <span>Email</span>
            <div>
              <a [href]="'mailto:' + contact.email">{{ contact.email }}</a>
              <button type="button" (click)="copyEmail()" [attr.aria-label]="copied() ? 'Email copied' : 'Copy email address'">
                {{ copied() ? 'Copied' : 'Copy' }}
              </button>
              <span class="visually-hidden" aria-live="polite">{{ copied() ? 'Email address copied to clipboard' : '' }}</span>
            </div>
          </div>
          <div class="detail-row"><span>Phone</span><a [href]="contact.phoneHref">{{ contact.phoneDisplay }}</a></div>
          <div class="detail-row"><span>Location</span><p>{{ contact.location }}</p></div>
          <div class="detail-row">
            <span>Profiles</span>
            <div class="profile-links">
              <a [href]="contact.github" target="_blank" rel="noopener noreferrer">GitHub <b aria-hidden="true">↗</b></a>
              <a [href]="contact.linkedIn" target="_blank" rel="noopener noreferrer">LinkedIn <b aria-hidden="true">↗</b></a>
            </div>
          </div>
          <ul aria-label="Additional information">
            @for (fact of contact.facts; track fact) { <li><i aria-hidden="true"></i>{{ fact }}</li> }
          </ul>
        </address>
      </div>
    </section>
  `,
  styleUrl: './contact.scss',
})
export class Contact {
  readonly contact = CONTACT;
  readonly copied = signal(false);

  async copyEmail(): Promise<void> {
    try {
      await navigator.clipboard.writeText(this.contact.email);
      this.copied.set(true);
      window.setTimeout(() => this.copied.set(false), 2500);
    } catch {
      this.copied.set(false);
    }
  }
}
