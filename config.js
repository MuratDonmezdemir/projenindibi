/**
 * API Configuration
 * Supports multiple deployment environments:
 * - Local development (localhost)
 * - Production (any domain)
 * - Custom API URL via environment variable
 */

const API_CONFIG = {
  // Get API URL based on environment
  getApiUrl: () => {
    // 1. Check for custom API URL in environment variable (highest priority)
    if (typeof window !== "undefined" && window.ENV && window.ENV.API_URL) {
      return window.ENV.API_URL
    }

    // 2. Local development
    if (
      typeof window !== "undefined" &&
      (window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1")
    ) {
      return "http://localhost:3000"
    }

    // 3. Production - use same origin with /api prefix
    if (typeof window !== "undefined") {
      return window.location.origin
    }

    // 4. Fallback
    return "http://localhost:3000"
  },

  // API endpoints
  endpoints: {
    predict: "/api/predict",
    health: "/api/health",
  },

  // Get full endpoint URL
  getEndpoint: function (endpoint) {
    return this.getApiUrl() + this.endpoints[endpoint]
  },
}

// Export for use in HTML files
if (typeof window !== "undefined") {
  window.API_CONFIG = API_CONFIG
}
