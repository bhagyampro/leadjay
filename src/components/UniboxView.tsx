import React, { useState, useRef, useEffect } from 'react';
import { Conversation, Message } from '../types';
import { initialConversations } from '../data';
import { Search, Send, Sparkles, AlertCircle, Linkedin, Mail, Twitter, MessageSquare, Check, PhoneCall, CheckCheck } from 'lucide-react';

export default function UniboxView() {
  const [conversations, setConversations] = useState<Conversation[]>(initialConversations);
  const [selectedConvId, setSelectedConvId] = useState<string>('conv-1');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [messageInput, setMessageInput] = useState<string>('');
  const [isGeneratingAi, setIsGeneratingAi] = useState<boolean>(false);
  const [aiError, setAiError] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const selectedConv = conversations.find(c => c.id === selectedConvId) || conversations[0];

  // Scroll to bottom when conversation or message list changes
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [selectedConvId, conversations]);

  // Handle sending message
  const handleSendMessage = (textToSend = messageInput) => {
    if (!textToSend.trim()) return;

    const newMessage: Message = {
      id: `msg-sent-${Date.now()}`,
      senderId: 'self',
      senderName: 'Me',
      avatarUrl: '/avatar-default.png',
      source: selectedConv.source,
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      isSelf: true,
      status: 'replied'
    };

    setConversations(prev => {
      return prev.map(conv => {
        if (conv.id === selectedConv.id) {
          return {
            ...conv,
            lastMessage: textToSend,
            timestamp: 'Just now',
            messages: [...conv.messages, newMessage]
          };
        }
        return conv;
      });
    });

    if (textToSend === messageInput) {
      setMessageInput('');
    }
  };

  // Generate AI Reply using server API route
  const handleAiReply = async () => {
    setIsGeneratingAi(true);
    setAiError(null);

    const helperPrompt = `Generate a modern, direct B2B follow-up response to the following message. Context: We operate LeagenJ (all-in-one outbound). Keep it professional, friendly, and offer a short booking link. Last received message from prospect: "${selectedConv.messages[selectedConv.messages.length - 1]?.text || selectedConv.lastMessage}"`;

    try {
      const response = await fetch('/api/gemini/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: helperPrompt,
          context: `Target person: ${selectedConv.contactName}, ${selectedConv.title} at ${selectedConv.company}. Send format: direct conversational message response, no placeholders.`,
          tone: 'casual'
        })
      });

      const data = await response.json();
      if (response.ok && data.text) {
        setMessageInput(data.text);
      } else {
        throw new Error(data.error || 'Failed to synthesize response.');
      }
    } catch (err: any) {
      console.warn("API Call err, using dynamic template mock:", err);
      const firstName = selectedConv.contactName.split(' ')[0];
      const fallbackText = `Hi ${firstName}! Appreciate you reaching out. I'd love to schedule a quick 15-minute sync this Thursday. How does 2:00 PM EST work on your calendar? Alternatively, here's my quick scheduling link: leagenj.com/${firstName}-sync. Let me know what works best!`;
      setMessageInput(fallbackText);
    } finally {
      setIsGeneratingAi(false);
    }
  };

  // Quick preset templates
  const applyPresetTemplate = (type: 'demo' | 'case_study' | 'custom_check') => {
    const firstName = selectedConv.contactName.split(' ')[0];
    let preset = '';

    if (type === 'demo') {
      preset = `Hey ${firstName}, awesome! Let's get that demo locked in. Here's a direct booking calendar link: leagenj.com/demoloop. Is there anyone else from ${selectedConv.company} you'd like to pull in?`;
    } else if (type === 'case_study') {
      preset = `Absolutely ${firstName}. I'm emailing you the full SOC-2 compliance PDF and our Stripe case study writeup immediately. Let's touch base afterward to see if it makes sense to run a trial on your end!`;
    } else {
      preset = `Hey ${firstName}, quick double check – wanted to see if your scheduling coordinators had a chance to look at this options slot yet? Let me know!`;
    }
    setMessageInput(preset);
  };

  const getSourceIcon = (source: string) => {
    switch (source) {
      case 'linkedin':
        return <Linkedin className="w-3.5 h-3.5 text-blue-500" />;
      case 'twitter':
        return <Twitter className="w-3.5 h-3.5 text-slate-500" />;
      case 'whatsapp':
        return <MessageSquare className="w-3.5 h-3.5 text-emerald-605" />;
      default:
        return <Mail className="w-3.5 h-3.5 text-orange-500" />;
    }
  };

  const filteredConversations = conversations.filter(c =>
    c.contactName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.company.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div id="unibox-view-layout" className="h-[calc(100vh-140px)] flex bg-white border border-slate-205 rounded-2xl overflow-hidden font-sans shadow-sm">
      {/* Search and Chats List Sidebar */}
      <div id="sidebar-chats" className="w-80 md:w-96 border-r border-slate-200 flex flex-col bg-slate-50/50">
        <div className="p-4 border-b border-slate-200 flex flex-col gap-3">
          <div className="flex justify-between items-center">
            <h1 className="text-xs font-black text-slate-800 tracking-tight uppercase">Threaded Inbox</h1>
            <span className="text-[10px] bg-indigo-50 text-indigo-700 font-bold border border-indigo-100 px-2.5 py-0.5 rounded-full">
              4 Active
            </span>
          </div>

          <div className="relative">
            <Search className="absolute left-3 top-2.5 top-[11px] w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Filter by contact name or company..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white text-xs text-slate-700 pl-9 pr-4 py-2 rounded-xl border border-slate-200 focus:outline-none focus:border-indigo-650/30 transition placeholder:text-slate-400"
            />
          </div>
        </div>

        {/* List of Conversations */}
        <div className="flex-1 overflow-y-auto divide-y divide-slate-100">
          {filteredConversations.length > 0 ? (
            filteredConversations.map(conv => {
              const isActive = conv.id === selectedConvId;
              const hasUnread = conv.messages.some(m => m.senderId !== 'self' && m.status === 'unread');

              return (
                <button
                  key={conv.id}
                  onClick={() => {
                    setSelectedConvId(conv.id);
                    // Mark as read locally
                    setConversations(prev => prev.map(c => {
                      if (c.id === conv.id) {
                        return {
                          ...c,
                          unreadCount: 0,
                          messages: c.messages.map(m => ({ ...m, status: 'read' }))
                        };
                      }
                      return c;
                    }));
                  }}
                  className={`w-full text-left p-4 flex gap-3 items-start hover:bg-slate-100/60 transition cursor-pointer ${isActive ? 'bg-indigo-50/40 border-l-2 border-indigo-600' : ''}`}
                >
                  <div className="relative shrink-0">
                    <img
                      src={conv.avatarUrl}
                      alt={conv.contactName}
                      className="w-10 h-10 rounded-full object-cover border border-slate-200"
                    />
                    <div className="absolute -bottom-1 -right-1 bg-white p-1 rounded-full border border-slate-200">
                      {getSourceIcon(conv.source)}
                    </div>
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-baseline mb-0.5">
                      <h4 className={`text-xs font-bold truncate ${hasUnread ? 'text-slate-900' : 'text-slate-700'}`}>
                        {conv.contactName}
                      </h4>
                      <span className="text-[10px] text-slate-450 font-medium whitespace-nowrap">
                        {conv.timestamp}
                      </span>
                    </div>

                    <p className="text-[10px] text-slate-500 font-semibold mb-1 truncate block">
                      {conv.title} @ <span className="text-slate-800 font-bold">{conv.company}</span>
                    </p>

                    <p className="text-xs text-slate-500 truncate line-clamp-1">
                      {conv.lastMessage}
                    </p>
                  </div>

                  {conv.unreadCount > 0 && (
                    <span className="w-2 h-2 rounded-full bg-indigo-650 shrink-0 self-center" />
                  )}
                </button>
              );
            })
          ) : (
            <div className="p-8 text-center text-xs text-slate-400">
              No threads match search filters.
            </div>
          )}
        </div>
      </div>

      {/* Main Conversation Log Thread */}
      <div id="thread-view" className="flex-1 flex flex-col bg-white relative">
        {/* Thread Header */}
        <div className="p-4 bg-slate-50/50 border-b border-slate-200 flex justify-between items-center">
          <div className="flex gap-3 items-center min-w-0">
            <img
              src={selectedConv.avatarUrl}
              alt={selectedConv.contactName}
              className="w-9 h-9 rounded-full object-cover border border-slate-200"
            />
            <div className="min-w-0">
              <h3 className="text-xs font-bold text-slate-800 flex items-center gap-1.5 leading-none">
                <span>{selectedConv.contactName}</span>
                <span className="flex items-center gap-1 text-[10px] bg-slate-50 border border-slate-200 font-semibold px-2 py-0.5 rounded-full text-slate-600">
                  {getSourceIcon(selectedConv.source)}
                  <span className="capitalize">{disabledSourceLabel(selectedConv.source)}</span>
                </span>
              </h3>
              <p className="text-[10px] text-slate-450 font-semibold mt-1">
                {selectedConv.title} at <span className="text-indigo-600 font-semibold">{selectedConv.company}</span>
              </p>
            </div>
          </div>

          <a
            href={selectedConv.messages[0]?.source === 'linkedin' ? 'https://linkedin.com' : '#'}
            target="_blank"
            rel="noreferrer"
            className="hidden sm:inline-flex items-center gap-1 text-[11px] bg-white text-slate-655 hover:text-slate-800 border border-slate-200 hover:border-slate-300 px-3 py-1.5 rounded-xl font-bold transition cursor-pointer"
          >
            <Linkedin className="w-3.5 h-3.5 text-blue-500" />
            <span>Open Social Profile</span>
          </a>
        </div>

        {/* Message Log Container */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          <div className="text-center">
            <span className="text-[9px] bg-slate-50 border border-slate-200 text-slate-400 px-3 py-1 rounded-full uppercase tracking-wider font-bold font-mono">
              Thread Commenced • Multi-Channel Stream
            </span>
          </div>

          {selectedConv.messages.map((msg) => {
            return (
              <div
                key={msg.id}
                className={`flex gap-3 max-w-[85%] sm:max-w-[70%] ${msg.isSelf ? 'ml-auto flex-row-reverse' : ''}`}
              >
                {!msg.isSelf && (
                  <img
                    src={selectedConv.avatarUrl}
                    alt={selectedConv.contactName}
                    className="w-8 h-8 rounded-full object-cover shrink-0 mt-0.5 border border-slate-200"
                  />
                )}

                <div className="flex flex-col">
                  <div
                    className={`p-3 rounded-2xl text-xs leading-relaxed ${msg.isSelf ? 'bg-indigo-600 text-white rounded-tr-none font-medium' : 'bg-slate-50 text-slate-700 rounded-tl-none border border-slate-200'}`}
                  >
                    {msg.text}
                  </div>
                  <div className={`flex items-center gap-1.5 text-[9px] mt-1 text-slate-400 font-semibold ${msg.isSelf ? 'justify-end' : 'justify-start'}`}>
                    <span>{msg.timestamp}</span>
                    {msg.isSelf && (
                      <span className="text-indigo-600">
                        <CheckCheck className="w-3 h-3" />
                      </span>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
          <div ref={messagesEndRef} />
        </div>

        {/* Input area */}
        <div className="p-4 border-t border-slate-202 bg-slate-50/40 flex flex-col gap-3">
          {/* Quick preset assist actions bar */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={handleAiReply}
              disabled={isGeneratingAi}
              className="inline-flex items-center gap-1.5 bg-indigo-50 border border-dashed border-indigo-200/60 hover:border-indigo-400 text-xs text-indigo-700 font-bold px-3 py-1.5 rounded-xl transition cursor-pointer disabled:opacity-50"
            >
              <Sparkles className="w-3.5 h-3.5 text-indigo-650 animate-pulse shrink-0" />
              <span>{isGeneratingAi ? 'Dreaming draft...' : 'AI Compose Reply'}</span>
            </button>

            <span className="text-[10px] text-slate-400 font-semibold px-1">Presubmit preset:</span>

            <button
              onClick={() => applyPresetTemplate('demo')}
              className="text-[10px] bg-white text-slate-500 hover:text-slate-805 border border-slate-200 hover:border-slate-300 px-2.5 py-1 rounded-xl font-bold transition cursor-pointer shadow-none"
            >
              Calendar Link Preset
            </button>
            <button
              onClick={() => applyPresetTemplate('case_study')}
              className="text-[10px] bg-white text-slate-500 hover:text-slate-805 border border-slate-200 hover:border-slate-300 px-2.5 py-1 rounded-xl font-bold transition cursor-pointer shadow-none"
            >
              Send Compliance Asset
            </button>
            <button
              onClick={() => applyPresetTemplate('custom_check')}
              className="text-[10px] bg-white text-slate-500 hover:text-slate-805 border border-slate-200 hover:border-slate-300 px-2.5 py-1 rounded-xl font-bold transition cursor-pointer shadow-none"
            >
              Double check slots
            </button>
          </div>

          {/* Real Input Form */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage();
            }}
            className="flex gap-2 items-center"
          >
            <input
              type="text"
              placeholder={`Write your follow-up message to send via ${disabledSourceLabel(selectedConv.source)}...`}
              value={messageInput}
              onChange={(e) => setMessageInput(e.target.value)}
              className="flex-1 bg-white text-xs text-slate-800 border border-slate-200 focus:outline-none focus:border-indigo-600/30 py-3.5 px-4 rounded-xl transition placeholder:text-slate-400 shadow-sm"
            />
            <button
              type="submit"
              disabled={!messageInput.trim()}
              className="h-[46px] w-[46px] bg-indigo-600 hover:bg-indigo-700 disabled:opacity-35 disabled:hover:scale-100 flex items-center justify-center rounded-xl cursor-pointer transition transform hover:scale-[1.03] text-white shadow-md shadow-indigo-100 shrink-0"
            >
              <Send className="w-5 h-5" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

function disabledSourceLabel(src: string): string {
  if (src === 'linkedin') return 'LinkedIn Chat';
  if (src === 'email') return 'Cold Email';
  if (src === 'twitter') return 'Twitter DM';
  return 'WhatsApp Business';
}
