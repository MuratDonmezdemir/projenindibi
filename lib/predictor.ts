// Football Predictor Logic - Converted from Python

export interface MatchData {
  home_team: string
  away_team: string
  home_goals: number
  away_goals: number
  team_goals: number
  opponent_goals: number
  result: "win" | "draw" | "loss"
  is_home: boolean
}

export interface StandingsData {
  position: number
  team: string
  played: number
  wins: number
  draws: number
  losses: number
  goals_for: number
  goals_against: number
  points: number
}

export interface TeamStats {
  wins: number
  draws: number
  losses: number
  goals_scored: number
  goals_conceded: number
  avg_goals_scored: number
  avg_goals_conceded: number
  form: number
  league_position?: number
  league_points?: number
  goal_difference?: number
}

export interface PredictionResult {
  match_outcome: {
    home_win: number
    draw: number
    away_win: number
  }
  correct_score: Array<{
    score: string
    probability: number
  }>
  both_teams_score: {
    yes: number
    no: number
  }
  over_under: {
    over_0_5: number
    over_1_5: number
    over_2_5: number
    over_3_5: number
  }
  expected_goals: {
    home: number
    away: number
  }
  confidence: number
  home_stats: TeamStats
  away_stats: TeamStats
}

export class FootballPredictor {
  private validateMatchData(matchText: string, fieldName: string): void {
    if (!matchText || matchText.trim().length === 0) {
      throw new Error(`${fieldName} cannot be empty`)
    }

    const lines = matchText
      .trim()
      .split("\n")
      .filter((line) => line.trim())
    if (lines.length === 0) {
      throw new Error(`${fieldName} must contain at least one match`)
    }
  }

  parseMatchData(matchText: string, teamName?: string): MatchData[] {
    const matches: MatchData[] = []
    const lines = matchText.trim().split("\n")

    for (const line of lines) {
      if (!line.trim()) continue

      const parts = line.split(" - ")
      if (parts.length < 2) continue

      const matchPart = parts[1].trim()
      const scorePattern = /(\d+)-(\d+)/
      const scoreMatch = matchPart.match(scorePattern)

      if (scoreMatch) {
        const leftGoals = Number.parseInt(scoreMatch[1])
        const rightGoals = Number.parseInt(scoreMatch[2])

        const beforeScore = matchPart.substring(0, scoreMatch.index).trim()
        const afterScore = matchPart
          .substring((scoreMatch.index || 0) + scoreMatch[0].length)
          .trim()
          .replace(/\s+[GMB]$/, "")

        if (teamName) {
          const teamLower = teamName.toLowerCase().trim()
          const beforeLower = beforeScore.toLowerCase().trim()
          const afterLower = afterScore.toLowerCase().trim()

          let isHome: boolean
          let teamGoals: number
          let opponentGoals: number

          if (teamLower === beforeLower || beforeLower.includes(teamLower) || teamLower.includes(beforeLower)) {
            isHome = true
            teamGoals = leftGoals
            opponentGoals = rightGoals
          } else if (teamLower === afterLower || afterLower.includes(teamLower) || teamLower.includes(afterLower)) {
            isHome = false
            teamGoals = rightGoals
            opponentGoals = leftGoals
          } else {
            continue
          }

          matches.push({
            home_team: isHome ? beforeScore : afterScore,
            away_team: isHome ? afterScore : beforeScore,
            home_goals: isHome ? teamGoals : opponentGoals,
            away_goals: isHome ? opponentGoals : teamGoals,
            team_goals: teamGoals,
            opponent_goals: opponentGoals,
            result: teamGoals > opponentGoals ? "win" : teamGoals === opponentGoals ? "draw" : "loss",
            is_home: isHome,
          })
        } else {
          matches.push({
            home_team: beforeScore,
            away_team: afterScore,
            home_goals: leftGoals,
            away_goals: rightGoals,
            team_goals: leftGoals,
            opponent_goals: rightGoals,
            result: leftGoals > rightGoals ? "win" : leftGoals === rightGoals ? "draw" : "loss",
            is_home: true,
          })
        }
      }
    }

    return matches
  }

