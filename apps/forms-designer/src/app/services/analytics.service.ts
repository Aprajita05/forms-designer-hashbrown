import { Injectable } from '@angular/core';

// Add type declaration for gtag function
declare global {
  function gtag(
    command: string,
    action: string,
    params?: Record<string, any>,
  ): void;
}

@Injectable({
  providedIn: 'root',
})
export class AnalyticsService {
  /**
   * Tracks an event in Google Analytics
   * @param eventName Name of the event
   * @param eventParams Optional event parameters
   */
  trackEvent(
    eventName: string,
    eventParams?: Record<string, string | number | boolean>,
  ): void {
    // Ensure gtag is available
    if (typeof gtag !== 'undefined') {
      gtag('event', eventName, eventParams);
    }
  }
}
