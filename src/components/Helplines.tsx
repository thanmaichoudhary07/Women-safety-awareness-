import React, { useState, useMemo } from 'react';
import { helplinesData } from '../data';
import { Phone, MessageSquare, Search, ShieldAlert, Globe2, HelpCircle } from 'lucide-react';

export default function Helplines() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<'all' | 'US' | 'India' | 'UK' | 'Crisis'>('all');

  const filteredHelplines = useMemo(() => {
    return helplinesData.filter((item) => {
      // Filter by category or country
      if (activeFilter === 'US' && item.country !== 'United States') return false;
      if (activeFilter === 'India' && item.country !== 'India') return false;
      if (activeFilter === 'UK' && item.country !== 'United Kingdom') return false;
      if (activeFilter === 'Crisis' && item.category !== 'mental' && item.category !== 'cyber') return false;

      // Filter by search query
      if (searchQuery.trim() !== '') {
        const query = searchQuery.toLowerCase();
        return (
          item.name.toLowerCase().includes(query) ||
          item.number.toLowerCase().includes(query) ||
          item.description.toLowerCase().includes(query) ||
          (item.country && item.country.toLowerCase().includes(query))
        );
      }

      return true;
    });
  }, [searchQuery, activeFilter]);

  return (
    <section id="emergency" className="py-24 bg-red-50/20 dark:bg-zinc-950/40 scroll-mt-16 border-y border-red-100/30 dark:border-red-950/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Urgent SOS Warning Header */}
        <div className="bg-gradient-to-r from-red-600 to-pink-600 rounded-3xl p-6 sm:p-10 text-white shadow-xl shadow-red-500/15 mb-16 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl pointer-events-none" />
          <div className="relative flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 text-white text-xs font-semibold tracking-wider uppercase backdrop-blur-sm">
                <ShieldAlert className="w-3.5 h-3.5 animate-pulse" />
                Immediate SOS Signal
              </div>
              <h3 className="text-2xl sm:text-3xl font-sans font-extrabold tracking-tight">
                Are you in immediate physical danger?
              </h3>
              <p className="text-red-100 dark:text-red-200 text-sm font-light max-w-2xl leading-relaxed">
                If you are facing an active, immediate security threat or medical crisis, always call your primary local government emergency services (such as <strong>911</strong> in the US, <strong>112</strong> in Europe/India, or <strong>999</strong> in the UK) instantly.
              </p>
            </div>
            
            {/* National Dispatch Button */}
            <div className="flex-shrink-0 w-full md:w-auto">
              <a
                href="tel:112"
                className="inline-flex items-center justify-center gap-2.5 w-full md:w-auto px-8 py-4 rounded-2xl bg-white text-red-600 hover:bg-red-50 font-bold text-sm tracking-wide transition-all shadow-md hover:scale-105 active:scale-95"
                id="sos-hotline-call"
              >
                <Phone className="w-5 h-5 fill-current" />
                Call Emergency Services (112)
              </a>
            </div>
          </div>
        </div>

        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <h2 className="text-xs font-bold text-red-600 dark:text-red-400 tracking-widest uppercase">
            Directory & Assistance
          </h2>
          <h3 className="text-3xl sm:text-4xl font-sans font-extrabold tracking-tight text-zinc-900 dark:text-white">
            Support & Crisis Helplines
          </h3>
          <div className="h-1 w-12 bg-red-600 dark:bg-red-500 mx-auto rounded-full" />
          <p className="text-zinc-600 dark:text-zinc-300 font-light text-sm">
            Find vetted national and global assistance channels. Use filters or search to locate specialized sexual assault, domestic violence, cyber abuse, or mental health support teams.
          </p>
        </div>

        {/* Directory Controls */}
        <div className="max-w-4xl mx-auto space-y-4 mb-8">
          <div className="flex flex-col sm:flex-row gap-3">
            {/* Search Input */}
            <div className="relative flex-1">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none text-zinc-400">
                <Search className="w-4 h-4" />
              </span>
              <input
                type="text"
                id="helpline-search-input"
                placeholder="Search helplines by name, number, or country..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 rounded-2xl border border-purple-100 dark:border-purple-950/20 bg-white dark:bg-zinc-900 text-zinc-800 dark:text-zinc-100 placeholder-zinc-400 dark:placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-purple-500 text-sm"
              />
            </div>

            {/* Region Filters */}
            <div className="flex flex-wrap items-center gap-1.5 bg-purple-50/50 dark:bg-zinc-900/60 p-1.5 rounded-2xl border border-purple-100/40 dark:border-purple-950/10">
              {(['all', 'US', 'India', 'UK', 'Crisis'] as const).map((filter) => (
                <button
                  key={filter}
                  id={`helpline-filter-${filter}`}
                  onClick={() => setActiveFilter(filter)}
                  className={`px-4 py-2 rounded-xl text-xs font-semibold cursor-pointer transition-all ${
                    activeFilter === filter
                      ? 'bg-white dark:bg-zinc-800 text-purple-700 dark:text-purple-300 shadow-sm border border-purple-100 dark:border-purple-900/10'
                      : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-800 dark:hover:text-zinc-200'
                  }`}
                >
                  {filter === 'all' ? 'All Channels' : filter}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Helplines List Grid */}
        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-6" id="helpline-cards-grid">
          {filteredHelplines.length > 0 ? (
            filteredHelplines.map((item) => {
              const isTextCrisis = item.number.toLowerCase().includes('text');
              return (
                <div
                  key={item.id}
                  id={`helpline-card-${item.id}`}
                  className="p-6 rounded-2xl bg-white dark:bg-zinc-900 border border-purple-100/40 dark:border-purple-950/10 hover:border-red-200/50 dark:hover:border-red-950/30 hover:shadow-lg hover:shadow-red-500/[0.02] transition-all flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md bg-purple-50 dark:bg-purple-950/40 text-purple-700 dark:text-purple-400 border border-purple-100/40 dark:border-purple-900/20">
                        {item.country || 'Global'}
                      </span>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
                        {item.category === 'cyber' ? 'Cybersecurity' : item.category === 'mental' ? 'Crisis Care' : 'Hotline'}
                      </span>
                    </div>

                    <h4 className="text-[15px] font-extrabold text-zinc-950 dark:text-white font-sans leading-snug">
                      {item.name}
                    </h4>

                    <p className="text-[13px] text-zinc-500 dark:text-zinc-400 font-light leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  {/* Dial / Action Button */}
                  <div className="mt-6 pt-4 border-t border-purple-50 dark:border-purple-950/10">
                    <a
                      href={isTextCrisis ? 'sms:741741?&body=HOME' : `tel:${item.number.replace(/\s+/g, '')}`}
                      className={`flex items-center justify-center gap-2 w-full py-3 px-4 rounded-xl text-xs font-bold transition-all hover:scale-[1.02] active:scale-95 ${
                        isTextCrisis
                          ? 'bg-zinc-100 dark:bg-zinc-800 text-zinc-800 dark:text-zinc-100 hover:bg-zinc-200 dark:hover:bg-zinc-700'
                          : 'bg-red-50 dark:bg-red-950/30 text-red-600 dark:text-red-400 hover:bg-red-100/60 dark:hover:bg-red-950/50'
                      }`}
                      id={`helpline-btn-${item.id}`}
                    >
                      {isTextCrisis ? (
                        <>
                          <MessageSquare className="w-4 h-4" />
                          Text helpline number
                        </>
                      ) : (
                        <>
                          <Phone className="w-4 h-4 fill-current" />
                          Dial {item.number}
                        </>
                      )}
                    </a>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="col-span-2 text-center py-12 bg-white dark:bg-zinc-900 rounded-3xl border border-purple-100/30 dark:border-purple-950/10">
              <Globe2 className="w-8 h-8 text-zinc-300 dark:text-zinc-600 mx-auto mb-3 animate-pulse" />
              <p className="text-zinc-500 dark:text-zinc-400 font-light text-sm">
                No matching safety helplines found in this view.
              </p>
              <button
                onClick={() => {
                  setSearchQuery('');
                  setActiveFilter('all');
                }}
                className="mt-4 px-4 py-2 rounded-xl bg-purple-50 dark:bg-purple-950/30 text-purple-700 dark:text-purple-400 text-xs font-bold"
              >
                Clear Filters
              </button>
            </div>
          )}
        </div>

      </div>
    </section>
  );
}
