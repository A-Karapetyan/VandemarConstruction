import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'VandemarConstruction';

  handleLearnMoreClick(event: MouseEvent): void {
    const servicesBlockEl = document.querySelector('.services-block');

    if (servicesBlockEl) {
      const rect = servicesBlockEl.getBoundingClientRect();
      const appRootEl = document.body.querySelector('app-root');

      appRootEl.scrollTo({ top: rect.y });
    }
  }
}
