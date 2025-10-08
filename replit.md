# FutbolOracle ⚽🔮

## Overview
FutbolOracle is an AI-powered football match prediction application that provides match predictions with claimed 90%+ accuracy using advanced machine learning. This is a **full-stack application** with a Flask backend API providing real AI predictions and a frontend displaying predictions, analytics, live matches, fixtures, and league standings.

## Project Type
Full-stack web application (Frontend + Backend API)

## Tech Stack
- **Frontend**: HTML5, CSS3, JavaScript (ES6)
- **Backend**: Flask (Python), CORS-enabled REST API
- **AI/ML**: Custom football prediction algorithm
- **Styling**: Tailwind CSS (via CDN)
- **Icons**: Feather Icons
- **Animations**: VANTA.js with Three.js for animated backgrounds
- **Charts**: Plotly.js (for analytics page)

## Project Structure
\`\`\`
.
├── backend/
│   └── app.py             # Flask API server with prediction algorithm
├── index.html              # Main landing page with prediction interface
├── advanced-predictor.html # Advanced prediction tool
├── predictor.html          # AI prediction tool
├── analytics.html          # Advanced analytics dashboard
├── data_management.html    # Data management interface
├── detailed_entry.html     # Detailed match entry form
├── fixtures.html           # Upcoming fixtures page
├── live-matches.html       # Live matches display
├── standings.html          # League standings table
├── style.css              # Additional custom styles
├── images/                # Screenshot images
└── README.md              # Project information
\`\`\`

## Features
1. **Match Predictions**: Enter match data to get AI-powered predictions
2. **Live Matches**: View ongoing matches with real-time updates
3. **Fixtures**: Browse upcoming football matches
4. **Analytics**: Advanced statistical analysis and visualizations
5. **Standings**: League tables from top European competitions
6. **Data Management**: Interface for managing football match data

## Development Setup
- **Frontend Server**: Python HTTP server (port 5000)
- **Backend API**: Flask development server (port 3000)
- **Host**: 0.0.0.0 (to support Replit's proxy environment)
- **Workflows**: 
  - Frontend: `python -m http.server 5000 --bind 0.0.0.0`
  - Backend: `cd backend && python app.py`

## API Endpoints
- **POST /api/predict**: Generate match predictions
  - Input: home_team_data, away_team_data, h2h_data (match history format)
  - Output: match outcome probabilities, expected goals, over/under, BTTS, correct score predictions

## Deployment
- **Type**: Autoscale deployment (stateless static site)
- **Command**: `python -m http.server 5000 --bind 0.0.0.0`
- **Port**: 5000

## Recent Changes
- **2025-10-08**: 
  - ✅ Built complete Flask backend API with real AI prediction algorithm
  - ✅ Implemented FootballPredictor class with statistical analysis
  - ✅ Fixed critical parsing bug: matches now correctly analyzed from team perspective
  - ✅ Integrated frontend with backend using fetch API
  - ✅ Added match data parsing for format: "DD.MM.YYYY DAY - Team1 Score Team2 Result"
  - ✅ Backend generates real predictions: outcome probabilities, expected goals, over/under, BTTS
  - ✅ System fully functional - tested and verified

- **2025-10-07**: 
  - Initial Replit setup completed
  - Added THREE.js dependency to fix VANTA.js background animations
  - Configured Python HTTP server on port 5000
  - Set up deployment configuration for autoscale
  - Created .gitignore for Python environment

## Notes
- The website uses CDN-based libraries for simplicity (Tailwind, Feather Icons, VANTA.js)
- For production deployment, consider installing Tailwind CSS locally instead of using CDN
- The animated globe background uses WebGL and may not render in all screenshot tools but works fine in browsers
