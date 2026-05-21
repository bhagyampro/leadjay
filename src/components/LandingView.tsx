import React, { useState } from 'react';
import { Mail, Shield, Zap, Search, MessageSquare, Linkedin, ArrowRight, Check, Sparkles, Building, TrendingUp } from 'lucide-react';
import { motion } from 'motion/react';
import ThreeVisual from './ThreeVisual';

interface LandingViewProps {
  onStartExploring: () => void;
}

export default function LandingView({ onStartExploring }: LandingViewProps) {
  const [billingPeriod, setBillingPeriod] = useState<'monthly' | 'annual'>('monthly');
  const [roiLeads, setRoiLeads] = useState<number>(500);
  const [roiConversion, setRoiConversion] = useState<number>(3); // 3%

  const plans = [
    {
      name: 'Solo',
      price: billingPeriod === 'monthly' ? 49 : 39,
      description: 'Perfect for fractional executives and individual marketers.',
      features: [
        '1 Active Email Sender Account',
        '2,500 Lead Finder Credits/mo',
        'Basic AI Post Draft Generator',
        'Single Unibox Inbox (LinkedIn + Email)',
        'Standard HubSpot Sync'
      ],
      cta: 'Start Outbounding',
      popular: false
    },
    {
      name: 'Team',
      price: billingPeriod === 'monthly' ? 149 : 119,
      description: 'The recommended scale for high-growth tech companies & teams.',
      features: [
        '15 Active Sender Accounts',
        '10,000 Lead Finder Credits/mo',
        'Advanced Gemini AI Writing Assistant',
        'Multi-channel Unibox (WhatsApp + Twitter + LinkedIn + Mail)',
        'Advanced Sequence Builder with automated delay structures',
        'Full CRM Integration (Salesforce, HubSpot, Zapier)',
        'Priority Phone & Slack support'
      ],
      cta: 'Begin Growth Campaign',
      popular: true
    },
    {
      name: 'Agency',
      price: billingPeriod === 'monthly' ? 399 : 319,
      description: 'Uncapped volumes for lead generation agencies managing multi-tenancy.',
      features: [
        '50+ Active Sender Accounts',
        '50,000 Lead Finder Credits/mo',
        'Custom System Prompts & White-Labeled AI models',
        'Multi-tenant custom client folders',
        'Uncapped custom webhook event triggers',
        'Dedicated 1-on-1 Deliverability Architect'
      ],
      cta: 'Scale Your Agency',
      popular: false
    }
  ];

  // Calculate estimated ROI
  const estimatedMeetings = Math.max(1, Math.round(roiLeads * (roiConversion / 100)));
  const estimatedRevenue = estimatedMeetings * 1500; // $1,500 average close value

  return (
    <div id="landing-container" className="min-h-screen bg-slate-50 text-slate-800 font-sans antialiased overflow-x-hidden selection:bg-indigo-100 selection:text-indigo-900">
      {/* Homepage Top Navigation Menu */}
      <header className="sticky top-0 z-50 w-full bg-white/80 backdrop-blur-md border-b border-slate-200/80 transition-all duration-200">
        <div className="max-w-7xl mx-auto px-6 sm:px-12 md:px-16 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center font-black text-white text-sm transform hover:rotate-6 transition">
              L
            </div>
            <div>
              <span className="text-sm font-black tracking-tight text-slate-900 block leading-none">LeagenJ</span>
              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block font-mono mt-0.5">Control Studio</span>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="hidden md:flex items-center gap-8">
            <a href="#features-section" className="text-xs font-semibold text-slate-500 hover:text-slate-900 transition-all uppercase tracking-wider font-mono">Features</a>
            <a href="#calculator-section" className="text-xs font-semibold text-slate-500 hover:text-slate-900 transition-all uppercase tracking-wider font-mono">ROI Calculator</a>
            <a href="#pricing-section" className="text-xs font-semibold text-slate-500 hover:text-slate-900 transition-all uppercase tracking-wider font-mono">Pricing</a>
          </nav>

          {/* Actions / CTA */}
          <div className="flex items-center gap-4">
            <button
              onClick={onStartExploring}
              className="inline-flex items-center gap-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl px-4.5 py-2 text-xs font-bold transition shadow-md shadow-indigo-100 cursor-pointer"
            >
              <span>Launch App</span>
              <Sparkles className="w-3.5 h-3.5 text-white animate-pulse" />
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <div id="hero-section" className="relative pt-12 pb-20 px-6 sm:px-12 md:px-16 max-w-7xl mx-auto">
        {/* Glow effect */}
        <div className="absolute top-10 left-1/2 -translate-x-1/2 w-96 h-96 bg-indigo-500/5 blur-[140px] rounded-full pointer-events-none" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Description Column (7 cols) */}
          <motion.div 
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="lg:col-span-7 text-left space-y-6"
          >
            {/* Brand Tag */}
            <div id="brand-tag" className="inline-flex items-center gap-2 bg-indigo-50 border border-indigo-100 rounded-full px-4 py-1.5 text-xs text-indigo-700 font-bold">
              <Sparkles className="w-3.5 h-3.5 text-indigo-600 animate-spin" style={{ animationDuration: '6s' }} />
              <span>Free Supabase & Outbound Campaign Control Hub</span>
            </div>

            {/* Heading */}
            <h1 id="hero-heading" className="text-4xl sm:text-5xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 leading-[1.12]">
              Manage Outbound, Inbound, and Content From <span className="text-indigo-650 bg-gradient-to-r from-indigo-600 to-indigo-800 bg-clip-text">One Place</span>
            </h1>

            {/* Description */}
            <p id="hero-subtext" className="text-slate-500 text-sm sm:text-base leading-relaxed max-w-xl">
              The ultimate platform for modern growth teams. Build hyper-targeted lists of 300M+ professionals, orchestrate complex automated sequences, and manage all conversions in a unified multichannel inbox.
            </p>

            {/* CTA Buttons */}
            <div id="hero-ctas" className="flex flex-col sm:flex-row gap-4 items-center">
              <button
                id="btn-explore-now"
                onClick={onStartExploring}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold px-8 py-4 rounded-xl shadow-xl shadow-indigo-100 cursor-pointer transform hover:-translate-y-0.5 transition duration-200"
              >
                <span>Access Control Center Portal</span>
                <ArrowRight className="w-5 h-5 animate-pulse" />
              </button>
              <a
                href="#pricing-section"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white border border-slate-200 hover:bg-slate-50 text-indigo-650 font-semibold px-8 py-4 rounded-xl transition duration-200"
              >
                <span>View Free Tiers</span>
              </a>
            </div>
          </motion.div>

          {/* Right Constellation Frame Column (5 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: 'easeOut', delay: 0.2 }}
            className="lg:col-span-5 flex justify-center lg:justify-end xl:block"
          >
            {/* Elegant glassmorphic container/device frame */}
            <div className="w-full max-w-[450px] aspect-square rounded-3xl p-6 bg-white border border-slate-200 shadow-xl relative overflow-hidden group hover:border-indigo-200 transition-all duration-300">
              <div className="absolute top-4 left-4 flex gap-1.5 z-10">
                <span className="w-3 h-3 rounded-full bg-rose-400" />
                <span className="w-3 h-3 rounded-full bg-amber-400" />
                <span className="w-3 h-3 rounded-full bg-emerald-400" />
              </div>
              <div className="absolute top-4 right-4 z-10 flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
                <span className="text-[10px] text-slate-450 font-bold font-mono uppercase">Constellation Live</span>
              </div>

              {/* Three.js interactive visual constellation */}
              <div className="w-full h-full pt-4 relative">
                <ThreeVisual />
                {/* Embedded dynamic indicators on top of the Three visual to look incredibly finished */}
                <div className="absolute bottom-4 left-4 bg-slate-900/90 text-white rounded-2xl p-3 max-w-[200px] border border-white/5 shadow-2xl space-y-1 backdrop-blur-md">
                  <p className="text-[10px] text-indigo-400 font-bold uppercase font-mono tracking-wider">Campaign Velocity</p>
                  <p className="text-xs font-bold leading-none">124 active handshakes</p>
                  <p className="text-[8px] text-slate-400 font-medium">Auto-connecting via SMTP proxies...</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Stats strip */}
        <div id="hero-stats" className="mt-16 grid grid-cols-2 lg:grid-cols-4 gap-8 border-t border-slate-200 pt-10 w-full">
          <div className="flex flex-col items-center">
            <span className="text-3xl sm:text-4xl font-extrabold text-slate-900">300M+</span>
            <span className="text-xs sm:text-sm text-slate-500 mt-1">Verified B2B Leads</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-3xl sm:text-4xl font-extrabold text-indigo-600">12.9%</span>
            <span className="text-xs sm:text-sm text-slate-500 mt-1">Average Reply Rate</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-3xl sm:text-4xl font-extrabold text-slate-900">1,500+</span>
            <span className="text-xs sm:text-sm text-slate-500 mt-1">Active Tech Teams</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-3xl sm:text-4xl font-extrabold text-indigo-600">&lt; 5s</span>
            <span className="text-xs sm:text-sm text-slate-500 mt-1">CRM Sync Latency</span>
          </div>
        </div>
      </div>

      {/* Feature Grid Section */}
      <div id="features-section" className="bg-white py-24 px-6 sm:px-12 md:px-20 border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-xl mx-auto mb-16">
            <h2 id="feature-title" className="text-3xl font-extrabold text-slate-900">A Complete Multi-Channel Engine</h2>
            <p className="text-slate-500 mt-4">Why stack 5 different expensive platforms? LeagenJ integrates everything required for B2B growth into a single aesthetic control panel.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Find leads */}
            <div className="bg-slate-50 border border-slate-200/60 p-8 rounded-2xl hover:border-slate-300 transition duration-200">
              <div className="w-12 h-12 bg-indigo-50 border border-indigo-100 text-indigo-650 rounded-xl flex items-center justify-center mb-6">
                <Search className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">Dynamic Lead Finder</h3>
              <p className="text-slate-500 mt-2 text-sm leading-relaxed">
                Filter over 300 million active b2b emails, linkedin profiles, and corporate contacts in real-time. Instantly export to active outbound campaigns.
              </p>
            </div>

            {/* Campaign Sequencer */}
            <div className="bg-slate-50 border border-slate-200/60 p-8 rounded-2xl hover:border-slate-300 transition duration-200">
              <div className="w-12 h-12 bg-indigo-50 border border-indigo-100 text-indigo-650 rounded-xl flex items-center justify-center mb-6">
                <Zap className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">Intense Sequence Architect</h3>
              <p className="text-slate-500 mt-2 text-sm leading-relaxed">
                Coordinate automated messages across LinkedIn, Cold Email, Twitter DMs, and WhatsApp. Tailor wait delay times and trigger conditions natively.
              </p>
            </div>

            {/* Unified Multichannel Unibox */}
            <div className="bg-slate-50 border border-slate-200/60 p-8 rounded-2xl hover:border-slate-300 transition duration-200">
              <div className="w-12 h-12 bg-indigo-50 border border-indigo-100 text-indigo-650 rounded-xl flex items-center justify-center mb-6">
                <MessageSquare className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">Unified Conversions Unibox</h3>
              <p className="text-slate-500 mt-2 text-sm leading-relaxed">
                Eliminate browser tab fatigue. Read, write, and review LinkedIn responses, custom emails, and WhatsApp leads in a beautiful threaded inbox interface.
              </p>
            </div>

            {/* AI Copywriting */}
            <div className="bg-slate-50 border border-slate-200/60 p-8 rounded-2xl hover:border-slate-300 transition duration-200">
              <div className="w-12 h-12 bg-indigo-50 border border-indigo-100 text-indigo-650 rounded-xl flex items-center justify-center mb-6">
                <Sparkles className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">AI Content Assistant</h3>
              <p className="text-slate-500 mt-2 text-sm leading-relaxed">
                Empowered by Gemini AI. Instantly convert scattered raw ideas into highly optimized, catchy content pieces tailored for modern B2B networking hooks.
              </p>
            </div>

            {/* Live Analytics */}
            <div className="bg-slate-50 border border-slate-200/60 p-8 rounded-2xl hover:border-slate-300 transition duration-200">
              <div className="w-12 h-12 bg-indigo-50 border border-indigo-100 text-indigo-650 rounded-xl flex items-center justify-center mb-6">
                <TrendingUp className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">Comprehensive Metrics</h3>
              <p className="text-slate-500 mt-2 text-sm leading-relaxed">
                Inspect deliverability curves, engagement indexes, response ratios, and individual advisor leaderboard states inside modular vector chart graphs.
              </p>
            </div>

            {/* CRM integration */}
            <div className="bg-slate-50 border border-slate-200/60 p-8 rounded-2xl hover:border-slate-300 transition duration-200">
              <div className="w-12 h-12 bg-indigo-50 border border-indigo-100 text-indigo-650 rounded-xl flex items-center justify-center mb-6">
                <Building className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">CRM Synchronization</h3>
              <p className="text-slate-500 mt-2 text-sm leading-relaxed">
                Connect natively with Salesforce, HubSpot, and Zapier Webhooks. Automated pause triggers ensure a lead never gets multi-pitched when they respond.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive ROI Calculator */}
      <div id="calculator-section" className="py-24 px-6 sm:px-12 md:px-20 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 bg-white border border-slate-200 rounded-3xl p-8 sm:p-12 relative overflow-hidden shadow-sm">
          <div className="absolute -right-20 -bottom-20 w-80 h-80 bg-indigo-500/5 blur-[100px] rounded-full pointer-events-none" />

          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">Calculate Your Outbound Compound Yield</h2>
            <p className="text-slate-500 mt-4 text-sm leading-relaxed">
              LeagenJ customers report an average 3.5x boost in book rate after migrating from legacy single-channel email sequences. Adjust the dials to simulate your estimated growth trajectory.
            </p>

            <div className="mt-8 space-y-6">
              <div>
                <div className="flex justify-between text-sm font-semibold mb-2">
                  <span className="text-slate-600">Monthly Leads Scaled</span>
                  <span className="text-indigo-600 font-bold">{roiLeads.toLocaleString()} leads</span>
                </div>
                <input
                  type="range"
                  min="100"
                  max="10000"
                  step="100"
                  value={roiLeads}
                  onChange={(e) => setRoiLeads(Number(e.target.value))}
                  className="w-full accent-indigo-600 h-2 bg-slate-100 rounded-lg cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-sm font-semibold mb-2">
                  <span className="text-slate-600">Outbound Reply/Book Rate</span>
                  <span className="text-indigo-600 font-bold">{roiConversion}%</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="15"
                  step="0.5"
                  value={roiConversion}
                  onChange={(e) => setRoiConversion(Number(e.target.value))}
                  className="w-full accent-indigo-600 h-2 bg-slate-100 rounded-lg cursor-pointer"
                />
              </div>
            </div>
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
            <div className="space-y-6">
              <div className="flex justify-between items-center pb-4 border-b border-slate-200">
                <span className="text-xs text-slate-500 uppercase tracking-wider font-bold">Estimated Meetings Booked</span>
                <span className="text-2xl font-extrabold text-slate-900">{estimatedMeetings} meetings</span>
              </div>
              <div className="flex justify-between items-center pb-4 border-b border-slate-200">
                <span className="text-xs text-slate-500 uppercase tracking-wider font-bold">Close Rate Proxy (20%)</span>
                <span className="text-xl font-bold text-slate-700">{Math.max(1, Math.round(estimatedMeetings * 0.2))} Closings</span>
              </div>
              <div className="flex flex-col justify-center pt-2">
                <span className="text-xs text-slate-400 font-semibold mb-1">Estimated Incremental Pipeline Value</span>
                <span className="text-3xl sm:text-4xl font-black text-indigo-600">${estimatedRevenue.toLocaleString()} <span className="text-xs text-slate-400 font-medium font-sans">/mo</span></span>
              </div>
            </div>

            <button
              onClick={onStartExploring}
              className="mt-8 w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-xl font-bold text-sm tracking-wide transition duration-150 cursor-pointer shadow-lg shadow-indigo-100"
            >
              Verify Pipeline inside Demo
            </button>
          </div>
        </div>
      </div>

      {/* Pricing Section */}
      <div id="pricing-section" className="bg-slate-50 py-24 border-t border-slate-200 px-6 sm:px-12 md:px-20">
        <div id="pricing-container" className="max-w-7xl mx-auto">
          <div className="text-center max-w-xl mx-auto mb-16">
            <h2 className="text-3xl font-extrabold text-slate-900">Transparent, Margin-Friendly Plans</h2>
            <p className="text-slate-500 mt-4 text-sm">Empower your entire sales pipeline. Upgrade, downgrade, or cancel anytime.</p>

            {/* Toggle switch Button */}
            <div className="inline-flex items-center gap-1.5 bg-white border border-slate-200 p-1.5 rounded-xl mt-8 shadow-sm">
              <button
                type="button"
                onClick={() => setBillingPeriod('monthly')}
                className={`px-4 py-2 text-xs font-bold rounded-lg cursor-pointer transition ${billingPeriod === 'monthly' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-slate-800'}`}
              >
                Monthly Plan
              </button>
              <button
                type="button"
                onClick={() => setBillingPeriod('annual')}
                className={`px-4 py-2 text-xs font-bold rounded-lg cursor-pointer transition ${billingPeriod === 'annual' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-slate-800'}`}
              >
                Yearly Save 20%
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-start">
            {plans.map((plan) => (
              <div
                key={plan.name}
                className={`relative bg-white rounded-2xl p-8 border ${plan.popular ? 'border-indigo-600 ring-1 ring-indigo-600/25' : 'border-slate-200'} flex flex-col justify-between min-h-[500px] transition-all hover:scale-[1.01] shadow-sm`}
              >
                {plan.popular && (
                  <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-indigo-600 text-white text-[10px] font-extrabold tracking-wider uppercase px-4 py-1.5 rounded-full">
                    Highly Recommended
                  </span>
                )}

                <div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2">{plan.name}</h3>
                  <p className="text-xs text-slate-500 leading-relaxed mb-6">{plan.description}</p>

                  <div className="flex items-baseline gap-2 mb-6 border-b border-slate-100 pb-6">
                    <span className="text-4xl font-extrabold text-slate-900">${plan.price}</span>
                    <span className="text-sm text-slate-400 font-sans">/mo</span>
                  </div>

                  <ul className="space-y-3.5 mb-8">
                    {plan.features.map((feat) => (
                      <li key={feat} className="flex gap-2.5 items-start text-xs text-slate-600">
                        <Check className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={onStartExploring}
                  className={`w-full py-3.5 rounded-xl font-bold text-xs tracking-wider uppercase transition cursor-pointer ${plan.popular ? 'bg-indigo-600 text-white shadow-lg hover:bg-indigo-700 hover:shadow-indigo-100' : 'bg-slate-100 hover:bg-slate-200 text-slate-700'}`}
                >
                  {plan.cta}
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Landing Footer */}
      <footer className="bg-white border-t border-slate-200 py-12 px-6 sm:px-12 md:px-20 text-center">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 bg-indigo-600 rounded-lg flex items-center justify-center font-black text-white text-sm">
              L
            </div>
            <span className="text-lg font-black tracking-tight text-slate-900">LeagenJ</span>
          </div>

          <p className="text-slate-400 text-xs font-mono uppercase">
            © 2026 LeagenJ Suite. All rights reserved. Built using Sleek Interface.
          </p>

          <button
            onClick={onStartExploring}
            className="text-indigo-600 hover:text-indigo-700 text-xs font-semibold underline underline-offset-4 cursor-pointer"
          >
            Go Straight to Workspace Application →
          </button>
        </div>
      </footer>
    </div>
  );
}
