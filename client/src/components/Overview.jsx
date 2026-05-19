import React from 'react';
import { Sparkles, ArrowRight, Activity, TrendingDown, Users, Layers } from 'lucide-react';

export default function Overview() {
  return (
    <section className="relative py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <div className="lg:col-span-5 reveal">
            <div className="chip">
              <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
              <span>Why Construction ERP</span>
            </div>
            <h2 className="mt-5 text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.05]">
              Every part of your build, <span className="accent-underline">connected.</span>
            </h2>
            <p className="mt-5 text-ink-600 text-lg leading-relaxed">
              Construction ERP brings projects, people, materials and money into one system — so site engineers, project managers and finance teams work from the same source of truth.
            </p>
            <a href="#modules" className="mt-6 inline-flex items-center gap-2 text-indigo-700 font-semibold text-sm hover:gap-3 transition-all">
              Explore modules <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-4">
            {/* Benefit 1 */}
            <div className="reveal rounded-2xl bg-white border border-ink-200/70 p-6 shadow-soft hover:shadow-card transition">
              <div className="w-11 h-11 rounded-xl bg-indigo-600/10 text-indigo-700 flex items-center justify-center">
                <Activity className="w-5 h-5" />
              </div>
              <h3 class="mt-4 text-lg font-bold tracking-tight">Real-time tracking</h3>
              <p class="mt-1 text-sm text-ink-600 leading-relaxed">Live progress, attendance and stock — straight from the site to your desk.</p>
            </div>

            {/* Benefit 2 */}
            <div className="reveal rounded-2xl bg-white border border-ink-200/70 p-6 shadow-soft hover:shadow-card transition">
              <div className="w-11 h-11 rounded-xl bg-teal-600/10 text-teal-700 flex items-center justify-center">
                <TrendingDown className="w-5 h-5" />
              </div>
              <h3 class="mt-4 text-lg font-bold tracking-tight">Cost control</h3>
              <p class="mt-1 text-sm text-ink-600 leading-relaxed">Catch budget drift early with live variance, smart approvals, and clean audit trails.</p>
            </div>

            {/* Benefit 3 */}
            <div className="reveal rounded-2xl bg-white border border-ink-200/70 p-6 shadow-soft hover:shadow-card transition">
              <div className="w-11 h-11 rounded-xl bg-amber-600/10 text-amber-700 flex items-center justify-center">
                <Users className="w-5 h-5" />
              </div>
              <h3 class="mt-4 text-lg font-bold tracking-tight">Workforce management</h3>
              <p class="mt-1 text-sm text-ink-600 leading-relaxed">Roster, attendance and payroll for thousands of workers, across many sites.</p>
            </div>

            {/* Benefit 4 */}
            <div className="reveal rounded-2xl bg-white border border-ink-200/70 p-6 shadow-soft hover:shadow-card transition">
              <div className="w-11 h-11 rounded-xl bg-rose-600/10 text-rose-700 flex items-center justify-center">
                <Layers className="w-5 h-5" />
              </div>
              <h3 class="mt-4 text-lg font-bold tracking-tight">Centralized operations</h3>
              <p class="mt-1 text-sm text-ink-600 leading-relaxed">One platform replacing spreadsheets, WhatsApp groups, and disconnected tools.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
