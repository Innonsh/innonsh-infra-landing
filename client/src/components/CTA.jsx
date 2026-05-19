import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import axios from 'axios';
import toast from 'react-hot-toast';
import { Rocket, ArrowRight, Check, CalendarCheck, Loader2 } from 'lucide-react';

export default function CTA() {
  const [loading, setLoading] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      fullName: '',
      email: '',
      phone: '',
      company: '',
      employeeCount: '1 – 5 sites',
    },
  });

  const onSubmit = async (data) => {
    setLoading(true);
    const toastId = toast.loading('Submitting your demo request...');
    try {
      const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
      const response = await axios.post(`${apiUrl}/contact`, data);
      
      toast.success(response.data.message || 'Demo request submitted successfully!', {
        id: toastId,
        duration: 5000,
      });
      reset();
    } catch (error) {
      console.error('Submission error:', error);
      const errMsg = error.response?.data?.message || 'Failed to submit request. Please try again.';
      toast.error(errMsg, {
        id: toastId,
        duration: 5000,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="cta" className="relative py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="relative overflow-hidden rounded-[28px] border border-ink-200/70 bg-gradient-to-br from-indigo-700 via-indigo-800 to-indigo-950 text-white shadow-lift">
          {/* decorative */}
          <div
            className="absolute inset-0 opacity-30 mix-blend-overlay"
            style={{
              backgroundImage: 'radial-gradient(rgba(255,255,255,.45) 1px, transparent 1px)',
              backgroundSize: '28px 28px',
            }}
          ></div>
          <div className="absolute -top-32 -right-32 w-[420px] h-[420px] rounded-full bg-teal-400/30 blur-3xl"></div>
          <div className="absolute -bottom-32 -left-32 w-[420px] h-[420px] rounded-full bg-indigo-300/20 blur-3xl"></div>

          <div className="relative grid lg:grid-cols-12 gap-10 p-10 lg:p-16 items-center">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[12px] text-white/80">
                <Rocket className="w-3.5 h-3.5" />
                Ready when you are
              </div>
              <h2 className="mt-5 text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.05]">
                Ready to transform your <span className="font-serif italic font-normal text-teal-300">construction workflow?</span>
              </h2>
              <p className="mt-5 text-white/80 text-lg max-w-xl">
                Join construction firms across India running tighter projects, leaner sites and cleaner books — with Construction ERP.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a href="#contact" className="bg-white text-indigo-800 hover:bg-ink-100 transition rounded-full px-5 py-3 text-sm font-semibold inline-flex items-center gap-2">
                  Request Demo <ArrowRight className="w-4 h-4" />
                </a>
                <a href="#contact" className="border border-white/30 hover:bg-white/10 transition rounded-full px-5 py-3 text-sm font-semibold inline-flex items-center gap-2">
                  Contact Sales
                </a>
              </div>
              <div className="mt-6 flex items-center gap-4 text-[12px] text-white/60">
                <span className="inline-flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-teal-300" />
                  30-day pilot
                </span>
                <span className="inline-flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-teal-300" />
                  Migration assistance
                </span>
                <span className="inline-flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-teal-300" />
                  Local support
                </span>
              </div>
            </div>

            {/* mini form card */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl bg-white/[0.07] border border-white/15 backdrop-blur-md p-6">
                <div className="text-sm font-semibold">Get a 20-min walkthrough</div>
                <div className="text-[12px] text-white/70 mt-1">Tell us a bit about your projects.</div>
                
                <form onSubmit={handleSubmit(onSubmit)} className="mt-5 space-y-3">
                  <div>
                    <label className="text-[11px] text-white/70">Full Name</label>
                    <input
                      type="text"
                      placeholder="John Doe"
                      className={`mt-1 w-full bg-white/10 border ${
                        errors.fullName ? 'border-red-400' : 'border-white/15'
                      } rounded-lg px-3 py-2.5 text-sm placeholder:text-white/40 outline-none focus:border-white/30`}
                      {...register('fullName', { required: 'Full name is required' })}
                    />
                    {errors.fullName && (
                      <span className="text-[10px] text-red-300 mt-0.5 block">{errors.fullName.message}</span>
                    )}
                  </div>

                  <div>
                    <label className="text-[11px] text-white/70">Work Email</label>
                    <input
                      type="email"
                      placeholder="you@company.com"
                      className={`mt-1 w-full bg-white/10 border ${
                        errors.email ? 'border-red-400' : 'border-white/15'
                      } rounded-lg px-3 py-2.5 text-sm placeholder:text-white/40 outline-none focus:border-white/30`}
                      {...register('email', {
                        required: 'Work email is required',
                        pattern: {
                          value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/,
                          message: 'Please enter a valid email address',
                        },
                      })}
                    />
                    {errors.email && (
                      <span className="text-[10px] text-red-300 mt-0.5 block">{errors.email.message}</span>
                    )}
                  </div>

                  <div>
                    <label className="text-[11px] text-white/70">Phone Number</label>
                    <input
                      type="tel"
                      placeholder="+91 98765 43210"
                      className={`mt-1 w-full bg-white/10 border ${
                        errors.phone ? 'border-red-400' : 'border-white/15'
                      } rounded-lg px-3 py-2.5 text-sm placeholder:text-white/40 outline-none focus:border-white/30`}
                      {...register('phone', {
                        required: 'Phone number is required',
                        pattern: {
                          value: /^\+?[0-9\s-]{10,15}$/,
                          message: 'Please enter a valid phone number',
                        },
                      })}
                    />
                    {errors.phone && (
                      <span className="text-[10px] text-red-300 mt-0.5 block">{errors.phone.message}</span>
                    )}
                  </div>

                  <div>
                    <label className="text-[11px] text-white/70">Company</label>
                    <input
                      type="text"
                      placeholder="Apex Build Pvt Ltd"
                      className={`mt-1 w-full bg-white/10 border ${
                        errors.company ? 'border-red-400' : 'border-white/15'
                      } rounded-lg px-3 py-2.5 text-sm placeholder:text-white/40 outline-none focus:border-white/30`}
                      {...register('company', { required: 'Company name is required' })}
                    />
                    {errors.company && (
                      <span className="text-[10px] text-red-300 mt-0.5 block">{errors.company.message}</span>
                    )}
                  </div>

                  <div>
                    <label className="text-[11px] text-white/70">Active sites</label>
                    <select
                      className="mt-1 w-full bg-white/10 border border-white/15 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-white/30"
                      {...register('employeeCount')}
                    >
                      <option className="text-ink-900" value="1 – 5 sites">1 – 5 sites</option>
                      <option className="text-ink-900" value="6 – 20 sites">6 – 20 sites</option>
                      <option className="text-ink-900" value="20+ sites">20+ sites</option>
                    </select>
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="mt-2 w-full bg-teal-400 text-ink-900 hover:bg-teal-300 disabled:bg-teal-400/50 disabled:cursor-not-allowed transition font-semibold text-sm rounded-lg px-4 py-2.5 inline-flex items-center justify-center gap-2"
                  >
                    {loading ? (
                      <>
                        Submitting...
                        <Loader2 className="w-4 h-4 animate-spin" />
                      </>
                    ) : (
                      <>
                        Book my demo <CalendarCheck className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
