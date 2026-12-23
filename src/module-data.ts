export type NavItem = 'Dashboard' | 'Agriculture' | 'Storage' | 'Food Waste' | 'Market Prices' | 'Urgency' | 'About'

export type HsnProduct = { code: string; name: string; classification: string; unit: string; price: string }

export const hsnProducts: HsnProduct[] = [
  { code: '1006', name: 'Rice', classification: 'Rice, whether or not milled or polished', unit: '1 kg bag', price: '₹42 (illustrative)' },
  { code: '1001', name: 'Wheat', classification: 'Wheat and meslin', unit: '1 kg bag', price: '₹38 (illustrative)' },
  { code: '1005', name: 'Maize', classification: 'Maize (corn)', unit: '1 kg bag', price: '₹24 (illustrative)' },
  { code: '0702', name: 'Tomatoes', classification: 'Tomatoes, fresh or chilled', unit: '1 kg crate', price: '₹28 (illustrative)' },
  { code: '0701', name: 'Potatoes', classification: 'Potatoes, fresh or chilled', unit: '1 kg bag', price: '₹32 (illustrative)' },
  { code: '0803', name: 'Bananas', classification: 'Bananas, including plantains', unit: '1 dozen', price: '₹48 (illustrative)' },
  { code: '5201', name: 'Cotton', classification: 'Cotton, not carded or combed', unit: '1 kg bale', price: '₹68 (illustrative)' },
  { code: '0713', name: 'Pulses', classification: 'Dried leguminous vegetables', unit: '1 kg bag', price: '₹92 (illustrative)' },
]

export type SolutionIconName = 'tractor' | 'warehouse' | 'recycle'
export type DashboardTone = 'green' | 'blue' | 'orange' | 'purple'

export const dashboardStats: { title: string; value: string; trend: string; direction: 'up' | 'down'; tone: DashboardTone; icon: 'leaf' | 'warehouse' | 'recycle' | 'rupee' }[] = [
  { title: 'Total Production', value: '330 MT', trend: '+8%', direction: 'up', tone: 'green', icon: 'leaf' },
  { title: 'Storage Available', value: '78%', trend: '+5%', direction: 'up', tone: 'blue', icon: 'warehouse' },
  { title: 'Food Waste', value: '12%', trend: '-3%', direction: 'down', tone: 'orange', icon: 'recycle' },
  { title: 'Average Food Price', value: '₹42/kg', trend: '-2%', direction: 'down', tone: 'purple', icon: 'rupee' },
]

