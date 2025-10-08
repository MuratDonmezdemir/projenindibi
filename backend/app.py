from flask import Flask, request, jsonify
from flask_cors import CORS
import os
from datetime import datetime
import re
from collections import Counter

app = Flask(__name__)
CORS(app)

class FootballPredictor:
    """AI Football Match Predictor - Gerçek tahmin algoritması"""
    
    def parse_match_data(self, match_text, team_name=None):
        """Maç verilerini parse et - belirli bir takım perspektifinden"""
        matches = []
        lines = match_text.strip().split('\n')
        
        for line in lines:
            if not line.strip():
                continue
            
            # Format: "27.09.2025 FRI - Manchester City 1-1 Burnley G"
            parts = line.split(' - ')
            if len(parts) >= 2:
                match_part = parts[1].strip()
                
                # Skor bul (1-1, 2-0 gibi)
                score_pattern = r'(\d+)-(\d+)'
                score_match = re.search(score_pattern, match_part)
                
                if score_match:
                    left_goals = int(score_match.group(1))
                    right_goals = int(score_match.group(2))
                    
                    # Takım isimlerini çıkar
                    before_score = match_part[:score_match.start()].strip()
                    after_score = match_part[score_match.end():].strip()
                    
                    # Son karakterdeki G/M/B sonuç göstergesini temizle
                    after_score = re.sub(r'\s+[GMB]$', '', after_score)
                    
                    # Eğer team_name verilmişse, hangi pozisyonda olduğunu bul
                    if team_name:
                        # Takım ismini normalize et (büyük/küçük harf, boşluk toleransı)
                        team_lower = team_name.lower().strip()
                        before_lower = before_score.lower().strip()
                        after_lower = after_score.lower().strip()
                        
                        # Takımın hangi tarafta olduğunu belirle
                        if team_lower in before_lower or before_lower in team_lower:
                            # Takım sol tarafta (genelde ev sahibi)
                            team_goals = left_goals
                            opponent_goals = right_goals
                            is_home = True
                        elif team_lower in after_lower or after_lower in team_lower:
                            # Takım sağ tarafta (genelde deplasman)
                            team_goals = right_goals
                            opponent_goals = left_goals
                            is_home = False
                        else:
                            # Takım bulunamadı, atla
                            continue
                        
                        matches.append({
                            'home_team': before_score if is_home else after_score,
                            'away_team': after_score if is_home else before_score,
                            'home_goals': team_goals if is_home else opponent_goals,
                            'away_goals': opponent_goals if is_home else team_goals,
                            'team_goals': team_goals,
                            'opponent_goals': opponent_goals,
                            'result': 'win' if team_goals > opponent_goals else 'draw' if team_goals == opponent_goals else 'loss',
                            'is_home': is_home
                        })
                    else:
                        # Eski davranış - takım belirtilmemişse ilk takım perspektifinden
                        matches.append({
                            'home_team': before_score,
                            'away_team': after_score,
                            'home_goals': left_goals,
                            'away_goals': right_goals,
                            'team_goals': left_goals,
                            'opponent_goals': right_goals,
                            'result': 'win' if left_goals > right_goals else 'draw' if left_goals == right_goals else 'loss',
                            'is_home': True
                        })
        
        return matches
    
    def calculate_team_stats(self, matches):
        """Takım istatistiklerini hesapla"""
        if not matches:
            return {
                'wins': 0, 'draws': 0, 'losses': 0,
                'goals_scored': 0, 'goals_conceded': 0,
                'avg_goals_scored': 0, 'avg_goals_conceded': 0,
                'form': 0
            }
        
        wins = sum(1 for m in matches if m['result'] == 'win')
        draws = sum(1 for m in matches if m['result'] == 'draw')
        losses = sum(1 for m in matches if m['result'] == 'loss')
        
        goals_scored = sum(m['team_goals'] for m in matches)
        goals_conceded = sum(m['opponent_goals'] for m in matches)
        
        # Form hesapla (son maçlar daha önemli)
        form = 0
        for i, match in enumerate(reversed(matches[:5])):
            weight = (i + 1) * 0.2
            if match['result'] == 'win':
                form += 3 * weight
            elif match['result'] == 'draw':
                form += 1 * weight
        
        return {
            'wins': wins,
            'draws': draws,
            'losses': losses,
            'goals_scored': goals_scored,
            'goals_conceded': goals_conceded,
            'avg_goals_scored': goals_scored / len(matches) if matches else 0,
            'avg_goals_conceded': goals_conceded / len(matches) if matches else 0,
            'form': form
        }
    
    def extract_team_name(self, match_text):
        """Verilen maç verilerinden ana takım ismini çıkar (en sık tekrar eden)"""
        teams = []
        lines = match_text.strip().split('\n')
        
        for line in lines:
            if not line.strip() or ' - ' not in line:
                continue
            
            parts = line.split(' - ')
            if len(parts) >= 2:
                match_part = parts[1].strip()
                # Skor bul
                score_pattern = r'(\d+)-(\d+)'
                score_match = re.search(score_pattern, match_part)
                if score_match:
                    before = match_part[:score_match.start()].strip()
                    after = match_part[score_match.end():].strip()
                    after = re.sub(r'\s+[GMB]$', '', after)
                    teams.extend([before, after])
        
        if not teams:
            return None
        
        # En sık geçen takımı bul
        from collections import Counter
        team_counts = Counter(teams)
        return team_counts.most_common(1)[0][0] if team_counts else None
    
    def predict_match(self, home_data, away_data, h2h_data):
        """Maç tahminini yap"""
        # Takım isimlerini extract et
        home_team = self.extract_team_name(home_data)
        away_team = self.extract_team_name(away_data)
        
        # Parse data with team names
        home_matches = self.parse_match_data(home_data, home_team)
        away_matches = self.parse_match_data(away_data, away_team)
        h2h_matches = self.parse_match_data(h2h_data, home_team)  # H2H'yi ev sahibi perspektifinden
        
        # İstatistikleri hesapla
        home_stats = self.calculate_team_stats(home_matches)
        away_stats = self.calculate_team_stats(away_matches)
        
        # Tahmin algoritması
        # 1. Form bazlı tahmin
        home_form_score = home_stats['form']
        away_form_score = away_stats['form']
        
        # 2. Gol ortalaması bazlı tahmin
        home_attack = home_stats['avg_goals_scored']
        away_attack = away_stats['avg_goals_scored']
        home_defense = home_stats['avg_goals_conceded']
        away_defense = away_stats['avg_goals_conceded']
        
        # 3. Head to head etkisi
        h2h_factor = 0
        if h2h_matches:
            home_h2h_wins = sum(1 for m in h2h_matches if m['result'] == 'win')
            h2h_factor = (home_h2h_wins / len(h2h_matches)) * 20
        
        # Ev sahibi avantajı
        home_advantage = 15
        
        # Toplam skor hesapla
        home_total = home_form_score + home_attack * 10 - away_defense * 5 + h2h_factor + home_advantage
        away_total = away_form_score + away_attack * 10 - home_defense * 5 - h2h_factor
        
        # Normalizasyon
        total = home_total + away_total + 30  # Draw için alan
        draw_prob = 30 / total * 100
        home_win_prob = (home_total / total) * 100
        away_win_prob = (away_total / total) * 100
        
        # Sınırlamaları uygula (mantıklı tahminler)
        home_win_prob = max(15, min(70, home_win_prob))
        away_win_prob = max(15, min(70, away_win_prob))
        draw_prob = 100 - home_win_prob - away_win_prob
        
        # Beklenen skor
        expected_home_goals = round((home_attack + (2.5 - away_defense)) / 2, 1)
        expected_away_goals = round((away_attack + (2.5 - home_defense)) / 2, 1)
        
        # En olası skorlar
        likely_scores = self.calculate_likely_scores(expected_home_goals, expected_away_goals)
        
        # Over/Under hesapla
        total_goals = expected_home_goals + expected_away_goals
        over_under = {
            'over_0.5': min(95, 80 + total_goals * 5),
            'over_1.5': min(90, 60 + total_goals * 10),
            'over_2.5': min(85, 40 + total_goals * 12),
            'over_3.5': min(75, 25 + total_goals * 10)
        }
        
        # Both teams to score
        btts_yes = min(80, (home_attack * 20 + away_attack * 20))
        btts_no = 100 - btts_yes
        
        return {
            'match_outcome': {
                'home_win': round(home_win_prob, 1),
                'draw': round(draw_prob, 1),
                'away_win': round(away_win_prob, 1)
            },
            'correct_score': likely_scores,
            'both_teams_score': {
                'yes': round(btts_yes, 1),
                'no': round(btts_no, 1)
            },
            'over_under': over_under,
            'expected_goals': {
                'home': expected_home_goals,
                'away': expected_away_goals
            },
            'confidence': round(max(home_win_prob, draw_prob, away_win_prob), 1),
            'home_stats': home_stats,
            'away_stats': away_stats
        }
    
    def calculate_likely_scores(self, exp_home, exp_away):
        """En olası skorları hesapla"""
        scores = []
        
        # Beklenen goller etrafında olası skorlar
        for h in range(max(0, int(exp_home) - 1), min(5, int(exp_home) + 3)):
            for a in range(max(0, int(exp_away) - 1), min(5, int(exp_away) + 3)):
                # Olasılık hesapla (basit Poisson benzeri)
                prob = 100 / (abs(h - exp_home) + abs(a - exp_away) + 1)
                scores.append({
                    'score': f"{h}-{a}",
                    'probability': round(prob, 1)
                })
        
        # En yüksek olasılıklı 5 tanesini al
        scores.sort(key=lambda x: x['probability'], reverse=True)
        
        # Normalize et (toplam 100% olsun)
        total = sum(s['probability'] for s in scores[:5])
        for score in scores[:5]:
            score['probability'] = round((score['probability'] / total) * 100, 1)
        
        return scores[:5]

predictor = FootballPredictor()

@app.route('/api/predict', methods=['POST'])
def predict():
    """Tahmin endpoint'i"""
    try:
        data = request.json
        home_data = data.get('home_team_data', '')
        away_data = data.get('away_team_data', '')
        h2h_data = data.get('h2h_data', '')
        
        if not home_data or not away_data:
            return jsonify({'error': 'Ev sahibi ve deplasman takım verileri gerekli'}), 400
        
        prediction = predictor.predict_match(home_data, away_data, h2h_data)
        
        return jsonify({
            'success': True,
            'prediction': prediction,
            'timestamp': datetime.now().isoformat()
        })
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/health', methods=['GET'])
def health():
    """Health check endpoint"""
    return jsonify({'status': 'healthy', 'service': 'FutbolOracle AI'})

if __name__ == '__main__':
    port = int(os.environ.get('PORT', 3000))
    app.run(host='0.0.0.0', port=port, debug=True)
