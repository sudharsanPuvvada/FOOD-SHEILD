import { useEffect, useMemo, useState, type FormEvent, type ReactNode } from 'react'
import {
  Activity, AlertTriangle, ArrowDownRight, ArrowUpRight, BarChart3,
  CheckCircle2, ChevronRight, CircleAlert, Droplets, Globe2, Heart,
  Leaf, MapPin, PackageCheck, Plus, Recycle, Search, ShieldCheck,
  Sprout, Thermometer, Trash2, Warehouse, Wheat, X
} from 'lucide-react'
import {
  Area, AreaChart, Bar, BarChart, CartesianGrid, Cell, Legend, Line,
  LineChart, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis
} from 'recharts'
import {
  commodities, coldStorageUnits, crops, cropProduction, distributionCentres,
  foodBalance, grainStocks, initialAlerts, initialWasteRecords,
  recentActivities, regions, regionSecurity, seedVarieties, soilReadings,
  storageAlerts, storageTrend, warehouses, wasteTrend
} from './module-data'
import type { AlertSeverity, AlertStatus, FoodAlert, MarketCommodity, WasteRecord } from './module-data'
import type { NavItem } from './module-data'

type ModuleName = Exclude<NavItem, 'Dashboard'>
type MarketRange = 'daily' | 'weekly' | 'monthly'

function isMarketRange(value: string): value is MarketRange {
  return value === 'daily' || value === 'weekly' || value === 'monthly'
}

function isAlertStatus(value: string): value is AlertStatus {
  return value === 'Open' || value === 'Responding' || value === 'Resolved'
}

type ModulePageProps = {
  active: ModuleName
  globalSearch: string
}

function PageFrame({ eyebrow, title, description, icon: Icon, children }: {
  eyebrow: string
  title: string
  description: string
  icon: typeof Leaf
  children: ReactNode
}) {
  return (
    <div className="module-page">
      <header className="module-header">
        <div className="module-header-icon"><Icon size={21} /></div>
        <div>
          <div className="module-eyebrow">{eyebrow} <span>• DEMO DATA</span></div>
          <h1>{title}</h1>
          <p>{description}</p>
        </div>
      </header>
      {children}
    </div>
  )
}

function MetricCard({ label, value, detail, icon: Icon, tone = 'blue' }: {
  label: string
  value: string
  detail: string
  icon: typeof Leaf
  tone?: 'green' | 'blue' | 'orange' | 'red' | 'purple'
}) {
  return (
    <article className={`module-metric ${tone}`}>
      <div className="module-metric-top"><span>{label}</span><Icon size={17} /></div>
      <strong>{value}</strong>
      <small>{detail}</small>
    </article>
  )
}

function Panel({ title, detail, children, className = '' }: {
  title: string
  detail?: string
  children: ReactNode
  className?: string
}) {
  return (
    <section className={`module-panel ${className}`}>
      <div className="module-panel-heading">
        <h2>{title}</h2>
        {detail && <span>{detail}</span>}
      </div>
      {children}
    </section>
  )
}

function FilterSelect({ label, value, options, onChange }: {
  label: string
  value: string
  options: string[]
  onChange: (value: string) => void
}) {
  return (
    <label className="module-filter">
      <span>{label}</span>
      <select value={value} onChange={(event) => onChange(event.target.value)}>
        {options.map((option) => <option key={option} value={option}>{option}</option>)}
      </select>
    </label>
  )
}

function SearchFilter({ value, onChange, placeholder }: {
  value: string
  onChange: (value: string) => void
  placeholder: string
}) {
  return (
    <label className="module-search">
      <Search size={15} />
      <input value={value} onChange={(event) => onChange(event.target.value)} placeholder={placeholder} />
    </label>
  )
}

function EmptyState({ children }: { children: string }) {
  return <div className="module-empty">{children}</div>
}

function readStored<T>(key: string, fallback: T, isValid: (value: unknown) => value is T): T {
  const serialized = window.localStorage.getItem(key)
  if (serialized === null) return fallback
  try {
    const value: unknown = JSON.parse(serialized)
    if (isValid(value)) return value
    console.error(`Saved FoodShield demo data for "${key}" has an invalid shape.`)
  } catch (error) {
    console.error(`Could not read saved FoodShield demo data for "${key}".`, error)
  }
  return fallback
}

function useSavedDemoState<T>(key: string, fallback: T, isValid: (value: unknown) => value is T) {
  const [value, setValue] = useState<T>(() => readStored(key, fallback, isValid))
  useEffect(() => {
    window.localStorage.setItem(key, JSON.stringify(value))
  }, [key, value])
  return [value, setValue] as const
}

function isWasteRecordList(value: unknown): value is WasteRecord[] {
  return Array.isArray(value) && value.every((record) =>
    typeof record === 'object' && record !== null &&
    'id' in record && typeof record.id === 'string' &&
    'category' in record && typeof record.category === 'string' &&
    'quantityKg' in record && typeof record.quantityKg === 'number' &&
    'location' in record && typeof record.location === 'string' &&
    'reason' in record && typeof record.reason === 'string' &&
    'date' in record && typeof record.date === 'string'
  )
}

function isAlertList(value: unknown): value is FoodAlert[] {
  return Array.isArray(value) && value.every((alert) =>
    typeof alert === 'object' && alert !== null &&
    'id' in alert && typeof alert.id === 'string' &&
    'title' in alert && typeof alert.title === 'string' &&
    'severity' in alert && ['Critical', 'High', 'Medium', 'Low'].includes(String(alert.severity)) &&
    'status' in alert && ['Open', 'Responding', 'Resolved'].includes(String(alert.status))
  )
}

function StatusBadge({ children, tone = 'blue' }: { children: ReactNode; tone?: string }) {
  return <span className={`module-status ${tone.toLowerCase().replace(/\s/g, '-')}`}>{children}</span>
}

