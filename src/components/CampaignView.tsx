import React, { useState } from 'react';
import { Campaign, CampaignNode } from '../types';
import { initialCampaigns } from '../data';
import { Play, Pause, Plus, Trash2, ArrowDown, Settings, Sliders, CheckSquare, Sparkles, MessageSquare, Mail, Eye, Clock, HelpCircle, Save } from 'lucide-react';

interface CampaignViewProps {
  campaignState: Campaign[];
  setCampaignState: React.Dispatch<React.SetStateAction<Campaign[]>>;
}

export default function CampaignView({ campaignState, setCampaignState }: CampaignViewProps) {
  const [selectedCampId, setSelectedCampId] = useState<string>('camp-1');
  const [activeNodeEditId, setActiveNodeEditId] = useState<string | null>('node-2');
  const [nodeFilterState, setNodeFilterState] = useState<'all' | 'emails' | 'delays'>('all');

  const selectedCampaign = campaignState.find(c => c.id === selectedCampId) || campaignState[0];

  const toggleCampaignStatus = (id: string) => {
    setCampaignState(prev => prev.map(camp => {
      if (camp.id === id) {
        return {
          ...camp,
          status: camp.status === 'active' ? 'paused' : 'active'
        };
      }
      return camp;
    }));
  };

  // Add a new node to the active sequence
  const handleAddNewNode = (type: 'linkedin_connect' | 'linkedin_message' | 'email_send' | 'delay' | 'followup') => {
    const newNodeId = `node-dyn-${Date.now()}`;
    let title = '';
    let description = '';
    let configObj: Record<string, any> = {};

    if (type === 'linkedin_connect') {
      title = 'LinkedIn: Automatic Connect';
      description = 'Sends invitation card to target lead with custom greetings.';
      configObj = { customNote: 'Hey {{Name}}, let\'s connect on Sales strategies!' };
    } else if (type === 'linkedin_message') {
      title = 'LinkedIn: Warm Message';
      description = 'Hyper-personalized direct message response loop.';
      configObj = { body: 'Loved your post! What\'s your secret?' };
    } else if (type === 'email_send') {
      title = 'Email Sequence: Pitch Core';
      description = 'Cold pitch sent to corporate email index.';
      configObj = { subject: 'Automated expansion proposal', body: 'Hi {{First_Name}}...' };
    } else if (type === 'delay') {
      title = 'Delay Node Execution';
      description = 'Pause subsequent nodes for configurable business days value.';
      configObj = { waitTime: 3 };
    } else {
      title = 'Interactive Social Like';
      description = 'Automatic Feed interaction on prospect page to build trust.';
      configObj = { actions: ['like_recent', 'read_articles'] };
    }

    const newNode: CampaignNode = {
      id: newNodeId,
      type,
      title,
      description,
      status: 'configured',
      durationDays: type === 'delay' ? 3 : undefined,
      config: configObj
    };

    setCampaignState(prev => prev.map(camp => {
      if (camp.id === selectedCampaign.id) {
        const endNodeIndex = camp.nodes.findIndex(n => n.type === 'end');
        let updatedNodes = [...camp.nodes];
        if (endNodeIndex !== -1) {
          updatedNodes.splice(endNodeIndex, 0, newNode);
        } else {
          updatedNodes.push(newNode);
        }
        return { ...camp, nodes: updatedNodes };
      }
      return camp;
    }));

    setActiveNodeEditId(newNodeId);
  };

  const handleDeleteNode = (nodeId: string) => {
    setCampaignState(prev => prev.map(camp => {
      if (camp.id === selectedCampaign.id) {
        return {
          ...camp,
          nodes: camp.nodes.filter(n => n.id !== nodeId)
        };
      }
      return camp;
    }));
  };

  const handleUpdateNodeConfig = (nodeId: string, updatedFields: Record<string, any>, updatedTitle?: string) => {
    setCampaignState(prev => prev.map(camp => {
      if (camp.id === selectedCampaign.id) {
        return {
          ...camp,
          nodes: camp.nodes.map(node => {
            if (node.id === nodeId) {
              return {
                ...node,
                title: updatedTitle || node.title,
                config: { ...node.config, ...updatedFields }
              };
            }
            return node;
          })
        };
      }
      return camp;
    }));
    alert("Sequence configured successfully.");
  };

  const getIconForType = (type: string) => {
    switch (type) {
      case 'target_audience':
        return <Sliders className="w-4 h-4 text-indigo-600" />;
      case 'linkedin_connect':
        return <Sparkles className="w-4 h-4 text-blue-500" />;
      case 'linkedin_message':
        return <MessageSquare className="w-4 h-4 text-indigo-500" />;
      case 'email_send':
        return <Mail className="w-4 h-4 text-orange-500" />;
      case 'delay':
        return <Clock className="w-4 h-4 text-amber-500" />;
      case 'end':
        return <CheckSquare className="w-4 h-4 text-emerald-500" />;
      default:
        return <Eye className="w-4 h-4 text-purple-500" />;
    }
  };

  return (
    <div id="campaign-view-layout" className="grid grid-cols-1 lg:grid-cols-12 gap-8 font-sans">
      {/* Sidebar: Lists active campaigns & sequence builders triggers */}
      <div className="lg:col-span-4 space-y-6">
        <div className="bg-white border border-slate-200 shadow-sm rounded-2xl p-6 space-y-5">
          <div className="flex justify-between items-center pb-4 border-b border-slate-100">
            <h2 className="text-xs font-black text-slate-805 tracking-wide uppercase">Active Campaigns</h2>
            <button
              onClick={() => {
                const name = prompt("Name your outreach campaign:");
                if (!name) return;
                const newCamp: Campaign = {
                  id: `camp-dyn-${Date.now()}`,
                  name,
                  status: 'draft',
                  selectedTemplate: 'custom_sequencing_v1',
                  sentCount: 0,
                  replyCount: 0,
                  conversionPercentage: 0,
                  nodes: [
                    { id: `n-1-${Date.now()}`, type: 'target_audience', title: 'Target segment configure', description: 'Click edit to configure filters', config: {} },
                    { id: `n-2-${Date.now()}`, type: 'end', title: 'Stop on reply', description: 'Pause outbound on conversions', config: {} }
                  ]
                };
                setCampaignState(prev => [...prev, newCamp]);
              }}
              className="text-[10px] bg-indigo-600 hover:bg-indigo-700 text-white px-2.5 py-1.5 rounded-xl font-bold transition flex items-center gap-1 cursor-pointer shadow-sm"
            >
              <Plus className="w-3 h-3" />
              <span>Create Campaign</span>
            </button>
          </div>

          <div className="space-y-3">
            {campaignState.map(camp => {
              const isActive = camp.id === selectedCampaign.id;
              return (
                <div
                  key={camp.id}
                  className={`p-4 rounded-xl border transition flex flex-col justify-between ${isActive ? 'bg-indigo-50/30 border-indigo-500/50' : 'bg-white border-slate-200'}`}
                >
                  <div className="flex justify-between items-start mb-2">
                    <button
                      onClick={() => setSelectedCampId(camp.id)}
                      className={`text-left font-bold text-xs hover:text-indigo-600 transition cursor-pointer ${isActive ? 'text-indigo-700' : 'text-slate-800'}`}
                    >
                      {camp.name}
                    </button>

                    <button
                      onClick={() => toggleCampaignStatus(camp.id)}
                      className={`px-2 py-0.5 text-[9px] font-bold border rounded-full transition cursor-pointer ${camp.status === 'active' ? 'bg-indigo-50 border-indigo-150 text-indigo-700' : 'bg-slate-50 border-slate-202 text-slate-500'}`}
                    >
                      {camp.status.toUpperCase()}
                    </button>
                  </div>

                  <div className="flex justify-between items-center text-[10px] text-slate-500 font-semibold mt-2 font-mono">
                    <span>Replies: {camp.replyCount} ({camp.conversionPercentage}%)</span>
                    <span>Pushed: {camp.sentCount}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Modular Step triggers list */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
          <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider mb-4 flex items-center gap-2">
            <Plus className="w-4 h-4 text-indigo-600" />
            <span>Interactive Node Elements</span>
          </h3>
          <p className="text-[11px] text-slate-455 leading-relaxed mb-4">
            Click an element below to append it into your sequence flow structure dynamically. Nodes process from top to bottom.
          </p>

          <div className="grid grid-cols-1 gap-2">
            {[
              { type: 'linkedin_connect', label: 'LinkedIn Invitation', icon: <Sparkles className="text-blue-500 w-3.5 h-3.5" /> },
              { type: 'linkedin_message', label: 'LinkedIn DM sequence', icon: <MessageSquare className="text-indigo-500 w-3.5 h-3.5" /> },
              { type: 'email_send', label: 'SMTP Cold Email send', icon: <Mail className="text-orange-500 w-3.5 h-3.5" /> },
              { type: 'delay', label: 'Delay Wait Timers', icon: <Clock className="text-amber-500 w-3.5 h-3.5" /> },
              { type: 'followup', label: 'Automatic Feed Interaction', icon: <Eye className="text-purple-500 w-3.5 h-3.5" /> }
            ].map(step => (
              <button
                key={step.type}
                onClick={() => handleAddNewNode(step.type as any)}
                className="w-full text-left p-3 bg-slate-50 border border-slate-200 hover:border-slate-350 hover:bg-slate-100/50 rounded-xl transition cursor-pointer flex items-center gap-3 text-xs text-slate-700 font-bold"
              >
                {step.icon}
                <span>{step.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main flowchart sequencing view (8 columns) */}
      <div className="lg:col-span-8 space-y-6">
        {/* Campaign general details strip block */}
        <div className="bg-white border border-slate-205 rounded-2xl p-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 shadow-sm">
          <div>
            <span className="text-[9px] font-mono bg-slate-50 text-slate-500 border border-slate-200 px-2 py-0.5 rounded uppercase font-bold tracking-wider">
              {selectedCampaign.status} SEQUENCE FLOW
            </span>
            <h1 className="text-lg font-extrabold text-slate-900 tracking-tight mt-1">
              {selectedCampaign.name} Pipeline Structure
            </h1>
          </div>

          <div className="flex gap-4 items-center">
            <div className="text-center bg-slate-50 px-4 py-2 rounded-xl border border-slate-150 font-mono">
              <p className="text-[10px] text-slate-450 uppercase font-bold">MESSAGES SENT</p>
              <p className="text-sm font-black text-slate-800">{selectedCampaign.sentCount}</p>
            </div>
            <div className="text-center bg-slate-50 px-4 py-2 rounded-xl border border-slate-150 font-mono">
              <p className="text-[10px] text-slate-450 font-bold uppercase font-bold">REPLY CONV %</p>
              <p className="text-sm font-black text-indigo-600">{selectedCampaign.conversionPercentage}%</p>
            </div>
          </div>
        </div>

        {/* The flowchart workflow pipeline */}
        <div className="space-y-4">
          {selectedCampaign.nodes.map((node, index) => {
            const isEditing = activeNodeEditId === node.id;
            const isFirst = index === 0;
            const isLast = index === selectedCampaign.nodes.length - 1;

            return (
              <div key={node.id} className="relative">
                {/* Arrow join vectors */}
                {!isFirst && (
                  <div className="flex justify-center -my-1 pb-1 relative z-10 pointer-events-none">
                    <ArrowDown className="w-4 h-4 text-slate-400" />
                  </div>
                )}

                <div
                  className={`bg-white border rounded-2xl p-4 transition ${isEditing ? 'border-indigo-650 ring-1 ring-indigo-600/10 shadow-sm' : 'border-slate-200'}`}
                >
                  <div className="flex justify-between items-center gap-4">
                    <div className="flex gap-3 items-center min-w-0">
                      <div className="w-8 h-8 bg-slate-50 border border-slate-200 rounded-lg flex items-center justify-center shrink-0">
                        {getIconForType(node.type)}
                      </div>

                      <div className="min-w-0">
                        <h4 className="text-xs font-extrabold text-slate-800 leading-none">
                          {node.title}
                        </h4>
                        <p className="text-[10px] text-slate-450 mt-1 truncate">
                          {node.description}
                        </p>
                      </div>
                    </div>

                    <div className="flex gap-2 items-center shrink-0">
                      <button
                        onClick={() => setActiveNodeEditId(isEditing ? null : node.id)}
                        className={`p-1.5 rounded-lg border transition cursor-pointer ${isEditing ? 'bg-indigo-50 border-indigo-200 text-indigo-600' : 'bg-slate-50 border-slate-200 text-slate-400 hover:text-slate-700'}`}
                      >
                        <Settings className="w-3.5 h-3.5" />
                      </button>

                      {!isFirst && !isLast && (
                        <button
                          onClick={() => handleDeleteNode(node.id)}
                          className="p-1.5 rounded-lg border border-slate-150 text-slate-400 hover:text-rose-500 bg-white hover:bg-slate-50 transition cursor-pointer animate-none"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Active node custom editing controls box expanded */}
                  {isEditing && (
                    <div className="mt-4 pt-4 border-t border-slate-100 bg-slate-50/50 rounded-xl p-4 space-y-4">
                      <h5 className="text-[10px] text-indigo-700 font-bold uppercase tracking-wider font-mono">
                        Node Configuration Settings
                      </h5>

                      {node.type === 'delay' ? (
                        <div className="space-y-2">
                          <label className="text-[10px] text-slate-500 font-bold block">DELAY DURATION (BUSINESS DAYS)</label>
                          <input
                            type="number"
                            min="1"
                            max="30"
                            defaultValue={node.config.waitTime || 3}
                            onChange={(e) => {
                              const waitVal = Number(e.target.value);
                              setCampaignState(prev => prev.map(camp => {
                                if (camp.id === selectedCampaign.id) {
                                  return {
                                    ...camp,
                                    nodes: camp.nodes.map(n => n.id === node.id ? { ...n, description: `Wait ${waitVal} business days for subsequent outreach trigger.`, config: { waitTime: waitVal } } : n)
                                  };
                                }
                                return camp;
                              }));
                            }}
                            className="bg-white text-xs border border-slate-200 rounded-lg px-3 py-2 text-slate-700 w-24 focus:outline-none focus:border-indigo-500"
                          />
                        </div>
                      ) : node.type === 'linkedin_message' || node.type === 'linkedin_connect' ? (
                        <div className="space-y-3">
                          <div className="space-y-1">
                            <label className="text-[10px] text-slate-500 font-bold block">CUSTOM NODE TITLE Override</label>
                            <input
                              type="text"
                              defaultValue={node.title}
                              id={`title-${node.id}`}
                              className="w-full bg-white text-xs text-slate-705 border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:border-indigo-500"
                            />
                          </div>

                          <div className="space-y-1">
                            <label className="text-[10px] text-slate-505 font-bold block">MESSAGE BODY TEMPLATE</label>
                            <textarea
                              rows={3}
                              defaultValue={node.config.body || node.config.customNote || ''}
                              id={`body-${node.id}`}
                              className="w-full bg-white text-xs text-slate-705 border border-slate-200 rounded-lg p-3 leading-relaxed placeholder:text-slate-400 focus:outline-none focus:border-indigo-500"
                              placeholder="Type template: use {{First_Name}} or {{Company}} variables."
                            />
                          </div>

                          <div className="flex justify-end pt-2">
                            <button
                              onClick={() => {
                                const titleVal = (document.getElementById(`title-${node.id}`) as HTMLInputElement)?.value;
                                const bodyVal = (document.getElementById(`body-${node.id}`) as HTMLTextAreaElement)?.value;
                                handleUpdateNodeConfig(node.id, node.type === 'linkedin_connect' ? { customNote: bodyVal } : { body: bodyVal }, titleVal);
                              }}
                              className="bg-indigo-600 text-white font-bold text-xs px-3.5 py-2 rounded-lg inline-flex items-center gap-1 cursor-pointer hover:bg-indigo-700 shadow-md shadow-indigo-100"
                            >
                              <Save className="w-3.5 h-3.5 animate-none" />
                              <span>Commit Config</span>
                            </button>
                          </div>
                        </div>
                      ) : node.type === 'email_send' ? (
                        <div className="space-y-3">
                          <div className="space-y-1">
                            <label className="text-[10px] text-slate-505 font-bold block">EMAIL SUBJECT LINE</label>
                            <input
                              type="text"
                              defaultValue={node.config.subject || ''}
                              id={`subject-${node.id}`}
                              className="w-full bg-white text-xs text-slate-705 border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:border-indigo-500"
                            />
                          </div>

                          <div className="space-y-1">
                            <label className="text-[10px] text-slate-505 font-bold block">EMAIL MESSAGE BODY</label>
                            <textarea
                              rows={4}
                              defaultValue={node.config.body || ''}
                              id={`emailbody-${node.id}`}
                              className="w-full bg-white text-xs text-slate-705 border border-slate-200 rounded-lg p-3 leading-relaxed focus:outline-none focus:border-indigo-500"
                            />
                          </div>

                          <div className="flex justify-end pt-2">
                            <button
                              onClick={() => {
                                const subVal = (document.getElementById(`subject-${node.id}`) as HTMLInputElement)?.value;
                                const bodyVal = (document.getElementById(`emailbody-${node.id}`) as HTMLTextAreaElement)?.value;
                                handleUpdateNodeConfig(node.id, { subject: subVal, body: bodyVal });
                              }}
                              className="bg-indigo-600 text-white font-bold text-xs px-3.5 py-2 rounded-lg inline-flex items-center gap-1 cursor-pointer hover:bg-indigo-700 shadow-md shadow-indigo-100"
                            >
                              <Save className="w-3.5 h-3.5 animate-none" />
                              <span>Commit Config</span>
                            </button>
                          </div>
                        </div>
                      ) : (
                        <div className="text-[11px] text-slate-450">
                          This node operates automatically on client conversion triggers. No customization fields required.
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
