"use client"

import Link from "next/link"
import { Home, BarChart3, TrendingUp, Activity, Target } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function AnalyticsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-600 via-blue-700 to-indigo-800 text-white">
      <div className="container mx-auto px-4 py-12">
        {/* Header */}
        <header className="text-center mb-12">
          <div className="flex justify-center mb-4">
            <div className="bg-white/20 p-4 rounded-full shadow-lg shadow-indigo-500/50">
              <BarChart3 className="w-12 h-12" />
            </div>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-3">
            Advanced Analytics <span className="text-yellow-300">📊</span>
          </h1>
          <p className="text-xl text-gray-200 max-w-2xl mx-auto">
            Deep dive into team statistics and performance metrics
          </p>
          <div className="mt-6">
            <Link href="/">
              <Button variant="outline" className="bg-white/10 hover:bg-white/20 border-white/20">
                <Home className="mr-2 w-4 h-4" /> Back to Home
              </Button>
            </Link>
          </div>
        </header>

        {/* Main Content */}
        <main className="max-w-6xl mx-auto">
          {/* Stats Overview */}
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold">Total Predictions</h3>
                <Activity className="w-6 h-6 text-purple-300" />
              </div>
              <p className="text-3xl font-bold">1,247</p>
              <p className="text-sm text-gray-300 mt-2">+12% from last month</p>
            </div>

            <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold">Accuracy Rate</h3>
                <Target className="w-6 h-6 text-green-300" />
              </div>
              <p className="text-3xl font-bold">92.4%</p>
              <p className="text-sm text-gray-300 mt-2">Above industry average</p>
            </div>

            <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold">Success Rate</h3>
                <TrendingUp className="w-6 h-6 text-blue-300" />
              </div>
              <p className="text-3xl font-bold">87.2%</p>
              <p className="text-sm text-gray-300 mt-2">Winning predictions</p>
            </div>
          </div>

          {/* Performance by League */}
          <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 mb-8 border border-white/20">
            <h2 className="text-2xl font-bold mb-6">Performance by League</h2>
            <div className="space-y-4">
              {[
                { league: "Premier League", accuracy: 94, predictions: 342 },
                { league: "La Liga", accuracy: 91, predictions: 298 },
                { league: "Serie A", accuracy: 89, predictions: 267 },
                { league: "Bundesliga", accuracy: 93, predictions: 221 },
                { league: "Ligue 1", accuracy: 88, predictions: 119 },
              ].map((item, idx) => (
                <div key={idx}>
                  <div className="flex justify-between mb-2">
                    <span className="font-medium">{item.league}</span>
                    <span className="text-sm text-gray-300">{item.predictions} predictions</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="flex-1 bg-gray-700 rounded-full h-3">
                      <div
                        className="bg-gradient-to-r from-purple-500 to-pink-500 h-3 rounded-full"
                        style={{ width: `${item.accuracy}%` }}
                      />
                    </div>
                    <span className="font-bold text-green-300 w-12">{item.accuracy}%</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Prediction Types */}
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
              <h3 className="text-xl font-bold mb-4">Most Accurate Predictions</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span>Over/Under 2.5</span>
                  <span className="font-bold text-green-300">95%</span>
                </div>
                <div className="flex justify-between">
                  <span>Both Teams to Score</span>
                  <span className="font-bold text-green-300">93%</span>
                </div>
                <div className="flex justify-between">
                  <span>Match Winner</span>
                  <span className="font-bold text-green-300">89%</span>
                </div>
                <div className="flex justify-between">
                  <span>Correct Score</span>
                  <span className="font-bold text-yellow-300">76%</span>
                </div>
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
              <h3 className="text-xl font-bold mb-4">Recent Trends</h3>
              <div className="space-y-3 text-sm">
                <div className="flex items-start gap-2">
                  <TrendingUp className="w-4 h-4 text-green-300 mt-1" />
                  <p>Home teams winning 58% of matches this season</p>
                </div>
                <div className="flex items-start gap-2">
                  <TrendingUp className="w-4 h-4 text-green-300 mt-1" />
                  <p>Average goals per match increased to 2.8</p>
                </div>
                <div className="flex items-start gap-2">
                  <TrendingUp className="w-4 h-4 text-blue-300 mt-1" />
                  <p>BTTS occurring in 62% of top league matches</p>
                </div>
                <div className="flex items-start gap-2">
                  <TrendingUp className="w-4 h-4 text-purple-300 mt-1" />
                  <p>Underdog wins up 15% compared to last season</p>
                </div>
              </div>
            </div>
          </div>
        </main>

        {/* Footer */}
        <footer className="mt-16 text-center text-gray-300 text-sm">
          <p>© 2025 FutbolOracle ⚽🔮 - AI Football Prediction System</p>
        </footer>
      </div>
    </div>
  )
}