export function DashboardOverview({ navigate }: { navigate: (item: NavItem) => void }) {
  const [alerts] = useSavedDemoState('foodshield-alerts', initialAlerts, isAlertList)
  const openAlerts = alerts.filter((alert) => alert.status !== 'Resolved').length
  const quickLinks: { label: ModuleName; icon: typeof Leaf; text: string }[] = [
    { label: 'Agriculture', icon: Sprout, text: 'Crop & soil insights' },
    { label: 'Storage', icon: Warehouse, text: 'Capacity & cold chain' },
    { label: 'Food Waste', icon: Recycle, text: 'Waste & redistribution' },
    { label: 'Market Prices', icon: BarChart3, text: 'Commodity trends' },
    { label: 'Urgency', icon: CircleAlert, text: 'Response coordination' },
    { label: 'About', icon: Heart, text: 'Mission & platform' },
  ]

  return (
    <section className="dashboard-overview">
      <div className="dashboard-overview-title">
        <div><span className="module-eyebrow">FOOD SECURITY SNAPSHOT</span><h2>System overview</h2></div>
        <StatusBadge>Illustrative sample data</StatusBadge>
      </div>
      <div className="dashboard-summary-metrics">
        <MetricCard label="Regions monitored" value="12" detail="Across five sample states" icon={MapPin} tone="green" />
        <MetricCard label="Storage facilities" value={String(warehouses.length)} detail="Warehouse and cold-store records" icon={Warehouse} tone="blue" />
        <MetricCard label="Waste reduction" value="18%" detail="Illustrative year-over-year change" icon={Recycle} tone="purple" />
        <MetricCard label="Open alerts" value={String(openAlerts)} detail="Requires review in demo data" icon={CircleAlert} tone="orange" />
      </div>
      <div className="dashboard-overview-grid">
        <Panel title="Regional food security" detail="Illustrative index · 0–100">
          <div className="region-score-list">
            {regionSecurity.map((item) => (
              <div className="region-score" key={item.region}>
                <span>{item.region}</span><div><i style={{ width: `${item.score}%` }} /></div><b>{item.score}</b>
              </div>
            ))}
          </div>
        </Panel>
        <Panel title="Recent activity" detail="Sample activity log">
          <div className="activity-list">
            {recentActivities.map((activity) => (
              <div className="activity-row" key={activity.label}>
                <span className={`activity-dot ${activity.tone}`} />
                <div><strong>{activity.label}</strong><small>{activity.detail}</small></div>
                <time>{activity.time}</time>
              </div>
            ))}
          </div>
        </Panel>
        <Panel title="Go to a module" detail="Open a dedicated workspace" className="quick-module-panel">
          <div className="quick-module-grid">
            {quickLinks.map(({ label, icon: Icon, text }) => (
              <button key={label} onClick={() => navigate(label)}>
                <Icon size={16} /><span><b>{label}</b><small>{text}</small></span><ChevronRight size={14} />
              </button>
            ))}
          </div>
        </Panel>
      </div>
      <div className="dashboard-charts">
        <Panel title="Agricultural production trend" detail="Sample crop production index">
          <div className="module-chart dashboard-balance-chart">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={cropProduction} margin={{ top: 8, right: 12, left: -20, bottom: 0 }}>
                <CartesianGrid stroke="rgba(123,166,210,.10)" strokeDasharray="3 5" />
                <XAxis dataKey="month" tick={{ fill: '#8fa4b8', fontSize: 10 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: '#8fa4b8', fontSize: 10 }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ background: '#08172d', border: '1px solid #183c65', borderRadius: 10 }} />
                <Legend wrapperStyle={{ fontSize: 10 }} />
                <Line type="monotone" dataKey="Wheat" stroke="#35d985" strokeWidth={2} dot={false} />
                <Line type="monotone" dataKey="Rice" stroke="#34a5ff" strokeWidth={2} dot={false} />
                <Line type="monotone" dataKey="Maize" stroke="#ffc05c" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Panel>
        <Panel title="Food supply and demand" detail="Monthly sample index">
          <div className="module-chart dashboard-balance-chart">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={foodBalance} margin={{ top: 8, right: 12, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="overviewDemand" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#2b8fff" stopOpacity={.3} /><stop offset="95%" stopColor="#2b8fff" stopOpacity={0} /></linearGradient>
                  <linearGradient id="overviewSupply" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#38db87" stopOpacity={.25} /><stop offset="95%" stopColor="#38db87" stopOpacity={0} /></linearGradient>
                </defs>
                <CartesianGrid stroke="rgba(123,166,210,.10)" strokeDasharray="3 5" />
                <XAxis dataKey="month" tick={{ fill: '#8fa4b8', fontSize: 10 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: '#8fa4b8', fontSize: 10 }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ background: '#08172d', border: '1px solid #183c65', borderRadius: 10 }} />
                <Legend wrapperStyle={{ fontSize: 10 }} />
                <Area type="monotone" dataKey="demand" name="Food demand" stroke="#2b8fff" strokeWidth={2} fill="url(#overviewDemand)" />
                <Area type="monotone" dataKey="supply" name="Food supply" stroke="#38db87" strokeWidth={2} fill="url(#overviewSupply)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Panel>
      </div>
    </section>
  )
}

