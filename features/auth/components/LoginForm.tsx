'use client';

import React, { useState } from 'react';
import { useAuth } from '../hooks/useAuth';

export const LoginForm: React.FC = () => {
  const { login, submitting, error } = useAuth();
  const [credentials, setCredentials] = useState({
    email: '',
    password: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Fixed setFormData vs setCredentials typescript issue
  const setFormData = setCredentials;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!credentials.email || !credentials.password) return;
    login(credentials);
  };

  return (
    <div className="bg-[#121216] border border-[#22222a] p-8 rounded-2xl w-full max-w-md shadow-2xl space-y-6">
      <div className="text-center space-y-2">
        <h2 className="text-2xl md:text-3xl font-extrabold text-white">RAZINCRAFT</h2>
        <p className="text-gray-400 text-xs tracking-wider uppercase font-semibold">এডমিন প্যানেল লগইন</p>
      </div>

      {error && (
        <div className="bg-red-500/10 border border-red-500/30 text-red-500 px-4 py-2.5 rounded-lg text-xs text-center font-bold">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="flex flex-col space-y-1.5">
          <label className="text-gray-400 text-xs font-semibold">ইমেইল অ্যাড্রেস</label>
          <input
            type="email"
            name="email"
            required
            value={credentials.email}
            onChange={handleChange}
            placeholder="admin@razincraft.com"
            className="bg-[#08080a] border border-[#22222a] focus:border-[#ff003c] text-white px-4 py-2.5 rounded-lg outline-none text-sm transition-colors"
          />
        </div>

        <div className="flex flex-col space-y-1.5">
          <label className="text-gray-400 text-xs font-semibold">পাসওয়ার্ড</label>
          <input
            type="password"
            name="password"
            required
            value={credentials.password}
            onChange={handleChange}
            placeholder="••••••••"
            className="bg-[#08080a] border border-[#22222a] focus:border-[#ff003c] text-white px-4 py-2.5 rounded-lg outline-none text-sm transition-colors"
          />
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="w-full bg-[#ff003c] hover:bg-[#cc0030] text-white py-3 rounded-lg font-bold text-sm tracking-wider uppercase transition-all duration-300 disabled:opacity-50 shadow-[0_0_15px_rgba(255,0,60,0.2)] hover:shadow-[0_0_25px_rgba(255,0,60,0.5)]"
        >
          {submitting ? 'ভেরিফাই করা হচ্ছে...' : 'লগইন করুন'}
        </button>
      </form>
    </div>
  );
};
export default LoginForm;
