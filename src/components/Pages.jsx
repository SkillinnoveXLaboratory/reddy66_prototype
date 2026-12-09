import { useState } from 'react'
import { ArrowLeft } from 'lucide-react'
import sports from '../data/sports.json'
import { casinoGames } from '../data/games'
import { BannerGrid, CasinoLobby, NewLaunch, SportSection } from './Sections'
import { Marquee } from './Header'
import { runnerName } from './Overlays'

const PageTitle = ({ title, onBack }) => (
  <div className="page-title">
    <button onClick={onBack}><ArrowLeft size={18} /></button>
    {title}
  </div>
)

export function HomePage({ onGame, onOdd, onEvent }) {
  const before = sports.slice(0, 7)
  const after = sports.slice(7)
  return (
    <>
      <Marquee />
      <BannerGrid onGame={onGame} />
      <NewLaunch onGame={onGame} />
      {before.map((s) => <SportSection key={s.title} section={s} onOdd={onOdd} onEvent={onEvent} />)}
      <CasinoLobby onGame={onGame} />
      {after.map((s) => <SportSection key={s.title} section={s} onOdd={onOdd} onEvent={onEvent} />)}
      <div style={{ height: 90 }} />
    </>
  )
}

export function InplayPage({ onOdd, onEvent }) {
  const live = sports.map((s) => ({ ...s, rows: s.rows.filter((r) => r.live) })).filter((s) => s.rows.length)
  return (
    <>
      <Marquee />
      {live.map((s) => <SportSection key={s.title} section={s} onOdd={onOdd} onEvent={onEvent} />)}
      <div style={{ height: 90 }} />
    </>
  )
}

export function SportPage({ sportKey, icon, onOdd, onEvent }) {
  const section = sports.find((s) => s.title === sportKey) ?? { title: sportKey, icon, rows: [] }
  return (
    <>
      <Marquee />
      <SportSection section={{ ...section, icon: section.icon ?? icon }} onOdd={onOdd} onEvent={onEvent} />
      <div style={{ height: 90 }} />
    </>
  )
}

export function CasinoPage({ onGame }) {
  const [q, setQ] = useState('')
  const list = casinoGames.filter((g) => g.name.toLowerCase().includes(q.toLowerCase()))
  return (
    <>
      <CasinoLobby onGame={onGame} />
      <NewLaunch onGame={onGame} />
      <div className="sec-head">
        <div className="sec-tag"><span>Indian Casino</span></div>
      </div>
      <div style={{ padding: '6px 6px 0', background: '#fff' }}>
        <input
          value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search games…"
          style={{ width: '100%', height: 34, border: '1px solid #ddd', borderRadius: 4, padding: '0 10px', outline: 'none' }}
        />
      </div>
      <div className="casino-grid" style={{ background: '#fff' }}>
        {list.map((g) => (
          <div key={g.img} onClick={() => onGame(g)}><img src={g.img} alt={g.name} /></div>
        ))}
      </div>
      {list.length === 0 && <div className="empty">No games found</div>}
      <div style={{ height: 90 }} />
    </>
  )
}

export function EventPage({ event, sport, onBack, onOdd }) {
  const runners = [0, 1, 2].filter((r) => r !== 1 || (event.odds[2] && event.odds[2] !== '-') || sport === 'Football')
  return (
    <>
      <PageTitle title={sport} onBack={onBack} />
      <div className="scorebar">
        <h2>{event.name}</h2>
        <p>{event.sub} · {event.date} {event.time} {event.live && <b style={{ color: '#00b181' }}>● LIVE</b>}</p>
      </div>
      <div className="mkt-head"><span>Match Odds</span><span className="c">Back</span><span className="c">Lay</span></div>
      {runners.map((r) => {
        const back = event.odds[r * 2], lay = event.odds[r * 2 + 1]
        const cell = (v, side) => {
          const has = v && v !== '-'
          return (
            <div className={`odd ${side} ${has ? 'click' : 'none'}`} onClick={has ? () => onOdd({ price: parseFloat(v), side, runner: r, event, sport }) : undefined}>
              {v || '-'}{has && <small>{Math.round(100 + Math.random() * 4900)}</small>}
            </div>
          )
        }
        return (
          <div className="mkt-row" key={r}>
            <b>{runnerName(event, r)}</b>
            {cell(back, 'b')}
            {cell(lay, 'l')}
          </div>
        )
      })}
      <div className="card" style={{ fontSize: 12, color: '#555' }}>
        Min bet 100 · Max bet 5,00,000 · Prices update live on the real exchange; this prototype shows a static snapshot.
      </div>
      <div style={{ height: 90 }} />
    </>
  )
}

