// Analytics utility functions for tracking user engagement

declare global {
  interface Window {
    gtag?: (command: string, action: string, params?: Record<string, unknown>) => void;
  }
}

interface AnalyticsEvent {
  action: string;
  category: string;
  label?: string;
  value?: number;
  timestamp: number;
}

class Analytics {
  private events: AnalyticsEvent[] = [];

  constructor() {
    this.initialize();
  }

  private initialize() {
    // Check if we're in browser environment
    if (typeof window !== 'undefined') {
      this.loadEvents();
    }
  }

  private loadEvents() {
    try {
      const savedEvents = localStorage.getItem('portfolio_analytics');
      if (savedEvents) {
        this.events = JSON.parse(savedEvents);
      }
    } catch (error) {
      console.warn('Failed to load analytics events:', error);
    }
  }

  private saveEvents() {
    try {
      localStorage.setItem('portfolio_analytics', JSON.stringify(this.events));
    } catch (error) {
      console.warn('Failed to save analytics events:', error);
    }
  }

  private sendToAnalytics(event: AnalyticsEvent) {
    // Google Analytics 4 (GA4) tracking
    if (typeof window !== 'undefined' && window.gtag) {
      window.gtag('event', event.action, {
        event_category: event.category,
        event_label: event.label,
        value: event.value,
        timestamp: event.timestamp
      });
    }

    // Custom analytics tracking
    this.events.push(event);
    this.saveEvents();

    // Send to custom analytics endpoint if available
    this.sendToCustomEndpoint(event);
  }

  private async sendToCustomEndpoint(event: AnalyticsEvent) {
    try {
      // You can replace this with your actual analytics endpoint
      const response = await fetch('/api/analytics', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(event),
      });
      
      if (!response.ok) {
        throw new Error('Failed to send analytics');
      }
    } catch (error) {
      // Silently fail - analytics shouldn't break the app
      console.debug('Analytics endpoint not available:', error);
    }
  }

  // Track resume download
  trackResumeDownload() {
    const event: AnalyticsEvent = {
      action: 'download_resume',
      category: 'engagement',
      label: 'resume_download',
      value: 1,
      timestamp: Date.now()
    };
    
    this.sendToAnalytics(event);
    console.log('📊 Resume download tracked:', event);
  }

  // Track section view
  trackSectionView(sectionName: string) {
    const event: AnalyticsEvent = {
      action: 'view_section',
      category: 'engagement',
      label: sectionName,
      value: 1,
      timestamp: Date.now()
    };
    
    this.sendToAnalytics(event);
    console.log('📊 Section view tracked:', event);
  }

  // Track button click
  trackButtonClick(buttonName: string) {
    const event: AnalyticsEvent = {
      action: 'click_button',
      category: 'engagement',
      label: buttonName,
      value: 1,
      timestamp: Date.now()
    };
    
    this.sendToAnalytics(event);
    console.log('📊 Button click tracked:', event);
  }

  // Track contact form submission
  trackContactSubmission() {
    const event: AnalyticsEvent = {
      action: 'submit_contact',
      category: 'engagement',
      label: 'contact_form',
      value: 1,
      timestamp: Date.now()
    };
    
    this.sendToAnalytics(event);
    console.log('📊 Contact submission tracked:', event);
  }

  // Track project view
  trackProjectView(projectName: string) {
    const event: AnalyticsEvent = {
      action: 'view_project',
      category: 'engagement',
      label: projectName,
      value: 1,
      timestamp: Date.now()
    };
    
    this.sendToAnalytics(event);
    console.log('📊 Project view tracked:', event);
  }

  // Get analytics data
  getAnalyticsData() {
    return {
      totalEvents: this.events.length,
      events: this.events,
      resumeDownloads: this.events.filter(e => e.action === 'download_resume').length,
      sectionViews: this.events.filter(e => e.action === 'view_section').length,
      buttonClicks: this.events.filter(e => e.action === 'click_button').length,
      contactSubmissions: this.events.filter(e => e.action === 'submit_contact').length,
      projectViews: this.events.filter(e => e.action === 'view_project').length
    };
  }

  // Clear analytics data
  clearAnalytics() {
    this.events = [];
    this.saveEvents();
    console.log('📊 Analytics data cleared');
  }
}

// Create singleton instance
export const analytics = new Analytics();

// Export individual tracking functions for convenience
export const trackResumeDownload = () => analytics.trackResumeDownload();
export const trackSectionView = (sectionName: string) => analytics.trackSectionView(sectionName);
export const trackButtonClick = (buttonName: string) => analytics.trackButtonClick(buttonName);
export const trackContactSubmission = () => analytics.trackContactSubmission();
export const trackProjectView = (projectName: string) => analytics.trackProjectView(projectName);
export const getAnalyticsData = () => analytics.getAnalyticsData();
export const clearAnalytics = () => analytics.clearAnalytics(); 