function AgriculturePage({ globalSearch }: { globalSearch: string }) {
  const [region, setRegion] = useState('All regions')
  const [cropType, setCropType] = useState('All crop types')
  const [season, setSeason] = useState('All seasons')
  const query = globalSearch.trim().toLowerCase()
  const filtered = crops.filter((crop) =>
    (region === 'All regions' || crop.region === region) &&
    (cropType === 'All crop types' || crop.type === cropType) &&
    (season === 'All seasons' || crop.season === season) &&
    (!query || `${crop.name} ${crop.region} ${crop.type} ${crop.season} ${crop.status}`.toLowerCase().includes(query))
  )
  const avgYield = filtered.length ? filtered.reduce((sum, crop) => sum + crop.yield, 0) / filtered.length : 0
  const avgWater = filtered.length ? Math.round(filtered.reduce((sum, crop) => sum + crop.water, 0) / filtered.length) : 0
  const selectedRegions = region === 'All regions' ? soilReadings : soilReadings.filter((item) => item.region === region)

  return (
    <PageFrame eyebrow="FIELD OPERATIONS" title="Agricultural Solutions" description="Crop planning, irrigation, soil health, and seed recommendations for the growing season." icon={Sprout}>
      <div className="module-metrics">
        <MetricCard label="Tracked crops" value={String(filtered.length)} detail="Matching current filters" icon={Wheat} tone="green" />
        <MetricCard label="Average expected yield" value={`${avgYield.toFixed(1)} t/ha`} detail="Sample crop estimates" icon={BarChart3} tone="blue" />
        <MetricCard label="Average water use" value={`${avgWater}%`} detail="Relative irrigation requirement" icon={Droplets} tone="orange" />
        <MetricCard label="Soil readings" value={String(selectedRegions.length)} detail="Regional sample indicators" icon={Activity} tone="purple" />
      </div>

      <Panel title="Crop management" detail={`${filtered.length} crop records`}>
        <div className="module-toolbar">
          <FilterSelect label="Region" value={region} options={['All regions', ...regions]} onChange={setRegion} />
          <FilterSelect label="Crop type" value={cropType} options={['All crop types', 'Cereal', 'Oilseed', 'Cash crop']} onChange={setCropType} />
          <FilterSelect label="Season" value={season} options={['All seasons', 'Kharif', 'Rabi']} onChange={setSeason} />
        </div>
        <div className="module-table-wrap">
          <table className="module-table">
            <thead><tr><th>Crop</th><th>Type / season</th><th>Region</th><th>Expected yield</th><th>Soil pH</th><th>Status</th></tr></thead>
            <tbody>{filtered.map((crop) => (
              <tr key={crop.id}>
                <td><strong>{crop.name}</strong></td><td>{crop.type} · {crop.season}</td><td>{crop.region}</td>
                <td>{crop.yield.toFixed(1)} t/ha</td><td>{crop.soilPh.toFixed(1)} · {crop.fertility}</td>
                <td><StatusBadge tone={crop.status}>{crop.status}</StatusBadge></td>
              </tr>
            ))}</tbody>
          </table>
          {!filtered.length && <EmptyState>No crops match these filters.</EmptyState>}
        </div>
      </Panel>

      <div className="module-two-column">
        <Panel title="Production by crop" detail="Sample monthly yield index">
          <div className="module-chart">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={cropProduction} margin={{ top: 12, right: 14, left: -20, bottom: 0 }}>
                <CartesianGrid stroke="rgba(123,166,210,.10)" strokeDasharray="3 5" />
                <XAxis dataKey="month" tick={{ fill: '#8fa4b8', fontSize: 10 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: '#8fa4b8', fontSize: 10 }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ background: '#08172d', border: '1px solid #183c65', borderRadius: 10 }} />
                <Legend wrapperStyle={{ fontSize: 10 }} />
                <Line type="monotone" dataKey="Wheat" stroke="#35d985" strokeWidth={2.5} dot={false} />
                <Line type="monotone" dataKey="Rice" stroke="#34a5ff" strokeWidth={2.5} dot={false} />
                <Line type="monotone" dataKey="Maize" stroke="#ffc05c" strokeWidth={2.5} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Panel>
        <Panel title="Irrigation use by crop" detail="Relative water requirement">
          <div className="module-chart">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={filtered} margin={{ top: 12, right: 8, left: -20, bottom: 0 }}>
                <CartesianGrid stroke="rgba(123,166,210,.10)" strokeDasharray="3 5" />
                <XAxis dataKey="name" tick={{ fill: '#8fa4b8', fontSize: 9 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: '#8fa4b8', fontSize: 10 }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ background: '#08172d', border: '1px solid #183c65', borderRadius: 10 }} />
                <Bar dataKey="water" name="Water use %" fill="#35aaff" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Panel>
      </div>

      <div className="module-two-column">
        <Panel title="Soil health" detail="Moisture, fertility and pH samples">
          <div className="module-chart chart-short">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={selectedRegions} margin={{ top: 8, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid stroke="rgba(123,166,210,.10)" strokeDasharray="3 5" />
                <XAxis dataKey="region" tick={{ fill: '#8fa4b8', fontSize: 8 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: '#8fa4b8', fontSize: 9 }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ background: '#08172d', border: '1px solid #183c65', borderRadius: 10 }} />
                <Legend wrapperStyle={{ fontSize: 9 }} />
                <Bar dataKey="moisture" name="Moisture" fill="#35aaff" radius={[3, 3, 0, 0]} />
                <Bar dataKey="fertility" name="Fertility" fill="#35d985" radius={[3, 3, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="soil-grid">
            {selectedRegions.map((soil) => (
              <div className="soil-card" key={soil.region}>
                <strong>{soil.region}</strong>
                <div><span>Moisture</span><b>{soil.moisture}%</b></div>
                <div className="soil-track"><i style={{ width: `${soil.moisture}%` }} /></div>
                <div><span>Fertility index</span><b>{soil.fertility}/100</b></div>
                <div><span>pH</span><b>{soil.ph}</b></div>
              </div>
            ))}
          </div>
        </Panel>
        <Panel title="Seed recommendations" detail="Illustrative seasonal guidance">
          <div className="recommendation-list">
            {seedVarieties.map((seed) => (
              <div className="recommendation-row" key={seed.name}>
                <div className="recommendation-icon"><Sprout size={16} /></div>
                <div><strong>{seed.name}</strong><small>{seed.crop} · {seed.season} · {seed.note}</small></div>
                <StatusBadge tone="Growing">Recommended</StatusBadge>
              </div>
            ))}
          </div>
          <p className="module-note">Confirm seed availability and local agronomy advice before planting.</p>
        </Panel>
      </div>
    </PageFrame>
  )
}

function StoragePage({ globalSearch }: { globalSearch: string }) {
  const [query, setQuery] = useState('')
  const [storageType, setStorageType] = useState('All types')
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const search = `${globalSearch} ${query}`.trim().toLowerCase()
  const filtered = warehouses.filter((item) =>
    (storageType === 'All types' || item.type === storageType) &&
    (!search || `${item.name} ${item.location} ${item.type} ${item.stock}`.toLowerCase().includes(search))
  )
  const capacity = warehouses.reduce((sum, item) => sum + item.capacity, 0)
  const occupied = warehouses.reduce((sum, item) => sum + item.occupied, 0)
  const available = capacity - occupied
  const utilization = Math.round((occupied / capacity) * 100)
  const selected = warehouses.find((item) => item.id === selectedId)
  const chartData = warehouses.map((item) => ({
    name: item.name.split(' ')[0],
    occupied: Math.round(item.occupied / 1000),
    available: Math.round((item.capacity - item.occupied) / 1000),
  }))

  return (
    <PageFrame eyebrow="WAREHOUSE & COLD CHAIN" title="Storage Facilities" description="Monitor grain capacity, warehouse inventory, cold-chain conditions, and storage risks." icon={Warehouse}>
      <div className="module-metrics">
        <MetricCard label="Total capacity" value={`${(capacity / 1000).toFixed(1)}k t`} detail="Across sample facilities" icon={Warehouse} tone="blue" />
        <MetricCard label="Occupied" value={`${(occupied / 1000).toFixed(1)}k t`} detail="Recorded demo inventory" icon={PackageCheck} tone="purple" />
        <MetricCard label="Available" value={`${(available / 1000).toFixed(1)}k t`} detail="Current unoccupied capacity" icon={CheckCircle2} tone="green" />
        <MetricCard label="Utilization" value={`${utilization}%`} detail="Occupied / total capacity" icon={BarChart3} tone="orange" />
      </div>

      <div className="module-two-column">
        <Panel title="Storage utilization" detail="Monthly sample capacity share">
          <div className="module-chart">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={storageTrend} margin={{ top: 12, right: 14, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="occupiedFill" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#328fff" stopOpacity={.28} /><stop offset="95%" stopColor="#328fff" stopOpacity={0} /></linearGradient>
                  <linearGradient id="availableFill" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#38d987" stopOpacity={.22} /><stop offset="95%" stopColor="#38d987" stopOpacity={0} /></linearGradient>
                </defs>
                <CartesianGrid stroke="rgba(123,166,210,.10)" strokeDasharray="3 5" />
                <XAxis dataKey="month" tick={{ fill: '#8fa4b8', fontSize: 10 }} axisLine={false} tickLine={false} />
                <YAxis unit="%" tick={{ fill: '#8fa4b8', fontSize: 10 }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ background: '#08172d', border: '1px solid #183c65', borderRadius: 10 }} />
                <Legend wrapperStyle={{ fontSize: 10 }} />
                <Area type="monotone" dataKey="used" name="Occupied" stroke="#328fff" strokeWidth={2} fill="url(#occupiedFill)" />
                <Area type="monotone" dataKey="available" name="Available" stroke="#38d987" strokeWidth={2} fill="url(#availableFill)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Panel>
        <Panel title="Capacity by facility" detail="Occupied vs available · thousand tonnes">
          <div className="module-chart">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} margin={{ top: 12, right: 8, left: -22, bottom: 0 }}>
                <CartesianGrid stroke="rgba(123,166,210,.10)" strokeDasharray="3 5" />
                <XAxis dataKey="name" tick={{ fill: '#8fa4b8', fontSize: 9 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: '#8fa4b8', fontSize: 10 }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ background: '#08172d', border: '1px solid #183c65', borderRadius: 10 }} />
                <Legend wrapperStyle={{ fontSize: 9 }} />
                <Bar dataKey="occupied" name="Occupied" stackId="capacity" fill="#328fff" />
                <Bar dataKey="available" name="Available" stackId="capacity" fill="#35d985" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Panel>
      </div>

      <Panel title="Warehouse directory" detail={`${filtered.length} of ${warehouses.length} sample facilities`}>
        <div className="module-toolbar">
          <SearchFilter value={query} onChange={setQuery} placeholder="Search warehouse, city, stock..." />
          <FilterSelect label="Facility type" value={storageType} options={['All types', 'Grain warehouse', 'Cold storage', 'Multi-commodity']} onChange={setStorageType} />
        </div>
        <div className="module-table-wrap">
          <table className="module-table">
            <thead><tr><th>Facility</th><th>Location</th><th>Type</th><th>Capacity</th><th>Occupied</th><th>Available</th><th>Stock</th></tr></thead>
            <tbody>{filtered.map((item) => (
              <tr key={item.id} className={selectedId === item.id ? 'selected-row' : ''}>
                <td><button className="table-link" onClick={() => setSelectedId(selectedId === item.id ? null : item.id)}>{item.name}<small>{item.id}</small></button></td>
                <td>{item.location}</td><td>{item.type}</td><td>{item.capacity.toLocaleString()} t</td>
                <td>{item.occupied.toLocaleString()} t</td><td>{(item.capacity - item.occupied).toLocaleString()} t</td><td>{item.stock}</td>
              </tr>
            ))}</tbody>
          </table>
          {!filtered.length && <EmptyState>No facilities match your search.</EmptyState>}
        </div>
        {selected && <div className="selected-detail"><Warehouse size={16} /><span><strong>{selected.name}</strong> has {((selected.capacity - selected.occupied) / 1000).toFixed(1)}k tonnes available in {selected.location}.</span><button aria-label="Close facility details" onClick={() => setSelectedId(null)}><X size={15} /></button></div>}
      </Panel>

      <div className="module-two-column">
        <Panel title="Cold-storage monitoring" detail="Sample sensor readings">
          <div className="sensor-list">
            {coldStorageUnits.map((unit) => (
              <div className="sensor-row" key={unit.name}>
                <div><strong>{unit.name}</strong><small>{unit.location}</small></div>
                <span><Thermometer size={14} />{unit.temperature}</span><span>{unit.humidity} RH</span>
                <StatusBadge tone={unit.status}>{unit.status}</StatusBadge>
              </div>
            ))}
          </div>
        </Panel>
        <Panel title="Essential grain stock" detail="Illustrative inventory totals">
          <div className="grain-stock-grid">
            {grainStocks.map((item) => (
              <div className="grain-stock" key={item.grain}>
                <Wheat size={17} /><span><strong>{item.stock}</strong><small>{item.grain}</small></span>
                <StatusBadge tone={item.status}>{item.status}</StatusBadge>
              </div>
            ))}
          </div>
        </Panel>
      </div>
      <Panel title="Storage alerts" detail="Illustrative facility review flags">
        <div className="storage-alert-list">
          {storageAlerts.map((alert) => (
            <div className="storage-alert-row" key={alert.title}>
              <AlertTriangle size={15} /><div><strong>{alert.title}</strong><small>{alert.detail}</small></div>
              <StatusBadge tone={alert.level}>{alert.level}</StatusBadge>
            </div>
          ))}
        </div>
      </Panel>
    </PageFrame>
  )
}

