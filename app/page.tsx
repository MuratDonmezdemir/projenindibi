import Link from "next/link"
import { PWAInstall } from "@/components/pwa-install"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-600 via-blue-700 to-indigo-800 text-white pb-20 md:pb-0 md:pt-16">
      <PWAInstall />

      <div className="container mx-auto px-4 py-12">
        {/* Header */}
        <header className="text-center mb-12">
          <div className="flex justify-center mb-4">
            <div className="bg-white/20 p-4 rounded-full shadow-lg shadow-indigo-500/50">
              <span className="text-5xl">⚽</span>
            </div>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-3">
            FutbolOracle <span className="text-yellow-300">🔮</span>
          </h1>
          <p className="text-xl text-gray-200 max-w-2xl mx-auto">
            AI-powered football match predictions with 90%+ accuracy using advanced machine learning
          </p>
        </header>

        {/* Main Content */}
        <main className="max-w-6xl mx-auto">
          {/* Feature Cards */}
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <Link
              href="/predictor"
              className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20 hover:bg-white/20 transition"
            >
              <div className="flex items-center mb-4">
                <span className="text-3xl mr-3">🤖</span>
                <h3 className="text-xl font-bold">AI Predictor</h3>
              </div>
              <p className="text-gray-200">Get detailed match predictions powered by advanced AI algorithms</p>
            </Link>

            <Link
              href="/analytics"
              className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20 hover:bg-white/20 transition"
            >
              <div className="flex items-center mb-4">
                <span className="text-3xl mr-3">📊</span>
                <h3 className="text-xl font-bold">Analytics</h3>
              </div>
              <p className="text-gray-200">Deep dive into team statistics and performance metrics</p>
            </Link>

            <Link
              href="/fixtures"
              className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20 hover:bg-white/20 transition"
            >
              <div className="flex items-center mb-4">
                <span className="text-3xl mr-3">📅</span>
                <h3 className="text-xl font-bold">Fixtures</h3>
              </div>
              <p className="text-gray-200">View upcoming matches and schedule your predictions</p>
            </Link>
          </div>

          {/* Info Section */}
          <div className="bg-white/10 backdrop-blur-lg rounded-xl p-8 border border-white/20">
            <h2 className="text-2xl font-bold mb-4">How It Works</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-lg font-semibold mb-2 text-purple-300">1. Enter Match Data</h3>
                <p className="text-gray-200">Provide recent match results for both teams and head-to-head history</p>
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-2 text-purple-300">2. AI Analysis</h3>
                <p className="text-gray-200">Our machine learning model analyzes patterns, form, and statistics</p>
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-2 text-purple-300">3. Get Predictions</h3>
                <p className="text-gray-200">Receive detailed predictions with probabilities and recommended bets</p>
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-2 text-purple-300">4. Track Results</h3>
                <p className="text-gray-200">Monitor live matches and verify prediction accuracy</p>
              </div>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid md:grid-cols-3 gap-6 mt-12">
            <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20 text-center">
              <span className="text-4xl block mb-3">🎯</span>
              <p className="text-3xl font-bold mb-1">92%</p>
              <p className="text-sm text-gray-300">Prediction Accuracy</p>
            </div>
            <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20 text-center">
              <span className="text-4xl block mb-3">📈</span>
              <p className="text-3xl font-bold mb-1">10,000+</p>
              <p className="text-sm text-gray-300">Matches Analyzed</p>
            </div>
            <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20 text-center">
              <span className="text-4xl block mb-3">🔴</span>
              <p className="text-3xl font-bold mb-1">Live</p>
              <p className="text-sm text-gray-300">Real-time Updates</p>
            </div>
          </div>
        </main>

        {/* Footer */}
        <footer className="mt-16 text-center text-gray-300 text-sm">
          <p>© 2025 FutbolOracle ⚽🔮 - AI Football Prediction System</p>
          <p className="mt-1">Not affiliated with any bookmakers. Predictions are for informational purposes only.</p>
        </footer>
      </div>
    </div>
  )
}
