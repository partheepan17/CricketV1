// Performance monitoring utilities for CricketVerse

class PerformanceMonitor {
  constructor() {
    this.metrics = new Map();
    this.observers = [];
    this.init();
  }

  init() {
    // Monitor Core Web Vitals
    this.observeLCP(); // Largest Contentful Paint
    this.observeFID(); // First Input Delay
    this.observeCLS(); // Cumulative Layout Shift
    this.observeNavigation();
    this.observeResources();
  }

  // Largest Contentful Paint
  observeLCP() {
    if ('PerformanceObserver' in window) {
      const observer = new PerformanceObserver((list) => {
        const entries = list.getEntries();
        const lastEntry = entries[entries.length - 1];
        this.metrics.set('LCP', {
          value: lastEntry.startTime,
          rating: lastEntry.startTime < 2500 ? 'good' : lastEntry.startTime < 4000 ? 'needs-improvement' : 'poor'
        });
        this.logMetric('LCP', lastEntry.startTime);
      });
      observer.observe({ entryTypes: ['largest-contentful-paint'] });
      this.observers.push(observer);
    }
  }

  // First Input Delay
  observeFID() {
    if ('PerformanceObserver' in window) {
      const observer = new PerformanceObserver((list) => {
        const entries = list.getEntries();
        entries.forEach((entry) => {
          this.metrics.set('FID', {
            value: entry.processingStart - entry.startTime,
            rating: entry.processingStart - entry.startTime < 100 ? 'good' : entry.processingStart - entry.startTime < 300 ? 'needs-improvement' : 'poor'
          });
          this.logMetric('FID', entry.processingStart - entry.startTime);
        });
      });
      observer.observe({ entryTypes: ['first-input'] });
      this.observers.push(observer);
    }
  }

  // Cumulative Layout Shift
  observeCLS() {
    if ('PerformanceObserver' in window) {
      let clsValue = 0;
      const observer = new PerformanceObserver((list) => {
        const entries = list.getEntries();
        entries.forEach((entry) => {
          if (!entry.hadRecentInput) {
            clsValue += entry.value;
          }
        });
        this.metrics.set('CLS', {
          value: clsValue,
          rating: clsValue < 0.1 ? 'good' : clsValue < 0.25 ? 'needs-improvement' : 'poor'
        });
      });
      observer.observe({ entryTypes: ['layout-shift'] });
      this.observers.push(observer);
    }
  }

  // Navigation timing
  observeNavigation() {
    if ('PerformanceObserver' in window) {
      const observer = new PerformanceObserver((list) => {
        const entries = list.getEntries();
        entries.forEach((entry) => {
          this.metrics.set('navigation', {
            domContentLoaded: entry.domContentLoadedEventEnd - entry.domContentLoadedEventStart,
            loadComplete: entry.loadEventEnd - entry.loadEventStart,
            totalTime: entry.loadEventEnd - entry.fetchStart
          });
        });
      });
      observer.observe({ entryTypes: ['navigation'] });
      this.observers.push(observer);
    }
  }

  // Resource loading
  observeResources() {
    if ('PerformanceObserver' in window) {
      const observer = new PerformanceObserver((list) => {
        const entries = list.getEntries();
        const resources = {
          scripts: [],
          stylesheets: [],
          images: [],
          api: []
        };

        entries.forEach((entry) => {
          const duration = entry.responseEnd - entry.startTime;
          const resource = {
            name: entry.name,
            duration,
            size: entry.transferSize,
            type: entry.initiatorType
          };

          if (entry.name.includes('.js')) {
            resources.scripts.push(resource);
          } else if (entry.name.includes('.css')) {
            resources.stylesheets.push(resource);
          } else if (entry.name.includes('.png') || entry.name.includes('.jpg') || entry.name.includes('.svg')) {
            resources.images.push(resource);
          } else if (entry.name.includes('/api/')) {
            resources.api.push(resource);
          }
        });

        this.metrics.set('resources', resources);
      });
      observer.observe({ entryTypes: ['resource'] });
      this.observers.push(observer);
    }
  }

  // Custom timing measurement
  startMeasure(name) {
    performance.mark(`${name}-start`);
  }

  endMeasure(name) {
    performance.mark(`${name}-end`);
    performance.measure(name, `${name}-start`, `${name}-end`);
    
    const measure = performance.getEntriesByName(name)[0];
    this.metrics.set(name, {
      duration: measure.duration,
      startTime: measure.startTime
    });
    
    this.logMetric(name, measure.duration);
    return measure.duration;
  }

  // API call timing
  timeApiCall(apiName, apiCall) {
    return new Promise((resolve, reject) => {
      this.startMeasure(`api-${apiName}`);
      
      apiCall()
        .then((result) => {
          this.endMeasure(`api-${apiName}`);
          resolve(result);
        })
        .catch((error) => {
          this.endMeasure(`api-${apiName}`);
          this.logError(`API Error - ${apiName}`, error);
          reject(error);
        });
    });
  }

  // Memory usage
  getMemoryUsage() {
    if ('memory' in performance) {
      return {
        used: performance.memory.usedJSHeapSize,
        total: performance.memory.totalJSHeapSize,
        limit: performance.memory.jsHeapSizeLimit,
        percentage: (performance.memory.usedJSHeapSize / performance.memory.totalJSHeapSize) * 100
      };
    }
    return null;
  }

  // Network information
  getNetworkInfo() {
    if ('connection' in navigator) {
      return {
        effectiveType: navigator.connection.effectiveType,
        downlink: navigator.connection.downlink,
        rtt: navigator.connection.rtt,
        saveData: navigator.connection.saveData
      };
    }
    return null;
  }

  // Log metrics
  logMetric(name, value) {
    if (process.env.NODE_ENV === 'development') {
      console.log(`🏏 CricketVerse Performance - ${name}:`, `${value.toFixed(2)}ms`);
    }
  }

  logError(context, error) {
    console.error(`🚨 CricketVerse Error - ${context}:`, error);
  }

  // Get performance report
  getReport() {
    return {
      metrics: Object.fromEntries(this.metrics),
      memory: this.getMemoryUsage(),
      network: this.getNetworkInfo(),
      timestamp: new Date().toISOString()
    };
  }

  // Send metrics to analytics (placeholder)
  sendMetrics() {
    const report = this.getReport();
    
    // In production, send to analytics service
    if (process.env.NODE_ENV === 'production') {
      // Example: analytics.track('performance', report);
      console.log('📊 Performance Report:', report);
    }
  }

  // Cleanup
  disconnect() {
    this.observers.forEach(observer => observer.disconnect());
    this.observers = [];
  }
}

// Create global instance
const performanceMonitor = new PerformanceMonitor();

// Auto-send metrics every 30 seconds in production
if (typeof window !== 'undefined') {
  setInterval(() => {
    performanceMonitor.sendMetrics();
  }, 30000);
}

export default performanceMonitor;