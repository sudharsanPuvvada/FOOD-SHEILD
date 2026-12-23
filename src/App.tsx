import { useEffect, useState, type FormEvent } from 'react'
import {
  BarChart3, Bell, ChevronRight, CircleAlert, CloudSun, Info,
  Leaf, Menu, Recycle, Search, Sprout, Warehouse, X,
  IndianRupee, Check, Globe2, ArrowUpRight, ArrowDownRight,
  PackageCheck, Tractor, HeartHandshake, Code2, Mail, Eye, EyeOff,
  Palette, LogOut, ArrowRight, ShieldCheck
} from 'lucide-react'
import {
  Area, AreaChart, CartesianGrid, Legend, ResponsiveContainer,
  Tooltip, XAxis, YAxis
} from 'recharts'
import { DashboardOverview, ModulePage } from './ModulePages'
import { dashboardStats, foodBalance, hsnProducts, marketPreview, solutionCards } from './module-data'
import type { HsnProduct, NavItem, SolutionIconName } from './module-data'

type Theme = 'dark' | 'light' | 'white' | 'forest' | 'violet'

const themes: { id: Theme; label: string; color: string }[] = [
  { id: 'dark', label: 'Dark', color: '#061329' },
  { id: 'light', label: 'Light', color: '#cbd8e8' },
  { id: 'white', label: 'White', color: '#ffffff' },
  { id: 'forest', label: 'Forest', color: '#174d3d' },
  { id: 'violet', label: 'Violet', color: '#6041a5' },
]

const navItems: { label: NavItem; icon: typeof Leaf }[] = [
  { label: 'Dashboard', icon: BarChart3 },
  { label: 'Agriculture', icon: Sprout },
  { label: 'Storage', icon: Warehouse },
  { label: 'Food Waste', icon: Recycle },
  { label: 'Market Prices', icon: BarChart3 },
  { label: 'Urgency', icon: CircleAlert },
  { label: 'About', icon: Info },
]

const statIcons = { leaf: Leaf, warehouse: Warehouse, recycle: Recycle, rupee: IndianRupee }
const solutionIcons: Record<SolutionIconName, typeof Leaf> = { tractor: Tractor, warehouse: Warehouse, recycle: Recycle }

function Sidebar({ active, setActive, open, setOpen }: {
  active: NavItem
  setActive: (item: NavItem) => void
  open: boolean
  setOpen: (open: boolean) => void
}) {
  const select = (item: NavItem) => {
    setActive(item)
    setOpen(false)
  }

  return (
    <>
      {open && <button className="sidebar-backdrop" aria-label="Close menu" onClick={() => setOpen(false)} />}
      <aside className={`sidebar ${open ? 'open' : ''}`}>
        <button className="drawer-close" aria-label="Close navigation" onClick={() => setOpen(false)}><X /></button>
        <div className="brand">
          <div className="brand-mark"><Sprout /><Leaf /></div>
          <div>
            <strong>FoodShield</strong>
            <span>Feed • Protect • Sustain</span>
          </div>
        </div>
        <nav className="nav-list" aria-label="Main navigation">
          {navItems.map(({ label, icon: Icon }) => (
            <button
              key={label}
              className={`nav-item ${active === label ? 'active' : ''} ${label === 'Urgency' ? 'urgency' : ''}`}
              onClick={() => select(label)}
            >
              <Icon size={18} />
              <span>{label}</span>
              {label === 'Urgency' && <b className="live-badge">DEMO</b>}
            </button>
          ))}
        </nav>
        <div className="sustainability">
          <Globe2 size={18} />
          <span>A Food Secure Tomorrow<br />Together</span>
        </div>
        <div className="sidebar-footer">
          <div className="earth"><Globe2 /><Sprout /></div>
          <span>Designed for a Greener India 🇮🇳</span>
        </div>
      </aside>
    </>
  )
}

