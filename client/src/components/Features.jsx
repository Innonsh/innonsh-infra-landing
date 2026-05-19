import React from 'react';
import {
  Zap,
  Check,
  Calendar,
  CircleDot,
  Search,
  Filter,
  IndianRupee,
  FileCheck2,
} from 'lucide-react';

export default function Features() {
  return (
    <section id="features" className="relative py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="max-w-2xl reveal">
          <div className="chip">
            <Zap className="w-3.5 h-3.5 text-indigo-600" />
            <span>Built for the field & the boardroom</span>
          </div>
          <h2 className="mt-5 text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.05]">
            Designed for the way construction <span className="font-serif italic font-normal text-indigo-700">actually moves.</span>
          </h2>
        </div>

        {/* Feature 1 — Real-time Dashboard */}
        <div className="mt-20 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 reveal">
            <span className="text-xs font-mono text-indigo-700 uppercase tracking-[0.2em]">01 — Dashboard</span>
            <h3 className="mt-3 text-3xl lg:text-4xl font-extrabold tracking-tight leading-tight">Real-time dashboard insights.</h3>
            <p className="mt-4 text-ink-600 leading-relaxed">
              A single pane of glass for owners and PMs. Watch progress, manpower, cash burn and risks across all sites — updated the moment things change on the ground.
            </p>
            <ul className="mt-6 space-y-3 text-sm">
              <li className="flex items-start gap-3">
                <span className="mt-1 w-5 h-5 rounded-full bg-teal-600/10 text-teal-700 flex items-center justify-center">
                  <Check className="w-3 h-3" />
                </span>
                Custom KPIs & widgets
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1 w-5 h-5 rounded-full bg-teal-600/10 text-teal-700 flex items-center justify-center">
                  <Check className="w-3 h-3" />
                </span>
                Cross-project drill-down
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1 w-5 h-5 rounded-full bg-teal-600/10 text-teal-700 flex items-center justify-center">
                  <Check className="w-3 h-3" />
                </span>
                Role-based views (Owner, PM, Site)
              </li>
            </ul>
          </div>
          <div className="lg:col-span-7 reveal">
            <div className="relative">
              <div className="absolute -inset-6 bg-gradient-to-tr from-indigo-100/70 to-teal-100/40 rounded-[28px] blur-2xl"></div>
              <div className="relative rounded-2xl border border-ink-200/70 bg-white shadow-card p-5">
                <div className="flex items-center justify-between">
                  <div className="text-sm font-semibold">Portfolio overview</div>
                  <div className="flex items-center gap-2 text-[11px] text-ink-500">
                    <span className="chip">
                      <span className="pulse-dot"></span>
                      Live
                    </span>
                    <span className="chip">
                      <Calendar className="w-3 h-3" />
                      Q2 · 2026
                    </span>
                  </div>
                </div>
                <div className="mt-4 grid grid-cols-4 gap-3">
                  <div className="rounded-xl bg-ink-50 p-3 border border-ink-200/60">
                    <div className="text-[11px] text-ink-500">Revenue</div>
                    <div className="text-lg font-bold">₹128.4 Cr</div>
                    <div className="text-[10px] text-teal-700 font-semibold">+8.4% MoM</div>
                  </div>
                  <div className="rounded-xl bg-ink-50 p-3 border border-ink-200/60">
                    <div className="text-[11px] text-ink-500">Cash burn</div>
                    <div className="text-lg font-bold">₹42.1 Cr</div>
                    <div className="text-[10px] text-amber-700 font-semibold">-2.1% MoM</div>
                  </div>
                  <div className="rounded-xl bg-ink-50 p-3 border border-ink-200/60">
                    <div className="text-[11px] text-ink-500">Headcount</div>
                    <div className="text-lg font-bold">3,240</div>
                    <div className="text-[10px] text-ink-500 font-semibold">17 sites</div>
                  </div>
                  <div className="rounded-xl bg-ink-50 p-3 border border-ink-200/60">
                    <div className="text-[11px] text-ink-500">Risk index</div>
                    <div className="text-lg font-bold">Low</div>
                    <div className="text-[10px] text-teal-700 font-semibold">3 watch items</div>
                  </div>
                </div>

                {/* Line chart */}
                <div className="mt-5 rounded-xl border border-ink-200/60 p-4">
                  <div className="flex items-center justify-between text-[11px] text-ink-500">
                    <span className="font-semibold text-ink-700">Cash flow vs plan · last 12 weeks</span>
                    <span>₹ Crore</span>
                  </div>
                  <svg viewBox="0 0 600 160" className="mt-3 w-full h-32">
                    <defs>
                      <linearGradient id="g1" x1="0" x2="0" y1="0" y2="1">
                        <stop offset="0%" stopColor="#4F46E5" stopOpacity=".25" />
                        <stop offset="100%" stopColor="#4F46E5" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                    {/* gridlines */}
                    <g stroke="#E2E8F0" strokeWidth="1">
                      <line x1="0" x2="600" y1="40" y2="40" />
                      <line x1="0" x2="600" y1="80" y2="80" />
                      <line x1="0" x2="600" y1="120" y2="120" />
                    </g>
                    {/* planned */}
                    <path
                      d="M0,90 C60,85 80,95 130,80 C180,68 220,75 270,68 C320,60 360,68 410,55 C460,42 510,50 600,40"
                      fill="none"
                      stroke="#94A3B8"
                      strokeDasharray="4 4"
                      strokeWidth="2"
                    />
                    {/* actual area */}
                    <path
                      d="M0,100 C60,90 100,110 150,85 C200,60 240,72 290,55 C340,40 380,52 430,38 C480,24 530,30 600,18 L600,160 L0,160 Z"
                      fill="url(#g1)"
                    />
                    <path
                      d="M0,100 C60,90 100,110 150,85 C200,60 240,72 290,55 C340,40 380,52 430,38 C480,24 530,30 600,18"
                      fill="none"
                      stroke="#4F46E5"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                    />
                    <circle cx="600" cy="18" r="4" fill="#4F46E5" />
                    <circle cx="600" cy="18" r="8" fill="#4F46E5" fillOpacity=".25" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Feature 2 — Project Lifecycle (reverse) */}
        <div className="mt-24 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 lg:order-1 reveal">
            <div className="relative">
              <div className="absolute -inset-6 bg-gradient-to-bl from-teal-100/60 to-indigo-100/40 rounded-[28px] blur-2xl"></div>
              <div className="relative rounded-2xl border border-ink-200/70 bg-white shadow-card p-5">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-sm font-semibold">Skyline Heights — Tower B</div>
                    <div className="text-[11px] text-ink-500">Started Jan 2026 · Handover Aug 2027</div>
                  </div>
                  <span className="chip text-[11px]">
                    <CircleDot className="w-3 h-3 text-teal-600" />
                    On track
                  </span>
                </div>

                {/* Gantt */}
                <div className="mt-5 space-y-3">
                  <div>
                    <div className="flex justify-between text-[11px] text-ink-500">
                      <span>Foundation</span>
                      <span>100%</span>
                    </div>
                    <div className="mt-1 h-3 rounded-md bg-ink-100 overflow-hidden">
                      <div className="h-full w-full bg-gradient-to-r from-teal-400 to-teal-600"></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-[11px] text-ink-500">
                      <span>Structure</span>
                      <span>72%</span>
                    </div>
                    <div className="mt-1 h-3 rounded-md bg-ink-100 overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-indigo-500 to-indigo-700" style={{ width: '72%' }}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-[11px] text-ink-500">
                      <span>MEP</span>
                      <span>34%</span>
                    </div>
                    <div className="mt-1 h-3 rounded-md bg-ink-100 overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-indigo-500 to-indigo-700" style={{ width: '34%' }}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-[11px] text-ink-500">
                      <span>Finishes</span>
                      <span>8%</span>
                    </div>
                    <div className="mt-1 h-3 rounded-md bg-ink-100 overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-amber-400 to-amber-600" style={{ width: '8%' }}></div>
                    </div>
                  </div>
                </div>

                <div className="mt-5 grid grid-cols-3 gap-3">
                  <div className="rounded-lg border border-ink-200/60 p-3">
                    <div className="text-[11px] text-ink-500">Milestones</div>
                    <div className="text-lg font-bold">14 / 22</div>
                  </div>
                  <div className="rounded-lg border border-ink-200/60 p-3">
                    <div className="text-[11px] text-ink-500">Open RFIs</div>
                    <div className="text-lg font-bold">7</div>
                  </div>
                  <div className="rounded-lg border border-ink-200/60 p-3">
                    <div className="text-[11px] text-ink-500">Variance</div>
                    <div className="text-lg font-bold text-teal-700">-1.4 days</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="lg:col-span-5 lg:order-2 reveal">
            <span className="text-xs font-mono text-indigo-700 uppercase tracking-[0.2em]">02 — Projects</span>
            <h3 className="mt-3 text-3xl lg:text-4xl font-extrabold tracking-tight leading-tight">Project lifecycle, fully tracked.</h3>
            <p className="mt-4 text-ink-600 leading-relaxed">
              From kickoff to handover, monitor every phase, milestone, and dependency. Spot slippage early and align contractors, vendors and your team on a single timeline.
            </p>
            <ul className="mt-6 space-y-3 text-sm">
              <li className="flex items-start gap-3">
                <span className="mt-1 w-5 h-5 rounded-full bg-teal-600/10 text-teal-700 flex items-center justify-center">
                  <Check className="w-3 h-3" />
                </span>
                Visual Gantt & milestone tracking
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1 w-5 h-5 rounded-full bg-teal-600/10 text-teal-700 flex items-center justify-center">
                  <Check className="w-3 h-3" />
                </span>
                RFIs, change orders & approvals
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1 w-5 h-5 rounded-full bg-teal-600/10 text-teal-700 flex items-center justify-center">
                  <Check className="w-3 h-3" />
                </span>
                Contractor & vendor coordination
              </li>
            </ul>
          </div>
        </div>

        {/* Feature 3 — Smart Inventory */}
        <div className="mt-24 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 reveal">
            <span className="text-xs font-mono text-indigo-700 uppercase tracking-[0.2em]">03 — Materials</span>
            <h3 className="mt-3 text-3xl lg:text-4xl font-extrabold tracking-tight leading-tight">Smart inventory management.</h3>
            <p className="mt-4 text-ink-600 leading-relaxed">
              Know exactly what's on every site, what's coming in, and what's running out — before it stops your work. Auto-reorder rules and supplier ratings keep procurement effortless.
            </p>
            <ul className="mt-6 space-y-3 text-sm">
              <li className="flex items-start gap-3">
                <span className="mt-1 w-5 h-5 rounded-full bg-teal-600/10 text-teal-700 flex items-center justify-center">
                  <Check className="w-3 h-3" />
                </span>
                Multi-site stock visibility
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1 w-5 h-5 rounded-full bg-teal-600/10 text-teal-700 flex items-center justify-center">
                  <Check className="w-3 h-3" />
                </span>
                Auto-reorder thresholds
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1 w-5 h-5 rounded-full bg-teal-600/10 text-teal-700 flex items-center justify-center">
                  <Check className="w-3 h-3" />
                </span>
                Supplier scorecards
              </li>
            </ul>
          </div>
          <div className="lg:col-span-7 reveal">
            <div className="relative">
              <div className="absolute -inset-6 bg-gradient-to-tr from-amber-100/40 to-indigo-100/50 rounded-[28px] blur-2xl"></div>
              <div className="relative rounded-2xl border border-ink-200/70 bg-white shadow-card p-5">
                <div className="flex items-center justify-between">
                  <div className="text-sm font-semibold">Inventory · all sites</div>
                  <div className="flex items-center gap-2">
                    <span className="chip text-[11px]">
                      <Search className="w-3 h-3" />
                      Search
                    </span>
                    <span className="chip text-[11px]">
                      <Filter className="w-3 h-3" />
                      Filter
                    </span>
                  </div>
                </div>
                <table className="mt-4 w-full text-left text-[12px]">
                  <thead className="text-ink-500 border-b border-ink-200/70">
                    <tr>
                      <th className="py-2 font-medium">Item</th>
                      <th className="py-2 font-medium">Site</th>
                      <th className="py-2 font-medium">In stock</th>
                      <th className="py-2 font-medium">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-ink-200/60">
                    <tr>
                      <td className="py-2.5 font-semibold">OPC Cement (50kg)</td>
                      <td className="py-2.5 text-ink-600">Skyline B</td>
                      <td className="py-2.5">240 bags</td>
                      <td className="py-2.5">
                        <span className="chip text-[10px] bg-teal-50 border-teal-200 text-teal-700">Healthy</span>
                      </td>
                    </tr>
                    <tr>
                      <td className="py-2.5 font-semibold">TMT Steel 12mm</td>
                      <td className="py-2.5 text-ink-600">NorthGate 1</td>
                      <td className="py-2.5">3.2 t</td>
                      <td className="py-2.5">
                        <span className="chip text-[10px] bg-amber-50 border-amber-200 text-amber-700">Reorder soon</span>
                      </td>
                    </tr>
                    <tr>
                      <td className="py-2.5 font-semibold">M-Sand</td>
                      <td className="py-2.5 text-ink-600">Vertex Tower</td>
                      <td className="py-2.5">120 cu·ft</td>
                      <td className="py-2.5">
                        <span className="chip text-[10px] bg-rose-50 border-rose-200 text-rose-700">Low stock</span>
                      </td>
                    </tr>
                    <tr>
                      <td className="py-2.5 font-semibold">Aluminium Shuttering</td>
                      <td className="py-2.5 text-ink-600">Skyline B</td>
                      <td className="py-2.5">1,200 sq·ft</td>
                      <td className="py-2.5">
                        <span className="chip text-[10px] bg-teal-50 border-teal-200 text-teal-700">Healthy</span>
                      </td>
                    </tr>
                    <tr>
                      <td className="py-2.5 font-semibold">Bitumen 60/70</td>
                      <td className="py-2.5 text-ink-600">Hammerhead</td>
                      <td className="py-2.5">8.4 t</td>
                      <td className="py-2.5">
                        <span className="chip text-[10px] bg-teal-50 border-teal-200 text-teal-700">Healthy</span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>

        {/* Feature 4 — Finance (reverse) */}
        <div className="mt-24 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 lg:order-1 reveal">
            <div className="relative">
              <div className="absolute -inset-6 bg-gradient-to-br from-emerald-100/50 to-indigo-100/40 rounded-[28px] blur-2xl"></div>
              <div className="relative rounded-2xl border border-ink-200/70 bg-white shadow-card p-5">
                <div className="flex items-center justify-between">
                  <div className="text-sm font-semibold">Budget vs. spend</div>
                  <span className="chip text-[11px]">
                    <IndianRupee className="w-3 h-3" />
                    FY 25-26
                  </span>
                </div>

                {/* Donut + breakdown */}
                <div className="mt-5 grid grid-cols-5 gap-5 items-center">
                  <div className="col-span-2 flex items-center justify-center">
                    <svg viewBox="0 0 120 120" className="w-40 h-40">
                      <circle cx="60" cy="60" r="46" stroke="#E2E8F0" strokeWidth="14" fill="none" />
                      {/* Materials 38% */}
                      <circle
                        cx="60"
                        cy="60"
                        r="46"
                        stroke="#4F46E5"
                        strokeWidth="14"
                        fill="none"
                        strokeDasharray="289"
                        strokeDashoffset="179"
                        transform="rotate(-90 60 60)"
                        strokeLinecap="round"
                      />
                      {/* Labour 28% */}
                      <circle
                        cx="60"
                        cy="60"
                        r="46"
                        stroke="#0D9488"
                        strokeWidth="14"
                        fill="none"
                        strokeDasharray="289"
                        strokeDashoffset="208"
                        transform="rotate(40 60 60)"
                        strokeLinecap="round"
                      />
                      {/* Equipment 18% */}
                      <circle
                        cx="60"
                        cy="60"
                        r="46"
                        stroke="#F59E0B"
                        strokeWidth="14"
                        fill="none"
                        strokeDasharray="289"
                        strokeDashoffset="237"
                        transform="rotate(140 60 60)"
                        strokeLinecap="round"
                      />
                      <text x="60" y="58" textAnchor="middle" className="font-bold" fontSize="14" fill="#0F172A">
                        68%
                      </text>
                      <text x="60" y="74" textAnchor="middle" fontSize="9" fill="#64748B">
                        utilised
                      </text>
                    </svg>
                  </div>
                  <div className="col-span-3 space-y-3 text-[12px]">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-sm bg-indigo-600"></span>
                        Materials
                      </div>
                      <div className="font-semibold">
                        ₹48.6 Cr <span className="text-ink-400">/ ₹64 Cr</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-sm bg-teal-600"></span>
                        Labour
                      </div>
                      <div className="font-semibold">
                        ₹32.1 Cr <span className="text-ink-400">/ ₹46 Cr</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-sm bg-amber-500"></span>
                        Equipment
                      </div>
                      <div className="font-semibold">
                        ₹19.4 Cr <span className="text-ink-400">/ ₹28 Cr</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-sm bg-ink-300"></span>
                        Overhead
                      </div>
                      <div className="font-semibold">
                        ₹8.7 Cr <span className="text-ink-400">/ ₹14 Cr</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Invoice row */}
                <div className="mt-5 rounded-xl border border-ink-200/60 p-3 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="w-9 h-9 rounded-lg bg-emerald-600/10 text-emerald-700 flex items-center justify-center">
                      <FileCheck2 className="w-4 h-4" />
                    </span>
                    <div className="text-[12px]">
                      <div className="font-semibold">Invoice #INV-20467 · approved</div>
                      <div className="text-ink-500">Vendor: Ambuja Cement · ₹4,82,300</div>
                    </div>
                  </div>
                  <span className="chip text-[10px] bg-teal-50 border-teal-200 text-teal-700">Paid</span>
                </div>
              </div>
            </div>
          </div>
          <div className="lg:col-span-5 lg:order-2 reveal">
            <span className="text-xs font-mono text-indigo-700 uppercase tracking-[0.2em]">04 — Finance</span>
            <h3 className="mt-3 text-3xl lg:text-4xl font-extrabold tracking-tight leading-tight">Financial control & reporting.</h3>
            <p className="mt-4 text-ink-600 leading-relaxed">
              Tie every rupee to a project, phase or PO. Approvals, invoices, and cost reports flow through one clean system — built for CFOs and audit teams alike.
            </p>
            <ul className="mt-6 space-y-3 text-sm">
              <li className="flex items-start gap-3">
                <span className="mt-1 w-5 h-5 rounded-full bg-teal-600/10 text-teal-700 flex items-center justify-center">
                  <Check className="w-3 h-3" />
                </span>
                Project-wise P&amp;L
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1 w-5 h-5 rounded-full bg-teal-600/10 text-teal-700 flex items-center justify-center">
                  <Check className="w-3 h-3" />
                </span>
                Multi-step approvals & audit trail
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1 w-5 h-5 rounded-full bg-teal-600/10 text-teal-700 flex items-center justify-center">
                  <Check className="w-3 h-3" />
                </span>
                GST-ready invoices & exports
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