  parseStandingsData(standingsText: string): StandingsData[] {
    const standings: StandingsData[] = []
    const lines = standingsText.trim().split("\n")

    for (const line of lines) {
      if (!line.trim()) continue

      // Format: Position Team O G B M A Y P
      // Example: 1 Liverpool 6 5 0 1 12 7 15
      const parts = line.trim().split(/\s+/)

      if (parts.length >= 9) {
        const position = Number.parseInt(parts[0])
        if (isNaN(position)) continue

        // Team name might be multiple words, so we need to find where numbers start
        let teamNameEnd = 1
        for (let i = 1; i < parts.length; i++) {
          if (!isNaN(Number.parseInt(parts[i]))) {
            teamNameEnd = i
            break
          }
        }

        const team = parts.slice(1, teamNameEnd).join(" ")
        const stats = parts.slice(teamNameEnd).map((s) => Number.parseInt(s))

        if (stats.length >= 7 && stats.every((n) => !isNaN(n))) {
          standings.push({
            position,
            team,
            played: stats[0],
            wins: stats[1],
            draws: stats[2],
            losses: stats[3],
            goals_for: stats[4],
            goals_against: stats[5],
            points: stats[6],
          })
        }
      }
    }

    return standings
  }

  findTeamInStandings(teamName: string, standings: StandingsData[]): StandingsData | null {
    if (!teamName || standings.length === 0) return null

    const teamLower = teamName.toLowerCase().trim()

    return (
      standings.find((s) => {
        const standingsTeamLower = s.team.toLowerCase().trim()
        return (
          standingsTeamLower === teamLower ||
          standingsTeamLower.includes(teamLower) ||
          teamLower.includes(standingsTeamLower)
        )
      }) || null
    )
  }

  calculateTeamStats(matches: MatchData[], standingsData?: StandingsData): TeamStats {
    if (matches.length === 0) {
      return {
        wins: 0,
        draws: 0,
        losses: 0,
        goals_scored: 0,
        goals_conceded: 0,
        avg_goals_scored: 0,
        avg_goals_conceded: 0,
        form: 0,
        league_position: standingsData?.position,
        league_points: standingsData?.points,
        goal_difference: standingsData ? standingsData.goals_for - standingsData.goals_against : 0,
      }
    }

    const wins = matches.filter((m) => m.result === "win").length
    const draws = matches.filter((m) => m.result === "draw").length
    const losses = matches.filter((m) => m.result === "loss").length

    const goalsScored = matches.reduce((sum, m) => sum + m.team_goals, 0)
    const goalsConceded = matches.reduce((sum, m) => sum + m.opponent_goals, 0)

    let form = 0
    const recentMatches = matches.slice(-5).reverse()
    recentMatches.forEach((match, i) => {
      const weight = Math.pow(1.3, i)
      if (match.result === "win") form += 3 * weight
      else if (match.result === "draw") form += 1 * weight
    })

    return {
      wins,
      draws,
      losses,
      goals_scored: goalsScored,
      goals_conceded: goalsConceded,
      avg_goals_scored: goalsScored / matches.length,
      avg_goals_conceded: goalsConceded / matches.length,
      form,
      league_position: standingsData?.position,
      league_points: standingsData?.points,
      goal_difference: standingsData ? standingsData.goals_for - standingsData.goals_against : 0,
    }
  }

