import { useCallback, useRef, useState } from 'react'
import { DepositWithdraw, Header, Tabs } from './components/Header'
import { BetSlip, Drawer, GameLaunch, RulesModal, StakeSettings, Toast, UserDropdown, runnerName } from './components/Overlays'
import { BetsPage, CasinoPage, EventPage, HomePage, InplayPage, SportPage, StatementPage, WalletPage } from './components/Pages'
import { tabs } from './data/tabs'

const now = () => new Date().toLocaleString('en-IN', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' })

export default function App() {
  // route: { name: 'home' | 'inplay' | 'sport' | 'casino' | 'event' | 'deposit' | 'withdraw' | 'bets' | 'statement', ... }
  const [route, setRoute] = useState({ name: 'home', tab: 'home' })
  const [history, setHistory] = useState([])
  const [balance, setBalance] = useState(0)
  const [bets, setBets] = useState([])
  const [log, setLog] = useState([])
  const [stakes, setStakes] = useState([100, 500, 1000, 5000, 10000, 25000, 50000, 100000])
  const [modal, setModal] = useState(null) // 'rules' | 'drawer' | 'user' | 'stakes'
  const [slip, setSlip] = useState(null)
  const [game, setGame] = useState(null)
  const [toast, setToast] = useState(null)
  const scrollRef = useRef(null)
  const toastTimer = useRef(null)

  const exposure = bets.reduce((s, b) => s + b.liability, 0)

  const showToast = useCallback((msg, err = false) => {
    clearTimeout(toastTimer.current)
    setToast({ msg, err })
    toastTimer.current = setTimeout(() => setToast(null), 2400)
  }, [])

  const go = (r) => {
    setHistory((h) => [...h, route])
    setRoute(r)
    setModal(null)
    scrollRef.current?.scrollTo({ top: 0 })
  }
  const back = () => {
    const prev = history[history.length - 1] ?? { name: 'home', tab: 'home' }
    setHistory((h) => h.slice(0, -1))
    setRoute(prev)
  }

  const selectTab = (t) => {
    setModal(null)
    if (t.kind === 'game') return setGame({ name: t.label, img: t.img })
    if (t.kind === 'home') return go({ name: 'home', tab: 'home' })
    if (t.kind === 'inplay') return go({ name: 'inplay', tab: 'inplay' })
    if (t.kind === 'casino') return go({ name: 'casino', tab: 'casino' })
    go({ name: 'sport', tab: t.key, sport: t.key, icon: t.icon })
  }

  const addLog = (desc, amount, bal) => setLog((l) => [{ id: Date.now(), desc, amount, balance: bal, time: now() }, ...l])

  const placeBet = (b) => {
    if (b.liability > balance - exposure) {
      showToast('Insufficient balance — use Deposit to add demo funds', true)
      return
    }
    setBets((list) => [{ ...b, id: Date.now() }, ...list])
    setSlip(null)
    showToast(`Bet placed: ${runnerName(b.event, b.runner)} @ ${b.price} for ₹${b.stake}`)
  }

  const wallet = (mode, amt) => {
    const nb = mode === 'deposit' ? balance + amt : balance - amt
    setBalance(nb)
    addLog(mode === 'deposit' ? 'Deposit (demo)' : 'Withdrawal (demo)', mode === 'deposit' ? amt : -amt, nb)
    showToast(`${mode === 'deposit' ? 'Deposited' : 'Withdrawn'} ₹${amt.toLocaleString('en-IN')} (demo)`)
    back()
  }

  const userAction = (k) => {
    setModal(null)
    if (k === 'rules') setModal('rules')
    else if (k === 'stakes') setModal('stakes')
    else if (k === 'bets') go({ name: 'bets', tab: route.tab })
    else if (k === 'statement') go({ name: 'statement', tab: route.tab })
    else showToast('Signed out (demo)')
  }

  const openEvent = (event, section) => go({ name: 'event', tab: route.tab, event, sport: section.title })
  const openOdd = (o) => setSlip(o)

  let page
  switch (route.name) {
    case 'inplay': page = <InplayPage onOdd={openOdd} onEvent={openEvent} />; break
    case 'sport': page = <SportPage sportKey={route.sport} icon={route.icon} onOdd={openOdd} onEvent={openEvent} />; break
    case 'casino': page = <CasinoPage onGame={setGame} />; break
    case 'event': page = <EventPage event={route.event} sport={route.sport} onBack={back} onOdd={openOdd} />; break
    case 'deposit':
    case 'withdraw': page = <WalletPage key={route.name} mode={route.name} balance={balance - exposure} onBack={back} onSubmit={(a) => wallet(route.name, a)} />; break
    case 'bets': page = <BetsPage bets={bets} onBack={back} />; break
    case 'statement': page = <StatementPage log={log} onBack={back} />; break
    default: page = <HomePage onGame={setGame} onOdd={openOdd} onEvent={openEvent} />
  }

  const activeTab = tabs.some((t) => t.key === route.tab) ? route.tab : 'home'

  return (
    <div className="desktop">
      <div className="phone-shell">
        <div className="app">
          <Header
            balance={balance}
            exposure={exposure}
            onRules={() => setModal('rules')}
            onUser={() => setModal(modal === 'user' ? null : 'user')}
            onMenu={() => setModal('drawer')}
            onHome={() => go({ name: 'home', tab: 'home' })}
          />
          <DepositWithdraw onDeposit={() => go({ name: 'deposit', tab: route.tab })} onWithdraw={() => go({ name: 'withdraw', tab: route.tab })} />
          <Tabs active={activeTab} onSelect={selectTab} />
          <main className="scroll" ref={scrollRef}>{page}</main>

          <img src="/assets/wp_support-hyY3W6VH.png" alt="WhatsApp Support" className="wa" onClick={() => showToast('24×7 support chat (demo)')} />

          {modal === 'user' && <UserDropdown balance={balance} exposure={exposure} onClose={() => setModal(null)} onAction={userAction} />}
          {modal === 'rules' && <RulesModal onClose={() => setModal(null)} />}
          {modal === 'stakes' && (
            <StakeSettings stakes={stakes} onClose={() => setModal(null)} onSave={(s) => { setStakes(s); setModal(null); showToast('Stake settings saved') }} />
          )}
          {modal === 'drawer' && (
            <Drawer
              onClose={() => setModal(null)}
              onNav={selectTab}
              onDeposit={() => go({ name: 'deposit', tab: route.tab })}
              onWithdraw={() => go({ name: 'withdraw', tab: route.tab })}
              onRules={() => setModal('rules')}
              onStakes={() => setModal('stakes')}
              onToast={(m) => { setModal(null); showToast(m) }}
            />
          )}
          {slip && <BetSlip key={slip.event.name + slip.side + slip.runner} bet={slip} balance={balance - exposure} stakes={stakes} onClose={() => setSlip(null)} onPlace={placeBet} />}
          {game && <GameLaunch key={game.img} game={game} onClose={() => setGame(null)} />}
          <Toast toast={toast} />
        </div>
        <div className="home-indicator" />
      </div>
    </div>
  )
}
