"use client"

import Link from "next/link"
import { Home, Calendar, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function FixturesPage() {
  const fixtures = [
    {
      date: "2025-01-15",
      time: "20:00",
      league: "Premier League",
      home: "Manchester City",
      away: "Liverpool",
      prediction: "Home Win - 65%",
    },
    {
      date: "2025-01-15",
      time: "17:30",
      league: "La Liga",
      home: "Real Madrid",
      away: "Barcelona",
      prediction: "Draw - 45%",
    },
    {
      date: "2025-01-16",
      time: "19:45",
      league: "Serie A",
      home: "Inter Milan",
      away: "AC Milan",
      prediction: "Home Win - 58%",
    },
    {
      date: "2025-01-16",
      time: "20:30",
      league: "Bundesliga",
      home: "Bayern Munich",
      away: "Borussia Dortmund",
      prediction: "Home Win - 72%",
    },
    {
      date: "2025-01-17",
      time: "21:00",
      league: "Ligue 1",
      home: "PSG",
      away: "Marseille",
      prediction: "Home Win - 68%",
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-600 via-blue-700 to-indigo-800 text-white">
      <div className="container mx-auto px-4 py-12">
        {/* Header */}
        <header className="text-center mb-12">
          <div className="flex justify-center mb-4">
            <div className="bg-white/20 p-4 rounded-full shadow-lg shadow-indigo-500/50">
              <Calendar className="w-12 h-12" />
            </div>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-3">
            Upcoming Fixtures <span className="text-yellow-300">📅</span>
          </h1>
          <p className="text-xl text-gray-200 max-w-2xl mx-auto">View upcoming matches and AI predictions</p>
          <div className="mt-6">
            <Link href="/">
              <Button variant="outline" className="bg-white/10 hover:bg-white/20 border-white/20">
                <Home className="mr-2 w-4 h-4" /> Back to Home
              </Button>
            </Link>
          </div>
        </header>

        {/* Main Content */}
        <main className="max-w-4xl mx-auto">
          <div className="space-y-4">
            {fixtures.map((fixture, idx) => (
              <div
                key={idx}
                className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20 hover:bg-white/15 transition"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 text-sm text-gray-300 mb-2">
                      <Calendar className="w-4 h-4" />
                      <span>
                        {new Date(fixture.date).toLocaleDateString("en-US", {
                          weekday: "long",
                          month: "long",
                          day: "numeric",
                        })}
                      </span>
                      <Clock className="w-4 h-4 ml-2" />
                      <span>{fixture.time}</span>
                    </div>
                    <div className="text-xs text-purple-300 mb-2">{fixture.league}</div>
                    <div className="text-lg font-bold">
                      {fixture.home} <span className="text-gray-400">vs</span> {fixture.away}
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    <div className="bg-green-500/20 border border-green-500/50 rounded-lg px-4 py-2">
                      <p className="text-sm font-semibold text-green-300">{fixture.prediction}</p>
                    </div>
                    <Link href="/predictor">
                      <Button size="sm" className="bg-purple-600 hover:bg-purple-700">
                        Get Full Prediction
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Info Box */}
          <div className="mt-8 bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
            <h3 className="text-lg font-bold mb-2">How to Use Fixtures</h3>
            <p className="text-gray-300 text-sm">
              Browse upcoming matches and click "Get Full Prediction" to analyze any match in detail. Our AI will
              provide comprehensive predictions including match outcome, correct score, over/under, and more.
            </p>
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
