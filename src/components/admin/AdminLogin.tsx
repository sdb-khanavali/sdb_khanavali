import React, { useState } from 'react';
import { Lock, Mail, Eye, EyeOff, ArrowLeft, ShieldCheck } from 'lucide-react';
import { ADMIN_EMAIL, isSupabaseConfigured } from '../../lib/supabase';
import { signInAdmin } from '../../data/siteStore';

interface AdminLoginProps {
  onSuccess: () => void;
  onExit: () => void;
}

export const AdminLogin: React.FC<AdminLoginProps> = ({ onSuccess, onExit }) => {
  const [email, setEmail] = useState(ADMIN_EMAIL);
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    const res = await signInAdmin(email, password);
    setLoading(false);
    if (res.ok) {
      onSuccess();
    } else {
      setError(res.error || 'Invalid credentials');
    }
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-cream-100 px-4 py-10 text-ink-900">
      <div className="w-full max-w-md rounded-3xl border border-ink-900/10 bg-white p-7 shadow-xl sm:p-8">
        <div className="flex flex-col items-center text-center">
          <img
            src="/images/logo.jpg?v=3"
            alt="SDB Khanavali"
            className="h-16 w-16 rounded-full border-2 border-ghee-500/60 object-cover shadow-sm"
          />
          <span className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-leaf-100 px-3 py-1 text-[11px] font-bold text-leaf-800">
            <ShieldCheck className="h-3.5 w-3.5" />
            Owner Portal • Restricted Access
          </span>
          <h1 className="mt-2 font-serif text-2xl font-bold text-ink-900">
            SDB Khanavali Admin
          </h1>
          <p className="mt-1 text-xs text-ink-500">
            {isSupabaseConfigured
              ? 'Connected to Supabase Cloud Auth'
              : 'Local Mode (Add .env for Supabase Cloud Sync)'}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-ink-700">
              Admin Email
            </label>
            <div className="relative">
              <Mail className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-500" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-xl border border-ink-900/15 bg-cream-50 py-2.5 pl-10 pr-4 text-sm font-medium focus:border-leaf-800 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-ink-700">
              Password
            </label>
            <div className="relative">
              <Lock className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-500" />
              <input
                type={showPass ? 'text' : 'password'}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter strong admin password"
                className="w-full rounded-xl border border-ink-900/15 bg-cream-50 py-2.5 pl-10 pr-10 text-sm focus:border-leaf-800 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setShowPass((v) => !v)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-500 hover:text-ink-900"
              >
                {showPass ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>

          {error && (
            <div className="rounded-xl border border-maroon-600/30 bg-maroon-600/10 p-3 text-xs font-semibold text-maroon-600">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-full bg-leaf-800 py-3 text-xs font-bold uppercase tracking-wider text-white shadow-md transition hover:bg-leaf-700 disabled:opacity-60"
          >
            {loading ? 'Signing In...' : 'Sign In to Owner Panel'}
          </button>
        </form>

        <button
          onClick={onExit}
          className="mt-5 flex w-full items-center justify-center gap-1.5 text-xs font-semibold text-ink-500 hover:text-ink-900"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Public Website
        </button>
      </div>
    </div>
  );
};
