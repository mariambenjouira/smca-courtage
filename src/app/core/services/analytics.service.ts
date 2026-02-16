import { Injectable } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class AnalyticsService {

  constructor(private router: Router) { }

  init() {
    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd)
    ).subscribe((event: any) => {
      this.trackPageView(event.urlAfterRedirects);
    });
  }

  trackPageView(url: string) {
    // Intégration Google Analytics (à configurer)
    if (typeof gtag !== 'undefined') {
      gtag('config', 'GA_MEASUREMENT_ID', {
        page_path: url
      });
    }
    console.log('Page view tracked:', url);
  }

  trackEvent(eventName: string, eventCategory: string, eventLabel?: string) {
    if (typeof gtag !== 'undefined') {
      gtag('event', eventName, {
        event_category: eventCategory,
        event_label: eventLabel
      });
    }
    console.log('Event tracked:', eventName, eventCategory, eventLabel);
  }
}

// Déclaration pour TypeScript
declare let gtag: Function;
