import React, { useState, useMemo } from 'react';
import { resourcesData } from '../data';
import { Smartphone, Building2, Book, Play, Globe, ExternalLink, Search } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Resources() {
  const [activeFilter, setActiveFilter] = useState<'all' | 'app' | 'organization' | 'book' | 'video'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const getIcon = (type: string, className = "w-5 h-5") => {
    switch (type) {
      case 'app':
        return <Smartphone className={className} />;
      case 'organization':
        return <Building2 className={className} />;
      case 'book':
        return <Book className={className} />;
      case 'video':
        return <Play className={className} />;
      default:
        return <Globe className={className} />;
    }
  };

  const filteredResources = useMemo(() => {
    return resourcesData.filter((item) => {
      // Category filter
      if (activeFilter !== 'all' && item.type !== activeFilter) return false;

      // Search filter
      if (searchQuery.trim() !== '') {
        const query = searchQuery.toLowerCase();
        return (
          item.title.toLowerCase().includes(query) ||
          item.description.toLowerCase().includes(query) ||
          item.authorOrProvider.toLowerCase().includes(query)
        );
      }

      return true;
    });
  }, [activeFilter, searchQuery]);

  return (
    <section id="resources" className="py-24 bg-white dark:bg-zinc-950 scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="text-xs font-bold text-purple-600 dark:text-purple-400 tracking-widest uppercase">
            Support Library
          </h2>
          <h3 className="text-3xl sm:text-4xl font-sans font-extrabold tracking-tight text-zinc-900 dark:text-white">
            Curated Safety Resources
          </h3>
          <div className="h-1 w-12 bg-purple-600 dark:bg-purple-500 mx-auto rounded-full" />
          <p className="text-zinc-600 dark:text-zinc-300 font-light text-sm">
            Access vetted educational platforms, personal SOS mobile applications, global security charities, and fundamental literary handbooks.
          </p>
        </div>

        {/* Filters and Search controls */}
        <div className="max-w-4xl mx-auto space-y-4 mb-10" id="resources-controls">
          <div className="flex flex-col sm:flex-row gap-3">
            {/* Search Input */}
            <div className="relative flex-1">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none text-zinc-400">
                <Search className="w-4 h-4" />
              </span>
              <input
                type="text"
                id="resources-search"
                placeholder="Search resources by title, provider, or keyword..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 rounded-2xl border border-purple-100 dark:border-purple-950/20 bg-white dark:bg-zinc-900 text-zinc-800 dark:text-zinc-100 placeholder-zinc-400 dark:placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-purple-500 text-sm"
              />
            </div>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap items-center gap-1.5 bg-purple-50/50 dark:bg-zinc-900/60 p-1.5 rounded-2xl border border-purple-100/40 dark:border-purple-950/10">
              {([
                { key: 'all', label: 'All Resources' },
                { key: 'app', label: 'Apps' },
                { key: 'organization', label: 'Organizations' },
                { key: 'book', label: 'Books' },
                { key: 'video', label: 'Videos' },
              ] as const).map((filter) => (
                <button
                  key={filter.key}
                  id={`resource-filter-${filter.key}`}
                  onClick={() => setActiveFilter(filter.key)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-semibold cursor-pointer transition-all ${
                    activeFilter === filter.key
                      ? 'bg-white dark:bg-zinc-800 text-purple-700 dark:text-purple-300 shadow-sm border border-purple-100 dark:border-purple-900/10'
                      : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-800 dark:hover:text-zinc-200'
                  }`}
                >
                  {filter.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Resources Grid */}
        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-6" id="resources-cards-grid">
          <AnimatePresence mode="popLayout">
            {filteredResources.length > 0 ? (
              filteredResources.map((item) => (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.25 }}
                  key={item.id}
                  id={`resource-card-${item.id}`}
                  className="p-6 rounded-3xl bg-purple-50/20 dark:bg-zinc-900/40 border border-purple-100/40 dark:border-purple-950/10 hover:bg-white dark:hover:bg-zinc-900 hover:shadow-xl hover:shadow-purple-500/[0.03] transition-all duration-300 flex flex-col justify-between"
                >
                  <div className="space-y-4">
                    {/* Header */}
                    <div className="flex items-center justify-between">
                      <div className="p-2.5 rounded-xl bg-purple-100 dark:bg-purple-950/60 text-purple-700 dark:text-purple-400">
                        {getIcon(item.type)}
                      </div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-purple-600/80 dark:text-purple-400/80 px-2 py-0.5 rounded bg-purple-50 dark:bg-purple-950/30">
                        {item.type}
                      </span>
                    </div>

                    {/* Description */}
                    <div className="space-y-1.5">
                      <h4 className="text-[15px] font-extrabold text-zinc-950 dark:text-white font-sans leading-snug">
                        {item.title}
                      </h4>
                      <p className="text-[11px] text-purple-700/60 dark:text-purple-400/60 font-semibold uppercase tracking-wider">
                        By {item.authorOrProvider}
                      </p>
                      <p className="text-[13px] text-zinc-500 dark:text-zinc-400 font-light leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  {/* External Resource Action */}
                  <div className="mt-6 pt-4 border-t border-purple-100/30 dark:border-purple-950/10 flex items-center justify-between">
                    <span className="text-[10px] text-zinc-400 dark:text-zinc-500 font-light">
                      Free & Vetted Resource
                    </span>
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-bold text-purple-600 dark:text-purple-400 hover:text-purple-700 dark:hover:text-purple-300 group"
                      id={`resource-link-${item.id}`}
                    >
                      Access Resource
                      <ExternalLink className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                    </a>
                  </div>
                </motion.div>
              ))
            ) : (
              <div className="col-span-2 text-center py-12 bg-purple-50/10 dark:bg-zinc-900/20 rounded-3xl border border-purple-100/30 dark:border-purple-950/10">
                <p className="text-zinc-500 dark:text-zinc-400 font-light text-sm">
                  No matching items found in the resource library.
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
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
