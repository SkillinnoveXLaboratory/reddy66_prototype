import { useState } from 'react'
import { CirclePlus, Gem, Radio, Tv } from 'lucide-react'
import { banners, casinoLobby, newLaunch } from '../data/games'

export function BannerGrid({ onGame }) {
  return (
    <div className="banner-scroll">
      <div className="banner-grid">
        {banners.map((b) => (
          <div key={b.img}><img src={b.img} alt={b.name} onClick={() => onGame(b)} /></div>
        ))}
      </div>
    </div>
  )
}

export function NewLaunch({ onGame }) {
  return (
    <div>
      <div className="nl-title">new Launch</div>
      <div className="nl-row hide-scrollbar">
        {newLaunch.map((g) => (
          <div key={g.img}><img src={g.img} alt={g.name} onClick={() => onGame(g)} /></div>
        ))}
      </div>
    </div>
  )
}

export function CasinoLobby({ onGame }) {
  return (
    <div>
      <div className="sec-head">
        <div className="sec-tag" style={{ minWidth: 0 }}>
          <Gem size={16} style={{ position: 'relative', zIndex: 1 }} />
          <span>Casino Lobby</span>
        </div>
      </div>
      <div className="banner-scroll" style={{ padding: 0 }}>
        <div className="lobby-grid">
          {casinoLobby.map((g) => (
            <div key={g.img} onClick={() => onGame(g)}><img src={g.img} alt={g.name} /></div>
          ))}
        </div>
      </div>
    </div>
  )
}

const FILTERS = [
  { key: 'live', label: 'LIVE', Icon: Radio },
  { key: 'virtual', label: 'VIRTUAL', Icon: CirclePlus },
  { key: 'premium', label: 'PREMIUM', Icon: CirclePlus },
]

export function SportSection({ section, onOdd, onEvent, limit }) {
  const [filter, setFilter] = useState(null)
  let rows = section.rows
  if (filter === 'live') rows = rows.filter((r) => r.live)
  if (filter === 'virtual') rows = rows.filter((r) => r.name.includes('🎮') || /SRL/i.test(r.name))
  if (filter === 'premium') rows = rows.filter((r) => r.badges.includes('P'))
  if (limit) rows = rows.slice(0, limit)
  const filters = section.title === 'Cricket' ? FILTERS : FILTERS.slice(1)

  return (
    <div>
      <div className="sec-head">
        <div className="sec-tag">
          {section.icon && <img src={section.icon} alt={section.title} />}
          <span>{section.title}</span>
        </div>
        <div className="filters">
          {filters.map(({ key, label }) => (
            <button key={key} className={filter === key ? 'on' : ''} onClick={() => setFilter(filter === key ? null : key)}>
              <CirclePlus size={10} strokeWidth={2.5} />{label}
            </button>
          ))}
        </div>
      </div>
      {rows.length === 0 && <div className="empty">No real-time records found</div>}
      {rows.map((r, i) => (
        <EventRow key={r.name + i} row={r} onOdd={(o) => onOdd({ ...o, event: r, sport: section.title })} onEvent={() => onEvent(r, section)} />
      ))}
    </div>
  )
}

export function EventRow({ row, onOdd, onEvent }) {
  return (
    <div className="ev">
      <div className="ev-top">
        <div className="ev-name" onClick={onEvent}>
          <b>{row.name}</b>
          <small>{row.sub}</small>
        </div>
        <div className="ev-mid">
          <div className="ev-live">{row.live && <>LIVE<i /></>}</div>
          <div className="ev-date"><span>{row.date}</span><span>{row.time}</span></div>
        </div>
        <div className="ev-icons">
          {row.tv && <Tv size={16} color="#293644" strokeWidth={2.4} />}
          {row.badges.map((b) => (
            <div key={b} className={`badge ${b === 'P' ? 'p' : ''}`}>{b}</div>
          ))}
          {row.fancy && <span className="fancy">F</span>}
        </div>
      </div>
      <div className="odds">
        {row.odds.map((o, i) => {
          const side = i % 2 === 0 ? 'b' : 'l'
          const has = o && o !== '-'
          return (
            <div
              key={i}
              className={`odd ${side} ${has ? 'click' : 'none'}`}
              onClick={has ? () => onOdd({ price: parseFloat(o), side, runner: Math.floor(i / 2) }) : undefined}
            >
              {o || '-'}
            </div>
          )
        })}
      </div>
    </div>
  )
}
