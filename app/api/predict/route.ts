import { type NextRequest, NextResponse } from "next/server"
import { FootballPredictor } from "@/lib/predictor"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { home_team_data, away_team_data, h2h_data, standings_data } = body

    if (!home_team_data || !away_team_data) {
      return NextResponse.json(
        {
          success: false,
          error: "Ev sahibi ve deplasman takım verileri gerekli",
        },
        { status: 400 },
      )
    }

    const sanitizedHomeData = home_team_data.trim()
    const sanitizedAwayData = away_team_data.trim()
    const sanitizedH2hData = h2h_data?.trim() || ""
    const sanitizedStandingsData = standings_data?.trim() || ""

    console.log("[v0] Prediction request received")
    console.log("[v0] Home team data lines:", sanitizedHomeData.split("\n").length)
    console.log("[v0] Away team data lines:", sanitizedAwayData.split("\n").length)
    if (sanitizedStandingsData) {
      console.log("[v0] Standings data lines:", sanitizedStandingsData.split("\n").length)
    }

    const predictor = new FootballPredictor()
    const prediction = predictor.predictMatch(
      sanitizedHomeData,
      sanitizedAwayData,
      sanitizedH2hData,
      sanitizedStandingsData,
    )

    console.log("[v0] Prediction successful, confidence:", prediction.confidence)

    return NextResponse.json({
      success: true,
      prediction,
      timestamp: new Date().toISOString(),
    })
  } catch (error) {
    console.error("[v0] Prediction error:", error)

    const errorMessage = error instanceof Error ? error.message : "Bilinmeyen bir hata oluştu"

    return NextResponse.json(
      {
        success: false,
        error: errorMessage,
        details: process.env.NODE_ENV === "development" ? String(error) : undefined,
      },
      { status: 500 },
    )
  }
}
