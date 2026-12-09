import { useEffect, useState } from 'react'
import { ArrowLeft, BookOpen, ChevronRight, Coins, FileText, Gift, HandCoins, Languages, LogOut, Minus, Plus, Settings, TrendingUp, X } from 'lucide-react'
import { drawerSports, sliderImages } from '../data/tabs'

export const runnerName = (event, runner) => {
  const [a, b] = event.name.replace('🎮 ', '').split(' V ')
  return [a, 'The Draw', b][runner] ?? a
}

export function BetSlip({ bet, balance, stakes, onClose, onPlace }) {
  const [price, setPrice] = useState(bet.price)
  const [stake, setStake] = useState('')
  const s = Number(stake) || 0
  const profit = bet.side === 'b' ? s * (price - 1) : s
  const liability = bet.side === 'b' ? s : s * (price - 1)
  const step = (d) => setPrice((p) => Math.max(1.01, +(p + d).toFixed(2)))

  return (
    <div className="overlay bottom" onClick={onClose}>
      <div className="sheet" onClick={(e) => e.stopPropagation()}>
        <div className={`sheet-head ${bet.side}`}>
          <span>{bet.side === 'b' ? 'Back' : 'Lay'} — Match Odds</span>
          <button onClick={onClose}><X size={18} /></button>
        </div>
        <div className="sheet-body">
          <div className="slip-sel">
            {runnerName(bet.event, bet.runner)}
            <small>{bet.event.name}</small>
          </div>
          <div className="slip-row">
            <div className="stepper">
              <button onClick={() => step(-0.01)}><Minus size={14} /></button>
              <input value={price} onChange={(e) => setPrice(e.target.value)} inputMode="decimal" />
              <button onClick={() => step(0.01)}><Plus size={14} /></button>
            </div>
            <div className="stepper">
              <input value={stake} placeholder="Stake" onChange={(e) => setStake(e.target.value.replace(/\D/g, ''))} inputMode="numeric" autoFocus />
            </div>
          </div>
          <div className="chips">
            {stakes.map((v) => (
              <button key={v} onClick={() => setStake(String(s + v))}>+{v >= 1000 ? `${v / 1000}k` : v}</button>
            ))}
          </div>
          <div className="slip-pl">
            <span>Profit: <b style={{ color: '#008000' }}>{profit.toFixed(2)}</b></span>
            <span>Liability: <b style={{ color: '#d40c0c' }}>{liability.toFixed(2)}</b></span>
          </div>
          <div className="slip-pl"><span>Available balance</span><b>{balance.toFixed(2)}</b></div>
          <div className="slip-actions">
            <button className="btn grey" onClick={() => setStake('')}>Clear</button>
            <button className="btn green" disabled={!s} onClick={() => onPlace({ ...bet, price: Number(price), stake: s, liability })}>Place Bet</button>
          </div>
        </div>
      </div>
    </div>
  )
}

export function RulesModal({ onClose }) {
  return (
    <div className="overlay center" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-head"><span>Rules</span><button onClick={onClose}><X size={18} /></button></div>
        <div className="modal-body">
          <p><b>This is a prototype.</b> No real money, accounts or bets are involved. All balances are demo values stored only in this browser tab.</p>
          <h4>Exchange — Match Odds</h4>
          <ul>
            <li>Blue cells are <b>Back</b> prices, pink cells are <b>Lay</b> prices.</li>
            <li>Back profit = stake × (odds − 1). Lay liability = stake × (odds − 1).</li>
            <li>Exposure (EXP) shows the total liability of open bets.</li>
          </ul>
          <h4>Markets</h4>
          <ul>
            <li><b>MO</b> — Match Odds, <b>BM</b> — Bookmaker, <b>P</b> — Premium, <b>G</b> — Goals, <b>F</b> — Fancy.</li>
            <li>LIVE events are currently in-play.</li>
          </ul>
          <h4>Casino</h4>
          <ul>
            <li>Casino tiles open a demo launch screen only.</li>
          </ul>
        </div>
      </div>
    </div>
  )
}

export function StakeSettings({ stakes, onSave, onClose }) {
  const [vals, setVals] = useState(stakes.map(String))
  return (
    <div className="overlay center" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-head"><span>Stake Settings</span><button onClick={onClose}><X size={18} /></button></div>
        <div className="modal-body">
          <div className="amounts">
            {vals.map((v, i) => (
              <input key={i} value={v} inputMode="numeric" style={{ height: 36, border: '1px solid #ccc', borderRadius: 4, textAlign: 'center', fontWeight: 700, width: '100%' }}
                onChange={(e) => setVals(vals.map((x, j) => (j === i ? e.target.value.replace(/\D/g, '') : x)))} />
            ))}
          </div>
          <button className="btn red" style={{ width: '100%' }} onClick={() => onSave(vals.map((v) => Number(v) || 0))}>Save</button>
        </div>
      </div>
    </div>
  )
}