export const solutionCards: { type: 'green' | 'blue' | 'purple'; icon: SolutionIconName; title: string; description: string; image: string; target: NavItem }[] = [
  { type: 'green', icon: 'tractor', title: 'Increase Agricultural Production', description: 'Use modern farming techniques like drip irrigation and quality seeds.', image: 'https://images.unsplash.com/photo-1627920769541-daa658ed6b59?auto=format&fit=crop&w=900&q=85', target: 'Agriculture' },
  { type: 'blue', icon: 'warehouse', title: 'Improve Storage Facilities', description: 'Build modern warehouses and cold storage.', image: 'https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&w=900&q=85', target: 'Storage' },
  { type: 'purple', icon: 'recycle', title: 'Reduce Food Wastage', description: 'Donate surplus food and minimize waste.', image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=900&q=85', target: 'Food Waste' },
]

export const marketPreview = [
  { name: 'Rice', price: '₹42/kg', trend: '↑ +2%', icon: '🌾', tone: 'green' },
  { name: 'Wheat', price: '₹38/kg', trend: '↓ +1%', icon: '🌾', tone: 'orange' },
  { name: 'Tomato', price: '₹28/kg', trend: '↑ +3%', icon: '🍅', tone: 'red' },
]

export type Crop = {
  id: string
  name: string
  type: string
  season: string
  region: string
  yield: number
  status: string
  water: number
  soilPh: number
  fertility: string
}

export const regions = ['Punjab', 'Haryana', 'Uttar Pradesh', 'Maharashtra', 'Tamil Nadu']

export const crops: Crop[] = [
  { id: 'crop-1', name: 'Wheat', type: 'Cereal', season: 'Rabi', region: 'Punjab', yield: 4.8, status: 'Growing', water: 62, soilPh: 6.8, fertility: 'High' },
  { id: 'crop-2', name: 'Rice', type: 'Cereal', season: 'Kharif', region: 'Haryana', yield: 4.2, status: 'Sowing', water: 88, soilPh: 6.4, fertility: 'Good' },
  { id: 'crop-3', name: 'Maize', type: 'Cereal', season: 'Kharif', region: 'Uttar Pradesh', yield: 3.9, status: 'Growing', water: 54, soilPh: 6.6, fertility: 'Good' },
  { id: 'crop-4', name: 'Cotton', type: 'Cash crop', season: 'Kharif', region: 'Maharashtra', yield: 2.1, status: 'Harvesting', water: 73, soilPh: 7.1, fertility: 'Moderate' },
  { id: 'crop-5', name: 'Groundnut', type: 'Oilseed', season: 'Rabi', region: 'Tamil Nadu', yield: 2.8, status: 'Growing', water: 48, soilPh: 6.9, fertility: 'Good' },
  { id: 'crop-6', name: 'Mustard', type: 'Oilseed', season: 'Rabi', region: 'Haryana', yield: 1.9, status: 'Sowing', water: 42, soilPh: 7.0, fertility: 'High' },
]

export const cropProduction = [
  { month: 'Jan', Wheat: 62, Rice: 20, Maize: 18 },
  { month: 'Feb', Wheat: 68, Rice: 22, Maize: 24 },
  { month: 'Mar', Wheat: 76, Rice: 28, Maize: 30 },
  { month: 'Apr', Wheat: 70, Rice: 36, Maize: 37 },
  { month: 'May', Wheat: 58, Rice: 49, Maize: 45 },
  { month: 'Jun', Wheat: 52, Rice: 63, Maize: 53 },
]

export const soilReadings = [
  { region: 'Punjab', moisture: 68, fertility: 82, ph: 6.8 },
  { region: 'Haryana', moisture: 61, fertility: 76, ph: 6.9 },
  { region: 'Uttar Pradesh', moisture: 73, fertility: 78, ph: 6.6 },
  { region: 'Maharashtra', moisture: 48, fertility: 67, ph: 7.1 },
  { region: 'Tamil Nadu', moisture: 57, fertility: 72, ph: 6.9 },
]

export const seedVarieties = [
  { name: 'HD 3226', crop: 'Wheat', season: 'Rabi', note: 'Drought tolerant · Punjab' },
  { name: 'Pusa Basmati 1509', crop: 'Rice', season: 'Kharif', note: 'Short duration · Haryana' },
  { name: 'HQPM-1', crop: 'Maize', season: 'Kharif', note: 'High protein · Uttar Pradesh' },
]

export type WarehouseRecord = {
  id: string
  name: string
  location: string
  type: string
  capacity: number
  occupied: number
  stock: string
}

export const warehouses: WarehouseRecord[] = [
  { id: 'WH-101', name: 'Greenfield Central', location: 'Ludhiana, Punjab', type: 'Grain warehouse', capacity: 24000, occupied: 18200, stock: 'Wheat, rice' },
  { id: 'WH-204', name: 'Northstar Cold Store', location: 'Karnal, Haryana', type: 'Cold storage', capacity: 12000, occupied: 9300, stock: 'Vegetables, dairy' },
  { id: 'WH-316', name: 'Ganga Grain Hub', location: 'Agra, Uttar Pradesh', type: 'Grain warehouse', capacity: 32000, occupied: 21400, stock: 'Wheat, maize' },
  { id: 'WH-408', name: 'Deccan Fresh Depot', location: 'Nashik, Maharashtra', type: 'Cold storage', capacity: 9500, occupied: 6100, stock: 'Onions, fruit' },
  { id: 'WH-512', name: 'Southern Harvest', location: 'Salem, Tamil Nadu', type: 'Multi-commodity', capacity: 18000, occupied: 14100, stock: 'Rice, pulses' },
]

export const storageTrend = [
  { month: 'Jan', used: 61, available: 39 },
  { month: 'Feb', used: 64, available: 36 },
  { month: 'Mar', used: 67, available: 33 },
  { month: 'Apr', used: 71, available: 29 },
  { month: 'May', used: 69, available: 31 },
  { month: 'Jun', used: 73, available: 27 },
]

export const coldStorageUnits = [
  { name: 'Northstar Cold Store', location: 'Karnal, Haryana', temperature: '-2.1°C', humidity: '82%', status: 'Stable' },
  { name: 'Deccan Fresh Depot', location: 'Nashik, Maharashtra', temperature: '3.8°C', humidity: '78%', status: 'Stable' },
  { name: 'Southern Harvest Chiller', location: 'Salem, Tamil Nadu', temperature: '8.4°C', humidity: '71%', status: 'Check required' },
]

export const storageAlerts = [
  { level: 'High', title: 'Refrigeration check required', detail: 'Southern Harvest Chiller · 8.4°C sample reading' },
  { level: 'Medium', title: 'Capacity nearing review threshold', detail: 'Northstar Cold Store · 77.5% occupied' },
  { level: 'Low', title: 'Expiry rotation review', detail: 'Ganga Grain Hub · inspect oldest listed stock' },
]

export const grainStocks = [
  { grain: 'Rice', stock: '18,420 MT', status: 'Adequate' },
  { grain: 'Wheat', stock: '26,810 MT', status: 'Adequate' },
  { grain: 'Maize', stock: '7,260 MT', status: 'Monitor' },
  { grain: 'Pulses', stock: '4,180 MT', status: 'Monitor' },
]

export type WasteRecord = {
  id: string
  category: string
  quantityKg: number
  location: string
  reason: string
  date: string
}

export const initialWasteRecords: WasteRecord[] = [
  { id: 'W-201', category: 'Vegetables', quantityKg: 185, location: 'Ludhiana, Punjab', reason: 'Cold-chain delay', date: '2026-06-18' },
  { id: 'W-202', category: 'Grains', quantityKg: 92, location: 'Agra, Uttar Pradesh', reason: 'Packaging damage', date: '2026-06-17' },
  { id: 'W-203', category: 'Fruit', quantityKg: 64, location: 'Nashik, Maharashtra', reason: 'Over-ripening', date: '2026-06-16' },
  { id: 'W-204', category: 'Dairy', quantityKg: 38, location: 'Karnal, Haryana', reason: 'Power interruption', date: '2026-06-15' },
]

export const wasteTrend = [
  { month: 'Jan', wasted: 840, saved: 540 },
  { month: 'Feb', wasted: 760, saved: 610 },
  { month: 'Mar', wasted: 720, saved: 680 },
  { month: 'Apr', wasted: 650, saved: 720 },
  { month: 'May', wasted: 590, saved: 790 },
  { month: 'Jun', wasted: 520, saved: 860 },
]

export const distributionCentres = [
  { name: 'Ludhiana Community Kitchen', location: 'Ludhiana, Punjab', capacity: '1.2 MT/day', status: 'Accepting donations' },
  { name: 'Karnal Food Share Hub', location: 'Karnal, Haryana', capacity: '850 kg/day', status: 'Accepting donations' },
  { name: 'Nashik Fresh Network', location: 'Nashik, Maharashtra', capacity: '640 kg/day', status: 'Limited capacity' },
]

export type MarketCommodity = {
  id: string
  name: string
  category: string
  location: string
  price: number
  previousPrice: number
  unit: string
  history: { day: string; daily: number; weekly: number; monthly: number }[]
}

export const commodities: MarketCommodity[] = [
  { id: 'rice', name: 'Rice (Common)', category: 'Grains', location: 'Amritsar', price: 42, previousPrice: 40.8, unit: '₹/kg', history: [{ day: 'Mon', daily: 40, weekly: 38, monthly: 35 }, { day: 'Tue', daily: 41, weekly: 39, monthly: 36 }, { day: 'Wed', daily: 40.5, weekly: 39.5, monthly: 38 }, { day: 'Thu', daily: 42, weekly: 40, monthly: 39 }, { day: 'Fri', daily: 42.5, weekly: 41, monthly: 40 }, { day: 'Sat', daily: 42, weekly: 42, monthly: 42 }] },
  { id: 'wheat', name: 'Wheat', category: 'Grains', location: 'Karnal', price: 38, previousPrice: 38.4, unit: '₹/kg', history: [{ day: 'Mon', daily: 39, weekly: 37, monthly: 35 }, { day: 'Tue', daily: 38.8, weekly: 38, monthly: 36 }, { day: 'Wed', daily: 38.5, weekly: 38.5, monthly: 37 }, { day: 'Thu', daily: 38.2, weekly: 39, monthly: 36 }, { day: 'Fri', daily: 38, weekly: 38.8, monthly: 37 }, { day: 'Sat', daily: 38, weekly: 38, monthly: 38 }] },
  { id: 'maize', name: 'Maize', category: 'Grains', location: 'Agra', price: 24, previousPrice: 23.2, unit: '₹/kg', history: [{ day: 'Mon', daily: 22, weekly: 20, monthly: 19 }, { day: 'Tue', daily: 23, weekly: 21, monthly: 20 }, { day: 'Wed', daily: 22.5, weekly: 22, monthly: 21 }, { day: 'Thu', daily: 23.4, weekly: 23, monthly: 20 }, { day: 'Fri', daily: 24, weekly: 22.5, monthly: 23 }, { day: 'Sat', daily: 24, weekly: 24, monthly: 24 }] },
  { id: 'cotton', name: 'Cotton', category: 'Cash crops', location: 'Nashik', price: 68, previousPrice: 69.5, unit: '₹/kg', history: [{ day: 'Mon', daily: 70, weekly: 71, monthly: 74 }, { day: 'Tue', daily: 69.2, weekly: 70, monthly: 72 }, { day: 'Wed', daily: 68.5, weekly: 69, monthly: 70 }, { day: 'Thu', daily: 69, weekly: 70, monthly: 71 }, { day: 'Fri', daily: 68.2, weekly: 68.5, monthly: 69 }, { day: 'Sat', daily: 68, weekly: 68, monthly: 68 }] },
  { id: 'pulses', name: 'Pigeon Pea', category: 'Pulses', location: 'Salem', price: 92, previousPrice: 90, unit: '₹/kg', history: [{ day: 'Mon', daily: 88, weekly: 84, monthly: 80 }, { day: 'Tue', daily: 89, weekly: 86, monthly: 82 }, { day: 'Wed', daily: 90, weekly: 88, monthly: 85 }, { day: 'Thu', daily: 91, weekly: 87, monthly: 88 }, { day: 'Fri', daily: 91.5, weekly: 90, monthly: 89 }, { day: 'Sat', daily: 92, weekly: 92, monthly: 92 }] },
  { id: 'tomato', name: 'Tomato', category: 'Vegetables', location: 'Nashik', price: 28, previousPrice: 29.5, unit: '₹/kg', history: [{ day: 'Mon', daily: 32, weekly: 36, monthly: 39 }, { day: 'Tue', daily: 30, weekly: 34, monthly: 36 }, { day: 'Wed', daily: 31, weekly: 33, monthly: 35 }, { day: 'Thu', daily: 29.5, weekly: 32, monthly: 33 }, { day: 'Fri', daily: 28, weekly: 30, monthly: 31 }, { day: 'Sat', daily: 28, weekly: 28, monthly: 28 }] },
  { id: 'onion', name: 'Onion', category: 'Vegetables', location: 'Ludhiana', price: 31, previousPrice: 30, unit: '₹/kg', history: [{ day: 'Mon', daily: 28, weekly: 27, monthly: 24 }, { day: 'Tue', daily: 28.5, weekly: 28, monthly: 25 }, { day: 'Wed', daily: 29, weekly: 29, monthly: 27 }, { day: 'Thu', daily: 30, weekly: 29.5, monthly: 28 }, { day: 'Fri', daily: 30.5, weekly: 30, monthly: 30 }, { day: 'Sat', daily: 31, weekly: 31, monthly: 31 }] },
  { id: 'mango', name: 'Mango', category: 'Fruits', location: 'Agra', price: 56, previousPrice: 54, unit: '₹/kg', history: [{ day: 'Mon', daily: 50, weekly: 48, monthly: 45 }, { day: 'Tue', daily: 51, weekly: 49, monthly: 46 }, { day: 'Wed', daily: 52, weekly: 50, monthly: 48 }, { day: 'Thu', daily: 53, weekly: 52, monthly: 50 }, { day: 'Fri', daily: 55, weekly: 54, monthly: 53 }, { day: 'Sat', daily: 56, weekly: 56, monthly: 56 }] },
]

export type AlertStatus = 'Open' | 'Responding' | 'Resolved'
export type AlertSeverity = 'Critical' | 'High' | 'Medium' | 'Low'

export type FoodAlert = {
  id: string
  title: string
  region: string
  severity: AlertSeverity
  date: string
  time: string
  description: string
  status: AlertStatus
  response: string
}

export const initialAlerts: FoodAlert[] = [
  { id: 'A-901', title: 'Flood risk to stored grain', region: 'Ludhiana, Punjab', severity: 'Critical', date: '2026-06-23', time: '08:15', description: 'Heavy rainfall may affect low-lying grain stores. Inspect drainage and move exposed stock.', status: 'Open', response: '3 storage sites flagged' },
  { id: 'A-902', title: 'Cold-chain temperature variance', region: 'Salem, Tamil Nadu', severity: 'High', date: '2026-06-23', time: '07:40', description: 'A chiller is outside its preferred range. Verify refrigeration and inspect perishable stock.', status: 'Responding', response: 'Local team assigned' },
  { id: 'A-903', title: 'Dry spell monitoring', region: 'Nashik, Maharashtra', severity: 'Medium', date: '2026-06-22', time: '16:20', description: 'Below-average rainfall could affect early-season crop moisture. Review irrigation plans.', status: 'Open', response: 'Water plan review requested' },
  { id: 'A-904', title: 'Local grain supply watch', region: 'Agra, Uttar Pradesh', severity: 'Low', date: '2026-06-22', time: '11:05', description: 'Regional demand is rising. Track grain availability and coordinate with distribution centres.', status: 'Resolved', response: 'Supply check completed' },
]

export const regionSecurity = [
  { region: 'Punjab', score: 88, production: 92, storage: 84 },
  { region: 'Haryana', score: 82, production: 85, storage: 79 },
  { region: 'Uttar Pradesh', score: 74, production: 78, storage: 70 },
  { region: 'Maharashtra', score: 69, production: 67, storage: 72 },
  { region: 'Tamil Nadu', score: 77, production: 75, storage: 80 },
]

export const recentActivities = [
  { time: '08:15 AM', label: 'Flood risk alert flagged', detail: 'Ludhiana · storage monitoring', tone: 'red' },
  { time: '07:40 AM', label: 'Cold-chain variance detected', detail: 'Salem · response assigned', tone: 'orange' },
  { time: 'Yesterday', label: 'Surplus produce redistributed', detail: 'Nashik · 640 kg vegetables', tone: 'green' },
]

export const foodBalance = [
  { month: 'Jan', demand: 200, supply: 160 },
  { month: 'Feb', demand: 220, supply: 230 },
  { month: 'Mar', demand: 240, supply: 280 },
  { month: 'Apr', demand: 250, supply: 310 },
  { month: 'May', demand: 260, supply: 320 },
  { month: 'Jun', demand: 290, supply: 350 },
]
