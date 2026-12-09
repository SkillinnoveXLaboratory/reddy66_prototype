# Reddy66_Prototype

Mobile-first React + Vite clone prototype of the Reddy66 exchange home screen, built from the saved page
`../Reddy66 Official Website _ Reddy66 - Official Reddy66.html` and its assets folder.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build
```

On desktop the app renders inside a phone frame (same approach as `Tractor_Ride/Prototype`); on screens ≤520px it goes full-screen.

## What works (demo only, no backend)
- Header with BAL / EXP, RULES modal, Demo User dropdown (Account Statement, Current Bets, Stake Settings, Rules, Sign Out)
- Skin icon opens the side menu (Deposit/Withdraw, sports grid, Promotions, Stake Settings, Game Rules, sliders, Follow us)
- Deposit / Withdraw pages that change the demo balance
- Sport tabs: Home, Inplay (live only), Cricket, Football, Tennis, … Casino; Fantasy 11 / Cricket Battle / Cock Fight / Sportsbook / PrediX open a demo game launcher
- Marquee, 2-row casino banner grid, NEW LAUNCH strip, Casino Lobby providers
- Sport sections with LIVE / VIRTUAL / PREMIUM filters and back (blue) / lay (pink) odds
- Click an odd → bet slip (odds stepper, stake chips, profit/liability) → updates exposure
- Click an event name → Match Odds page

## Data
- `src/data/sports.json` – 106 matches extracted from the saved page
- `src/data/games.js` – banners, casino tables, new launches, lobby providers
- `public/assets/` – images copied from the saved page folder (+ embedded icons in `public/assets/icons/`)
