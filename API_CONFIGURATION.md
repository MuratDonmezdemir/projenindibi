# API Configuration Guide

## Overview

The application now uses a flexible API configuration system that works across different deployment environments without hardcoded URLs.

## How It Works

### Automatic Detection

The API URL is automatically determined based on your environment:

1. **Custom Environment Variable** (Highest Priority)
   - If you set `window.ENV.API_URL`, it will be used
   - Useful for custom deployments

2. **Local Development**
   - Detects `localhost` or `127.0.0.1`
   - Uses `http://localhost:3000`

3. **Production**
   - Uses the same origin as the frontend
   - Works with any domain automatically

### Configuration File

All API configuration is centralized in `config.js`:

\`\`\`javascript
const API_URL = API_CONFIG.getApiUrl();
const predictEndpoint = API_CONFIG.getEndpoint('predict');
\`\`\`

## Usage Examples

### Default (No Configuration Needed)

Just deploy your app - it will automatically work:
- Local: `http://localhost:3000`
- Production: Uses same domain as frontend

### Custom API URL

Create `env.js` file:

\`\`\`javascript
window.ENV = {
    API_URL: 'https://your-api-domain.com'
};
\`\`\`

Include it in your HTML before `config.js`:

\`\`\`html
<script src="env.js"></script>
<script src="config.js"></script>
\`\`\`

### Different Local Port

\`\`\`javascript
window.ENV = {
    API_URL: 'http://localhost:5000'
};
\`\`\`

### Separate Backend Deployment

\`\`\`javascript
window.ENV = {
    API_URL: 'https://api.futboloracle.com'
};
\`\`\`

## Deployment Scenarios

### Same Server (Frontend + Backend)

No configuration needed. Backend serves both static files and API.

### Separate Servers

1. Deploy backend to `api.yourdomain.com`
2. Deploy frontend to `yourdomain.com`
3. Set `window.ENV.API_URL = 'https://api.yourdomain.com'`

### Vercel/Netlify Frontend + Separate Backend

1. Deploy backend anywhere (Heroku, Railway, etc.)
2. Deploy frontend to Vercel/Netlify
3. Add environment variable in hosting platform
4. Create `env.js` with the API URL

## Backend Configuration

Make sure your backend (Flask) allows CORS from your frontend domain:

\`\`\`python
from flask_cors import CORS

app = Flask(__name__)
CORS(app)  # Already configured in app.py
\`\`\`

## Testing

Check the browser console for API URL:
\`\`\`
[v0] API URL configured: http://localhost:3000
\`\`\`

## Troubleshooting

**Problem**: API calls fail with CORS error
- **Solution**: Ensure backend has CORS enabled for your frontend domain

**Problem**: Wrong API URL detected
- **Solution**: Set custom URL in `env.js`

**Problem**: 404 on API endpoints
- **Solution**: Verify backend is running and accessible at the configured URL