function HsnLookup({ open, setOpen, onOpen }: {
  open: boolean
  setOpen: (open: boolean) => void
  onOpen: () => void
}) {
  const [code, setCode] = useState('')
  const [result, setResult] = useState<HsnProduct | null>(null)
  const [searched, setSearched] = useState(false)

  const lookup = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const searchTerm = code.trim().toLowerCase()
    setResult(hsnProducts.find((item) =>
      item.code === searchTerm || item.name.toLowerCase().includes(searchTerm) ||
      item.classification.toLowerCase().includes(searchTerm)
    ) ?? null)
    setSearched(true)
  }

  return (
    <div className="hsn-wrap">
      <button className={`hsn-button ${open ? 'selected' : ''}`} onClick={() => { setOpen(!open); onOpen() }} aria-expanded={open}>
        <Code2 size={16} /><span>HSN code</span>
      </button>
      {open && (
        <div className="hsn-popover">
          <div className="hsn-title"><strong>HSN code lookup</strong><button aria-label="Close HSN lookup" onClick={() => setOpen(false)}><X size={15} /></button></div>
          <p>Search a 4-digit HSN heading, product name, or classification for a sample item and purchase details.</p>
          <form onSubmit={lookup}>
            <input required value={code} onChange={(event) => setCode(event.target.value)} placeholder="e.g. 1006 or rice" aria-label="HSN code or product name" />
            <button type="submit">Look up</button>
          </form>
          {searched && (result ? (
            <div className="hsn-result">
              <span className="hsn-result-code">HSN {result.code}</span>
              <strong>{result.name}</strong>
              <span>{result.classification}</span>
              <span>Purchase unit: {result.unit}</span>
              <span>Example price: {result.price}</span>
            </div>
          ) : <div className="hsn-not-found">No item found for that code in this sample list.</div>)}
          <small className="hsn-disclaimer">Sample lookup only; verify official HSN classification and current prices before purchase.</small>
        </div>
      )}
    </div>
  )
}