export function Drawer({ onClose, onNav, onDeposit, onWithdraw, onRules, onStakes, onToast }) {
  return (
    <div className="overlay" onClick={onClose}>
      <aside className="drawer" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-top">
          <img src="/assets/title.png" alt="logo" className="l" />
          <button onClick={onClose}><img src="/assets/icons/cross-icon.svg" alt="close" style={{ width: 14, filter: 'invert(1)' }} /></button>
        </div>
        <div className="drawer-dw">
          <button className="dep" onClick={onDeposit}><Coins size={16} /> Deposit</button>
          <button className="wd" onClick={onWithdraw}><HandCoins size={16} /> Withdraw</button>
        </div>
        <div className="drawer-sports">
          {drawerSports.map((t) => (
            <button key={t.key} onClick={() => onNav(t)}>
              <img src={t.icon} alt={t.label} />
              {t.label === 'Sportsbook' ? 'Sports Book' : t.label}
            </button>
          ))}
        </div>
        <div className="drawer-list">
          <button onClick={() => onToast('No active promotions for demo user')}><Gift size={18} /> Promotions</button>
          <button onClick={onStakes}><Settings size={18} /> Stake Settings</button>
          <button onClick={onRules}><BookOpen size={18} /> Game Rules</button>
          <button onClick={() => onToast('Language: English')}><Languages size={18} /> Language</button>
          <button onClick={() => onToast('Signed out (demo)')}><LogOut size={18} /> Sign Out</button>
        </div>
        <div className="drawer-slides hide-scrollbar">
          {sliderImages.map((s, i) => <img key={s} src={s} alt={`Sidebar Slide ${i + 1}`} />)}
        </div>
        <div className="follow">
          <p>Follow us</p>
          <button onClick={() => onToast('WhatsApp channel (demo)')}>
            <span className="dot">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="#fff"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Z" /></svg>
            </span>
            <span style={{ flex: 1 }}>Follow on Whatsapp</span>
            <ChevronRight size={14} />
          </button>
        </div>
      </aside>
    </div>
  )
}

export function UserDropdown({ balance, exposure, onClose, onAction }) {
  const items = [
    ['statement', 'Account Statement', FileText],
    ['bets', 'Current Bets', TrendingUp],
    ['stakes', 'Stake Settings', Settings],
    ['rules', 'Rules', BookOpen],
    ['logout', 'Sign Out', LogOut],
  ]
  return (
    <>
      <div className="overlay" style={{ background: 'transparent' }} onClick={onClose} />
      <div className="dropdown">
        <div className="who">DEMO USER<small>Bal {balance.toFixed(2)} · Exp {exposure.toFixed(2)}</small></div>
        {items.map(([k, label, Icon]) => (
          <button key={k} onClick={() => onAction(k)}><Icon size={15} /> {label}</button>
        ))}
      </div>
    </>
  )
}

export function GameLaunch({ game, onClose }) {
  const [ready, setReady] = useState(false)
  useEffect(() => {
    const t = setTimeout(() => setReady(true), 1900)
    return () => clearTimeout(t)
  }, [])
  return (
    <div className="game-launch">
      <div className="bar">
        <button onClick={onClose} style={{ display: 'flex', alignItems: 'center', gap: 6 }}><ArrowLeft size={18} /> Back</button>
        <span style={{ maxWidth: '60%', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{game.name}</span>
      </div>
      <div className="stage">
        <img src={game.img} alt={game.name} />
        <h2 style={{ margin: 0, textTransform: 'uppercase' }}>{game.name}</h2>
        {!ready ? (
          <><div className="loader"><i /></div><p style={{ margin: 0, color: '#aaa', fontSize: 13 }}>Connecting to game server…</p></>
        ) : (
          <p style={{ margin: 0, color: '#f15a24', fontWeight: 700 }}>Demo mode — game provider not connected in this prototype.</p>
        )}
      </div>
    </div>
  )
}

export function Toast({ toast }) {
  if (!toast) return null
  return <div className={`toast ${toast.err ? 'err' : ''}`}>{toast.msg}</div>
}