const METHODS = ['UPI', 'Bank', 'Crypto']
const AMOUNTS = [500, 1000, 5000, 10000]

export function WalletPage({ mode, balance, onBack, onSubmit }) {
  const [amount, setAmount] = useState('')
  const [method, setMethod] = useState('UPI')
  const [ref, setRef] = useState('')
  const dep = mode === 'deposit'
  const n = Number(amount) || 0
  const valid = n >= 100 && (dep || n <= balance) && (dep ? true : ref.length > 3)

  return (
    <>
      <PageTitle title={dep ? 'Deposit' : 'Withdraw'} onBack={onBack} />
      <div className="card">
        <div style={{ fontSize: 12, color: '#666' }}>Available balance</div>
        <div style={{ fontSize: 22, fontWeight: 700 }}>₹ {balance.toFixed(2)}</div>
      </div>
      <div className="card">
        <div className="field" style={{ marginBottom: 6 }}>{dep ? 'Payment method' : 'Withdraw to'}</div>
        <div className="pay-methods">
          {METHODS.map((m) => <button key={m} className={method === m ? 'on' : ''} onClick={() => setMethod(m)}>{m}</button>)}
        </div>
        <label className="field">Amount (min ₹100)
          <input value={amount} inputMode="numeric" placeholder="Enter amount" onChange={(e) => setAmount(e.target.value.replace(/\D/g, ''))} />
        </label>
        <div className="amounts">
          {AMOUNTS.map((a) => <button key={a} onClick={() => setAmount(String(a))}>₹{a.toLocaleString('en-IN')}</button>)}
        </div>
        {!dep && (
          <label className="field">{method === 'UPI' ? 'UPI ID' : method === 'Bank' ? 'Account number' : 'Wallet address'}
            <input value={ref} onChange={(e) => setRef(e.target.value)} placeholder={method === 'UPI' ? 'name@bank' : ''} />
          </label>
        )}
        <button className={`btn ${dep ? 'green' : 'red'}`} style={{ width: '100%' }} disabled={!valid} onClick={() => onSubmit(n)}>
          {dep ? 'Deposit' : 'Withdraw'} {n ? `₹${n.toLocaleString('en-IN')}` : ''}
        </button>
        {!dep && n > balance && <div className="note" style={{ color: '#d40c0c' }}>Amount exceeds available balance.</div>}
        <div className="note">Prototype only — no payment is processed. {dep ? 'Demo funds are added instantly.' : 'Demo funds are deducted instantly.'}</div>
      </div>
    </>
  )
}

export function BetsPage({ bets, onBack }) {
  return (
    <>
      <PageTitle title="Current Bets" onBack={onBack} />
      {bets.length === 0 && <div className="empty" style={{ margin: 8 }}>No open bets</div>}
      {bets.map((b) => (
        <div key={b.id} className="card" style={{ borderLeft: `5px solid ${b.side === 'b' ? '#66d1ff' : '#faa9ba'}` }}>
          <div style={{ fontWeight: 700, textTransform: 'uppercase', fontSize: 13 }}>{runnerName(b.event, b.runner)} — {b.side === 'b' ? 'Back' : 'Lay'}</div>
          <div style={{ fontSize: 11, color: '#777' }}>{b.event.name} · {b.sport}</div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, marginTop: 6 }}>
            <span>Odds <b>{b.price}</b></span><span>Stake <b>{b.stake}</b></span><span>Liability <b>{b.liability.toFixed(2)}</b></span>
          </div>
        </div>
      ))}
    </>
  )
}

export function StatementPage({ log, onBack }) {
  return (
    <>
      <PageTitle title="Account Statement" onBack={onBack} />
      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 80px 80px', background: '#dfdde0', fontWeight: 700, fontSize: 12, padding: 8 }}>
          <span>Description</span><span style={{ textAlign: 'right' }}>Amount</span><span style={{ textAlign: 'right' }}>Balance</span>
        </div>
        {log.length === 0 && <div className="empty">No transactions yet</div>}
        {log.map((l) => (
          <div key={l.id} style={{ display: 'grid', gridTemplateColumns: '1fr 80px 80px', fontSize: 12, padding: 8, borderTop: '1px solid #eee' }}>
            <span>{l.desc}<br /><small style={{ color: '#888' }}>{l.time}</small></span>
            <span style={{ textAlign: 'right', color: l.amount >= 0 ? '#008000' : '#d40c0c', fontWeight: 700 }}>{l.amount.toFixed(2)}</span>
            <span style={{ textAlign: 'right' }}>{l.balance.toFixed(2)}</span>
          </div>
        ))}
      </div>
    </>
  )
}