function TopNavbar({ setOpen, query, setQuery, setAuthenticated, userName, theme, setTheme }: {
  setOpen: (open: boolean) => void
  query: string
  setQuery: (query: string) => void
  setAuthenticated: (authenticated: boolean) => void
  userName: string
  theme: Theme
  setTheme: (theme: Theme) => void
}) {
  const [notifications, setNotifications] = useState(false)
  const [profile, setProfile] = useState(false)
  const [hsnOpen, setHsnOpen] = useState(false)

  return (
    <header className="topbar">
      <button className="menu-button" aria-label="Open navigation" onClick={() => setOpen(true)}><Menu /></button>
      <div className="topbar-spacer" />
      <div className="top-tools">
        <HsnLookup open={hsnOpen} setOpen={setHsnOpen} onOpen={() => { setNotifications(false); setProfile(false) }} />
        <label className="search-box">
          <Search size={18} />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search solutions..."
            aria-label="Search solutions"
          />
        </label>
      </div>
      <div className="top-actions">
        <div className="dropdown-wrap">
          <button className="icon-button" aria-label="Notifications" onClick={() => { setNotifications(!notifications); setProfile(false); setHsnOpen(false) }}>
            <Bell size={19} /><span className="notification-badge">2</span>
          </button>
          {notifications && (
            <div className="dropdown notification-menu">
              <strong>Notifications</strong>
              <p><CircleAlert size={16} /> Heavy rainfall alert in Punjab</p>
              <p><PackageCheck size={16} /> Storage capacity updated</p>
            </div>
          )}
        </div>
        <div className="dropdown-wrap">
          <button className="avatar" aria-label="Open profile" onClick={() => { setProfile(!profile); setNotifications(false); setHsnOpen(false) }}>SN</button>
          {profile && (
            <div className="dropdown profile-menu">
              <strong>{userName || 'FoodShield Member'}</strong><span>FoodShield Member</span>
              <div className="theme-picker">
                <div className="theme-label"><Palette size={14} /><span>Appearance</span></div>
                <div className="theme-options">
                  {themes.map((option) => (
                    <button
                      key={option.id}
                      className={`theme-option ${theme === option.id ? 'chosen' : ''}`}
                      onClick={() => setTheme(option.id)}
                      title={option.label}
                      aria-label={`${option.label} theme`}
                      aria-pressed={theme === option.id}
                    >
                      <span style={{ background: option.color }} />{option.label}
                    </button>
                  ))}
                </div>
              </div>
              <button className="signout-button" onClick={() => { setProfile(false); setAuthenticated(false) }}><LogOut size={14} /> Sign out</button>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}

function LoginPage({ onLogin }: { onLogin: (userName: string) => void }) {
  const [userName, setUserName] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [message, setMessage] = useState('')

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    onLogin(userName.trim())
  }

  return (
    <main className="login-page">
      <section className="login-visual">
        <div className="login-image login-image-main" />
        <div className="login-image login-image-small login-image-crops" />
        <div className="login-image login-image-small login-image-farm" />
        <div className="login-visual-shade" />
        <div className="login-brand">
          <div className="brand-mark"><Sprout /><Leaf /></div>
          <div><strong>FoodShield</strong><span>Feed • Protect • Sustain</span></div>
        </div>
        <div className="login-story">
          <span className="login-eyebrow"><span /> GROWING A FOOD-SECURE INDIA</span>
          <h1>Better food systems.<br /><em>Brighter futures.</em></h1>
          <p>Empowering communities with smarter agriculture, stronger storage, and less food waste.</p>
        </div>
        <div className="login-image-caption"><Sprout size={16} /> Rooted in a more sustainable tomorrow</div>
        <div className="login-photo-card"><img src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=300&q=80" alt="Golden light over a green farm field" /><span><b>Growing together</b><small>From field to future</small></span></div>
      </section>
      <section className="login-side">
        <div className="login-mobile-brand">
          <div className="brand-mark"><Sprout /><Leaf /></div><strong>FoodShield</strong>
        </div>
        <div className="login-card">
          <div className="login-icon"><ShieldCheck size={22} /></div>
          <span className="login-card-kicker">WELCOME TO FOODSHIELD</span>
          <h2>Your food-secure future<br />starts here.</h2>
          <p className="login-description">Sign in to explore insights and solutions for a stronger food system.</p>
          <form className="login-form" onSubmit={submit}>
            <label htmlFor="login-user">Email or username</label>
            <input id="login-user" type="text" autoComplete="username" required value={userName} onChange={(event) => setUserName(event.target.value)} placeholder="you@example.com" />
            <div className="password-label"><label htmlFor="login-password">Password</label><button type="button" onClick={() => setMessage('Password recovery is not available in this demo.')}>Forgot?</button></div>
            <div className="password-input">
              <input id="login-password" type={showPassword ? 'text' : 'password'} autoComplete="current-password" required value={password} onChange={(event) => setPassword(event.target.value)} placeholder="Enter your password" />
              <button type="button" aria-label={showPassword ? 'Hide password' : 'Show password'} onClick={() => setShowPassword(!showPassword)}>{showPassword ? <EyeOff size={17} /> : <Eye size={17} />}</button>
            </div>
            <button className="login-submit" type="submit">Continue with email <ArrowRight size={17} /></button>
          </form>
          <div className="login-divider"><span />or<span /></div>
          <button className="google-button" onClick={() => setMessage('Google sign-in is not connected yet. Use email to enter this demo.')}>
            <span className="google-g">G</span> Continue with Google
          </button>
          {message && <div className="login-message" role="status">{message}</div>}
          <div className="login-footnote"><ShieldCheck size={13} /> Demo sign-in only. Authentication is not connected.</div>
        </div>
        <div className="login-footer"><span>© 2026 FoodShield</span><span>Feed • Protect • Sustain</span></div>
      </section>
    </main>
  )
}

function Hero({ navigate }: { navigate: (item: NavItem) => void }) {
  return (
    <section className="hero">
      <div className="hero-image" />
      <div className="hero-shade" />
      <div className="hero-glow" />
      <div className="hero-content">
        <div className="weather-pill"><CloudSun size={16} /><span>Sample farm insights</span></div>
        <h1><span>Food</span><b>Shield</b></h1>
        <h2>Smart Solutions for a Food Secure India</h2>
        <p>Increase Production • Improve Storage • Reduce Food Waste</p>
        <button className="hero-button" onClick={() => navigate('Agriculture')}>Explore Solutions <ChevronRight size={18} /></button>
      </div>
      <div className="hero-status">
        <span className="status-dot" />
        <div><strong>Sample dashboard</strong><small>Illustrative data · not live</small></div>
      </div>
    </section>
  )
}

function StatCard({ icon: Icon, title, value, trend, direction, tone }: {
  icon: typeof Leaf
  title: string
  value: string
  trend: string
  direction: 'up' | 'down'
  tone: 'green' | 'blue' | 'orange' | 'purple'
}) {
  return (
    <article className={`stat-card ${tone}`}>
      <div className="stat-head">
        <div className="stat-icon"><Icon /></div>
        <div className="trend"><span>{direction === 'up' ? <ArrowUpRight /> : <ArrowDownRight />}{trend}</span></div>
      </div>
      <small>{title}</small>
      <strong>{value}</strong>
      <svg className="wave" viewBox="0 0 180 45" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 33 C20 36,24 20,43 24 S70 38,89 22 S116 10,131 18 S158 31,180 8" />
      </svg>
    </article>
  )
}

function SolutionCard({ type, icon: Icon, title, description, image, onLearn }: {
  type: 'green' | 'blue' | 'purple'
  icon: typeof Leaf
  title: string
  description: string
  image: string
  onLearn: () => void
}) {
  return (
    <article className={`solution-card ${type}`} style={{ backgroundImage: `linear-gradient(90deg, rgba(4,14,31,.98) 0%, rgba(4,14,31,.86) 55%, rgba(4,14,31,.12) 100%), url(${image})` }}>
      <div className="solution-icon"><Icon /></div>
      <div className="solution-copy">
        <h3>{title}</h3>
        <p>{description}</p>
        <button onClick={onLearn}>Learn More <ChevronRight size={15} /></button>
      </div>
    </article>
  )
}

function DemandChart() {
  return (
    <article className="panel chart-panel">
      <div className="panel-heading"><h3>Food Demand vs Production</h3><span className="sample-chart-label">Demo index</span></div>
      <div className="chart-wrap">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={foodBalance} margin={{ top: 8, right: 5, left: -28, bottom: 0 }}>
            <defs>
              <linearGradient id="demandFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#087bff" stopOpacity={0.28} />
                <stop offset="95%" stopColor="#087bff" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="productionFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#20f45a" stopOpacity={0.24} />
                <stop offset="95%" stopColor="#20f45a" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid stroke="rgba(123,166,210,.10)" strokeDasharray="3 5" />
            <XAxis dataKey="month" tick={{ fill: '#7e91aa', fontSize: 10 }} axisLine={false} tickLine={false} />
            <YAxis domain={[100, 400]} ticks={[100, 200, 300, 400]} tick={{ fill: '#7e91aa', fontSize: 10 }} axisLine={false} tickLine={false} />
            <Tooltip contentStyle={{ background: '#08172d', border: '1px solid #183c65', borderRadius: 10 }} />
            <Legend wrapperStyle={{ fontSize: 11, paddingTop: 4 }} />
            <Area type="monotone" dataKey="demand" name="Demand" stroke="#087bff" strokeWidth={2.5} fill="url(#demandFill)" activeDot={{ r: 5 }} />
            <Area type="monotone" dataKey="supply" name="Production" stroke="#20f45a" strokeWidth={2.5} fill="url(#productionFill)" activeDot={{ r: 5 }} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </article>
  )
}

function MarketPanel({ navigate }: { navigate: (item: NavItem) => void }) {
  return (
    <article className="panel market-panel">
      <div className="panel-heading"><h3>Market Prices</h3><button className="view-all" onClick={() => navigate('Market Prices')}>View All <ChevronRight size={13} /></button></div>
      <div className="market-sample-note">Illustrative sample prices · not live market data</div>
      <div className="market-list">
        {marketPreview.map((item) => (
          <div className="market-row" key={item.name}>
            <div className={`market-icon ${item.tone}`}>{item.icon}</div>
            <div className="market-name"><strong>{item.name}</strong><span>{item.price}</span></div>
            <small className={item.tone === 'red' ? 'negative' : 'positive'}>{item.trend}</small>
          </div>
        ))}
      </div>
    </article>
  )
}

function ImpactPanel() {
  return (
    <article className="panel impact-panel">
      <div className="panel-heading"><h3>Our Impact</h3></div>
      <div className="earth-impact"><div className="impact-orbit" /><Globe2 /></div>
      <div className="impact-benefits">
        <span><Check /> Less Food Waste</span>
        <span><Check /> Better Food Security</span>
        <span><Check /> A Greener Planet</span>
      </div>
      <div className="impact-banner"><HeartHandshake size={16} /> Together for a Hunger-Free India 🇮🇳</div>
    </article>
  )
}

const routeByItem: Record<NavItem, string> = {
  Dashboard: '/',
  Agriculture: '/agriculture',
  Storage: '/storage',
  'Food Waste': '/food-waste',
  'Market Prices': '/market-prices',
  Urgency: '/urgency',
  About: '/about',
}

function itemFromPath(pathname: string): NavItem {
  return navItems.find(({ label }) => routeByItem[label] === pathname)?.label ?? 'Dashboard'
}

export default function App() {
  const [active, setActive] = useState<NavItem>(() => itemFromPath(window.location.pathname))
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [authenticated, setAuthenticated] = useState(false)
  const [userName, setUserName] = useState('')
  const [theme, setTheme] = useState<Theme>('dark')
  const normalizedQuery = query.trim().toLowerCase()
  const solutions = solutionCards.filter((solution) =>
    !normalizedQuery || `${solution.title} ${solution.description}`.toLowerCase().includes(normalizedQuery)
  )
  const navigate = (item: NavItem) => {
    const path = routeByItem[item]
    if (window.location.pathname !== path) window.history.pushState({ page: item }, '', path)
    setActive(item)
    setDrawerOpen(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  useEffect(() => {
    const syncWithHistory = () => setActive(itemFromPath(window.location.pathname))
    window.addEventListener('popstate', syncWithHistory)
    return () => window.removeEventListener('popstate', syncWithHistory)
  }, [])

  return (
    authenticated ? (
      <div className="app-shell" data-theme={theme}>
        <Sidebar active={active} setActive={navigate} open={drawerOpen} setOpen={setDrawerOpen} />
        <main className="main-content">
          <TopNavbar
            setOpen={setDrawerOpen}
            query={query}
            setQuery={setQuery}
            setAuthenticated={setAuthenticated}
            userName={userName}
            theme={theme}
            setTheme={setTheme}
          />
          {active === 'Dashboard' ? (
            <div className="dashboard">
              <Hero navigate={navigate} />
              <DashboardOverview navigate={navigate} />
              <section className="stats-grid" aria-label="Dashboard statistics">
                {dashboardStats.map((stat) => (
                  <StatCard key={stat.title} icon={statIcons[stat.icon]} title={stat.title} value={stat.value} trend={stat.trend} direction={stat.direction} tone={stat.tone} />
                ))}
              </section>
              <section className="solutions-grid" id="solutions">
                {solutions.length ? solutions.map((solution) => (
                  <SolutionCard
                    key={solution.title}
                    type={solution.type}
                    icon={solutionIcons[solution.icon]}
                    title={solution.title}
                    description={solution.description}
                    image={solution.image}
                    onLearn={() => navigate(solution.target)}
                  />
                )) : <p className="no-results">No solutions match “{query}”. Try searching for farming, storage, or food.</p>}
              </section>
              <section className="bottom-grid">
                <DemandChart />
                <MarketPanel navigate={navigate} />
                <ImpactPanel />
              </section>
            </div>
          ) : <ModulePage active={active} globalSearch={query} />}
        </main>
      </div>
    ) : <LoginPage onLogin={(name) => { setUserName(name); setAuthenticated(true) }} />
  )
}
