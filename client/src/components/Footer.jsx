import React from 'react';
import { HardHat, MapPin, Mail, Phone, Linkedin, Twitter, Youtube } from 'lucide-react';

export default function Footer() {
  return (
    <footer id="contact" className="relative bg-ink-950 text-white/80">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16 grid lg:grid-cols-12 gap-10">
        <div className="lg:col-span-5">
          <div className="flex items-center gap-2.5">
            <span className="relative inline-flex w-9 h-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-indigo-700 shadow-lift">
              <HardHat className="w-5 h-5 text-white" />
              <span className="absolute -bottom-1 -right-1 w-3 h-3 rounded-full bg-teal-400 ring-2 ring-ink-950"></span>
            </span>
            <div className="leading-tight">
              <div className="text-[15px] font-bold tracking-tight text-white">
                Construction<span className="text-indigo-400">ERP</span>
              </div>
              <div className="text-[11px] text-white/50 -mt-0.5">Build. Track. Deliver.</div>
            </div>
          </div>
          <p className="mt-5 text-sm text-white/60 max-w-md leading-relaxed">
            A modern, all-in-one ERP designed for construction companies that want to run tighter projects, leaner sites, and cleaner books.
          </p>

          <div className="mt-6 space-y-2 text-sm">
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-white/50" />
              Pune
            </div>
            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-white/50" />
              <a href="mailto:sales@xpertance.in" className="hover:text-white transition">
                sales@xpertance.in
              </a>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-white/50" />
              +91 84465 44495 &nbsp;/&nbsp; +91 76203 01874
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 flex lg:justify-end">
          <div className="text-sm">
            <div className="text-[11px] uppercase tracking-[0.2em] text-white/50 font-semibold">Product</div>
            <ul className="mt-4 space-y-3 text-white/70">
              <li>
                <a href="#modules" className="hover:text-white transition">
                  Modules
                </a>
              </li>
              <li>
                <a href="#features" className="hover:text-white transition">
                  Features
                </a>
              </li>
              <li>
                <a href="#how" className="hover:text-white transition">
                  How it works
                </a>
              </li>
              <li>
                <a href="#cta" className="hover:text-white transition">
                  Request demo
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[12px] text-white/50">
          <div>© 2026 Construction ERP. All rights reserved.</div>
          <div className="flex items-center gap-5">
            <a href="#" className="hover:text-white transition inline-flex items-center gap-1.5">
              <Linkedin className="w-4 h-4" />
              LinkedIn
            </a>
            <a href="#" className="hover:text-white transition inline-flex items-center gap-1.5">
              <Twitter className="w-4 h-4" />
              Twitter
            </a>
            <a href="#" className="hover:text-white transition inline-flex items-center gap-1.5">
              <Youtube className="w-4 h-4" />
              YouTube
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
