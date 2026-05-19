import React from 'react';
import { HardHat, ArrowUpRight } from 'lucide-react';

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50">
      <div className="glass border-b border-ink-200/60">
        <nav className="max-w-7xl mx-auto px-6 lg:px-10 py-4 flex items-center justify-between">
          <a href="#" className="flex items-center gap-2.5">
            <span className="relative inline-flex w-9 h-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-indigo-800 shadow-lift">
              <HardHat className="w-5 h-5 text-white" />
              <span className="absolute -bottom-1 -right-1 w-3 h-3 rounded-full bg-teal-500 ring-2 ring-white"></span>
            </span>
            <div className="leading-tight">
              <div className="text-[15px] font-bold tracking-tight">
                Construction<span className="text-indigo-600">ERP</span>
              </div>
              <div className="text-[11px] text-ink-500 -mt-0.5">Build. Track. Deliver.</div>
            </div>
          </a>

          <div className="hidden md:flex items-center gap-8 text-sm text-ink-600">
            <a href="#modules" className="hover:text-ink-900 transition">Modules</a>
            <a href="#features" className="hover:text-ink-900 transition">Features</a>
            <a href="#how" class="hover:text-ink-900 transition">How it works</a>
            <a href="#contact" className="hover:text-ink-900 transition">Contact</a>
          </div>

          <div className="flex items-center gap-2">
            <a href="#contact" className="hidden sm:inline-flex btn-ghost text-sm font-semibold rounded-full px-4 py-2">
              Sign in
            </a>
            <a href="#cta" className="btn-primary text-sm font-semibold rounded-full px-4 py-2 inline-flex items-center gap-2">
              Request Demo
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
