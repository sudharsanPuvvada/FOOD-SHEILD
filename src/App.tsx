import { useMemo, useState, type FormEvent } from 'react'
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

type NavItem = 'Dashboard' | 'Agriculture' | 'Storage' | 'Food Waste' | 'Market Prices' | 'Urgency' | 'About'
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

const chartData = [
  { month: 'Jan', Demand: 200, Production: 160 },
  { month: 'Feb', Demand: 220, Production: 230 },
  { month: 'Mar', Demand: 240, Production: 280 },
  { month: 'Apr', Demand: 250, Production: 310 },
  { month: 'May', Demand: 260, Production: 320 },
  { month: 'Jun', Demand: 290, Production: 350 },
]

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

type HsnItem = { code: string; name: string; unit: string; price: string }

const hsnItems: HsnItem[] = [
  { code: '1006', name: 'Rice', unit: '1 kg bag', price: '₹42 (illustrative)' },
  { code: '1001', name: 'Wheat', unit: '1 kg bag', price: '₹38 (illustrative)' },
  { code: '0702', name: 'Tomatoes', unit: '1 kg crate', price: '₹28 (illustrative)' },
  { code: '0701', name: 'Potatoes', unit: '1 kg bag', price: '₹32 (illustrative)' },
  { code: '0803', name: 'Bananas', unit: '1 dozen', price: '₹48 (illustrative)' },
]