  extractTeamName(matchText: string): string | null {
    const teams: string[] = []
    const lines = matchText.trim().split("\n")

    for (const line of lines) {
      if (!line.trim() || !line.includes(" - ")) continue

      const parts = line.split(" - ")
      if (parts.length < 2) continue

      const matchPart = parts[1].trim()
      const scorePattern = /(\d+)-(\d+)/
      const scoreMatch = matchPart.match(scorePattern)

      if (scoreMatch) {
        const before = matchPart.substring(0, scoreMatch.index).trim()
        const after = matchPart
          .substring((scoreMatch.index || 0) + scoreMatch[0].length)
          .trim()
          .replace(/\s+[GMB]$/, "")
        teams.push(before, after)
      }
    }

    if (teams.length === 0) return null

    const teamCounts = teams.reduce(
      (acc, team) => {
        acc[team] = (acc[team] || 0) + 1
        return acc
      },
      {} as Record<string, number>,
    )

    const mostCommon = Object.entries(teamCounts).sort((a, b) => b[1] - a[1])[0]
    return mostCommon ? mostCommon[0] : null
  }

  predictMatch(homeData: string, awayData: string, h2hData: string, standingsText?: string): PredictionResult {
    this.validateMatchData(homeData, "Home team data")
    this.validateMatchData(awayData, "Away team data")

    const homeTeam = this.extractTeamName(homeData)
    const awayTeam = this.extractTeamName(awayData)

    const homeMatches = this.parseMatchData(homeData, homeTeam || undefined)
    const awayMatches = this.parseMatchData(awayData, awayTeam || undefined)
    const h2hMatches = this.parseMatchData(h2hData, homeTeam || undefined)

    if (homeMatches.length === 0) {
      throw new Error("Could not parse home team matches. Please check the format.")
    }
    if (awayMatches.length === 0) {
      throw new Error("Could not parse away team matches. Please check the format.")
    }

    let homeStandings: StandingsData | null = null
    let awayStandings: StandingsData | null = null

    if (standingsText && standingsText.trim()) {
      const standings = this.parseStandingsData(standingsText)
      if (homeTeam) homeStandings = this.findTeamInStandings(homeTeam, standings)
      if (awayTeam) awayStandings = this.findTeamInStandings(awayTeam, standings)
    }

    const homeStats = this.calculateTeamStats(homeMatches, homeStandings || undefined)
    const awayStats = this.calculateTeamStats(awayMatches, awayStandings || undefined)

    const homeFormScore = homeStats.form / Math.max(1, homeMatches.length)
    const awayFormScore = awayStats.form / Math.max(1, awayMatches.length)

    const homeAttack = homeStats.avg_goals_scored
    const awayAttack = awayStats.avg_goals_scored
    const homeDefense = homeStats.avg_goals_conceded
    const awayDefense = awayStats.avg_goals_conceded

    let h2hFactor = 0
    if (h2hMatches.length > 0) {
      const recentH2h = h2hMatches.slice(-3)
      const homeH2hWins = recentH2h.filter((m) => m.result === "win").length
      const h2hDraws = recentH2h.filter((m) => m.result === "draw").length
      h2hFactor = ((homeH2hWins * 3 + h2hDraws) / (recentH2h.length * 3)) * 25
    }

    let standingsAdvantage = 0
    if (homeStandings && awayStandings) {
      // Position difference (lower is better)
      const positionDiff = awayStandings.position - homeStandings.position
      // Points difference
      const pointsDiff = homeStandings.points - awayStandings.points
      // Goal difference
      const gdDiff =
        homeStandings.goals_for - homeStandings.goals_against - (awayStandings.goals_for - awayStandings.goals_against)

      // Combine factors: position matters most, then points, then goal difference
      standingsAdvantage = positionDiff * 2 + pointsDiff * 1.5 + gdDiff * 0.5
      // Normalize to reasonable range
      standingsAdvantage = Math.max(-15, Math.min(15, standingsAdvantage))
    }

    const homeAdvantage = 18

    const homeTotal =
      homeFormScore * 15 + homeAttack * 12 - awayDefense * 8 + h2hFactor + homeAdvantage + standingsAdvantage
    const awayTotal = awayFormScore * 15 + awayAttack * 12 - homeDefense * 8 - h2hFactor * 0.5 - standingsAdvantage

    const total = homeTotal + awayTotal + 35
    let drawProb = (35 / total) * 100
    let homeWinProb = (homeTotal / total) * 100
    let awayWinProb = (awayTotal / total) * 100

    homeWinProb = Math.max(10, Math.min(75, homeWinProb))
    awayWinProb = Math.max(10, Math.min(75, awayWinProb))
    drawProb = 100 - homeWinProb - awayWinProb
    drawProb = Math.max(15, Math.min(35, drawProb))

    const totalProb = homeWinProb + drawProb + awayWinProb
    homeWinProb = (homeWinProb / totalProb) * 100
    drawProb = (drawProb / totalProb) * 100
    awayWinProb = (awayWinProb / totalProb) * 100

    const leagueAvg = 1.4
    const expectedHomeGoals = Number(((homeAttack * 0.6 + (leagueAvg - awayDefense * 0.4) + 0.3) / 1.3).toFixed(1))
    const expectedAwayGoals = Number(((awayAttack * 0.6 + (leagueAvg - homeDefense * 0.4)) / 1.3).toFixed(1))

    const likelyScores = this.calculateLikelyScores(expectedHomeGoals, expectedAwayGoals)

    const totalGoals = expectedHomeGoals + expectedAwayGoals
    const overUnder = {
      over_0_5: Math.min(98, 85 + totalGoals * 4),
      over_1_5: Math.min(92, 55 + totalGoals * 12),
      over_2_5: Math.min(85, 30 + totalGoals * 15),
      over_3_5: Math.min(75, 15 + totalGoals * 12),
    }

    const bttsYes = Math.min(85, Math.max(20, homeAttack * 18 + awayAttack * 18 + (totalGoals - 2) * 10))
    const bttsNo = 100 - bttsYes

    const dataQuality = Math.min(100, (homeMatches.length + awayMatches.length) * 5)
    const predictionStrength = Math.max(homeWinProb, drawProb, awayWinProb)
    const standingsBonus = homeStandings && awayStandings ? 5 : 0
    const confidence = Number((dataQuality * 0.3 + predictionStrength * 0.7 + standingsBonus).toFixed(1))

    return {
      match_outcome: {
        home_win: Number(homeWinProb.toFixed(1)),
        draw: Number(drawProb.toFixed(1)),
        away_win: Number(awayWinProb.toFixed(1)),
      },
      correct_score: likelyScores,
      both_teams_score: {
        yes: Number(bttsYes.toFixed(1)),
        no: Number(bttsNo.toFixed(1)),
      },
      over_under: overUnder,
      expected_goals: {
        home: expectedHomeGoals,
        away: expectedAwayGoals,
      },
      confidence: Math.min(100, confidence),
      home_stats: homeStats,
      away_stats: awayStats,
    }
  }

  calculateLikelyScores(expHome: number, expAway: number): Array<{ score: string; probability: number }> {
    const scores: Array<{ score: string; probability: number }> = []

    // Generate scores around expected values
    for (let h = Math.max(0, Math.floor(expHome) - 1); h <= Math.min(5, Math.floor(expHome) + 2); h++) {
      for (let a = Math.max(0, Math.floor(expAway) - 1); a <= Math.min(5, Math.floor(expAway) + 2); a++) {
        // Poisson-like probability calculation
        const homeDiff = Math.abs(h - expHome)
        const awayDiff = Math.abs(a - expAway)
        const prob = 100 / (Math.pow(homeDiff + 1, 1.5) * Math.pow(awayDiff + 1, 1.5))

        scores.push({
          score: `${h}-${a}`,
          probability: Number(prob.toFixed(1)),
        })
      }
    }

    scores.sort((a, b) => b.probability - a.probability)
    const top5 = scores.slice(0, 5)

    // Normalize probabilities to sum to 100%
    const totalProb = top5.reduce((sum, s) => sum + s.probability, 0)
    top5.forEach((score) => {
      score.probability = Number(((score.probability / totalProb) * 100).toFixed(1))
    })

    return top5
  }
}
