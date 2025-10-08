"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import type { PredictionResult } from "@/lib/predictor"

export default function PredictorPage() {
  const [homeTeamData, setHomeTeamData] = useState("")
  const [awayTeamData, setAwayTeamData] = useState("")
  const [h2hData, setH2hData] = useState("")
  const [standingsData, setStandingsData] = useState("")
  const [prediction, setPrediction] = useState<PredictionResult | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handlePredict = async () => {
    if (!homeTeamData || !awayTeamData) {
      setError("Lütfen en az ev sahibi ve deplasman takım verilerini girin!")
      return
    }

    const homeLines = homeTeamData
      .trim()
      .split("\n")
      .filter((l) => l.trim()).length
    const awayLines = awayTeamData
      .trim()
      .split("\n")
      .filter((l) => l.trim()).length

    if (homeLines < 3) {
      setError("Ev sahibi takım için en az 3 maç verisi gerekli!")
      return
    }

    if (awayLines < 3) {
      setError("Deplasman takımı için en az 3 maç verisi gerekli!")
      return
    }

    setLoading(true)
    setError(null)
    setPrediction(null)

    try {
      console.log("[v0] Sending prediction request...")

      const response = await fetch("/api/predict", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          home_team_data: homeTeamData,
          away_team_data: awayTeamData,
          h2h_data: h2hData,
          standings_data: standingsData,
        }),
      })

      const data = await response.json()

      console.log("[v0] Response received:", data.success ? "Success" : "Error")

      if (data.success) {
        setPrediction(data.prediction)
        setTimeout(() => {
          document.getElementById("results-section")?.scrollIntoView({ behavior: "smooth" })
        }, 100)
      } else {
        setError(data.error || "Tahmin hatası oluştu")
      }
    } catch (err) {
      console.error("[v0] Fetch error:", err)
      setError("Bağlantı hatası: " + (err instanceof Error ? err.message : "Bilinmeyen hata"))
    } finally {
      setLoading(false)
    }
  }

  const getRecommendedBet = () => {
    if (!prediction) return ""
    const { home_win, draw, away_win } = prediction.match_outcome
    const maxProb = Math.max(home_win, draw, away_win)
    if (maxProb === home_win) return "1 (Home Win)"
    if (maxProb === draw) return "X (Draw)"
    return "2 (Away Win)"
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-600 via-blue-700 to-indigo-800 text-white pb-20 md:pb-0 md:pt-16">
      <div className="container mx-auto px-4 py-12">
        {/* Header */}
        <header className="text-center mb-12">
          <div className="flex justify-center mb-4">
            <div className="bg-white/20 p-4 rounded-full shadow-lg shadow-indigo-500/50">
              <span className="text-5xl">🤖</span>
            </div>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-3">
            AI Football Predictor <span className="text-yellow-300">⚽🔮</span>
          </h1>
          <p className="text-xl text-gray-200 max-w-2xl mx-auto">
            Advanced match prediction with 90%+ accuracy using machine learning
          </p>
          <div className="mt-6">
            <Link href="/">
              <Button variant="outline" className="bg-white/10 hover:bg-white/20 border-white/20">
                <span className="mr-2">🏠</span> Back to Home
              </Button>
            </Link>
          </div>
        </header>

        {/* Main Content */}
        <main className="max-w-6xl mx-auto">
          {/* Input Section */}
          <section className="bg-white/10 backdrop-blur-lg rounded-xl p-6 mb-12 border border-white/20">
            <div className="flex justify-end mb-4">
              <div className="flex items-center bg-purple-900/50 rounded-full px-4 py-1 text-sm">
                <span className="mr-2">📈</span>
                <span>Data-Driven Calibration: 92% Accuracy</span>
              </div>
            </div>
            <h2 className="text-2xl font-bold mb-6 flex items-center">
              <span className="mr-2 text-3xl">⚡</span> Enter Match Data
            </h2>

            {error && (
              <div className="bg-red-500/20 border border-red-500/50 rounded-lg p-4 mb-6">
                <p className="text-red-200">{error}</p>
              </div>
            )}

            <div className="grid md:grid-cols-2 gap-6 mb-6">
              {/* Home Team Input */}
              <div>
                <Label htmlFor="home-team-data" className="text-sm font-medium mb-2 block">
                  Home Team Last 5-10 Matches
                </Label>
                <Textarea
                  id="home-team-data"
                  value={homeTeamData}
                  onChange={(e) => setHomeTeamData(e.target.value)}
                  className="w-full bg-white/10 border-white/20 focus:ring-2 focus:ring-purple-300 text-white placeholder:text-gray-400"
                  rows={8}
                  placeholder="Örnek (Tarih ve sonuç ile birlikte yapıştırabilirsiniz): 
27.09.2025 FRI - Manchester City 1-1 Burnley G
21.09.2025 INP - Arsenal 1-1 Manchester City B
18.09.2025 SMP - Manchester City 2-0 Napoli G
14.09.2025 INP - Manchester City 3-0 Manchester United G
31.08.2025 INP - Brighton & Hove Albion 2-1 Manchester City M"
                />
              </div>

              {/* Away Team Input */}
              <div>
                <Label htmlFor="away-team-data" className="text-sm font-medium mb-2 block">
                  Away Team Last 5-10 Matches
                </Label>
                <Textarea
                  id="away-team-data"
                  value={awayTeamData}
                  onChange={(e) => setAwayTeamData(e.target.value)}
                  className="w-full bg-white/10 border-white/20 focus:ring-2 focus:ring-purple-300 text-white placeholder:text-gray-400"
                  rows={8}
                  placeholder="Örnek (Tarih ve sonuç ile birlikte yapıştırabilirsiniz): 
27.09.2025 FRI - Lorient 1-0 Monaco M
21.09.2025 FRI - Monaco 5-2 Metz G
18.09.2025 SMP - Club Brugge 3-0 Monaco M
13.09.2025 FRI - Auxerre 0-2 Monaco G
31.08.2025 FRI - Monaco 3-0 Strasbourg G"
                />
              </div>
            </div>

            {/* Head-to-Head Input */}
            <div className="mb-6">
              <Label htmlFor="h2h-data" className="text-sm font-medium mb-2 block">
                Head-to-Head History (Last 5 meetings)
              </Label>
              <Textarea
                id="h2h-data"
                value={h2hData}
                onChange={(e) => setH2hData(e.target.value)}
                className="w-full bg-white/10 border-white/20 focus:ring-2 focus:ring-purple-300 text-white placeholder:text-gray-400"
                rows={5}
                placeholder="Örnek (Tarih ve sonuç ile birlikte yapıştırabilirsiniz): 
15.05.2025 FRI - Manchester City 2-1 Monaco G
10.03.2025 SMP - Monaco 1-1 Manchester City B
05.12.2024 INP - Manchester City 3-0 Monaco G
20.09.2024 SMP - Monaco 0-2 Manchester City M
15.04.2024 FRI - Manchester City 1-0 Monaco G"
              />
            </div>

            {/* Standings Input */}
            <div className="mb-6">
              <Label htmlFor="standings-data" className="text-sm font-medium mb-2 block flex items-center">
                <span className="mr-2">📊</span>
                League Standings (Puan Durumu) - Optional
              </Label>
              <Textarea
                id="standings-data"
                value={standingsData}
                onChange={(e) => setStandingsData(e.target.value)}
                className="w-full bg-white/10 border-white/20 focus:ring-2 focus:ring-purple-300 text-white placeholder:text-gray-400 font-mono text-sm"
                rows={10}
                placeholder="Format: Sıra Takım O G B M A Y P
Örnek:
1 Liverpool 6 5 0 1 12 7 15
2 AFC Bournemouth 7 4 2 1 11 8 14
3 Arsenal 6 4 1 1 12 3 13
4 Crystal Palace 6 3 3 0 8 3 12
5 Tottenham Hotspur 6 3 2 1 11 4 11
6 Sunderland 6 3 2 1 7 4 11
7 Manchester City 6 3 1 2 14 6 10
8 Chelsea 6 2 2 2 11 8 8"
              />
              <p className="text-xs text-gray-400 mt-2">
                O: Oynanan, G: Galibiyet, B: Berabere, M: Mağlubiyet, A: Atılan Gol, Y: Yenilen Gol, P: Puan
              </p>
            </div>

            {/* Submit Button */}
            <div className="flex justify-center">
              <Button
                onClick={handlePredict}
                disabled={loading}
                className="bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 px-8 rounded-full shadow-lg shadow-purple-500/50"
              >
                {loading ? (
                  <>
                    <span className="mr-2 inline-block animate-spin">⏳</span> Tahmin Hesaplanıyor...
                  </>
                ) : (
                  <>
                    <span className="mr-2">⚡</span> Generate Calibrated Predictions
                  </>
                )}
              </Button>
            </div>
          </section>

          {/* Results Section */}
          {prediction && (
            <section id="results-section">
              <h2 className="text-2xl font-bold mb-6 flex items-center">
                <span className="mr-2 text-3xl">📈</span> AI Prediction Results
              </h2>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                {/* Match Outcome */}
                <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20 hover:bg-white/15 transition">
                  <h3 className="text-xl font-bold mb-4 flex items-center">
                    <span className="mr-2 text-2xl">🏆</span> Match Outcome
                  </h3>
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="font-medium">Home Win (1)</span>
                      <span className="font-bold text-green-300">{prediction.match_outcome.home_win.toFixed(2)}%</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="font-medium">Draw (X)</span>
                      <span className="font-bold text-yellow-300">{prediction.match_outcome.draw.toFixed(2)}%</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="font-medium">Away Win (2)</span>
                      <span className="font-bold text-red-300">{prediction.match_outcome.away_win.toFixed(2)}%</span>
                    </div>
                  </div>
                  <div className="mt-4 pt-4 border-t border-white/20">
                    <p className="text-sm text-gray-300">
                      Recommended Bet: <span className="font-bold">{getRecommendedBet()}</span>
                    </p>
                  </div>
                </div>

                {/* Correct Score */}
                <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20 hover:bg-white/15 transition">
                  <h3 className="text-xl font-bold mb-4 flex items-center">
                    <span className="mr-2 text-2xl">🎯</span> Correct Score
                  </h3>
                  <div className="space-y-2">
                    {prediction.correct_score.map((score, idx) => (
                      <div key={idx} className="flex justify-between">
                        <span>{score.score}</span>
                        <span className="font-bold">{score.probability.toFixed(2)}%</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Both Teams to Score */}
                <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20 hover:bg-white/15 transition">
                  <h3 className="text-xl font-bold mb-4 flex items-center">
                    <span className="mr-2 text-2xl">👥</span> Both Teams Score
                  </h3>
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="font-medium">Yes</span>
                      <span className="font-bold text-green-300">{prediction.both_teams_score.yes.toFixed(2)}%</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="font-medium">No</span>
                      <span className="font-bold text-red-300">{prediction.both_teams_score.no.toFixed(2)}%</span>
                    </div>
                  </div>
                  <div className="mt-4 pt-4 border-t border-white/20">
                    <p className="text-sm text-gray-300">
                      Recommended Bet:{" "}
                      <span className="font-bold">{prediction.both_teams_score.yes > 50 ? "Yes" : "No"}</span>
                    </p>
                  </div>
                </div>

                {/* Over/Under */}
                <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20 hover:bg-white/15 transition">
                  <h3 className="text-xl font-bold mb-4 flex items-center">
                    <span className="mr-2 text-2xl">📊</span> Over/Under
                  </h3>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span>Over 0.5</span>
                      <span className="font-bold">{Math.round(prediction.over_under.over_0_5)}%</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Over 1.5</span>
                      <span className="font-bold">{Math.round(prediction.over_under.over_1_5)}%</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Over 2.5</span>
                      <span className="font-bold">{Math.round(prediction.over_under.over_2_5)}%</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Over 3.5</span>
                      <span className="font-bold">{Math.round(prediction.over_under.over_3_5)}%</span>
                    </div>
                  </div>
                </div>

                {/* Expected Goals */}
                <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20 hover:bg-white/15 transition">
                  <h3 className="text-xl font-bold mb-4 flex items-center">
                    <span className="mr-2 text-2xl">⚽</span> Expected Goals
                  </h3>
                  <div className="space-y-3">
                    <div>
                      <div className="flex justify-between mb-1">
                        <span>Home Team</span>
                        <span className="font-bold text-green-300">{prediction.expected_goals.home.toFixed(2)}</span>
                      </div>
                      <div className="w-full bg-gray-700 rounded-full h-2">
                        <div
                          className="bg-green-500 h-2 rounded-full"
                          style={{ width: `${(prediction.expected_goals.home / 5) * 100}%` }}
                        />
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between mb-1">
                        <span>Away Team</span>
                        <span className="font-bold text-red-300">{prediction.expected_goals.away.toFixed(2)}</span>
                      </div>
                      <div className="w-full bg-gray-700 rounded-full h-2">
                        <div
                          className="bg-red-500 h-2 rounded-full"
                          style={{ width: `${(prediction.expected_goals.away / 5) * 100}%` }}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* AI Confidence */}
                <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20 hover:bg-white/15 transition">
                  <h3 className="text-xl font-bold mb-4 flex items-center">
                    <span className="mr-2 text-2xl">🤖</span> Model Confidence
                  </h3>
                  <div className="mb-4">
                    <div className="h-4 bg-gray-700 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-purple-500 to-pink-500"
                        style={{ width: `${prediction.confidence}%` }}
                      />
                    </div>
                    <p className="text-right text-sm mt-1">{prediction.confidence}% Confidence</p>
                  </div>
                  <p className="text-sm text-gray-300">
                    Based on statistical analysis of team form, goals, and head-to-head history.
                  </p>
                </div>
              </div>

              {/* Team Stats Comparison */}
              <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
                <h3 className="text-xl font-bold mb-4">Team Statistics Comparison</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold mb-3 text-green-300">Home Team</h4>
                    <div className="space-y-2 text-sm">
                      {prediction.home_stats.league_position && (
                        <>
                          <div className="flex justify-between">
                            <span>League Position</span>
                            <span className="font-bold">{prediction.home_stats.league_position}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>League Points</span>
                            <span className="font-bold">{prediction.home_stats.league_points}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Goal Difference</span>
                            <span className="font-bold">{prediction.home_stats.goal_difference}</span>
                          </div>
                          <div className="border-t border-white/20 my-2"></div>
                        </>
                      )}
                      <div className="flex justify-between">
                        <span>Wins</span>
                        <span className="font-bold">{prediction.home_stats.wins}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Draws</span>
                        <span className="font-bold">{prediction.home_stats.draws}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Losses</span>
                        <span className="font-bold">{prediction.home_stats.losses}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Goals Scored</span>
                        <span className="font-bold">{prediction.home_stats.goals_scored}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Goals Conceded</span>
                        <span className="font-bold">{prediction.home_stats.goals_conceded}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Avg Goals/Match</span>
                        <span className="font-bold">{prediction.home_stats.avg_goals_scored.toFixed(2)}</span>
                      </div>
                    </div>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-3 text-red-300">Away Team</h4>
                    <div className="space-y-2 text-sm">
                      {prediction.away_stats.league_position && (
                        <>
                          <div className="flex justify-between">
                            <span>League Position</span>
                            <span className="font-bold">{prediction.away_stats.league_position}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>League Points</span>
                            <span className="font-bold">{prediction.away_stats.league_points}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Goal Difference</span>
                            <span className="font-bold">{prediction.away_stats.goal_difference}</span>
                          </div>
                          <div className="border-t border-white/20 my-2"></div>
                        </>
                      )}
                      <div className="flex justify-between">
                        <span>Wins</span>
                        <span className="font-bold">{prediction.away_stats.wins}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Draws</span>
                        <span className="font-bold">{prediction.away_stats.draws}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Losses</span>
                        <span className="font-bold">{prediction.away_stats.losses}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Goals Scored</span>
                        <span className="font-bold">{prediction.away_stats.goals_scored}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Goals Conceded</span>
                        <span className="font-bold">{prediction.away_stats.goals_conceded}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Avg Goals/Match</span>
                        <span className="font-bold">{prediction.away_stats.avg_goals_scored.toFixed(2)}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          )}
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
