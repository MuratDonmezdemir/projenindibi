export interface ValidationResult {
  isValid: boolean
  errors: string[]
  warnings: string[]
}

export function validateMatchInput(input: string, fieldName: string): ValidationResult {
  const result: ValidationResult = {
    isValid: true,
    errors: [],
    warnings: [],
  }

  if (!input || input.trim().length === 0) {
    result.isValid = false
    result.errors.push(`${fieldName} boş olamaz`)
    return result
  }

  const lines = input
    .trim()
    .split("\n")
    .filter((line) => line.trim())

  if (lines.length < 3) {
    result.isValid = false
    result.errors.push(`${fieldName} için en az 3 maç verisi gerekli (${lines.length} bulundu)`)
  }

  if (lines.length < 5) {
    result.warnings.push(`Daha iyi tahmin için en az 5 maç verisi önerilir`)
  }

  // Check if lines contain score patterns
  const scorePattern = /\d+-\d+/
  const validLines = lines.filter((line) => scorePattern.test(line))

  if (validLines.length === 0) {
    result.isValid = false
    result.errors.push(`${fieldName} geçerli skor formatı içermiyor (örn: 2-1)`)
  }

  if (validLines.length < lines.length) {
    result.warnings.push(`${lines.length - validLines.length} satır geçerli skor formatı içermiyor`)
  }

  return result
}

export function getDataQualityScore(
  homeMatches: number,
  awayMatches: number,
  h2hMatches: number,
): {
  score: number
  label: string
  color: string
} {
  const totalMatches = homeMatches + awayMatches + h2hMatches * 0.5

  if (totalMatches >= 15) {
    return { score: 95, label: "Mükemmel", color: "text-green-400" }
  } else if (totalMatches >= 10) {
    return { score: 85, label: "Çok İyi", color: "text-green-300" }
  } else if (totalMatches >= 7) {
    return { score: 70, label: "İyi", color: "text-yellow-300" }
  } else if (totalMatches >= 5) {
    return { score: 55, label: "Orta", color: "text-orange-300" }
  } else {
    return { score: 40, label: "Düşük", color: "text-red-300" }
  }
}
