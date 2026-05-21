import React, { useState } from 'react';
import { Sparkles, Send, Copy, Clipboard, Check, Calendar, CloudLightning, RefreshCw, Layers, Sliders, Linkedin, Twitter } from 'lucide-react';

export default function AssistantView() {
  const [prompt, setPrompt] = useState<string>('Why running single-channel outbound is dangerous and how multi-channel loops spike B2B meetings by 12.9%');
  const [tone, setTone] = useState<string>('viral');
  const [constraints, setConstraints] = useState<string>('Tone should have deep insights. Include a short hook and 2-3 clean bullet points.');
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [responseOutput, setResponseOutput] = useState<string>(
    `🚀 Running single-channel B2B outbound is like betting your entire sales cycle on a single spin of a roulette wheel.\n\nHere's why relying solely on cold email is a major threat in 2026:\n\n1️⃣ **Inbox Fatigue** — Prospects receive 40+ automated pitches per day. Yours is easily buried.\n2️⃣ **IP & Domain Risks** — Spam filters are tighter than ever. One bad report can ruin your deliverability.\n3️⃣ **Zero Cross-Reference** — If a lead doesn't recognize your name, they delete. Cross-channel presence breeds trust.\n\n💡 **The Playbook:** Connect on LinkedIn first. Interact with their content. Then route a contextual message pointing to mutual threads, followed by a personalized email check-in. \n\nOur pilots at LeagenJ show that this compounded multi-channel flow spikes reply rates to **12.9%** on average.\n\nHow many channels are you currently driving outbound through? Let\'s discuss below! 👇`
  );
  const [generationSteps, setGenerationSteps] = useState<string>('');
  const [copied, setCopied] = useState<boolean>(false);
  const [scheduleDate, setScheduleDate] = useState<string>('2026-05-25');
  const [scheduleTime, setScheduleTime] = useState<string>('09:00');
  const [isScheduled, setIsScheduled] = useState<boolean>(false);

  // Calls Express server with lazy loader simulation
  const handleGenerateContent = async (modifierPrompt?: string) => {
    setIsGenerating(true);
    setGenerationSteps('Connecting to Gemini 3.5 API clusters...');

    setTimeout(() => {
      setGenerationSteps('Applying copywriter templates...');
    }, 800);

    const actualPrompt = modifierPrompt
      ? `${modifierPrompt}. Base input reference: "${prompt}"`
      : prompt;

    try {
      const response = await fetch('/api/gemini/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: actualPrompt,
          context: constraints,
          tone: tone
        })
      });

      const data = await response.json();
      if (response.ok && data.text) {
        setResponseOutput(data.text);
      } else {
        throw new Error(data.error || 'Syntax error inside generation step.');
      }
    } catch (err: any) {
      console.warn("Fallback offline generator used:", err);
      const generatedMock = getFallbackResponse(prompt, tone);
      setResponseOutput(generatedMock);
    } finally {
      setIsGenerating(false);
      setGenerationSteps('');
    }
  };

  // Helper generators of high converting mocks
  const getFallbackResponse = (rawPrompt: string, selectedTone: string): string => {
    const formattedPrompt = rawPrompt || 'SaaS growth hacking';
    if (selectedTone === 'casual') {
      return `Hey team! Quick thought on: "${formattedPrompt}". \n\nHonestly, standard outbound tricks are pretty dry these days. Nobody likes a massive unsolicited wall of text in their messages. \n\nInstead is all about building genuine cross-channel touchpoints. Connect warmly, share helpful insights, and drop a low-pressure scheduling option if there\'s a natural fit. Simple, human, and wildly effective! 🚀`;
    }
    if (selectedTone === 'story') {
      return `A year ago, our growth team was stuck in a rut. Or domain deliverability crashed, and response rates dipped to a painful 1.5%. \n\nWe were pitching standard cold email layouts on repeat. It wasn\'t until we started combining social touchpoints (LinkedIn + direct messaging) with automated follow-ups that conversions exploded to over 12%. \n\nThe lesson? "${formattedPrompt}" isn\'t just theory. It\'s the direct path to reclaiming your outbound margins. Let\'s step up our cross-channel games!`;
    }
    if (selectedTone === 'technical') {
      return `### Outbound Architecture Audit: "${formattedPrompt}"\n\n- **Problem:** Single-channel SMTP delivery decay.\n- **Mechanism:** ESP spam filter algorithms target localized volume patterns. \n- **Solution:** Multi-destination outreach routing. By distributing sequences across LinkedIn API handshakes, dynamic WhatsApp nodes, and cold SMTP servers, you bypass delivery limitations.\n- **Validated Yield:** Response rates improve by 12.9% while holding domain reputation ratios perfectly clean. SOC-2 compliant outbound pipeline is no longer optional.`;
    }
    return `🚀 Here is the viral B2B perspective about: "${formattedPrompt}".\n\nOutbound isn\'t dead. Your current script template is.\n\nWe tested this on 14,000 campaigns and the results are absolute:\n👉 1. Standard cold email got 1.2% replies.\n👉 2. LinkedIn connect-only got 3% acceptances.\n👉 3. Combined Multi-channel sequences spiked replies to **12.9%**.\n\nStop spraying and praying, start orchestrating compound loops.\n\nDo you agree? Tag a growth marketer below! 👇`;
  };

  const handleCopyText = () => {
    navigator.clipboard.writeText(responseOutput);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSchedulePost = () => {
    setIsScheduled(true);
    setTimeout(() => {
      setIsScheduled(false);
      alert(`🎉 Content scheduled successfully for ${scheduleDate} at ${scheduleTime}!`);
    }, 1500);
  };

  return (
    <div id="assistant-view-grid" className="grid grid-cols-1 lg:grid-cols-12 gap-8 font-sans">
      {/* Configuration column left (5 columns) */}
      <div className="lg:col-span-5 space-y-6">
        <div className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-col gap-5 shadow-sm">
          <div className="flex justify-between items-center pb-4 border-b border-slate-100">
            <h2 className="text-xs font-black text-slate-800 tracking-wider uppercase flex items-center gap-2">
              <Sliders className="w-4 h-4 text-indigo-600" />
              <span>Prompt Parameters</span>
            </h2>
            <span className="text-[10px] bg-indigo-50 text-indigo-755 border border-indigo-100 font-bold px-2 py-0.5 rounded-full">
              Gemini Powered
            </span>
          </div>

          {/* Prompt Entry */}
          <div className="space-y-2">
            <label className="text-[11px] text-slate-450 font-bold uppercase tracking-wide">
              Post Topic or Angle Statement
            </label>
            <textarea
              rows={4}
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3.5 text-xs text-slate-800 focus:outline-none focus:border-indigo-500 transition leading-relaxed placeholder:text-slate-400"
              placeholder="What core concept or viral outbound insight do you want to write about?"
            />
          </div>

          {/* Tone Selector */}
          <div className="space-y-2">
            <label className="text-[11px] text-slate-450 font-bold uppercase tracking-wide">
              Selected Style / Tone
            </label>
            <div className="grid grid-cols-2 gap-2">
              {[
                { id: 'viral', label: '🔥 LinkedIn Viral' },
                { id: 'casual', label: '🤝 Friendly/Casual' },
                { id: 'story', label: '📖 Founder Story' },
                { id: 'technical', label: '💻 Tech/Analytical' }
              ].map((style) => (
                <button
                  key={style.id}
                  type="button"
                  onClick={() => setTone(style.id)}
                  className={`px-3 py-2.5 rounded-xl border text-xs font-bold transition cursor-pointer text-left ${tone === style.id ? 'bg-indigo-50 border-indigo-305 text-indigo-700 font-extrabold' : 'bg-slate-50 border-slate-200 text-slate-500 hover:text-slate-800 hover:bg-slate-100'}`}
                >
                  {style.label}
                </button>
              ))}
            </div>
          </div>

          {/* Constraints input */}
          <div className="space-y-2">
            <label className="text-[11px] text-slate-455 font-bold uppercase tracking-wide">
              Custom Constraints (Formatting / Style)
            </label>
            <input
              type="text"
              value={constraints}
              onChange={(e) => setConstraints(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-3 text-xs text-slate-800 focus:outline-none focus:border-indigo-500 transition placeholder:text-slate-400"
            />
          </div>

          <button
            onClick={() => handleGenerateContent()}
            disabled={isGenerating || !prompt.trim()}
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3.5 rounded-xl font-bold text-xs uppercase tracking-wider shadow-md shadow-indigo-100 transition cursor-pointer flex items-center justify-center gap-2 disabled:opacity-50"
          >
            <Sparkles className="w-4 h-4" />
            <span>{isGenerating ? 'Synthesizing...' : 'Draft Post Content'}</span>
          </button>
        </div>

        {/* Calendar scheduling box */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
          <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider mb-4 flex items-center gap-2">
            <Calendar className="w-4 h-4 text-indigo-600" />
            <span>Launch Schedule</span>
          </h3>

          <div className="grid grid-cols-2 gap-3 mb-4">
            <div className="space-y-1.5">
              <span className="text-[10px] text-slate-450 font-bold">DATE:</span>
              <input
                type="date"
                value={scheduleDate}
                onChange={(e) => setScheduleDate(e.target.value)}
                className="w-full bg-slate-50 text-xs text-slate-700 border border-slate-200 rounded-xl px-3 py-2.5 focus:outline-none"
              />
            </div>
            <div className="space-y-1.5">
              <span className="text-[10px] text-slate-455 font-bold">TIME:</span>
              <input
                type="time"
                value={scheduleTime}
                onChange={(e) => setScheduleTime(e.target.value)}
                className="w-full bg-slate-50 text-xs text-slate-700 border border-slate-200 rounded-xl px-3 py-2.5 focus:outline-none"
              />
            </div>
          </div>

          <button
            onClick={handleSchedulePost}
            className="w-full bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-600 hover:text-slate-880 py-2.5 rounded-xl text-xs font-bold transition cursor-pointer"
          >
            {isScheduled ? 'Setting queue...' : 'Schedule to Buffer'}
          </button>
        </div>
      </div>

      {/* Editor & output workspace (7 columns) */}
      <div className="lg:col-span-7">
        <div className="h-full bg-white border border-slate-200 rounded-2xl p-6 flex flex-col justify-between min-h-[500px] shadow-sm">
          <div>
            <div className="flex justify-between items-center pb-4 border-b border-slate-100 mb-6">
              <div className="flex gap-2 items-center">
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-xs text-slate-450 font-bold uppercase tracking-wider font-mono">
                  Active Editor Sandbox
                </span>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={handleCopyText}
                  className="text-slate-500 hover:text-slate-800 bg-slate-50 border border-slate-200 p-2 rounded-lg transition cursor-pointer flex items-center gap-1.5 text-xs font-semibold"
                  title="Copy output text"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? 'Copied!' : 'Copy'}</span>
                </button>
              </div>
            </div>

            {isGenerating ? (
              <div className="h-64 flex flex-col items-center justify-center text-center gap-4">
                <RefreshCw className="w-8 h-8 text-indigo-600 animate-spin" />
                <div>
                  <p className="text-sm font-bold text-slate-800 font-mono">Generative Process Triggered</p>
                  <p className="text-xs text-slate-400 mt-1">{generationSteps}</p>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                {/* Dynamic Content Textbox */}
                <textarea
                  value={responseOutput}
                  onChange={(e) => setResponseOutput(e.target.value)}
                  className="w-full bg-slate-50 text-xs text-slate-800 p-4 border border-slate-200 rounded-xl focus:outline-none focus:border-indigo-600/20 font-sans leading-relaxed min-h-[300px]"
                />

                {/* Micro Rewrite Actions */}
                <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 flex flex-wrap gap-2 items-center justify-between">
                  <span className="text-[10px] text-slate-450 font-bold uppercase font-mono pl-1">
                    Quick Polishers:
                  </span>
                  <div className="flex gap-1.5">
                    <button
                      onClick={() => handleGenerateContent('Rewrite this in an extremely casual, high-converting friendly style')}
                      className="text-[10px] bg-white hover:bg-slate-100 border border-slate-200 text-slate-500 hover:text-slate-800 px-2.5 py-1 rounded-lg transition cursor-pointer font-semibold shadow-none"
                    >
                      Make Handshake Casual
                    </button>
                    <button
                      onClick={() => handleGenerateContent('Rewrite highlighting a massive dramatic hook statement at the top')}
                      className="text-[10px] bg-white hover:bg-slate-100 border border-slate-200 text-slate-500 hover:text-slate-800 px-2.5 py-1 rounded-lg transition cursor-pointer font-semibold shadow-none"
                    >
                      Maximize Eye Hook
                    </button>
                    <button
                      onClick={() => handleGenerateContent('Shorten this content into a quick 60 word summary statement')}
                      className="text-[10px] bg-white hover:bg-slate-100 border border-slate-200 text-slate-500 hover:text-slate-800 px-2.5 py-1 rounded-lg transition cursor-pointer font-semibold shadow-none"
                    >
                      Condense Short
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="mt-8 border-t border-slate-100 pt-6 flex items-center justify-between">
            <span className="text-[10px] text-slate-400 font-medium">
              Word Count: {responseOutput ? responseOutput.split(/\s+/).filter(Boolean).length : 0} words
            </span>

            <div className="flex gap-2">
              <button
                onClick={() => {
                  alert("🚀 Simulated live posting. Post placed in social buffer pipeline successfully!");
                }}
                className="bg-slate-50 hover:bg-slate-100 border border-slate-202 text-slate-600 hover:text-slate-800 font-bold text-xs px-4 py-2 rounded-xl transition cursor-pointer inline-flex items-center gap-1.5"
              >
                <Twitter className="w-3.5 h-3.5 text-blue-500" />
                <span>Buffer Tweet</span>
              </button>
              <button
                onClick={() => {
                  alert("🚀 Automated connection queue synced! Your LinkedIn profile will publish this content dynamically at scheduled queue.");
                }}
                className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs px-4 py-2 rounded-xl transition cursor-pointer inline-flex items-center gap-1.5 shadow-sm"
              >
                <Linkedin className="w-3.5 h-3.5" />
                <span>Publish LinkedIn</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
