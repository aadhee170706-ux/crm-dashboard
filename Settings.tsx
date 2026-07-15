import { useState } from 'react';
import { Sun, Moon, Check } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';

interface FormState {
  name: string;
  email: string;
  role: string;
  company: string;
}

interface Errors {
  name?: string;
  email?: string;
}

export default function Settings() {
  const { user } = useAuth();
  const { theme, toggleTheme } = useTheme();

  const initial: FormState = {
    name: user?.name ?? '',
    email: user?.email ?? '',
    role: user?.role ?? '',
    company: user?.company ?? '',
  };

  const [form, setForm] = useState<FormState>(initial);
  const [errors, setErrors] = useState<Errors>({});
  const [saved, setSaved] = useState(false);

  const update = (key: keyof FormState, value: string) => {
    setForm((f) => ({ ...f, [key]: value }));
    setSaved(false);
  };

  const validate = () => {
    const next: Errors = {};
    if (!form.name.trim()) next.name = 'Name is required';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = 'Enter a valid email';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSave = () => {
    if (!validate()) return;
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleReset = () => {
    setForm(initial);
    setErrors({});
    setSaved(false);
  };

  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h2 className="text-xl font-semibold text-slate-900 dark:text-white">Settings</h2>
        <p className="text-sm text-slate-500 mt-0.5">Manage your profile and application preferences.</p>
      </div>

      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6">
        <h3 className="text-sm font-semibold text-slate-800 dark:text-slate-200 mb-4">Profile</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Full Name</label>
            <input
              value={form.name}
              onChange={(e) => update('name', e.target.value)}
              className={`w-full px-3.5 py-2.5 rounded-lg border bg-slate-50 dark:bg-slate-800 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/40 ${errors.name ? 'border-rose-400' : 'border-slate-200 dark:border-slate-700'}`}
            />
            {errors.name && <p className="text-xs text-rose-500 mt-1">{errors.name}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Email</label>
            <input
              value={form.email}
              onChange={(e) => update('email', e.target.value)}
              className={`w-full px-3.5 py-2.5 rounded-lg border bg-slate-50 dark:bg-slate-800 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/40 ${errors.email ? 'border-rose-400' : 'border-slate-200 dark:border-slate-700'}`}
            />
            {errors.email && <p className="text-xs text-rose-500 mt-1">{errors.email}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Role</label>
            <input
              value={form.role}
              onChange={(e) => update('role', e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/40"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Company</label>
            <input
              value={form.company}
              onChange={(e) => update('company', e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/40"
            />
          </div>
        </div>

        <div className="flex items-center gap-3 mt-6">
          <button
            onClick={handleSave}
            className="flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium transition-colors"
          >
            {saved && <Check size={15} />}
            {saved ? 'Saved' : 'Save changes'}
          </button>
          <button
            onClick={handleReset}
            className="px-4 py-2.5 rounded-lg border border-slate-200 dark:border-slate-700 text-sm text-slate-600 dark:text-slate-300"
          >
            Reset
          </button>
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6">
        <h3 className="text-sm font-semibold text-slate-800 dark:text-slate-200 mb-4">Appearance</h3>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-slate-700 dark:text-slate-300">Theme</p>
            <p className="text-xs text-slate-400 mt-0.5">Switch between light and dark mode.</p>
          </div>
          <div className="flex items-center bg-slate-100 dark:bg-slate-800 rounded-full p-1">
            <button
              onClick={() => theme !== 'light' && toggleTheme()}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${theme === 'light' ? 'bg-white shadow text-slate-800' : 'text-slate-400'}`}
            >
              <Sun size={13} /> Light
            </button>
            <button
              onClick={() => theme !== 'dark' && toggleTheme()}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${theme === 'dark' ? 'bg-slate-700 shadow text-white' : 'text-slate-400'}`}
            >
              <Moon size={13} /> Dark
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
