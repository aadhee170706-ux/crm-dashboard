import type { Customer, Order, ActivityItem, KPI } from '../types';

const firstNames = ['Ava', 'Liam', 'Noah', 'Emma', 'Oliver', 'Sophia', 'Elijah', 'Mia', 'Lucas', 'Amelia', 'Mason', 'Harper', 'Ethan', 'Evelyn', 'Logan', 'Abigail', 'James', 'Ella', 'Benjamin', 'Scarlett'];
const lastNames = ['Carter', 'Reed', 'Bennett', 'Foster', 'Hayes', 'Coleman', 'Bishop', 'Mercer', 'Wallace', 'Sinclair', 'Pierce', 'Whitfield', 'Donovan', 'Larkin', 'Osborne'];
const companies = ['Nimbus Cloud', 'Vertex Labs', 'Pinnacle Systems', 'Bright Path', 'Orbital Works', 'Cobalt Digital', 'Stratus Group', 'Ironclad Tech', 'Northwind Co', 'Zenith Retail', 'Beacon Analytics', 'Lattice Software'];
const colors = ['bg-indigo-500', 'bg-emerald-500', 'bg-amber-500', 'bg-rose-500', 'bg-sky-500', 'bg-violet-500', 'bg-teal-500', 'bg-orange-500'];

function seededRandom(seed: number) {
  let value = seed;
  return () => {
    value = (value * 9301 + 49297) % 233280;
    return value / 233280;
  };
}

const rand = seededRandom(42);

function pick<T>(arr: T[]): T {
  return arr[Math.floor(rand() * arr.length)];
}

export function generateCustomers(count = 48): Customer[] {
  const statuses: Customer['status'][] = ['Active', 'Inactive', 'Lead'];
  const plans: Customer['plan'][] = ['Starter', 'Pro', 'Enterprise'];
  return Array.from({ length: count }, (_, i) => {
    const first = pick(firstNames);
    const last = pick(lastNames);
    const joinedDate = new Date(2024, Math.floor(rand() * 24) % 12, Math.floor(rand() * 27) + 1);
    return {
      id: `CUST-${1000 + i}`,
      name: `${first} ${last}`,
      email: `${first.toLowerCase()}.${last.toLowerCase()}@${pick(companies).toLowerCase().replace(/\s/g, '')}.com`,
      company: pick(companies),
      status: pick(statuses),
      plan: pick(plans),
      spend: Math.floor(rand() * 48000) + 500,
      joined: joinedDate.toISOString().slice(0, 10),
      avatarColor: pick(colors),
    };
  });
}

export function generateOrders(count = 60): Order[] {
  const statuses: Order['status'][] = ['Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled'];
  return Array.from({ length: count }, (_, i) => {
    const date = new Date(2026, Math.floor(rand() * 7), Math.floor(rand() * 27) + 1);
    return {
      id: `ORD-${5000 + i}`,
      customerName: `${pick(firstNames)} ${pick(lastNames)}`,
      date: date.toISOString().slice(0, 10),
      status: pick(statuses),
      amount: Math.floor(rand() * 3200) + 40,
      items: Math.floor(rand() * 6) + 1,
    };
  }).sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function generateActivity(): ActivityItem[] {
  const templates = [
    { type: 'order' as const, message: 'placed a new order worth $1,240' },
    { type: 'customer' as const, message: 'upgraded to the Pro plan' },
    { type: 'payment' as const, message: 'payment received for invoice #4471' },
    { type: 'support' as const, message: 'opened a support ticket' },
    { type: 'customer' as const, message: 'joined as a new lead' },
    { type: 'order' as const, message: 'order #5032 was marked as delivered' },
  ];
  return templates.map((t, i) => ({
    id: `act-${i}`,
    type: t.type,
    message: `${pick(firstNames)} ${pick(lastNames)} ${t.message}`,
    time: `${(i + 1) * 12}m ago`,
  }));
}

export const kpis: KPI[] = [
  { label: 'Total Revenue', value: '$284,920', delta: 12.4, trend: 'up' },
  { label: 'Active Customers', value: '1,284', delta: 4.1, trend: 'up' },
  { label: 'New Customers', value: '96', delta: -2.3, trend: 'down' },
  { label: 'Avg. Order Value', value: '$412', delta: 6.8, trend: 'up' },
];

export const revenueTrend = [
  { month: 'Jan', revenue: 18400, orders: 210 },
  { month: 'Feb', revenue: 21200, orders: 240 },
  { month: 'Mar', revenue: 19800, orders: 225 },
  { month: 'Apr', revenue: 24600, orders: 268 },
  { month: 'May', revenue: 27100, orders: 290 },
  { month: 'Jun', revenue: 25300, orders: 275 },
  { month: 'Jul', revenue: 31200, orders: 318 },
];

export const planDistribution = [
  { name: 'Starter', value: 420 },
  { name: 'Pro', value: 640 },
  { name: 'Enterprise', value: 224 },
];
