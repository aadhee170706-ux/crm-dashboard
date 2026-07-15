export interface Customer {
  id: string;
  name: string;
  email: string;
  company: string;
  status: 'Active' | 'Inactive' | 'Lead';
  plan: 'Starter' | 'Pro' | 'Enterprise';
  spend: number;
  joined: string;
  avatarColor: string;
}

export interface Order {
  id: string;
  customerName: string;
  date: string;
  status: 'Pending' | 'Processing' | 'Shipped' | 'Delivered' | 'Cancelled';
  amount: number;
  items: number;
}

export interface ActivityItem {
  id: string;
  type: 'order' | 'customer' | 'payment' | 'support';
  message: string;
  time: string;
}

export interface KPI {
  label: string;
  value: string;
  delta: number;
  trend: 'up' | 'down';
}

export interface User {
  name: string;
  email: string;
  role: string;
  company: string;
  avatarColor: string;
}