function HsnLookup({ open, setOpen, onOpen }: {
  open: boolean
  setOpen: (open: boolean) => void
  onOpen: () => void
}) {
  const [code, setCode] = useState('')
  const [result, setResult] = useState<HsnItem | null>(null)
  const [searched, setSearched] = useState(false)

  const lookup = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const normalizedCode = code.trim().replace(/\s/g, '')
    setResult(hsnItems.find((item) => item.code === normalizedCode) ?? null)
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
          <p>Enter a 4-digit HSN heading to see an indicative item and sample purchase details.</p>
          <form onSubmit={lookup}>
            <input inputMode="numeric" maxLength={4} pattern="[0-9]{4}" required value={code} onChange={(event) => setCode(event.target.value)} placeholder="e.g. 1006" aria-label="Four digit HSN code" />
            <button type="submit">Look up</button>
          </form>
          {searched && (result ? (
            <div className="hsn-result">
              <span className="hsn-result-code">HSN {result.code}</span>
              <strong>{result.name}</strong>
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

function TopNavbar({ setOpen, setQuery, setAuthenticated, userName, theme, setTheme }: {
  setOpen: (open: boolean) => void
  setQuery: (query: string) => void
  setAuthenticated: (authenticated: boolean) => void
  userName: string
  theme: Theme
  setTheme: (theme: Theme) => void
}) {
  const [notifications, setNotifications] = useState(false)
  const [profile, setProfile] = useState(false)
  const [hsnOpen, setHsnOpen] = useState(false)
  const [query, updateQuery] = useState('')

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
            onChange={(event) => {
              updateQuery(event.target.value)
              setQuery(event.target.value)
            }}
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
      <div className="panel-heading"><h3>Food Demand vs Production</h3><button aria-label="Chart options">•••</button></div>
      <div className="chart-wrap">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData} margin={{ top: 8, right: 5, left: -28, bottom: 0 }}>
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
            <Area type="monotone" dataKey="Demand" stroke="#087bff" strokeWidth={2.5} fill="url(#demandFill)" activeDot={{ r: 5 }} />
            <Area type="monotone" dataKey="Production" stroke="#20f45a" strokeWidth={2.5} fill="url(#productionFill)" activeDot={{ r: 5 }} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </article>
  )
}

function MarketPanel() {
  const markets = [
    { name: 'Rice', price: '₹42/kg', trend: '↑ +2%', icon: '🌾', tone: 'green' },
    { name: 'Wheat', price: '₹38/kg', trend: '↓ +1%', icon: '🌾', tone: 'orange' },
    { name: 'Tomato', price: '₹28/kg', trend: '↑ +3%', icon: '🍅', tone: 'red' },
  ]
  return (
    <article className="panel market-panel">
      <div className="panel-heading"><h3>Market Prices</h3><button className="view-all">View All <ChevronRight size={13} /></button></div>
      <div className="market-sample-note">Illustrative sample prices · not live market data</div>
      <div className="market-list">
        {markets.map((item) => (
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

function SectionView({ active }: { active: NavItem }) {
  const content: Record<NavItem, { title: string; text: string }> = {
    Dashboard: { title: 'Dashboard', text: '' },
    Agriculture: { title: 'Agricultural Solutions', text: 'Modern crop planning, efficient irrigation, quality seeds and region-specific productivity insights.' },
    Storage: { title: 'Storage Facilities', text: 'Warehouse availability, cold-chain readiness and grain storage capacity across key regions.' },
    'Food Waste': { title: 'Food Waste & Redistribution', text: 'Track preventable waste and connect surplus food with local donation and redistribution opportunities.' },
    'Market Prices': { title: 'Market Price Overview', text: 'Review product price trends and regional market movement for informed agricultural decisions.' },
    Urgency: { title: 'Urgency Alerts', text: 'Review current weather, supply and food access alerts that need immediate attention.' },
    About: { title: 'About FoodShield', text: 'FoodShield supports a secure, sustainable food future through smarter agriculture, storage and distribution.' },
  }
  if (active === 'Dashboard') return null
  return (
    <section className="section-view">
      <div className="section-kicker">FOODSHIELD / {active.toUpperCase()}</div>
      <h1>{content[active].title}</h1>
      <p>{content[active].text}</p>
      <div className="section-grid">
        {[['Coverage', '12 regions'], ['Active insights', '24 updates'], ['Network status', 'Operational']].map(([title, value]) =>
          <article key={title}><small>{title}</small><strong>{value}</strong></article>
        )}
      </div>
    </section>
  )
}

export default function App() {
  const [active, setActive] = useState<NavItem>('Dashboard')
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [authenticated, setAuthenticated] = useState(false)
  const [userName, setUserName] = useState('')
  const [theme, setTheme] = useState<Theme>('dark')
  const dashboard = useMemo(() => active === 'Dashboard', [active])
  const normalizedQuery = query.trim().toLowerCase()
  const solutions = [
    { type: 'green' as const, icon: Tractor, title: 'Increase Agricultural Production', description: 'Use modern farming techniques like drip irrigation and quality seeds.', image: 'https://images.unsplash.com/photo-1627920769541-daa658ed6b59?auto=format&fit=crop&w=900&q=85', target: 'Agriculture' as NavItem },
    { type: 'blue' as const, icon: Warehouse, title: 'Improve Storage Facilities', description: 'Build modern warehouses and cold storage.', image: 'https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&w=900&q=85', target: 'Storage' as NavItem },
    { type: 'purple' as const, icon: Recycle, title: 'Reduce Food Wastage', description: 'Donate surplus food and minimize waste.', image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=900&q=85', target: 'Food Waste' as NavItem },
  ].filter((solution) =>
    !normalizedQuery || `${solution.title} ${solution.description}`.toLowerCase().includes(normalizedQuery)
  )

  return (
    authenticated ? (
      <div className="app-shell" data-theme={theme}>
        <Sidebar active={active} setActive={setActive} open={drawerOpen} setOpen={setDrawerOpen} />
        <main className="main-content">
          <TopNavbar
            setOpen={setDrawerOpen}
            setQuery={setQuery}
            setAuthenticated={setAuthenticated}
            userName={userName}
            theme={theme}
            setTheme={setTheme}
          />
          {dashboard ? (
            <div className="dashboard">
              <Hero navigate={setActive} />
              <section className="stats-grid" aria-label="Dashboard statistics">
                <StatCard icon={Leaf} title="Total Production" value="330 MT" trend="+8%" direction="up" tone="green" />
                <StatCard icon={Warehouse} title="Storage Available" value="78%" trend="+5%" direction="up" tone="blue" />
                <StatCard icon={Recycle} title="Food Waste" value="12%" trend="-3%" direction="down" tone="orange" />
                <StatCard icon={IndianRupee} title="Average Food Price" value="₹42/kg" trend="-2%" direction="down" tone="purple" />
              </section>
              <section className="solutions-grid" id="solutions">
                {solutions.length ? solutions.map((solution) => (
                  <SolutionCard
                    key={solution.title}
                    type={solution.type}
                    icon={solution.icon}
                    title={solution.title}
                    description={solution.description}
                    image={solution.image}
                    onLearn={() => setActive(solution.target)}
                  />
                )) : <p className="no-results">No solutions match “{query}”. Try searching for farming, storage, or food.</p>}
              </section>
              <section className="bottom-grid">
                <DemandChart />
                <MarketPanel />
                <ImpactPanel />
              </section>
            </div>
          ) : <SectionView active={active} />}
        </main>
      </div>
    ) : <LoginPage onLogin={(name) => { setUserName(name); setAuthenticated(true) }} />
  )
}
