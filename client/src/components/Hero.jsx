import React from 'react';
import {
  ShieldCheck,
  Cloud,
  Users,
  ArrowRight,
  LayoutGrid,
  MoreHorizontal,
  Briefcase,
  IndianRupee,
  Package,
  CheckCircle2,
  UserCheck,
  TrendingUp,
  HardHat,
} from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* Background layers */}
      <div className="absolute inset-0 hero-mesh"></div>
      <div className="absolute inset-0 bg-grid mask-fade opacity-70"></div>
      <div className="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full bg-indigo-100 blur-3xl opacity-40"></div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-10 pt-16 lg:pt-24 pb-16 lg:pb-28">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Copy */}
          <div className="lg:col-span-6">
            <h1 className="rise-1 text-[40px] sm:text-[52px] lg:text-[64px] leading-[1.02] font-extrabold tracking-tight">
              Smart Construction
              <br />
              Management, <span className="font-serif italic font-normal text-indigo-700">Simplified.</span>
            </h1>

            <p className="rise-2 mt-6 text-lg text-ink-600 max-w-xl leading-relaxed">
              One unified platform for your projects, labour, materials, finance, and equipment — built for construction companies that move fast and build big.
            </p>

            <div className="rise-3 mt-8 flex flex-wrap items-center gap-3">
              <a href="#cta" className="btn-primary text-sm font-semibold rounded-full px-5 py-3 inline-flex items-center gap-2">
                Request Demo
                <ArrowRight className="w-4 h-4" />
              </a>
              <a href="#modules" className="btn-ghost text-sm font-semibold rounded-full px-5 py-3 inline-flex items-center gap-2">
                <LayoutGrid className="w-4 h-4" />
                View Features
              </a>
            </div>

            {/* Mini trust row */}
            <div className="rise-4 mt-10 flex items-center gap-6 text-xs text-ink-500">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-teal-600" />
                ISO 27001 ready
              </div>
              <div className="flex items-center gap-2">
                <Cloud className="w-4 h-4 text-indigo-600" />
                Cloud + on-prem
              </div>
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4 text-ink-500" />
                Unlimited users
              </div>
            </div>
          </div>

          {/* Hero Mock Dashboard */}
          <div className="lg:col-span-6 rise-3">
            <div className="relative float">
              {/* glow */}
              <div className="absolute -inset-6 bg-gradient-to-tr from-indigo-200/50 via-teal-100/40 to-transparent rounded-[28px] blur-2xl"></div>

              <div className="relative glass-strong rounded-2xl shadow-lift p-4 sm:p-5">
                {/* Window chrome */}
                <div className="flex items-center justify-between pb-3 border-b border-ink-200/60">
                  <div className="flex items-center gap-1.5">
                    <span class="w-2.5 h-2.5 rounded-full bg-rose-300"></span>
                    <span class="w-2.5 h-2.5 rounded-full bg-amber-300"></span>
                    <span class="w-2.5 h-2.5 rounded-full bg-emerald-300"></span>
                  </div>
                  <div className="text-[11px] text-ink-500 font-mono">app.constructionerp.io / dashboard</div>
                  <MoreHorizontal className="w-4 h-4 text-ink-400" />
                </div>

                {/* Top KPI cards */}
                <div className="mt-4 grid grid-cols-3 gap-3">
                  <div className="rounded-xl p-3 bg-white border border-ink-200/70">
                    <div className="text-[11px] text-ink-500 flex items-center gap-1.5">
                      <Briefcase className="w-3.5 h-3.5" />
                      Active projects
                    </div>
                    <div className="mt-1 flex items-baseline gap-2">
                      <div className="text-2xl font-bold tracking-tight">24</div>
                      <span className="text-[11px] text-teal-700 font-semibold">+3</span>
                    </div>
                  </div>
                  <div className="rounded-xl p-3 bg-white border border-ink-200/70">
                    <div className="text-[11px] text-ink-500 flex items-center gap-1.5">
                      <Users className="w-3.5 h-3.5" />
                      Workers on site
                    </div>
                    <div className="mt-1 flex items-baseline gap-2">
                      <div className="text-2xl font-bold tracking-tight">1,287</div>
                      <span className="text-[11px] text-teal-700 font-semibold">98%</span>
                    </div>
                  </div>
                  <div className="rounded-xl p-3 bg-white border border-ink-200/70">
                    <div className="text-[11px] text-ink-500 flex items-center gap-1.5">
                      <IndianRupee className="w-3.5 h-3.5" />
                      Budget utilised
                    </div>
                    <div className="mt-1 flex items-baseline gap-2">
                      <div className="text-2xl font-bold tracking-tight">68%</div>
                      <span className="text-[11px] text-amber-700 font-semibold">on track</span>
                    </div>
                  </div>
                </div>

                {/* Chart + Side */}
                <div className="mt-3 grid grid-cols-5 gap-3">
                  {/* Chart */}
                  <div className="col-span-3 rounded-xl border border-ink-200/70 bg-white p-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-[11px] text-ink-500">Project velocity</div>
                        <div className="text-sm font-semibold">Last 7 days</div>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <span className="text-[10px] text-ink-500">Planned</span>
                        <span className="w-2 h-2 rounded-full bg-ink-300"></span>
                        <span className="text-[10px] text-ink-500 ml-2">Actual</span>
                        <span className="w-2 h-2 rounded-full bg-indigo-600"></span>
                      </div>
                    </div>
                    <div className="mt-3 h-28 flex items-end gap-2">
                      {/* bars */}
                      <div className="flex-1 flex items-end gap-1">
                        <div className="bar w-2 rounded bg-ink-200" style={{ height: '40%' }}></div>
                        <div className="bar w-2 rounded bg-indigo-600" style={{ height: '55%' }}></div>
                      </div>
                      <div className="flex-1 flex items-end gap-1">
                        <div className="bar w-2 rounded bg-ink-200" style={{ height: '55%' }}></div>
                        <div className="bar w-2 rounded bg-indigo-600" style={{ height: '62%' }}></div>
                      </div>
                      <div className="flex-1 flex items-end gap-1">
                        <div className="bar w-2 rounded bg-ink-200" style={{ height: '60%' }}></div>
                        <div className="bar w-2 rounded bg-indigo-600" style={{ height: '72%' }}></div>
                      </div>
                      <div className="flex-1 flex items-end gap-1">
                        <div className="bar w-2 rounded bg-ink-200" style={{ height: '48%' }}></div>
                        <div className="bar w-2 rounded bg-indigo-600" style={{ height: '58%' }}></div>
                      </div>
                      <div className="flex-1 flex items-end gap-1">
                        <div className="bar w-2 rounded bg-ink-200" style={{ height: '70%' }}></div>
                        <div className="bar w-2 rounded bg-indigo-600" style={{ height: '84%' }}></div>
                      </div>
                      <div className="flex-1 flex items-end gap-1">
                        <div className="bar w-2 rounded bg-ink-200" style={{ height: '65%' }}></div>
                        <div className="bar w-2 rounded bg-indigo-600" style={{ height: '90%' }}></div>
                      </div>
                      <div className="flex-1 flex items-end gap-1">
                        <div className="bar w-2 rounded bg-ink-200" style={{ height: '75%' }}></div>
                        <div className="bar w-2 rounded bg-indigo-600" style={{ height: '96%' }}></div>
                      </div>
                    </div>
                    <div className="mt-2 flex justify-between text-[10px] font-mono text-ink-400">
                      <span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span>
                    </div>
                  </div>

                  {/* Side list */}
                  <div className="col-span-2 rounded-xl border border-ink-200/70 bg-white p-3">
                    <div className="flex items-center justify-between">
                      <div className="text-sm font-semibold">Live alerts</div>
                      <span className="chip text-[10px] py-0.5 px-2">
                        <span className="w-1.5 h-1.5 bg-teal-500 rounded-full"></span>
                        3 new
                      </span>
                    </div>
                    <ul className="mt-3 space-y-2.5 text-[12px]">
                      <li className="flex items-start gap-2">
                        <Package className="w-4 h-4 mt-0.5 text-amber-600" />
                        <div>
                          <div className="font-semibold">Cement low at Site B</div>
                          <div className="text-ink-500">Reorder 120 bags</div>
                        </div>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 mt-0.5 text-teal-600" />
                        <div>
                          <div className="font-semibold">Milestone cleared</div>
                          <div className="text-ink-500">Tower 4 — Slab 12</div>
                        </div>
                      </li>
                      <li className="flex items-start gap-2">
                        <UserCheck className="w-4 h-4 mt-0.5 text-indigo-600" />
                        <div>
                          <div className="font-semibold">Payroll approved</div>
                          <div className="text-ink-500">₹14.2L · 312 workers</div>
                        </div>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Floating side stat */}
              <div className="hidden md:block absolute -left-8 top-20 glass rounded-2xl shadow-card p-3 w-44">
                <div className="text-[11px] text-ink-500">On-time delivery</div>
                <div className="mt-1 flex items-baseline gap-2">
                  <div className="text-2xl font-bold">94.2%</div>
                  <span className="text-[11px] font-semibold text-teal-600 inline-flex items-center">
                    <TrendingUp className="w-3 h-3 mr-1" />
                    +6.1
                  </span>
                </div>
                <div className="mt-2 h-1.5 rounded-full bg-ink-100 overflow-hidden">
                  <div className="h-full w-[94%] bg-gradient-to-r from-teal-400 to-teal-600"></div>
                </div>
              </div>

              {/* Floating bottom right card */}
              <div className="hidden md:block absolute -right-6 -bottom-6 glass rounded-2xl shadow-card p-3 w-52">
                <div className="flex items-center gap-2">
                  <span className="w-7 h-7 rounded-lg bg-indigo-600/10 text-indigo-700 flex items-center justify-center">
                    <HardHat className="w-4 h-4" />
                  </span>
                  <div className="leading-tight">
                    <div className="text-[11px] text-ink-500">Today's attendance</div>
                    <div className="text-sm font-semibold">412 / 430 present</div>
                  </div>
                </div>
                <div className="mt-2 flex -space-x-1.5">
                  <span className="w-5 h-5 rounded-full bg-indigo-200 ring-2 ring-white"></span>
                  <span class="w-5 h-5 rounded-full bg-teal-200 ring-2 ring-white"></span>
                  <span class="w-5 h-5 rounded-full bg-amber-200 ring-2 ring-white"></span>
                  <span class="w-5 h-5 rounded-full bg-rose-200 ring-2 ring-white"></span>
                  <span className="w-5 h-5 rounded-full bg-white ring-2 ring-white text-[9px] font-bold flex items-center justify-center text-ink-600">
                    +8
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
