import React from 'react';
import {
  LayoutGrid,
  LayoutDashboard,
  ArrowUpRight,
  Briefcase,
  HardHat,
  Package,
  Banknote,
  Truck,
  BarChart3,
  Bell,
  Settings2,
  ShieldCheck,
  Puzzle,
  Smartphone,
} from 'lucide-react';

export default function ModulesGrid() {
  return (
    <section id="modules" className="relative py-20 lg:py-28 bg-ink-50/60 border-y border-ink-200/60">
      <div className="absolute inset-0 bg-grid-soft opacity-50 mask-fade pointer-events-none"></div>
      <div className="relative max-w-7xl mx-auto px-6 lg:px-10">
        <div className="max-w-3xl reveal">
          <div className="chip">
            <LayoutGrid className="w-3.5 h-3.5 text-indigo-600" />
            <span>10 powerful modules</span>
          </div>
          <h2 className="mt-5 text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.05]">
            A full <span className="font-serif italic font-normal text-indigo-700">construction stack</span>, out of the box.
          </h2>
          <p className="mt-5 text-ink-600 text-lg max-w-2xl">
            From site attendance to financial reports — every module is purpose-built for the way construction actually works.
          </p>
        </div>

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {/* 1 Dashboard */}
          <a href="#" className="module-card p-6 reveal">
            <div className="flex items-center justify-between">
              <div className="w-11 h-11 rounded-xl bg-indigo-600/10 text-indigo-700 flex items-center justify-center">
                <LayoutDashboard className="w-5 h-5" />
              </div>
              <ArrowUpRight className="w-4 h-4 module-arrow text-ink-500" />
            </div>
            <h3 className="mt-5 text-lg font-bold tracking-tight">Dashboard</h3>
            <p className="mt-1 text-sm text-ink-600 leading-relaxed">Real-time KPIs, alerts, and quick actions across every project.</p>
            <div className="mt-4 flex flex-wrap gap-1.5">
              <span className="text-[10px] font-mono text-ink-500 bg-ink-100 rounded-md px-1.5 py-0.5">KPIs</span>
              <span className="text-[10px] font-mono text-ink-500 bg-ink-100 rounded-md px-1.5 py-0.5">Alerts</span>
            </div>
          </a>

          {/* 2 Projects */}
          <a href="#" className="module-card p-6 reveal">
            <div className="flex items-center justify-between">
              <div className="w-11 h-11 rounded-xl bg-teal-600/10 text-teal-700 flex items-center justify-center">
                <Briefcase className="w-5 h-5" />
              </div>
              <ArrowUpRight className="w-4 h-4 module-arrow text-ink-500" />
            </div>
            <h3 className="mt-5 text-lg font-bold tracking-tight">Projects</h3>
            <p className="mt-1 text-sm text-ink-600 leading-relaxed">Timelines, milestones, status tracking — manage every project end to end.</p>
            <div className="mt-4 flex flex-wrap gap-1.5">
              <span className="text-[10px] font-mono text-ink-500 bg-ink-100 rounded-md px-1.5 py-0.5">Gantt</span>
              <span className="text-[10px] font-mono text-ink-500 bg-ink-100 rounded-md px-1.5 py-0.5">Milestones</span>
            </div>
          </a>

          {/* 3 Labour */}
          <a href="#" className="module-card p-6 reveal">
            <div className="flex items-center justify-between">
              <div className="w-11 h-11 rounded-xl bg-amber-600/10 text-amber-700 flex items-center justify-center">
                <HardHat className="w-5 h-5" />
              </div>
              <ArrowUpRight className="w-4 h-4 module-arrow text-ink-500" />
            </div>
            <h3 className="mt-5 text-lg font-bold tracking-tight">Labour Management</h3>
            <p className="mt-1 text-sm text-ink-600 leading-relaxed">Worker database, attendance, payroll — all in one secure place.</p>
            <div className="mt-4 flex flex-wrap gap-1.5">
              <span className="text-[10px] font-mono text-ink-500 bg-ink-100 rounded-md px-1.5 py-0.5">Attendance</span>
              <span className="text-[10px] font-mono text-ink-500 bg-ink-100 rounded-md px-1.5 py-0.5">Payroll</span>
            </div>
          </a>

          {/* 4 Materials */}
          <a href="#" className="module-card p-6 reveal">
            <div className="flex items-center justify-between">
              <div className="w-11 h-11 rounded-xl bg-rose-600/10 text-rose-700 flex items-center justify-center">
                <Package className="w-5 h-5" />
              </div>
              <ArrowUpRight className="w-4 h-4 module-arrow text-ink-500" />
            </div>
            <h3 className="mt-5 text-lg font-bold tracking-tight">Materials</h3>
            <p className="mt-1 text-sm text-ink-600 leading-relaxed">Inventory tracking, purchase orders and stock alerts across every site.</p>
            <div className="mt-4 flex flex-wrap gap-1.5">
              <span className="text-[10px] font-mono text-ink-500 bg-ink-100 rounded-md px-1.5 py-0.5">Inventory</span>
              <span className="text-[10px] font-mono text-ink-500 bg-ink-100 rounded-md px-1.5 py-0.5">POs</span>
            </div>
          </a>

          {/* 5 Finance */}
          <a href="#" className="module-card p-6 reveal">
            <div className="flex items-center justify-between">
              <div className="w-11 h-11 rounded-xl bg-emerald-600/10 text-emerald-700 flex items-center justify-center">
                <Banknote className="w-5 h-5" />
              </div>
              <ArrowUpRight className="w-4 h-4 module-arrow text-ink-500" />
            </div>
            <h3 className="mt-5 text-lg font-bold tracking-tight">Finance</h3>
            <p className="mt-1 text-sm text-ink-600 leading-relaxed">Budgeting, expenses, invoices and reports — full financial visibility.</p>
            <div className="mt-4 flex flex-wrap gap-1.5">
              <span className="text-[10px] font-mono text-ink-500 bg-ink-100 rounded-md px-1.5 py-0.5">Budgets</span>
              <span className="text-[10px] font-mono text-ink-500 bg-ink-100 rounded-md px-1.5 py-0.5">Invoices</span>
            </div>
          </a>

          {/* 6 Equipment */}
          <a href="#" className="module-card p-6 reveal">
            <div className="flex items-center justify-between">
              <div className="w-11 h-11 rounded-xl bg-sky-600/10 text-sky-700 flex items-center justify-center">
                <Truck className="w-5 h-5" />
              </div>
              <ArrowUpRight className="w-4 h-4 module-arrow text-ink-500" />
            </div>
            <h3 className="mt-5 text-lg font-bold tracking-tight">Equipment</h3>
            <p className="mt-1 text-sm text-ink-600 leading-relaxed">Asset tracking, maintenance schedules and utilisation across the fleet.</p>
            <div className="mt-4 flex flex-wrap gap-1.5">
              <span className="text-[10px] font-mono text-ink-500 bg-ink-100 rounded-md px-1.5 py-0.5">Assets</span>
              <span className="text-[10px] font-mono text-ink-500 bg-ink-100 rounded-md px-1.5 py-0.5">Maintenance</span>
            </div>
          </a>

          {/* 7 Reports */}
          <a href="#" className="module-card p-6 reveal">
            <div className="flex items-center justify-between">
              <div className="w-11 h-11 rounded-xl bg-violet-600/10 text-violet-700 flex items-center justify-center">
                <BarChart3 className="w-5 h-5" />
              </div>
              <ArrowUpRight className="w-4 h-4 module-arrow text-ink-500" />
            </div>
            <h3 className="mt-5 text-lg font-bold tracking-tight">Reports</h3>
            <p className="mt-1 text-sm text-ink-600 leading-relaxed">Analytics, downloadable reports and custom performance metrics.</p>
            <div className="mt-4 flex flex-wrap gap-1.5">
              <span className="text-[10px] font-mono text-ink-500 bg-ink-100 rounded-md px-1.5 py-0.5">Analytics</span>
              <span className="text-[10px] font-mono text-ink-500 bg-ink-100 rounded-md px-1.5 py-0.5">Export</span>
            </div>
          </a>

          {/* 8 Notifications */}
          <a href="#" className="module-card p-6 reveal">
            <div className="flex items-center justify-between">
              <div className="w-11 h-11 rounded-xl bg-orange-600/10 text-orange-700 flex items-center justify-center">
                <Bell className="w-5 h-5" />
              </div>
              <ArrowUpRight className="w-4 h-4 module-arrow text-ink-500" />
            </div>
            <h3 className="mt-5 text-lg font-bold tracking-tight">Notifications</h3>
            <p className="mt-1 text-sm text-ink-600 leading-relaxed">Smart alerts for delays, approvals and low stock — never miss the critical signal.</p>
            <div className="mt-4 flex flex-wrap gap-1.5">
              <span className="text-[10px] font-mono text-ink-500 bg-ink-100 rounded-md px-1.5 py-0.5">Alerts</span>
              <span className="text-[10px] font-mono text-ink-500 bg-ink-100 rounded-md px-1.5 py-0.5">Approvals</span>
            </div>
          </a>

          {/* 9 Settings */}
          <a href="#" className="module-card p-6 reveal">
            <div className="flex items-center justify-between">
              <div className="w-11 h-11 rounded-xl bg-slate-600/10 text-slate-700 flex items-center justify-center">
                <Settings2 className="w-5 h-5" />
              </div>
              <ArrowUpRight className="w-4 h-4 module-arrow text-ink-500" />
            </div>
            <h3 className="mt-5 text-lg font-bold tracking-tight">Settings</h3>
            <p className="mt-1 text-sm text-ink-600 leading-relaxed">User roles, permissions and system configuration tailored to your org.</p>
            <div className="mt-4 flex flex-wrap gap-1.5">
              <span className="text-[10px] font-mono text-ink-500 bg-ink-100 rounded-md px-1.5 py-0.5">Roles</span>
              <span className="text-[10px] font-mono text-ink-500 bg-ink-100 rounded-md px-1.5 py-0.5">Config</span>
            </div>
          </a>

          {/* 10 Authentication */}
          <a href="#" className="module-card p-6 reveal">
            <div className="flex items-center justify-between">
              <div className="w-11 h-11 rounded-xl bg-cyan-600/10 text-cyan-700 flex items-center justify-center">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <ArrowUpRight className="w-4 h-4 module-arrow text-ink-500" />
            </div>
            <h3 className="mt-5 text-lg font-bold tracking-tight">Authentication</h3>
            <p className="mt-1 text-sm text-ink-600 leading-relaxed">Secure login, password recovery and a guided onboarding setup.</p>
            <div className="mt-4 flex flex-wrap gap-1.5">
              <span className="text-[10px] font-mono text-ink-500 bg-ink-100 rounded-md px-1.5 py-0.5">SSO</span>
              <span className="text-[10px] font-mono text-ink-500 bg-ink-100 rounded-md px-1.5 py-0.5">Onboarding</span>
            </div>
          </a>

          {/* Integrations */}
          <div className="module-card p-6 reveal bg-gradient-to-br from-indigo-600 to-indigo-800 text-white border-indigo-800/40 hover:!border-indigo-300/60">
            <div className="flex items-center justify-between">
              <div className="w-11 h-11 rounded-xl bg-white/15 text-white flex items-center justify-center">
                <Puzzle className="w-5 h-5" />
              </div>
              <ArrowUpRight className="w-4 h-4 module-arrow text-white/80" />
            </div>
            <h3 className="mt-5 text-lg font-bold tracking-tight">+ Integrations</h3>
            <p className="mt-1 text-sm text-indigo-100 leading-relaxed">Connect Tally, SAP, biometric devices, GPS trackers and more.</p>
            <div className="mt-4 flex flex-wrap gap-1.5">
              <span className="text-[10px] font-mono text-white/85 bg-white/10 rounded-md px-1.5 py-0.5">REST API</span>
              <span className="text-[10px] font-mono text-white/85 bg-white/10 rounded-md px-1.5 py-0.5">Webhooks</span>
            </div>
          </div>

          {/* Mobile App */}
          <a href="#" className="module-card p-6 reveal">
            <div className="flex items-center justify-between">
              <div className="w-11 h-11 rounded-xl bg-fuchsia-600/10 text-fuchsia-700 flex items-center justify-center">
                <Smartphone className="w-5 h-5" />
              </div>
              <ArrowUpRight className="w-4 h-4 module-arrow text-ink-500" />
            </div>
            <h3 className="mt-5 text-lg font-bold tracking-tight">Mobile App</h3>
            <p className="mt-1 text-sm text-ink-600 leading-relaxed">Site supervisors capture attendance, photos and updates from the field.</p>
            <div className="mt-4 flex flex-wrap gap-1.5">
              <span className="text-[10px] font-mono text-ink-500 bg-ink-100 rounded-md px-1.5 py-0.5">iOS</span>
              <span className="text-[10px] font-mono text-ink-500 bg-ink-100 rounded-md px-1.5 py-0.5">Android</span>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}
