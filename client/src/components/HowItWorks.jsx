import React from 'react';
import { Route, LogIn, LayoutDashboard, Briefcase, Layers, BarChart3 } from 'lucide-react';

export default function HowItWorks() {
  return (
    <section id="how" className="relative py-20 lg:py-28 bg-ink-900 text-white overflow-hidden">
      {/* bg */}
      <div
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage: 'radial-gradient(rgba(255,255,255,.6) 1px, transparent 1px)',
          backgroundSize: '22px 22px',
        }}
      ></div>
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[900px] h-[400px] rounded-full bg-indigo-600/30 blur-3xl"></div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-10">
        <div className="max-w-2xl reveal">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[12px] text-white/70">
            <Route className="w-3.5 h-3.5" />
            How it works
          </div>
          <h2 className="mt-5 text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.05]">
            From login to insight, in <span className="font-serif italic font-normal text-teal-300">five clear steps.</span>
          </h2>
          <p className="mt-5 text-white/70 text-lg">
            A clean, predictable flow so your team can adopt the platform fast — no two-week training programs needed.
          </p>
        </div>

        {/* Step grid */}
        <div className="mt-16 relative">
          {/* connecting line on desktop */}
          <div className="hidden lg:block absolute top-7 left-12 right-12 h-px step-line"></div>

          <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-5 relative">
            {/* Step 1 */}
            <li className="reveal">
              <div className="relative z-10 w-14 h-14 rounded-2xl bg-gradient-to-br from-indigo-500 to-indigo-700 flex items-center justify-center shadow-lift ring-4 ring-ink-900">
                <LogIn className="w-6 h-6 text-white" />
              </div>
              <div className="mt-5 text-[11px] font-mono uppercase tracking-[0.2em] text-white/50">Step 01</div>
              <h4 class="mt-1 text-lg font-bold">Login</h4>
              <p class="mt-1 text-sm text-white/60 leading-relaxed">Secure SSO or password login with role-based access.</p>
            </li>
            {/* Step 2 */}
            <li className="reveal">
              <div className="relative z-10 w-14 h-14 rounded-2xl bg-gradient-to-br from-indigo-500 to-indigo-700 flex items-center justify-center shadow-lift ring-4 ring-ink-900">
                <LayoutDashboard className="w-6 h-6 text-white" />
              </div>
              <div className="mt-5 text-[11px] font-mono uppercase tracking-[0.2em] text-white/50">Step 02</div>
              <h4 class="mt-1 text-lg font-bold">Dashboard</h4>
              <p class="mt-1 text-sm text-white/60 leading-relaxed">Land on a tailored dashboard with the KPIs that matter to your role.</p>
            </li>
            {/* Step 3 */}
            <li className="reveal">
              <div className="relative z-10 w-14 h-14 rounded-2xl bg-gradient-to-br from-indigo-500 to-indigo-700 flex items-center justify-center shadow-lift ring-4 ring-ink-900">
                <Briefcase className="w-6 h-6 text-white" />
              </div>
              <div className="mt-5 text-[11px] font-mono uppercase tracking-[0.2em] text-white/50">Step 03</div>
              <h4 class="mt-1 text-lg font-bold">Projects</h4>
              <p class="mt-1 text-sm text-white/60 leading-relaxed">Open a project to see timelines, milestones, and live progress.</p>
            </li>
            {/* Step 4 */}
            <li className="reveal">
              <div className="relative z-10 w-14 h-14 rounded-2xl bg-gradient-to-br from-teal-500 to-teal-700 flex items-center justify-center shadow-lift ring-4 ring-ink-900">
                <Layers className="w-6 h-6 text-white" />
              </div>
              <div className="mt-5 text-[11px] font-mono uppercase tracking-[0.2em] text-white/50">Step 04</div>
              <h4 class="mt-1 text-lg font-bold">Manage modules</h4>
              <p class="mt-1 text-sm text-white/60 leading-relaxed">Update labour, materials, finance and equipment — all in one place.</p>
            </li>
            {/* Step 5 */}
            <li className="reveal">
              <div className="relative z-10 w-14 h-14 rounded-2xl bg-gradient-to-br from-teal-500 to-teal-700 flex items-center justify-center shadow-lift ring-4 ring-ink-900">
                <BarChart3 className="w-6 h-6 text-white" />
              </div>
              <div className="mt-5 text-[11px] font-mono uppercase tracking-[0.2em] text-white/50">Step 05</div>
              <h4 class="mt-1 text-lg font-bold">Reports</h4>
              <p class="mt-1 text-sm text-white/60 leading-relaxed">Pull insights, share reports, and close the loop with stakeholders.</p>
            </li>
          </ol>
        </div>
      </div>
    </section>
  );
}
