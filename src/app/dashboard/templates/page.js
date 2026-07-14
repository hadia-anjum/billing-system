'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { 
  Search, 
  Grid, 
  Star, 
  Clock, 
  FileText, 
  Filter,
  CheckCircle,
  Plus
} from 'lucide-react';

export default function Templates() {
  const router = useRouter();
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [favorites, setFavorites] = useState([1, 4, 12]);
  const [recent, setRecent] = useState([1, 2]);

  // Categories list
  const categories = ['All', 'Bank', 'ATM', 'Transfer', 'Withdrawal', 'Business', 'Custom'];

  // All 117 templates structured dynamically
  const templates = Array.from({ length: 117 }, (_, i) => {
    const id = i + 1;
    let category = 'Bank';
    if (id % 5 === 0) category = 'Business';
    else if (id % 7 === 0) category = 'Custom';
    else if (id % 3 === 0) category = 'Withdrawal';
    else if (id % 4 === 0) category = 'Transfer';
    else if (id % 8 === 0) category = 'ATM';

    return {
      id,
      name: `Template VIEW ${id}`,
      category,
      desc: `High-fidelity ${category.toLowerCase()} receipt template`
    };
  });

  const toggleFavorite = (id) => {
    if (favorites.includes(id)) {
      setFavorites(favorites.filter(f => f !== id));
    } else {
      setFavorites([...favorites, id]);
    }
  };

  const handleSelectTemplate = (id) => {
    // Add to recent
    if (!recent.includes(id)) {
      setRecent([id, ...recent.slice(0, 3)]);
    }
    // Redirect to builder
    router.push(`/dashboard/builder?template=${id}`);
  };

  // Filters logic
  const filteredTemplates = templates.filter(t => {
    const matchSearch = t.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                        t.category.toLowerCase().includes(searchTerm.toLowerCase());
    const matchCategory = activeCategory === 'All' || t.category === activeCategory;
    return matchSearch && matchCategory;
  });

  return (
    <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-8 bg-slate-950/20 no-scrollbar">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-extrabold tracking-tight text-white md:text-3xl font-outfit">Template Gallery</h1>
        <p className="text-slate-400 text-sm mt-1">Select from 117 premium billing and receipt layout presets.</p>
      </div>

      {/* Favorites & Recent section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Recently Used */}
        <div className="glass-card rounded-2xl p-5 flex flex-col">
          <div className="flex items-center gap-2 mb-4">
            <Clock className="h-4.5 w-4.5 text-emerald-400" />
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300">Recently Used</h3>
          </div>
          <div className="flex flex-wrap gap-3">
            {recent.map(id => (
              <button
                key={id}
                onClick={() => handleSelectTemplate(id)}
                className="flex items-center gap-2.5 rounded-xl border border-white/5 bg-white/[0.02] hover:bg-white/[0.05] px-4 py-2.5 text-xs font-bold text-slate-300 transition duration-200 cursor-pointer"
              >
                <FileText className="h-3.5 w-3.5 text-slate-400" />
                VIEW {id}
              </button>
            ))}
          </div>
        </div>

        {/* Favorites */}
        <div className="glass-card rounded-2xl p-5 flex flex-col">
          <div className="flex items-center gap-2 mb-4">
            <Star className="h-4.5 w-4.5 text-amber-400 fill-amber-400" />
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300">Favorite Presets</h3>
          </div>
          <div className="flex flex-wrap gap-3">
            {favorites.map(id => (
              <button
                key={id}
                onClick={() => handleSelectTemplate(id)}
                className="flex items-center gap-2.5 rounded-xl border border-amber-500/20 bg-amber-500/5 hover:bg-amber-500/10 px-4 py-2.5 text-xs font-bold text-amber-300 transition duration-200 cursor-pointer"
              >
                <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                VIEW {id}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Search & Categories Bar */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-3.5 h-4 w-4 text-slate-500" />
            <input
              type="text"
              placeholder="Search by template name, category or tag..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full rounded-2xl border border-white/5 bg-slate-900/60 pl-11 pr-4 py-3 text-sm text-white outline-none focus:border-emerald-500/50 transition duration-200 placeholder:text-slate-500"
            />
          </div>
        </div>

        {/* Categories Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar border-b border-white/5">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4.5 py-2.5 text-xs font-bold rounded-xl whitespace-nowrap transition cursor-pointer ${
                activeCategory === cat
                  ? 'bg-emerald-500 text-slate-950 shadow-lg shadow-emerald-500/20'
                  : 'bg-white/5 text-slate-400 hover:bg-white/10 hover:text-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Grid of Previews */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredTemplates.length === 0 ? (
          <div className="col-span-full py-16 text-center text-sm text-slate-500">
            No templates matching your search criteria.
          </div>
        ) : (
          filteredTemplates.map((t) => (
            <div
              key={t.id}
              className="group relative overflow-hidden rounded-2xl border border-white/5 bg-white/[0.01] p-4 transition-all duration-300 hover:border-emerald-500/50 hover:bg-white/[0.02]"
            >
              <div className="flex items-center justify-between mb-3 text-xs font-bold text-slate-400">
                <span className="rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-[10px] text-emerald-400 uppercase tracking-wider">
                  {t.category}
                </span>
                <button 
                  onClick={() => toggleFavorite(t.id)}
                  className="text-slate-500 hover:text-amber-400 cursor-pointer"
                >
                  <Star className={`h-4.5 w-4.5 transition duration-200 ${favorites.includes(t.id) ? 'fill-amber-400 text-amber-400' : ''}`} />
                </button>
              </div>

              {/* Layout Visual Placeholder */}
              <div className="relative h-32 w-full overflow-hidden rounded-xl bg-gradient-to-tr from-slate-950 to-slate-900 border border-white/5 flex items-center justify-center">
                <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:10px_10px] opacity-10"></div>
                <div className="text-center z-10">
                  <i className="fa fa-file-invoice text-3xl text-slate-700 group-hover:text-emerald-500 transition-colors duration-300"></i>
                  <h4 className="text-xs font-extrabold text-slate-400 mt-2">VIEW {t.id}</h4>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between">
                <div>
                  <h3 className="text-xs font-bold text-slate-200">{t.name}</h3>
                  <p className="text-[10px] text-slate-500 mt-0.5">{t.desc}</p>
                </div>
                <button
                  onClick={() => handleSelectTemplate(t.id)}
                  className="rounded-lg bg-emerald-500/10 hover:bg-emerald-500 text-emerald-400 hover:text-slate-950 p-2 text-xs transition duration-200 cursor-pointer"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
