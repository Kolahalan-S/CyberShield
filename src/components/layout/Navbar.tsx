import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, Shield, X, Flame } from 'lucide-react';
import { useCyberShield } from '../../context/CyberShieldContext';

const NAV_ITEMS = [
  { to: '/', label: 'Home' },
  { to: '/learn', label: 'Learn' },
  { to: '/phishing', label: 'Phishing Simulator' },
  { to: '/scam-challenge', label: 'Scam Challenge' },
  { to: '/password', label: 'Password Security' },
  { to: '/digital-footprint', label: 'Digital Footprint' },
  { to: '/cyberbullying', label: 'Cyberbullying' },
  { to: '/privacy-assessment', label: 'Privacy Assessment' },
  { to: '/dashboard', label: 'My Dashboard' },
];

export const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { progress } = useCyberShield();

  return (
    <header className="sticky top-0 z-50 border-b border-slate-800/80 bg-[#0B1220]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
        <Link to="/" className="flex items-center gap-2.5 shrink-0">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#3B82F6] to-[#22D3EE] text-white shadow-md shadow-[#3B82F6]/25">
            <Shield className="h-5 w-5" />
          </div>
          <div>
            <span className="font-heading text-lg font-bold tracking-tight text-[#F8FAFC]">
              Cyber<span className="text-[#22D3EE]">Shield</span>
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden xl:flex items-center gap-1" aria-label="Primary Navigation">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap ${
                  isActive
                    ? 'bg-[#3B82F6]/15 text-[#22D3EE] border border-[#3B82F6]/30'
                    : 'text-[#94A3B8] hover:text-[#F8FAFC] hover:bg-slate-800/60'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            to="/dashboard"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-[#111C30] border border-slate-700/80 px-3 py-1 text-xs font-medium text-[#F8FAFC] hover:border-[#3B82F6]/50 transition-colors"
            title="Your Learning Points & Streak"
          >
            <Flame className="h-3.5 w-3.5 text-[#F59E0B]" />
            <span>{progress.points} pts</span>
          </Link>

          <Link
            to="/learn"
            className="hidden md:inline-flex items-center justify-center rounded-xl bg-[#3B82F6] hover:bg-[#2563EB] px-3.5 py-2 text-xs font-semibold text-white shadow-md shadow-[#3B82F6]/20 transition-colors"
          >
            Start Learning
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="xl:hidden inline-flex items-center justify-center rounded-lg p-2 text-[#94A3B8] hover:bg-slate-800 hover:text-[#F8FAFC]"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile / Tablet Drawer */}
      {mobileOpen && (
        <div className="xl:hidden border-t border-slate-800 bg-[#0B1220] px-4 py-4">
          <nav className="grid grid-cols-1 sm:grid-cols-2 gap-1.5" aria-label="Mobile Navigation">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#3B82F6]/15 text-[#22D3EE] border border-[#3B82F6]/30'
                      : 'text-[#94A3B8] hover:text-[#F8FAFC] hover:bg-slate-800/60'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
          <div className="mt-4 pt-3 border-t border-slate-800 flex items-center justify-between">
            <span className="text-xs text-[#94A3B8]">
              Points: <strong className="text-[#F8FAFC]">{progress.points}</strong>
            </span>
            <Link
              to="/learn"
              onClick={() => setMobileOpen(false)}
              className="rounded-xl bg-[#3B82F6] px-4 py-2 text-xs font-semibold text-white"
            >
              Start Learning
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};
