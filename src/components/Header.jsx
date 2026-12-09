import { useEffect, useRef } from 'react'
import { ChevronDown, CircleUserRound, Coins, HandCoins } from 'lucide-react'
import { tabs } from '../data/tabs'

const fmt = (n) => n.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })

export function Header({ balance, exposure, onRules, onUser, onMenu, onHome }) {
  return (
    <header className="hdr">
      <div className="hdr-left">
        <img src="/assets/title.png" alt="Reddy66_Prototype" className="logo" onClick={onHome} />
        <button className="rules-btn" onClick={onRules}>RULES</button>
      </div>
      <div className="hdr-right">
        <div className="wallet">
          <div className="wallet-item">
            <div className="wallet-tag"><span>Bal</span></div>
            <div className="wallet-val">{fmt(balance)}</div>
          </div>
          <div className="wallet-item">
            <div className="wallet-tag"><span>Exp</span></div>
            <div className={`wallet-val ${exposure > 0 ? 'neg' : ''}`}>{exposure > 0 ? '-' : ''}{fmt(exposure)}</div>
          </div>
        </div>
        <button className="user-btn" onClick={onUser}>
          <CircleUserRound size={16} />
          <span>Demo User</span>
          <ChevronDown size={14} />
        </button>
        <button onClick={onMenu} aria-label="Menu">
          <img src="/assets/icons/skin-icon.svg" alt="skin-icon" className="skin" />
        </button>
      </div>
    </header>
  )
}

export function DepositWithdraw({ onDeposit, onWithdraw }) {
  return (
    <div className="dw">
      <button className="dep" onClick={onDeposit}><Coins size={18} /> Deposit</button>
      <button className="wd" onClick={onWithdraw}><HandCoins size={18} /> Withdraw</button>
    </div>
  )
}

export function Tabs({ active, onSelect }) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current?.querySelector('.tab.active')
    el?.scrollIntoView({ behavior: 'smooth', inline: 'nearest', block: 'nearest' })
  }, [active])
  return (
    <nav className="tabs hide-scrollbar" ref={ref}>
      {tabs.map((t) => (
        <button
          key={t.key}
          className={`tab ${active === t.key ? 'active' : ''} ${t.hl ? 'hl' : ''} ${t.casino && active !== t.key ? 'casino' : ''}`}
          onClick={() => onSelect(t)}
        >
          {t.isNew && <em className="new">NEW</em>}
          <img src={t.icon} alt={t.label} />
          <span>{t.label}</span>
        </button>
      ))}
    </nav>
  )
}

export function Marquee() {
  const text = '🏏 CRICKET FANTASY11 IS NOW AVAILABLE IN OUR EXCHANGE 🏆DREAM BIG WIN BIG 🏆'
  return (
    <div className="marquee">
      <img src="/assets/icons/commentary.png" alt="commentary" />
      <div className="marquee-track">
        <p>{text}</p><p>{text}</p>
      </div>
    </div>
  )
}
