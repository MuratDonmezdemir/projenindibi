"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Home, Radio, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function LiveMatchesPage() {
  const [currentTime, setCurrentTime] = useState(new Date())

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date())
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  const liveMatches = [
    {
      league: "Premier League",
      home: "Arsenal",
      away: "Chelsea",
      homeScore: 2,
      awayScore: 1,
      minute: 67,
      status: "LIVE",
    },
    {
      league: "La Liga",
      home: "Atletico Madrid",
      away: "Sevilla",
      homeScore: 1,
      awayScore: 1,
      minute: 82,
      status: "LIVE",
    },
    {
      league: "Serie A",
      home: "Juventus",
      away: "Napoli",
      homeScore: 0,
      awayScore: 0,
      minute: 23,
      status: "LIVE",
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-600 via-blue-700 to-indigo-800 text-white">
      <div className="container mx-auto px-4 py-12">
        {/* Header */}
        <header className="text-center mb-12">
          <div className="flex justify-center mb-4">
            <div className="bg-white/20 p-4 rounded-full shadow-lg shadow-indigo-500/50 animate-pulse">
              <Radio className="w-12 h-12" />
            </div>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-3">
            Live Matches <span className="text-yellow-300">🔴</span>
          </h1>
          <p className="text-xl text-gray-200 max-w-2xl mx-auto">Follow live matches and real-time predictions</p>
          <div className="mt-4 text-sm text-gray-300">
            <Clock className="inline w-4 h-4 mr-1" />
            {currentTime.toLocaleTimeString()}
          </div>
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
          {liveMatches.length > 0 ? (
            <div className="space-y-4">
              {liveMatches.map((match, idx) => (
                <div
                  key={idx}
                  className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20 hover:bg-white/15 transition"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="text-xs text-purple-300">{match.league}</div>
                    <div className="flex items-center gap-2">
                      <span className="relative flex h-3 w-3">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
                      </span>
                      <span className="text-sm font-bold text-red-400">{match.status}</span>
                      <span className="text-sm text-gray-300">{match.minute}'</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 items-center gap-4">
                    <div className="text-right">
                      <p className="font-bold text-lg">{match.home}</p>
                    </div>
                    <div className="text-center">
                      <div className="bg-white/20 rounded-lg py-3 px-6">
                        <p className="text-3xl font-bold">
                          {match.homeScore} - {match.awayScore}
                        </p>
                      </div>
                    </div>
                    <div className="text-left">
                      <p className="font-bold text-lg">{match.away}</p>
                    </div>
                  </div>

                  <div className="mt-4 pt-4 border-t border-white/20">
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-gray-300">AI Prediction Accuracy</span>
                      <span className="font-bold text-green-300">
                        {match.homeScore > match.awayScore
                          ? "Correct"
                          : match.homeScore === match.awayScore
                            ? "Ongoing"
                            : "Updating..."}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-white/10 backdrop-blur-lg rounded-xl p-12 border border-white/20 text-center">
              <Radio className="w-16 h-16 mx-auto mb-4 text-gray-400" />
              <h3 className="text-xl font-bold mb-2">No Live Matches</h3>
              <p className="text-gray-300">Check back later for live match updates</p>
            </div>
          )}

          {/* Info Box */}
          <div className="mt-8 bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
            <h3 className="text-lg font-bold mb-2">Live Match Features</h3>
            <ul className="text-gray-300 text-sm space-y-2">
              <li>• Real-time score updates</li>
              <li>• Live prediction accuracy tracking</li>
              <li>• Minute-by-minute match progress</li>
              <li>• Compare AI predictions with actual results</li>
            </ul>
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
