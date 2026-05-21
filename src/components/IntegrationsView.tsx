import React, { useState } from 'react';
import { CrmIntegration } from '../types';
import { initialIntegrations } from '../data';
import { ToggleLeft, ToggleRight, Check, Link2, ExternalLink, ShieldAlert, KeyRound, Radio, Info } from 'lucide-react';

export default function IntegrationsView() {
  const [integrations, setIntegrations] = useState<CrmIntegration[]>(initialIntegrations);
  const [activeConfigId, setActiveConfigId] = useState<string | null>(null);
  const [customRequest, setCustomRequest] = useState<string>('');
  const [apiFields, setApiFields] = useState<Record<string, string>>({
    'int-hubspot': 'hs_pat_live_9041_replica_key_valid',
    'int-zapier': 'https://hooks.zapier.com/hooks/catch/9412/leagenj/',
    'int-gmail': 'smtp.gmail.com'
  });

  const handleToggleConnect = (id: string, isCurrentlyConnected: boolean) => {
    setIntegrations(prev => prev.map(integration => {
      if (integration.id === id) {
        const nextState = !isCurrentlyConnected;
        return {
          ...integration,
          isConnected: nextState,
          apiConfigured: nextState ? integration.apiConfigured : false
        };
      }
      return integration;
    }));

    if (!isCurrentlyConnected) {
      setActiveConfigId(id);
    } else {
      setActiveConfigId(null);
    }
  };

  const handleSaveApiParams = (id: string) => {
    setIntegrations(prev => prev.map(integration => {
      if (integration.id === id) {
        return {
          ...integration,
          apiConfigured: true,
          isConnected: true
        };
      }
      return integration;
    }));
    setActiveConfigId(null);
    alert("⚡ API Handshake completed! Real-time synchronization parameters validated.");
  };

  const handleCustomRequestSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customRequest.trim()) return;

    alert(`📬 Workspace request registered! LeagenJ deliverability technicians will investigate a native connector for: "${customRequest}".`);
    setCustomRequest('');
  };

  return (
    <div id="integrations-view-layout" className="space-y-8 font-sans">
      {/* Title description bar */}
      <div className="bg-white p-6 border border-slate-200 rounded-2xl shadow-sm">
        <h1 className="text-xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
          <span>Enterprise CRM Integrations</span>
          <span className="text-[10px] bg-indigo-50 text-indigo-705 border border-indigo-100 font-bold px-2 py-0.5 rounded-full font-mono uppercase">
            Synchronized
          </span>
        </h1>
        <p className="text-xs text-slate-500 leading-relaxed mt-1">
          Bridge outbound replies instantly. Outbound campaigns automatically pause sequence delivery nodes the moment a lead answers on any synchronized channel.
        </p>
      </div>

      {/* Grid of integrations */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {integrations.map((int) => {
          const isConfigOpen = activeConfigId === int.id;
          const isConnected = int.isConnected && int.apiConfigured;

          return (
            <div
              key={int.id}
              className={`bg-white border rounded-2xl p-5 hover:border-slate-300 hover:shadow-sm transition flex flex-col justify-between ${isConnected ? 'border-indigo-600 ring-1 ring-indigo-600/10' : 'border-slate-200'}`}
            >
              <div>
                {/* Card head logo and toggle */}
                <div className="flex justify-between items-center mb-4">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-slate-50 border border-slate-200 flex items-center justify-center font-extrabold text-indigo-600 text-sm">
                      {int.name.substring(0, 2)}
                    </div>
                    <div>
                      <h3 className="text-xs font-bold text-slate-800 leading-none">{int.name}</h3>
                      <span className="text-[9px] text-slate-450 font-bold uppercase font-mono">{int.type}</span>
                    </div>
                  </div>

                  <button
                    onClick={() => handleToggleConnect(int.id, int.isConnected)}
                    className="text-slate-400 hover:text-slate-600 transition cursor-pointer"
                  >
                    {int.isConnected ? (
                      <ToggleRight className="w-9 h-9 text-indigo-605 text-indigo-600" />
                    ) : (
                      <ToggleLeft className="w-9 h-9 text-slate-300" />
                    )}
                  </button>
                </div>

                <p className="text-xs text-slate-500 leading-relaxed min-h-[48px]">
                  {int.description}
                </p>

                {/* Connected / disconnected statuses details */}
                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-[10px] uppercase font-mono font-bold tracking-wider animate-none">
                  <span className="text-slate-400">API Connection Status</span>
                  {isConnected ? (
                    <span className="text-indigo-600 flex items-center gap-1">
                      <Check className="w-3.5 h-3.5 text-indigo-600" />
                      <span>Active</span>
                    </span>
                  ) : int.isConnected && !int.apiConfigured ? (
                    <span className="text-amber-605 text-amber-600 flex items-center gap-1 animate-pulse">
                      <ShieldAlert className="w-3.5 h-3.5" />
                      <span>Missing Token</span>
                    </span>
                  ) : (
                    <span className="text-slate-400">Disconnected</span>
                  )}
                </div>
              </div>

              {/* Configure drawer modal element inside card */}
              {isConfigOpen && (
                <div className="mt-4 pt-4 bg-slate-50 border border-slate-200 p-4 rounded-xl space-y-4">
                  <div className="flex items-center gap-1.5 text-indigo-600 text-[10px] font-bold uppercase tracking-wider font-mono">
                    <KeyRound className="w-3.5 h-3.5 text-indigo-600" />
                    <span>Configure Access API</span>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] text-slate-500 font-bold">
                      {int.id === 'int-gmail' ? 'SMTP HOST ADDRESS / USER' : int.id === 'int-zapier' ? 'WEBHOOK TARGET PATH' : 'PRIVATE ACCESS BEARER TOKEN'}
                    </label>
                    <input
                      type="text"
                      value={apiFields[int.id] || ''}
                      onChange={(e) => setApiFields({ ...apiFields, [int.id]: e.target.value })}
                      placeholder={int.id === 'int-gmail' ? 'smtp.gmail.com' : 'sk_live_90...'}
                      className="w-full bg-white text-xs text-slate-800 border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:border-indigo-500"
                    />
                  </div>

                  <div className="flex gap-2 justify-end pt-1">
                    <button
                      onClick={() => setActiveConfigId(null)}
                      className="text-[9px] text-slate-400 hover:text-slate-700 font-bold uppercase px-2 py-1.5 rounded"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={() => handleSaveApiParams(int.id)}
                      className="bg-indigo-600 text-white text-[10px] font-bold uppercase px-3 py-1.5 rounded-lg hover:bg-indigo-700 shadow-md shadow-indigo-100"
                    >
                      Verify Token
                    </button>
                  </div>
                </div>
              )}

              {/* Standard active connection indicator strip */}
              {!isConfigOpen && isConnected && (
                <div className="mt-4 bg-indigo-50/50 border border-indigo-100 p-2.5 rounded-xl flex items-center gap-2 text-[11px] text-slate-600 font-semibold">
                  <Link2 className="w-4 h-4 text-indigo-600 shrink-0" />
                  <span className="truncate">Connected via: <span className="font-mono text-indigo-700 font-bold text-[10px]">{apiFields[int.id]?.substring(0, 16) || 'OAuth token'}...</span></span>
                </div>
              )}
            </div>
          );
        })}

        {/* Custom connector requester card (3 columns) */}
        <div className="bg-white border border-dashed border-slate-250 rounded-2xl p-5 flex flex-col justify-between shadow-sm">
          <div>
            <div className="flex gap-2 items-center mb-3">
              <Radio className="w-4 h-4 text-indigo-600 animate-pulse shrink-0" />
              <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider">Custom Connectors</h3>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed mb-4">
              Need to route messages to ActiveCampaign, Zoho CRM, HighLevel, or a custom internal SQL backend system? Submit suggestions directly to development.
            </p>
          </div>

          <form onSubmit={handleCustomRequestSubmit} className="space-y-3 pt-3 border-t border-slate-100">
            <input
              type="text"
              placeholder="e.g. Zoho Enterprise CRM..."
              value={customRequest}
              onChange={(e) => setCustomRequest(e.target.value)}
              className="w-full bg-slate-50 text-[11px] text-slate-800 border border-slate-200 rounded-xl px-3.5 py-2.5 focus:outline-none focus:border-indigo-508"
            />
            <button
              type="submit"
              className="w-full bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-605 text-slate-600 py-2 rounded-xl text-xs font-bold transition cursor-pointer"
            >
              Request Custom Integration
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