function WastePage({ globalSearch }: { globalSearch: string }) {
  const [records, setRecords] = useSavedDemoState('foodshield-waste-records', initialWasteRecords, isWasteRecordList)
  const [category, setCategory] = useState('All categories')
  const [formOpen, setFormOpen] = useState(false)
  const [formMessage, setFormMessage] = useState('')
  const [form, setForm] = useState({ category: 'Vegetables', quantity: '', location: '', reason: '', date: new Date().toISOString().slice(0, 10) })
  const query = globalSearch.trim().toLowerCase()
  const filtered = records.filter((record) =>
    (category === 'All categories' || record.category === category) &&
    (!query || `${record.category} ${record.location} ${record.reason}`.toLowerCase().includes(query))
  )
  const totalWaste = records.reduce((sum, record) => sum + record.quantityKg, 0)
  const savedKg = 4800
  const redistributedKg = 2150

  const submitReport = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const quantityKg = Number(form.quantity)
    if (!Number.isFinite(quantityKg) || quantityKg <= 0) {
      setFormMessage('Enter a quantity greater than zero.')
      return
    }
    if (!form.location.trim() || !form.reason.trim()) {
      setFormMessage('Add a location and reason to submit this report.')
      return
    }
    const record: WasteRecord = {
      id: `W-${Date.now()}`,
      category: form.category,
      quantityKg,
      location: form.location.trim(),
      reason: form.reason.trim(),
      date: form.date,
    }
    setRecords((current) => [record, ...current])
    setForm({ category: 'Vegetables', quantity: '', location: '', reason: '', date: new Date().toISOString().slice(0, 10) })
    setFormMessage('Food waste report added to this browser’s demo data.')
  }

  return (
    <PageFrame eyebrow="PREVENTION & REDISTRIBUTION" title="Food Waste Management" description="Track reported losses, recover surplus food, and connect donations with local distribution partners." icon={Recycle}>
      <div className="module-metrics">
        <MetricCard label="Reported food waste" value={`${totalWaste.toLocaleString()} kg`} detail="Sum of sample and saved reports" icon={Trash2} tone="orange" />
        <MetricCard label="Food saved" value={`${(savedKg / 1000).toFixed(1)} t`} detail="Illustrative recovered amount" icon={Heart} tone="green" />
        <MetricCard label="Redistributed" value={`${(redistributedKg / 1000).toFixed(2)} t`} detail="Sample donation records" icon={PackageCheck} tone="blue" />
        <MetricCard label="Waste reduction" value="18%" detail="Illustrative year-over-year change" icon={ArrowDownRight} tone="purple" />
      </div>

      <Panel title="Waste and recovery trend" detail="Sample monthly totals · kilograms">
        <div className="module-chart module-chart-wide">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={wasteTrend} margin={{ top: 12, right: 14, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="wasteFill" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#ff9e48" stopOpacity={.3} /><stop offset="95%" stopColor="#ff9e48" stopOpacity={0} /></linearGradient>
                <linearGradient id="savedFill" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#36d98a" stopOpacity={.24} /><stop offset="95%" stopColor="#36d98a" stopOpacity={0} /></linearGradient>
              </defs>
              <CartesianGrid stroke="rgba(123,166,210,.10)" strokeDasharray="3 5" />
              <XAxis dataKey="month" tick={{ fill: '#8fa4b8', fontSize: 10 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#8fa4b8', fontSize: 10 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ background: '#08172d', border: '1px solid #183c65', borderRadius: 10 }} />
              <Legend wrapperStyle={{ fontSize: 10 }} />
              <Area type="monotone" dataKey="wasted" name="Food waste" stroke="#ff9e48" strokeWidth={2} fill="url(#wasteFill)" />
              <Area type="monotone" dataKey="saved" name="Food saved" stroke="#36d98a" strokeWidth={2} fill="url(#savedFill)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </Panel>

      <Panel title="Food waste reports" detail={`${filtered.length} records · saved in this browser`}>
        <div className="module-toolbar">
          <FilterSelect label="Category" value={category} options={['All categories', 'Vegetables', 'Grains', 'Fruit', 'Dairy']} onChange={setCategory} />
          <button className="module-primary-button" onClick={() => { setFormOpen(!formOpen); setFormMessage('') }}>
            {formOpen ? <X size={15} /> : <Plus size={15} />}{formOpen ? 'Close report form' : 'Report food waste'}
          </button>
        </div>
        {formOpen && (
          <form className="waste-report-form" onSubmit={submitReport}>
            <label>Category<select value={form.category} onChange={(event) => setForm({ ...form, category: event.target.value })}><option>Vegetables</option><option>Grains</option><option>Fruit</option><option>Dairy</option></select></label>
            <label>Quantity (kg)<input type="number" min="0.1" step="0.1" required value={form.quantity} onChange={(event) => setForm({ ...form, quantity: event.target.value })} placeholder="e.g. 25" /></label>
            <label>Location<input required value={form.location} onChange={(event) => setForm({ ...form, location: event.target.value })} placeholder="City, state" /></label>
            <label>Reason<input required value={form.reason} onChange={(event) => setForm({ ...form, reason: event.target.value })} placeholder="Reason for waste" /></label>
            <label>Reported date<input type="date" required value={form.date} onChange={(event) => setForm({ ...form, date: event.target.value })} /></label>
            <button type="submit" className="module-primary-button"><Plus size={15} />Add report</button>
            {formMessage && <span className="form-message" role="status">{formMessage}</span>}
          </form>
        )}
        {!formOpen && formMessage && <div className="form-message standalone-message" role="status">{formMessage}</div>}
        <div className="module-table-wrap">
          <table className="module-table">
            <thead><tr><th>Category</th><th>Quantity</th><th>Location</th><th>Reason</th><th>Reported</th><th>Action</th></tr></thead>
            <tbody>{filtered.map((record) => (
              <tr key={record.id}>
                <td><strong>{record.category}</strong></td><td>{record.quantityKg.toLocaleString()} kg</td><td>{record.location}</td><td>{record.reason}</td><td>{record.date}</td>
                <td><button className="icon-action danger" aria-label={`Delete ${record.id}`} onClick={() => setRecords((current) => current.filter((item) => item.id !== record.id))}><Trash2 size={15} /></button></td>
              </tr>
            ))}</tbody>
          </table>
          {!filtered.length && <EmptyState>No reports match this filter.</EmptyState>}
        </div>
      </Panel>

      <Panel title="Redistribution partners and prevention" detail="Sample community network">
        <div className="partner-prevention-grid">
          <div className="partner-grid">
            {distributionCentres.map((centre) => (
              <article className="partner-card" key={centre.name}>
                <div className="recommendation-icon"><Heart size={16} /></div>
                <strong>{centre.name}</strong><span><MapPin size={13} />{centre.location}</span>
                <small>Capacity: {centre.capacity}</small><StatusBadge tone={centre.status}>{centre.status}</StatusBadge>
              </article>
            ))}
          </div>
          <div className="prevention-tips">
            <h3>Prevention actions</h3>
            <p><Thermometer size={14} /> Check cold-chain readings during hand-offs.</p>
            <p><PackageCheck size={14} /> Route near-expiry surplus to a partner early.</p>
            <p><Recycle size={14} /> Review recurring waste reasons each week.</p>
          </div>
        </div>
      </Panel>
    </PageFrame>
  )
}

function MarketPage({ globalSearch }: { globalSearch: string }) {
  const [category, setCategory] = useState('All categories')
  const [location, setLocation] = useState('All markets')
  const [range, setRange] = useState<MarketRange>('monthly')
  const [query, setQuery] = useState('')
  const [selectedId, setSelectedId] = useState('rice')
  const search = `${globalSearch} ${query}`.trim().toLowerCase()
  const locations = useMemo(() => ['All markets', ...new Set(commodities.map((item) => item.location))], [])
  const filtered = commodities.filter((item) =>
    (category === 'All categories' || item.category === category) &&
    (location === 'All markets' || item.location === location) &&
    (!search || `${item.name} ${item.category} ${item.location}`.toLowerCase().includes(search))
  )
  const selected: MarketCommodity | undefined = filtered.find((item) => item.id === selectedId) ?? filtered[0]
  const chartData = selected?.history.map((point) => ({ day: point.day, price: point[range] })) ?? []
  const prices = filtered.map((item) => item.price)
  const high = prices.length ? Math.max(...prices) : 0
  const low = prices.length ? Math.min(...prices) : 0
  const categories = ['All categories', ...new Set(commodities.map((item) => item.category))]

  return (
    <PageFrame eyebrow="COMMODITY INTELLIGENCE" title="Agricultural Market Prices" description="Compare sample commodity prices across markets and review historical price movement." icon={BarChart3}>
      <div className="sample-data-banner"><InfoIcon /> Demo market dataset — prices are illustrative, not live quotes. Confirm prices with the relevant mandi before trading.</div>
      <div className="module-metrics">
        <MetricCard label="Commodities tracked" value={String(filtered.length)} detail="Matching filters and search" icon={Wheat} tone="blue" />
        <MetricCard label="Highest sample price" value={prices.length ? `₹${high}/kg` : '—'} detail={filtered.find((item) => item.price === high)?.name ?? 'No matching market'} icon={ArrowUpRight} tone="green" />
        <MetricCard label="Lowest sample price" value={prices.length ? `₹${low}/kg` : '—'} detail={filtered.find((item) => item.price === low)?.name ?? 'No matching market'} icon={ArrowDownRight} tone="orange" />
        <MetricCard label="Markets represented" value={String(new Set(filtered.map((item) => item.location)).size)} detail="Sample locations" icon={MapPin} tone="purple" />
      </div>

      <Panel title="Commodity price explorer" detail={selected ? `Selected: ${selected.name} · ${selected.location}` : 'No commodity selected'}>
        <div className="module-toolbar market-filters">
          <SearchFilter value={query} onChange={setQuery} placeholder="Search commodity or market..." />
          <FilterSelect label="Category" value={category} options={categories} onChange={setCategory} />
          <FilterSelect label="Market" value={location} options={locations} onChange={setLocation} />
          <label className="module-filter"><span>History</span><select value={range} onChange={(event) => { if (isMarketRange(event.target.value)) setRange(event.target.value) }}><option value="daily">Daily</option><option value="weekly">Weekly</option><option value="monthly">Monthly</option></select></label>
        </div>
        <div className="market-analysis-grid">
          <div className="module-chart">
            {selected ? (
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData} margin={{ top: 12, right: 14, left: -15, bottom: 0 }}>
                  <CartesianGrid stroke="rgba(123,166,210,.10)" strokeDasharray="3 5" />
                  <XAxis dataKey="day" tick={{ fill: '#8fa4b8', fontSize: 10 }} axisLine={false} tickLine={false} />
                  <YAxis domain={['dataMin - 5', 'dataMax + 5']} tick={{ fill: '#8fa4b8', fontSize: 10 }} axisLine={false} tickLine={false} />
                  <Tooltip formatter={(value) => [`₹${value}/${selected.unit.slice(2)}`, 'Sample price']} contentStyle={{ background: '#08172d', border: '1px solid #183c65', borderRadius: 10 }} />
                  <Line type="monotone" dataKey="price" stroke="#36d98a" strokeWidth={2.5} dot={{ r: 3, fill: '#36d98a' }} activeDot={{ r: 5 }} />
                </LineChart>
              </ResponsiveContainer>
            ) : <EmptyState>No commodities match these filters.</EmptyState>}
          </div>
          {selected && (
            <aside className="price-insight">
              <span className="module-eyebrow">SAMPLE MARKET INSIGHT</span>
              <h3>{selected.name}</h3>
              <strong>₹{selected.price}<small>/{selected.unit.slice(2)}</small></strong>
              <span className="market-location"><MapPin size={13} />{selected.location} market</span>
              <StatusBadge tone={selected.price >= selected.previousPrice ? 'Growing' : 'Moderate'}>
                {selected.price >= selected.previousPrice ? '▲' : '▼'} {Math.abs(((selected.price - selected.previousPrice) / selected.previousPrice) * 100).toFixed(1)}% vs previous
              </StatusBadge>
              <p>{selected.price >= selected.previousPrice ? 'This sample price is above the previous reference. Compare other markets before deciding when to sell.' : 'This sample price is below the previous reference. Review current local demand before deciding when to sell.'}</p>
            </aside>
          )}
        </div>
      </Panel>

      <Panel title="Commodity comparison" detail={`${filtered.length} illustrative records`}>
        <div className="module-table-wrap">
          <table className="module-table">
            <thead><tr><th>Commodity</th><th>Category</th><th>Market</th><th>Sample price</th><th>Previous</th><th>Change</th></tr></thead>
            <tbody>{filtered.map((item) => {
              const difference = item.price - item.previousPrice
              return (
                <tr key={item.id} className={selected?.id === item.id ? 'selected-row' : ''}>
                  <td><button className="table-link" onClick={() => setSelectedId(item.id)}>{item.name}</button></td>
                  <td>{item.category}</td><td>{item.location}</td><td>₹{item.price}/{item.unit.slice(2)}</td><td>₹{item.previousPrice}/{item.unit.slice(2)}</td>
                  <td className={difference >= 0 ? 'change-positive' : 'change-negative'}>{difference >= 0 ? '+' : ''}{difference.toFixed(1)} ({difference >= 0 ? '+' : ''}{((difference / item.previousPrice) * 100).toFixed(1)}%)</td>
                </tr>
              )
            })}</tbody>
          </table>
          {!filtered.length && <EmptyState>No commodities match your filters.</EmptyState>}
        </div>
      </Panel>
    </PageFrame>
  )
}

function InfoIcon() {
  return <CircleAlert size={16} />
}

function UrgencyPage({ globalSearch }: { globalSearch: string }) {
  const [alerts, setAlerts] = useSavedDemoState('foodshield-alerts', initialAlerts, isAlertList)
  const [severity, setSeverity] = useState('All severities')
  const [status, setStatus] = useState('All statuses')
  const [region, setRegion] = useState('All regions')
  const query = globalSearch.trim().toLowerCase()
  const filtered = alerts.filter((alert) =>
    (severity === 'All severities' || alert.severity === severity) &&
    (status === 'All statuses' || alert.status === status) &&
    (region === 'All regions' || alert.region.includes(region)) &&
    (!query || `${alert.title} ${alert.region} ${alert.description} ${alert.severity} ${alert.status}`.toLowerCase().includes(query))
  )
  const activeAlerts = alerts.filter((alert) => alert.status !== 'Resolved').length
  const criticalAlerts = alerts.filter((alert) => alert.severity === 'Critical' && alert.status !== 'Resolved').length
  const responseCount = alerts.filter((alert) => alert.status === 'Responding').length
  const updateStatus = (id: string, nextStatus: AlertStatus) => {
    setAlerts((current) => current.map((alert) => alert.id === id ? { ...alert, status: nextStatus } : alert))
  }
  const severityDistribution = (['Critical', 'High', 'Medium', 'Low'] as AlertSeverity[]).map((level) => ({
    severity: level,
    count: alerts.filter((alert) => alert.severity === level).length,
  }))

  return (
    <PageFrame eyebrow="RESPONSE COORDINATION" title="Emergency Food Security Alerts" description="Review sample regional risks, triage alerts, and update response status for emergency coordination." icon={CircleAlert}>
      <div className="sample-data-banner alert-data-banner"><AlertTriangle size={16} /> These are illustrative demo alerts, not live emergency notifications. Verify conditions with local authorities.</div>
      <div className="module-metrics">
        <MetricCard label="Active alerts" value={String(activeAlerts)} detail="Open or being addressed" icon={CircleAlert} tone="red" />
        <MetricCard label="Critical priority" value={String(criticalAlerts)} detail="Requires immediate review" icon={AlertTriangle} tone="orange" />
        <MetricCard label="Teams responding" value={String(responseCount)} detail="Demo status assignments" icon={Activity} tone="blue" />
        <MetricCard label="Regions represented" value={String(new Set(alerts.filter((alert) => alert.status !== 'Resolved').map((alert) => alert.region)).size)} detail="With open sample alerts" icon={MapPin} tone="purple" />
      </div>

      <div className="module-two-column">
        <Panel title="Alert severity profile" detail="Current demo alert counts">
          <div className="severity-chart-layout">
            <div className="severity-pie">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={severityDistribution} dataKey="count" nameKey="severity" innerRadius={45} outerRadius={72} paddingAngle={4}>
                    {severityDistribution.map((entry, index) => <Cell key={entry.severity} fill={['#ff5667', '#ff9e48', '#f5cc55', '#39cc8b'][index]} />)}
                  </Pie>
                  <Tooltip contentStyle={{ background: '#08172d', border: '1px solid #183c65', borderRadius: 10 }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="severity-legend">
              {severityDistribution.map((item) => <div key={item.severity}><StatusBadge tone={item.severity}>{item.severity}</StatusBadge><strong>{item.count}</strong></div>)}
            </div>
          </div>
        </Panel>
        <Panel title="Regional risk overview" detail="Sample security index">
          <div className="risk-region-list">
            {regionSecurity.map((item) => (
              <div key={item.region}><span>{item.region}</span><div className="risk-track"><i style={{ width: `${item.score}%` }} /></div><b>{item.score}/100</b></div>
            ))}
          </div>
        </Panel>
      </div>

      <Panel title="Alert management" detail={`${filtered.length} alerts · status changes save in this browser`}>
        <div className="module-toolbar">
          <FilterSelect label="Severity" value={severity} options={['All severities', 'Critical', 'High', 'Medium', 'Low']} onChange={setSeverity} />
          <FilterSelect label="Response status" value={status} options={['All statuses', 'Open', 'Responding', 'Resolved']} onChange={setStatus} />
          <FilterSelect label="Region" value={region} options={['All regions', ...regions]} onChange={setRegion} />
        </div>
        <div className="alert-list">
          {filtered.map((alert) => (
            <article className={`alert-card severity-${alert.severity.toLowerCase()}`} key={alert.id}>
              <div className="alert-icon"><AlertTriangle size={18} /></div>
              <div className="alert-main">
                <div className="alert-title-row"><h3>{alert.title}</h3><StatusBadge tone={alert.severity}>{alert.severity}</StatusBadge></div>
                <p>{alert.description}</p>
                <div className="alert-meta"><span><MapPin size={13} />{alert.region}</span><time>{alert.date} · {alert.time}</time><span>{alert.response}</span></div>
              </div>
              <label className="alert-status-control"><span>Response</span><select value={alert.status} onChange={(event) => { if (isAlertStatus(event.target.value)) updateStatus(alert.id, event.target.value) }}><option>Open</option><option>Responding</option><option>Resolved</option></select></label>
            </article>
          ))}
          {!filtered.length && <EmptyState>No alerts match these filters.</EmptyState>}
        </div>
      </Panel>

      <Panel title="Response checklist" detail="Illustrative operational reminders">
        <div className="response-checklist">
          <div><CheckCircle2 size={17} /><span>Confirm affected population and food supply needs</span><StatusBadge tone="Open">Assess</StatusBadge></div>
          <div><Warehouse size={17} /><span>Check nearby storage and available stock</span><StatusBadge tone="Responding">Coordinate</StatusBadge></div>
          <div><PackageCheck size={17} /><span>Log distribution and update alert response status</span><StatusBadge tone="Resolved">Track</StatusBadge></div>
        </div>
      </Panel>
      <Panel title="Sample response resources" detail="Verify availability before coordinating">
        <div className="response-resources">
          <div className="resource-group"><h3>Essential food stocks</h3>
            {grainStocks.map((stock) => <div key={stock.grain}><Wheat size={14} /><span>{stock.grain}</span><strong>{stock.stock}</strong></div>)}
          </div>
          <div className="resource-group"><h3>Nearby storage network</h3>
            {warehouses.slice(0, 3).map((facility) => <div key={facility.id}><Warehouse size={14} /><span>{facility.name}</span><strong>{((facility.capacity - facility.occupied) / 1000).toFixed(1)}k t available</strong></div>)}
          </div>
        </div>
      </Panel>
    </PageFrame>
  )
}

function AboutPage() {
  const objectives = [
    { icon: Sprout, title: 'Support resilient farming', text: 'Surface crop, soil, seed, and irrigation insights that help farming teams plan responsibly.' },
    { icon: Warehouse, title: 'Improve food storage', text: 'Make warehouse capacity, cold-chain conditions, and grain availability easier to monitor.' },
    { icon: Recycle, title: 'Reduce avoidable waste', text: 'Track losses and connect surplus food with redistribution networks and community partners.' },
    { icon: BarChart3, title: 'Make markets clearer', text: 'Organize commodity and location comparisons while clearly labeling sample price information.' },
    { icon: ShieldCheck, title: 'Coordinate response', text: 'Provide a shared view of food-security risks and the status of response activities.' },
    { icon: Heart, title: 'Strengthen food security', text: 'Bring people, information, and practical tools together around a sustainable food system.' },
  ]

  return (
    <PageFrame eyebrow="OUR PURPOSE" title="About FoodShield" description="A smart food-security platform concept connecting agricultural insight, storage, market context, waste prevention, and emergency response." icon={Heart}>
      <div className="about-hero">
        <div><span className="module-eyebrow">FEED • PROTECT • SUSTAIN</span><h2>A more connected path<br />from field to family.</h2><p>FoodShield is designed to help teams see the food system more clearly—from planting decisions and storage readiness to redistribution and urgent response.</p></div>
        <div className="about-hero-art"><div className="about-orbit" /><Globe2 size={76} /><Sprout size={31} /></div>
      </div>
      <div className="about-section-heading"><div><span className="module-eyebrow">WHY IT MATTERS</span><h2>Food security needs joined-up action</h2></div></div>
      <div className="about-objectives">
        {objectives.map(({ icon: Icon, title, text }) => (
          <article className="about-feature" key={title}><div><Icon size={19} /></div><h3>{title}</h3><p>{text}</p></article>
        ))}
      </div>
      <div className="module-two-column">
        <Panel title="Project objectives" detail="Product direction">
          <ul className="about-list">
            <li>Give operators clear, dedicated views for each part of the food system.</li>
            <li>Use transparent demo data until verified data sources are connected.</li>
            <li>Support practical coordination without claiming to replace local expertise.</li>
            <li>Make the dashboard usable across desktop, tablet, and mobile screens.</li>
          </ul>
        </Panel>
        <Panel title="Technology and future scope" detail="Current prototype">
          <div className="tech-tags"><span>React</span><span>TypeScript</span><span>Vite</span><span>Recharts</span><span>Lucide</span></div>
          <p className="about-panel-copy">This frontend prototype uses clearly labeled sample records. Future work could connect verified agriculture, warehouse, mandi, weather, and emergency feeds; add secure user roles; and integrate an audited backend.</p>
          <div className="contact-link">Contact channel: not configured for this demo <ChevronRight size={15} /></div>
        </Panel>
      </div>
      <div className="about-disclaimer"><InfoIcon /> FoodShield is a demonstration interface, not an official source for market prices, agronomic instructions, or emergency alerts.</div>
    </PageFrame>
  )
}

export function ModulePage({ active, globalSearch }: ModulePageProps) {
  switch (active) {
    case 'Agriculture': return <AgriculturePage globalSearch={globalSearch} />
    case 'Storage': return <StoragePage globalSearch={globalSearch} />
    case 'Food Waste': return <WastePage globalSearch={globalSearch} />
    case 'Market Prices': return <MarketPage globalSearch={globalSearch} />
    case 'Urgency': return <UrgencyPage globalSearch={globalSearch} />
    case 'About': return <AboutPage />
  }
}
