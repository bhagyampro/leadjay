import React, { useState } from 'react';
import { Lead } from '../types';
import { initialLeads } from '../data';
import { Search, Filter, Mail, Linkedin, UserPlus, SlidersHorizontal, Check, RefreshCw, Bookmark, Globe } from 'lucide-react';

interface LeadFinderViewProps {
  onAddLeadToCampaign: (leadCountInc: number) => void;
}

export default function LeadFinderView({ onAddLeadToCampaign }: LeadFinderViewProps) {
  const [leads, setLeads] = useState<Lead[]>(initialLeads);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [locationFilter, setLocationFilter] = useState<string>('All');
  const [industryFilter, setIndustryFilter] = useState<string>('All');
  const [experienceFilter, setExperienceFilter] = useState<string>('All');
  const [addingLeadId, setAddingLeadId] = useState<string | null>(null);
  const [bookmarks, setBookmarks] = useState<string[]>([]);

  // Search and filter algorithms
  const filteredLeads = leads.filter(lead => {
    const matchesSearch =
      lead.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lead.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lead.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lead.interests.some(i => i.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesLocation =
      locationFilter === 'All' ||
      (locationFilter === 'USA' && lead.location.includes('USA')) ||
      (locationFilter === 'UK' && lead.location.includes('UK')) ||
      (locationFilter === 'EU' && lead.location.includes('EU')) ||
      (locationFilter === 'Remote' && lead.location.includes('Remote'));

    const matchesIndustry =
      industryFilter === 'All' || lead.industry === industryFilter;

    const matchesExp =
      experienceFilter === 'All' ||
      (experienceFilter === 'Senior' && lead.experienceYears >= 8) ||
      (experienceFilter === 'Junior' && lead.experienceYears < 8);

    return matchesSearch && matchesLocation && matchesIndustry && matchesExp;
  });

  const handleAddSingleLead = (leadId: string) => {
    setAddingLeadId(leadId);
    setTimeout(() => {
      onAddLeadToCampaign(1);
      setLeads(prev => prev.map(l => {
        if (l.id === leadId) {
          return { ...l, status: 'contacted' };
        }
        return l;
      }));
      setAddingLeadId(null);
    }, 1000);
  };

  const toggleBookmark = (leadId: string) => {
    setBookmarks(prev =>
      prev.includes(leadId) ? prev.filter(id => id !== leadId) : [...prev, leadId]
    );
  };

  return (
    <div id="lead-finder-container" className="space-y-6 font-sans">
      {/* Title block */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white p-6 border border-slate-200 rounded-2xl shadow-sm">
        <div>
          <h1 className="text-xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
            <span>Dynamic Lead Finder</span>
            <span className="text-[10px] bg-indigo-50 text-indigo-700 font-bold border border-indigo-100 px-2.5 py-0.5 rounded-full font-mono uppercase">
              300M+ AVAILABLE
            </span>
          </h1>
          <p className="text-xs text-slate-500 leading-relaxed mt-1">
            Build verified pipeline loops. Filter contacts across real indices and pipe straight to active Outbound sequence stages.
          </p>
        </div>

        <button
          onClick={() => {
            setSearchQuery('');
            setLocationFilter('All');
            setIndustryFilter('All');
            setExperienceFilter('All');
          }}
          className="text-xs text-slate-400 hover:text-indigo-650 font-bold flex items-center gap-1.5 transition cursor-pointer"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Reset Filters</span>
        </button>
      </div>

      {/* Filter and control block */}
      <div className="bg-white border border-slate-202 rounded-2xl p-6 space-y-4 shadow-sm">
        <div id="leads-search-row" className="flex flex-col md:flex-row gap-4 items-center">
          <div className="relative flex-1 w-full">
            <Search className="absolute left-3.5 top-3.5 w-4.5 h-4.5 text-slate-450" />
            <input
              type="text"
              placeholder="Search by name, exact job title, company, or core interest tag..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-50 text-xs text-slate-850 border border-slate-200 rounded-xl pl-10 pr-4 py-3.5 focus:outline-none focus:border-indigo-600/30 transition placeholder:text-slate-400"
            />
          </div>

          <div className="flex items-center gap-2 shrink-0 text-xs text-slate-500 font-bold uppercase font-mono bg-slate-50 px-3 py-3 rounded-xl border border-slate-200">
            <SlidersHorizontal className="w-4 h-4 text-indigo-600 shrink-0" />
            <span>{filteredLeads.length} Profiles matched</span>
          </div>
        </div>

        {/* Filters Selectors Row */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-slate-100 pt-4">
          {/* Location filter */}
          <div className="space-y-1.5">
            <label className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Geography</label>
            <div className="flex flex-wrap gap-1">
              {['All', 'USA', 'UK', 'EU', 'Remote'].map(loc => (
                <button
                  key={loc}
                  onClick={() => setLocationFilter(loc)}
                  className={`px-3 py-1.5 text-[10px] font-bold rounded-lg transition border cursor-pointer ${locationFilter === loc ? 'bg-indigo-50 border-indigo-200 text-indigo-700' : 'bg-slate-50 border-slate-200 text-slate-500 hover:bg-slate-100'}`}
                >
                  {loc}
                </button>
              ))}
            </div>
          </div>

          {/* Industry Filter */}
          <div className="space-y-1.5">
            <label className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Vertical / Industry</label>
            <div className="flex flex-wrap gap-1">
              {['All', 'SaaS', 'Fintech', 'Web3', 'HealthTech'].map(ind => (
                <button
                  key={ind}
                  onClick={() => setIndustryFilter(ind)}
                  className={`px-3 py-1.5 text-[10px] font-bold rounded-lg transition border cursor-pointer ${industryFilter === ind ? 'bg-indigo-50 border-indigo-200 text-indigo-700' : 'bg-slate-50 border-slate-200 text-slate-500 hover:bg-slate-100'}`}
                >
                  {ind}
                </button>
              ))}
            </div>
          </div>

          {/* Experience range */}
          <div className="space-y-1.5">
            <label className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Experience Level</label>
            <div className="flex flex-wrap gap-1">
              {[
                { id: 'All', label: 'All seniority' },
                { id: 'Senior', label: 'Senior (8+ yrs)' },
                { id: 'Junior', label: 'Junior-Mid' }
              ].map(exp => (
                <button
                  key={exp.id}
                  onClick={() => setExperienceFilter(exp.id)}
                  className={`px-3 py-1.5 text-[10px] font-bold rounded-lg transition border cursor-pointer ${experienceFilter === exp.id ? 'bg-indigo-50 border-indigo-200 text-indigo-700' : 'bg-slate-50 border-slate-200 text-slate-500 hover:bg-slate-100'}`}
                >
                  {exp.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Grid of Leads */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {filteredLeads.length > 0 ? (
          filteredLeads.map((lead) => {
            const isBookmarked = bookmarks.includes(lead.id);
            const isContacted = lead.status === 'contacted';

            return (
              <div
                key={lead.id}
                className="bg-white border border-slate-200 rounded-2xl p-5 hover:border-slate-300 hover:shadow-sm transition flex flex-col justify-between"
              >
                <div>
                  {/* Card head avatar bookmarks */}
                  <div className="flex justify-between items-start mb-4">
                    <div className="relative">
                      <img
                        src={lead.avatarUrl}
                        alt={lead.name}
                        className="w-12 h-12 rounded-full object-cover border border-slate-220"
                      />
                      <div className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-white ${lead.status === 'new' ? 'bg-indigo-500' : lead.status === 'contacted' ? 'bg-emerald-500' : 'bg-amber-400'}`} />
                    </div>

                    <div className="flex gap-1">
                      <button
                        onClick={() => toggleBookmark(lead.id)}
                        className={`p-1.5 rounded-lg border transition cursor-pointer ${isBookmarked ? 'bg-indigo-50 border-indigo-300 text-indigo-650' : 'bg-slate-50 border-slate-200 text-slate-400 hover:text-slate-650'}`}
                      >
                        <Bookmark className="w-3.5 h-3.5 fill-current animate-none" />
                      </button>
                    </div>
                  </div>

                  {/* Name and titles */}
                  <div className="space-y-0.5">
                    <h3 className="text-xs font-bold text-slate-800 leading-tight">
                      {lead.name}
                    </h3>
                    <p className="text-[10px] text-indigo-600 font-bold">{lead.title}</p>
                    <p className="text-[10px] text-slate-450 font-medium">@ {lead.company} • <span className="text-slate-500">{lead.industry}</span></p>
                  </div>

                  {/* Geography tag */}
                  <div className="flex gap-1.5 items-center mt-3 text-[10px] text-slate-500 font-medium pb-3 border-b border-slate-100">
                    <Globe className="w-3.5 h-3.5 text-slate-400" />
                    <span>{lead.location}</span>
                  </div>

                  {/* Int tests list */}
                  <div className="py-3 flex flex-wrap gap-1.5">
                    {lead.interests.map(i => (
                      <span key={i} className="text-[9px] bg-slate-50 text-slate-500 border border-slate-150 px-2 py-0.5 rounded-md font-mono font-medium">
                        {i}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="space-y-2 mt-4 pt-3 border-t border-slate-100">
                  <div className="flex items-center justify-between text-[11px] text-slate-450 font-semibold font-mono">
                    <span>EMAIL VERIFIED</span>
                    <span className="text-[10px] text-emerald-600 font-bold uppercase">Success</span>
                  </div>

                  <button
                    onClick={() => handleAddSingleLead(lead.id)}
                    disabled={addingLeadId === lead.id}
                    className={`w-full py-2 rounded-xl text-[10px] font-bold tracking-wide uppercase transition cursor-pointer ${isContacted ? 'bg-slate-100 border border-slate-200 text-slate-400 cursor-not-allowed' : 'bg-indigo-600 hover:bg-indigo-700 border border-indigo-600 text-white shadow-md shadow-indigo-100'}`}
                  >
                    {addingLeadId === lead.id ? (
                      <span className="flex items-center justify-center gap-1.5">
                        <RefreshCw className="w-3 h-3 animate-spin text-white" />
                        <span>Piping Prospect...</span>
                      </span>
                    ) : isContacted ? (
                      <span className="flex items-center justify-center gap-1.5">
                        <Check className="w-3 h-3 text-emerald-600" />
                        <span>In Outbound Queue</span>
                      </span>
                    ) : (
                      <span className="flex items-center justify-center gap-1.5">
                        <UserPlus className="w-3 h-3" />
                        <span>Add To Outreach</span>
                      </span>
                    )}
                  </button>
                </div>
              </div>
            );
          })
        ) : (
          <div className="col-span-full p-12 text-center border border-dashed border-slate-200 rounded-3xl bg-white">
            <Filter className="w-8 h-8 text-slate-300 mx-auto mb-2" />
            <p className="text-xs text-slate-450 font-bold uppercase font-mono">No matched lead indices found</p>
            <p className="text-xs text-slate-400 mt-1">Try resetting the geography or industry filters and type broader search keywords.</p>
          </div>
        )}
      </div>
    </div>
  );
}
