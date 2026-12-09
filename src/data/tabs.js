// Top navigation tabs, in the same order as the saved page.
// kind: 'home' | 'inplay' | 'sport' | 'casino' | 'game'
export const tabs = [
  { key: 'home', label: 'Home', icon: '/assets/menu-home-icon-CS2ihHZ5.svg', kind: 'home' },
  { key: 'inplay', label: 'Inplay', icon: '/assets/icons/inplay.svg', kind: 'inplay' },
  { key: 'Cricket', label: 'Cricket', icon: '/assets/cricket-icon-UGUMZfGM.png', kind: 'sport' },
  { key: 'Football', label: 'Football', icon: '/assets/football-icon-D-vX0sTH.png', kind: 'sport' },
  { key: 'Tennis', label: 'Tennis', icon: '/assets/icons/tennis.png', kind: 'sport' },
  { key: 'fantasy', label: 'Fantasy 11', icon: '/assets/fantasy-games-icon-C4H_LiDt.svg', kind: 'game', hl: true, img: '/assets/__5-LIGHTNING-INSTANTSUPEROVER.webp' },
  { key: 'battle', label: 'Cricket Battle', icon: '/assets/cricket-battle-icon-DQmkZcgE.svg', kind: 'game', hl: true, img: '/assets/cricket2020.webp' },
  { key: 'cockfight', label: 'Cock Fight', icon: '/assets/icons/cock-fight.svg', kind: 'game', img: '/assets/__ROOSTER-KNOCKOUT.webp' },
  { key: 'casino', label: 'Casino', icon: '/assets/icons/casino.png', kind: 'casino', casino: true },
  { key: 'sportsbook', label: 'Sportsbook', icon: '/assets/sportsbook-icon-CD4lJ6vs.png', kind: 'game', img: '/assets/betgamestv-new.webp' },
  { key: 'Horse Racing', label: 'Horse Racing', icon: '/assets/horse-racing-icon-Bi9i0VAv.png', kind: 'sport' },
  { key: 'GreyHound', label: 'GreyHound', icon: '/assets/icons/greyhound-racing.png', kind: 'sport' },
  { key: 'Binary', label: 'Binary', icon: '/assets/binary-icon-CNzZHUCq.png', kind: 'sport' },
  { key: 'Kabaddi', label: 'kabaddi', icon: '/assets/icons/kabaddi.png', kind: 'sport' },
  { key: 'Politics', label: 'Politics', icon: '/assets/icons/politics.png', kind: 'sport' },
  { key: 'Other Sports', label: 'other', icon: '/assets/cricket-icon-UGUMZfGM.png', kind: 'sport' },
  { key: 'Basketball', label: 'Basketball', icon: '/assets/basketball-icon-jDOPvusD.png', kind: 'sport' },
  { key: 'Baseball', label: 'Baseball', icon: '/assets/icons/baseball.png', kind: 'sport' },
  { key: 'Table Tennis', label: 'Table Tennis', icon: '/assets/table-tennis-icon-CISPbRiK.png', kind: 'sport' },
  { key: 'Volleyball', label: 'Volleyball', icon: '/assets/volleyball-icon-8l9IG9Fq.png', kind: 'sport' },
  { key: 'Ice Hockey', label: 'Ice Hockey', icon: '/assets/icons/ice-hockey.png', kind: 'sport' },
  { key: 'Rugby', label: 'Rugby', icon: '/assets/icons/rugby.png', kind: 'sport' },
  { key: 'MMA', label: 'MMA', icon: '/assets/icons/mma.png', kind: 'sport' },
  { key: 'Darts', label: 'Darts', icon: '/assets/icons/darts.png', kind: 'sport' },
  { key: 'Futsal', label: 'Futsal', icon: '/assets/icons/futsal.png', kind: 'sport' },
  { key: 'predix', label: 'PrediX', icon: '/assets/icons/predix.svg', kind: 'game', isNew: true, img: '/assets/banner__d8fbb131-bc22-4c65-a73b-9a6d0bc1fa9c.gif' },
]

export const drawerSports = tabs.filter((t) => t.kind === 'sport' || t.key === 'casino' || t.key === 'sportsbook')

export const sliderImages = [
  '/assets/slider-one-CrhVN1Sg.webp',
  '/assets/slider-two-iTapE8rj.webp',
  '/assets/slider-three-BrYEQ8Kh.webp',
  '/assets/slider-four-DRhUna2n.webp',
]
