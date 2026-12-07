// Performance optimization utilities

// Type declarations
declare global {
  interface Window {
    gtag?: (command: string, action: string, params?: Record<string, unknown>) => void;
    gc?: () => void;
  }
  
  interface Performance {
    memory?: {
      usedJSHeapSize: number;
      totalJSHeapSize: number;
      jsHeapSizeLimit: number;
    };
  }
}

// Resource hints for faster loading
export const addResourceHints = () => {
  // DNS prefetch for external domains
  const dnsPrefetch = document.createElement('link');
  dnsPrefetch.rel = 'dns-prefetch';
  dnsPrefetch.href = '//fonts.googleapis.com';
  document.head.appendChild(dnsPrefetch);

  // Preconnect to external domains
  const preconnect = document.createElement('link');
  preconnect.rel = 'preconnect';
  preconnect.href = '//fonts.googleapis.com';
  preconnect.crossOrigin = 'anonymous';
  document.head.appendChild(preconnect);

  // Preload critical resources
  const preloadCSS = document.createElement('link');
  preloadCSS.rel = 'preload';
  preloadCSS.as = 'style';
  preloadCSS.href = '/src/index.css';
  document.head.appendChild(preloadCSS);
};

// Image optimization utilities
export const optimizeImage = (src: string, _width: number, _quality: number = 80): string => {
  // If it's already a data URL or external URL, return as is
  if (src.startsWith('data:') || src.startsWith('http')) {
    return src;
  }

  // For local images, you can implement WebP conversion here
  // This is a placeholder for future implementation
  return src;
};

// Lazy loading utility
export const lazyLoadImages = () => {
  const images = document.querySelectorAll('img[data-src]');
  
  const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target as HTMLImageElement;
        img.src = img.dataset.src || '';
        img.classList.remove('lazy');
        observer.unobserve(img);
      }
    });
  });

  images.forEach(img => imageObserver.observe(img));
};

// Performance monitoring
export const measurePerformance = () => {
  // Navigation Timing API
  if ('performance' in window) {
    const navigation = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming;
    
    if (navigation) {
      const metrics = {
        dns: navigation.domainLookupEnd - navigation.domainLookupStart,
        tcp: navigation.connectEnd - navigation.connectStart,
        ttfb: navigation.responseStart - navigation.requestStart,
        domLoad: navigation.domContentLoadedEventEnd - navigation.fetchStart,
        fullLoad: navigation.loadEventEnd - navigation.fetchStart
      };

      console.log('Performance Metrics:', metrics);
      
      // Send to analytics if needed
      if (window.gtag) {
        window.gtag('event', 'performance_metrics', metrics);
      }
    }
  }

  // Core Web Vitals
  if ('web-vital' in window) {
    // This would integrate with web-vitals library
    console.log('Core Web Vitals available');
  }
};

// Cache management
export const clearOldCaches = async () => {
  if ('caches' in window) {
    const cacheNames = await caches.keys();
    const currentCache = 'rakib-ai-cache-v1';
    
    cacheNames.forEach(cacheName => {
      if (cacheName !== currentCache) {
        caches.delete(cacheName);
      }
    });
  }
};

// Service Worker registration with performance optimization
export const registerServiceWorker = async () => {
  if ('serviceWorker' in navigator) {
    try {
      const registration = await navigator.serviceWorker.register('/sw.js', {
        updateViaCache: 'none' // Always check for updates
      });

      // Check for updates
      registration.addEventListener('updatefound', () => {
        const newWorker = registration.installing;
        if (newWorker) {
          newWorker.addEventListener('statechange', () => {
            if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
              // New version available
              if (confirm('New version available! Reload to update?')) {
                window.location.reload();
              }
            }
          });
        }
      });

      console.log('Service Worker registered successfully');
    } catch (error) {
      console.error('Service Worker registration failed:', error);
    }
  }
};

// Debounce utility for performance
export const debounce = <T extends (...args: unknown[]) => unknown>(
  func: T,
  wait: number
): ((...args: Parameters<T>) => void) => {
  let timeout: NodeJS.Timeout;
  
  return (...args: Parameters<T>) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
};

// Throttle utility for performance
export const throttle = <T extends (...args: unknown[]) => unknown>(
  func: T,
  limit: number
): ((...args: Parameters<T>) => void) => {
  let inThrottle: boolean;
  
  return (...args: Parameters<T>) => {
    if (!inThrottle) {
      func(...args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  };
};

// Memory management
export const cleanupMemory = () => {
  // Clear unused event listeners
  if ('performance' in window) {
    const memory = performance.memory;
    if (memory && memory.usedJSHeapSize > 50 * 1024 * 1024) { // 50MB threshold
      console.warn('High memory usage detected');
      // Trigger garbage collection if available
      if (window.gc) {
        window.gc();
      }
    }
  }
};

// Initialize performance optimizations
export const initPerformanceOptimizations = () => {
  addResourceHints();
  registerServiceWorker();
  
  // Measure performance after page load
  window.addEventListener('load', () => {
    setTimeout(measurePerformance, 1000);
  });

  // Clean up memory periodically
  setInterval(cleanupMemory, 30000); // Every 30 seconds

  // Clear old caches on startup
  clearOldCaches();
}; 