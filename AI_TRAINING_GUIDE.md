# UBI AI Training Guide

This guide describes how to collect, structure, and label training data for an AI project that understands sportsbook websites like Winner Rwanda.

## 1. Define the AI goal

Pick one clear goal before collecting data:
- AI that **reads sportsbook screenshots** and extracts layout/components
- AI that **explains betting odds** and markets to users
- AI that **predicts match outcomes** from sportsbook data
- AI that **automatically places bets** (requires strong legal and compliance review)
- AI browser extension that **analyzes betting websites** and navigates them

For your current project, a good first goal is: **read and understand sportsbook website UI from screenshots**.

## 2. Collect legal, publicly available data

Use only publicly accessible information. Do not collect private account data or restricted content.

### Recommended screenshots

Capture examples of the following pages and UI states:
- Home page
- Live betting page
- Pre-match betting page
- Login page
- Registration page
- Betslip page
- Casino page
- Aviator page
- User profile page
- Deposit page
- Withdrawal page
- Promotions page

### Online game categories

Also collect examples from crash-style casino games related to Aviator:
- Aviator
- Crash
- JetX
- Boom
- Aviatrix
- Minefield

These cousin games share common UI elements like a multiplier display, cashout button, round history, and live status.

### Useful screenshot categories

- Full page layouts
- Market detail cards
- Odds panels
- Sidebar menus
- Bottom navigation
- Live score overlays
- Betslip interactions
- Deposit/withdrawal forms
- Promotion banners

## 3. Sportsbook UI components to recognize

Train your AI to identify these items in screenshots:
- `ODDS_BUTTON` — numbers like `1.50`, `2.30`, `3.10`
- `BETSLIP` — selected bets area
- `MATCH_CARD` — match item with teams and markets
- `TEAM_NAME` — team or competitor names
- `SCORE` — current score or match result
- `LEAGUE_NAME` — competition or league label
- `MARKET_SELECTOR` — `1X2`, `Over/Under`, `BTTS`, etc.
- `LIVE_BADGE` — live indicator for in-play markets
- `LOGIN_BUTTON` / `REGISTER_BUTTON`
- `DEPOSIT_BUTTON` / `WITHDRAW_BUTTON`
- `PROMOTION_BANNER`
- `SPORT_ICON` / sport category navigation

## 4. Sports betting market labels

Common market labels to cover in training data:
- `1X2`
- `Double Chance`
- `Over/Under`
- `Both Teams To Score`
- `Correct Score`
- `Next Goal`
- `First Half Winner`
- `Asian Handicap`
- `Draw No Bet`

## 5. Sports categories

Collect examples from these sports to make the model robust:
- Football
- Basketball
- Tennis
- Volleyball
- Rugby
- Cricket
- Baseball
- MMA
- Boxing
- eSports

## 6. Dataset structure example

A good dataset format for structured screenshot metadata looks like this:

```json
{
  "page_type": "live_betting",
  "sport": "football",
  "league": "International Friendly",
  "home_team": "England",
  "away_team": "Costa Rica",
  "score": "1-0",
  "minute": 57,
  "markets": [
    {
      "type": "1X2",
      "home": 1.02,
      "draw": 10.50,
      "away": 37.00
    }
  ]
}
```

This JSON is useful for training a model to extract structured betting information from screenshots.

## 7. Computer vision label list

For image annotation and object detection, use labels like:

- `ODDS_BUTTON`
- `TEAM_NAME`
- `SCORE`
- `LEAGUE_NAME`
- `BETSLIP`
- `LOGIN_BUTTON`
- `REGISTER_BUTTON`
- `SPORT_ICON`
- `LIVE_BADGE`
- `MARKET_SELECTOR`

## 8. Training approach recommendations

### If you are building screenshot understanding
- Use object detection or image segmentation for UI components.
- Use OCR to read text inside odds, team names, and scores.
- Use a structured dataset to label page type, sport, league, and market values.

### If you are building a browser extension
- Use the extension to capture page HTML and screenshots.
- Use DOM selectors plus screenshot labels to train a UI-aware model.
- Keep the extension logic separate from the model training pipeline.

### If you want to explain odds
- Train a text model with examples of market names and probability interpretation.
- Use simple rule-based logic for odds conversion and fairness explanation.

## 9. Next steps for your project

1. Choose the exact AI use case you want first.
2. Collect clean screenshots and annotate them with selected labels.
3. Build a dataset schema for screenshot metadata.
4. Use a model or training pipeline that matches your goal:
   - computer vision model for screenshot understanding
   - text model for odds explanation
   - data model for prediction or bet recommendation

## 10. Notes on legality and ethics

- Only use publicly available website screenshots and UI examples.
- Do not train on private user account data or personal financial information.
- Make sure the AI is used for understanding or assistance, not unauthorized betting automation.
