import React, { useState } from 'react';
import LandingView from './components/LandingView';
import UniboxView from './components/UniboxView';
import CampaignView from './components/CampaignView';
import LeadFinderView from './components/LeadFinderView';
import AssistantView from './components/AssistantView';
import MetricsView from './components/MetricsView';
import TeamView from './components/TeamView';
import IntegrationsView from './components/IntegrationsView';
import { initialCampaigns } from './data';
import { Campaign } from './types';
import { Sparkles, MessageSquare, Compass, Send, BarChart3, Users, Settings2, Bell, LogOut, ChevronRight, Play, UserCheck, ShieldCheck } from 'lucide-react';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<'landing' | 'portal'>('landing');
  const [activeTab, setActiveTab] = useState<'unibox' | 'campaigns' | 'finder' | 'assistant' | 'metrics' | 'team' | 'integrations'>('unibox');
  const [campaigns, setCampaigns] = useState<Campaign[]>(initialCampaigns);
  const [showNotifications, setShowNotifications] = useState<boolean>(false);

  // Success notifications logs list
  const notifications = [
    { id: 'n1', text: 'Stripe SaaS sequence completed for Claire Dupont.', time: '5 mins ago' },
    { id: 'n2', text: '18 active LinkedIn invitation handshakes queued.', time: '2 hours ago' },
    { id: 'n3', text: 'HubSpot synchronization completed successfully.', time: 'Yesterday' }
  ];

  // Callback to increase target metrics when lead is added via lead finder
  const handleAddLeadCountToCampaign = (count: number) => {
    setCampaigns(prev => prev.map(camp => {
      if (camp.id === 'camp-1') {
        return {
          ...camp,
          sentCount: camp.sentCount + count,
          conversionPercentage: Number(((camp.replyCount / (camp.sentCount + count)) * 100).toFixed(1))
        };
      }
      return camp;
    }));
  };

  if (currentScreen === 'landing') {
    return (
      <LandingView onStartExploring={() => setCurrentScreen('portal')} />
    );
  }

  return (
    <div id="portal-root" className="min-h-screen bg-slate-50 text-slate-900 font-sans antialiased overflow-x-hidden selection:bg-indigo-100 selection:text-indigo-900 flex flex-col justify-between">
      {/* Top navigation Header bar */}
      <header className="bg-white border-b border-slate-200 py-3.5 px-6 sm:px-12 flex justify-between items-center relative z-20">
        <div className="flex items-center gap-2 sm:gap-4">
          <button
            onClick={() => setCurrentScreen('landing')}
            className="flex items-center gap-2 text-left cursor-pointer group"
          >
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center font-black text-white text-sm transform group-hover:rotate-12 transition">
              L
            </div>
            <div>
              <span className="text-sm font-black tracking-tight text-slate-900 block leading-none">LeagenJ</span>
              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block font-mono mt-0.5">Control Studio</span>
            </div>
          </button>

          <ChevronRight className="w-4 h-4 text-slate-400 hidden sm:block" />

          {/* Quick Screen return shortcut */}
          <button
            onClick={() => setCurrentScreen('landing')}
            className="hidden sm:inline-flex text-[10px] bg-slate-50 hover:bg-slate-105 border border-slate-200 text-slate-500 hover:text-slate-800 px-3 py-1.5 rounded-xl font-bold transition cursor-pointer"
          >
            ← Back to Marketing Site
          </button>
        </div>

        {/* Header Right controllers */}
        <div className="flex items-center gap-3">
          {/* Diagnostic Notification center */}
          <div className="relative">
            <button
              onClick={() => setShowNotifications(!showNotifications)}
              className="p-2 sm:p-2.5 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-xl text-slate-500 hover:text-slate-800 transition cursor-pointer relative"
            >
              <Bell className="w-4.5 h-4.5" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-indigo-600" />
            </button>

            {showNotifications && (
              <div className="absolute right-0 mt-3 w-80 bg-white border border-slate-200 rounded-2xl shadow-xl p-4 space-y-3 z-30">
                <h4 className="text-[10px] text-slate-400 font-extrabold uppercase tracking-wide tracking-wider border-b border-slate-100 pb-2">
                  Outbound Diagnostic Logs
                </h4>
                {notifications.map(notif => (
                  <div key={notif.id} className="text-xs space-y-1">
                    <p className="text-slate-700 font-medium">{notif.text}</p>
                    <span className="text-[10px] text-slate-400 font-mono font-bold uppercase">{notif.time}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* User profile strip */}
          <div className="flex items-center gap-2.5 bg-slate-50 border border-slate-205 px-3.5 py-1.5 rounded-xl">
            <img
              src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80"
              alt="Jennifer Aniston"
              className="w-7 h-7 rounded-full object-cover border border-slate-200"
            />
            <div className="hidden md:block text-left leading-none">
              <p className="text-[11px] font-bold text-slate-800">Jennifer Aniston</p>
              <span className="text-[9px] text-indigo-600 font-bold uppercase font-mono tracking-wider">Admin Pool</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Container Layout */}
      <main className="flex-1 py-8 px-6 sm:px-12 max-w-7xl mx-auto w-full space-y-8">
        {/* Horizontal Navigation tabs section */}
        <div id="portal-navigation-tabs" className="flex flex-wrap items-center gap-1.5 bg-white border border-slate-200 p-1.5 rounded-2xl w-fit max-w-full overflow-x-auto pb-2 sm:pb-1.5">
          {[
            { id: 'unibox', label: 'Conversions Unibox', icon: <MessageSquare className="w-4 h-4" /> },
            { id: 'campaigns', label: 'Outbound Sequencer', icon: <Send className="w-4 h-4" /> },
            { id: 'finder', label: 'B2B Lead Finder', icon: <Compass className="w-4 h-4" /> },
            { id: 'assistant', label: 'AI Content Architect', icon: <Sparkles className="w-4 h-4" /> },
            { id: 'metrics', label: 'Deliverability Metrics', icon: <BarChart3 className="w-4 h-4" /> },
            { id: 'team', label: 'Team Accounts', icon: <Users className="w-4 h-4" /> },
            { id: 'integrations', label: 'CRM Sync', icon: <Settings2 className="w-4 h-4" /> }
          ].map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveTab(tab.id as any);
                  setShowNotifications(false);
                }}
                className={`flex items-center gap-2 px-4 py-3 rounded-xl text-xs font-bold transition cursor-pointer whitespace-nowrap ${isActive ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-500 hover:text-slate-800 hover:bg-slate-50'}`}
              >
                {tab.icon}
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Tab screen render engine */}
        <div id="tab-outlet-canvas" className="min-h-[550px] transition-all duration-300">
          {activeTab === 'unibox' && <UniboxView />}
          {activeTab === 'campaigns' && (
            <CampaignView
              campaignState={campaigns}
              setCampaignState={setCampaigns}
            />
          )}
          {activeTab === 'finder' && (
            <LeadFinderView onAddLeadToCampaign={handleAddLeadCountToCampaign} />
          )}
          {activeTab === 'assistant' && <AssistantView />}
          {activeTab === 'metrics' && <MetricsView />}
          {activeTab === 'team' && <TeamView />}
          {activeTab === 'integrations' && <IntegrationsView />}
        </div>
      </main>

      {/* Platform global Footer credits */}
      <footer className="bg-white border-t border-slate-200 py-6 px-6 sm:px-12 text-center mt-12">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4 text-slate-400 text-xs font-semibold uppercase tracking-wider font-mono">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-indigo-600 shrink-0" />
            <span>AERO MODERNIST DELIVERABILITY SYSTEM SECURED</span>
          </div>
          <div>
            <span>STACK: VITE • REACT 19 • RECHARTS • GEMINI 3.5 AI</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
