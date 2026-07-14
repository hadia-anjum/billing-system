'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { 
  Search, 
  Star, 
  Clock, 
  FileText, 
  Plus
} from 'lucide-react';

// Mini phone receipt preview components for each category style
function MiniPhonePreview({ category, viewId }) {
  const colors = {
    Bank: { header: '#b53242', accent: '#d4404f', bg: '#fff' },
    ATM: { header: '#1a5276', accent: '#2e86c1', bg: '#f4f6f7' },
    Transfer: { header: '#117a65', accent: '#1abc9c', bg: '#fff' },
    Withdrawal: { header: '#b53242', accent: '#e74c3c', bg: '#ffffff' },
    Business: { header: '#2c3e50', accent: '#8e44ad', bg: '#fdfefe' },
    Custom: { header: '#1e3799', accent: '#4a69bd', bg: '#f8f9fa' }
  };

  const c = colors[category] || colors.Bank;
  const layoutType = viewId % 4;

  return (
    <div className="relative w-full h-full flex items-center justify-center">
      {/* Mini phone frame */}
      <div className="relative w-[52px] h-[100px] rounded-[8px] overflow-hidden border border-[#E8E0D6] shadow-md" style={{ background: c.bg }}>
        {/* Status bar */}
        <div className="h-[8px] w-full flex items-center justify-between px-1" style={{ background: c.header }}>
          <span className="text-[2px] text-white font-bold">9:34</span>
          <div className="flex gap-[1px]">
            <div className="w-[3px] h-[2px] bg-white/70 rounded-[0.5px]"></div>
            <div className="w-[3px] h-[2px] bg-white/70 rounded-[0.5px]"></div>
          </div>
        </div>

        {/* Header bar */}
        <div className="h-[12px] w-full flex items-center px-1.5" style={{ background: c.header }}>
          <div className="flex items-center gap-[2px]">
            <div className="w-[2px] h-[2px] bg-white/80 rounded-full"></div>
            <div className="w-[2px] h-[2px] bg-white/80 rounded-full"></div>
            <div className="w-[2px] h-[2px] bg-white/80 rounded-full"></div>
          </div>
          <div className="flex-1 text-center">
            <div className="w-[20px] h-[2px] bg-white/60 rounded mx-auto"></div>
          </div>
        </div>

        {/* Content area */}
        <div className="flex-1 p-1 space-y-[3px]">
          {layoutType === 0 && (
            <>
              <div className="text-center space-y-[2px] pt-1">
                <div className="w-[14px] h-[2px] bg-gray-300 rounded mx-auto"></div>
                <div className="w-[22px] h-[2px] bg-gray-400 rounded mx-auto"></div>
                <div className="w-[8px] h-[8px] rounded-full mx-auto mt-1 flex items-center justify-center" style={{ background: c.accent + '30' }}>
                  <div className="w-[4px] h-[4px] rounded-full" style={{ background: c.accent }}></div>
                </div>
              </div>
              <div className="space-y-[2px] pt-1">
                <div className="flex justify-between">
                  <div className="w-[12px] h-[1.5px] bg-gray-200 rounded"></div>
                  <div className="w-[14px] h-[1.5px] bg-gray-300 rounded"></div>
                </div>
                <div className="flex justify-between">
                  <div className="w-[10px] h-[1.5px] bg-gray-200 rounded"></div>
                  <div className="w-[16px] h-[1.5px] bg-gray-300 rounded"></div>
                </div>
                <div className="flex justify-between">
                  <div className="w-[14px] h-[1.5px] bg-gray-200 rounded"></div>
                  <div className="w-[10px] h-[1.5px] bg-gray-300 rounded"></div>
                </div>
                <div className="flex justify-between">
                  <div className="w-[8px] h-[1.5px] bg-gray-200 rounded"></div>
                  <div className="w-[18px] h-[1.5px] bg-gray-300 rounded"></div>
                </div>
              </div>
              <div className="flex gap-1 pt-1">
                <div className="flex-1 h-[6px] rounded-[2px]" style={{ background: c.accent }}></div>
                <div className="flex-1 h-[6px] rounded-[2px] border" style={{ borderColor: c.accent }}></div>
              </div>
            </>
          )}

          {layoutType === 1 && (
            <>
              <div className="pt-1 space-y-[2px]">
                <div className="w-[30px] h-[2px] bg-gray-400 rounded"></div>
                <div className="w-[18px] h-[1.5px] rounded" style={{ background: c.accent }}></div>
                <div className="w-[24px] h-[2px] bg-gray-300 rounded mt-1"></div>
              </div>
              <div className="mt-1 p-[2px] rounded-[2px] border border-gray-200">
                <div className="w-full h-[2px] bg-gray-200 rounded"></div>
              </div>
              <div className="space-y-[2px] pt-1">
                <div className="flex justify-between">
                  <div className="w-[12px] h-[1.5px] bg-gray-200 rounded"></div>
                  <div className="w-[14px] h-[1.5px] bg-gray-300 rounded"></div>
                </div>
                <div className="flex justify-between">
                  <div className="w-[16px] h-[1.5px] bg-gray-200 rounded"></div>
                  <div className="w-[10px] h-[1.5px] bg-gray-300 rounded"></div>
                </div>
                <div className="flex justify-between">
                  <div className="w-[10px] h-[1.5px] bg-gray-200 rounded"></div>
                  <div className="w-[12px] h-[1.5px] bg-gray-300 rounded"></div>
                </div>
              </div>
            </>
          )}

          {layoutType === 2 && (
            <>
              <div className="pt-1">
                <div className="w-full h-[14px] rounded-[2px] bg-gradient-to-r from-gray-100 to-gray-50 flex items-center justify-center">
                  <div className="w-[6px] h-[6px] rounded-full bg-gray-300"></div>
                </div>
              </div>
              <div className="text-center space-y-[2px] pt-1">
                <div className="w-[20px] h-[3px] bg-gray-400 rounded mx-auto font-bold"></div>
                <div className="w-[16px] h-[1.5px] bg-gray-300 rounded mx-auto"></div>
              </div>
              <div className="space-y-[2px] pt-1">
                <div className="flex justify-between">
                  <div className="w-[14px] h-[1.5px] bg-gray-200 rounded"></div>
                  <div className="w-[14px] h-[1.5px] bg-gray-300 rounded"></div>
                </div>
                <div className="flex justify-between">
                  <div className="w-[12px] h-[1.5px] bg-gray-200 rounded"></div>
                  <div className="w-[16px] h-[1.5px] bg-gray-300 rounded"></div>
                </div>
              </div>
            </>
          )}

          {layoutType === 3 && (
            <>
              <div className="pt-1 flex items-center justify-between">
                <div className="w-[4px] h-[4px] rounded-full bg-gray-300"></div>
                <div className="w-[20px] h-[3px] rounded" style={{ background: c.accent }}></div>
              </div>
              <div className="pt-1">
                <div className="w-[8px] h-[8px] rounded-full mx-auto" style={{ background: c.accent + '20', border: `1px solid ${c.accent}40` }}></div>
              </div>
              <div className="space-y-[2px] pt-1">
                <div className="w-[28px] h-[1.5px] bg-gray-200 rounded"></div>
                <div className="w-[22px] h-[1.5px] bg-gray-200 rounded"></div>
                <div className="w-full h-[1px] bg-gray-100 mt-1"></div>
                <div className="flex justify-between pt-[1px]">
                  <div className="w-[12px] h-[1.5px] bg-gray-200 rounded"></div>
                  <div className="w-[10px] h-[1.5px] bg-gray-300 rounded"></div>
                </div>
                <div className="flex justify-between">
                  <div className="w-[10px] h-[1.5px] bg-gray-200 rounded"></div>
                  <div className="w-[14px] h-[1.5px] bg-gray-300 rounded"></div>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default function Templates() {
  const router = useRouter();
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [favorites, setFavorites] = useState([1, 4, 12]);
  const [recent, setRecent] = useState([1, 2]);

  const categories = ['All', 'Bank', 'ATM', 'Transfer', 'Withdrawal', 'Business', 'Custom'];

  // All 117 templates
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
    if (!recent.includes(id)) {
      setRecent([id, ...recent.slice(0, 3)]);
    }
    router.push(`/dashboard/builder?template=${id}`);
  };

  const filteredTemplates = templates.filter(t => {
    const matchSearch = t.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                        t.category.toLowerCase().includes(searchTerm.toLowerCase());
    const matchCategory = activeCategory === 'All' || t.category === activeCategory;
    return matchSearch && matchCategory;
  });

  return (
    <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-8 no-scrollbar" style={{ background: '#FAF7F2' }}>
      {/* Header */}
      <div>
        <h1 className="text-2xl font-extrabold tracking-tight md:text-3xl font-outfit" style={{ color: '#1A1714' }}>Template Gallery</h1>
        <p className="text-sm mt-1" style={{ color: '#9C9590' }}>Select from 117 premium billing and receipt layout presets.</p>
      </div>

      {/* Favorites & Recent section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Recently Used */}
        <div className="rounded-2xl p-5 flex flex-col" style={{ background: 'white', border: '1px solid #E8E0D6', boxShadow: '0 4px 16px rgba(26,23,20,0.04)' }}>
          <div className="flex items-center gap-2 mb-4">
            <Clock className="h-4.5 w-4.5" style={{ color: '#C4973B' }} />
            <h3 className="text-xs font-bold uppercase tracking-wider" style={{ color: '#1A1714' }}>Recently Used</h3>
          </div>
          <div className="flex flex-wrap gap-3">
            {recent.map(id => (
              <button
                key={id}
                onClick={() => handleSelectTemplate(id)}
                className="flex items-center gap-2.5 rounded-xl px-4 py-2.5 text-xs font-bold transition duration-200 cursor-pointer"
                style={{ background: '#FAF7F2', border: '1px solid #E8E0D6', color: '#6B6560' }}
                onMouseEnter={(e) => { e.currentTarget.style.borderColor = '#C4973B'; e.currentTarget.style.color = '#1A1714'; }}
                onMouseLeave={(e) => { e.currentTarget.style.borderColor = '#E8E0D6'; e.currentTarget.style.color = '#6B6560'; }}
              >
                <FileText className="h-3.5 w-3.5" style={{ color: '#9C9590' }} />
                VIEW {id}
              </button>
            ))}
          </div>
        </div>

        {/* Favorites */}
        <div className="rounded-2xl p-5 flex flex-col" style={{ background: 'white', border: '1px solid #E8E0D6', boxShadow: '0 4px 16px rgba(26,23,20,0.04)' }}>
          <div className="flex items-center gap-2 mb-4">
            <Star className="h-4.5 w-4.5" style={{ fill: '#C4973B', color: '#C4973B' }} />
            <h3 className="text-xs font-bold uppercase tracking-wider" style={{ color: '#1A1714' }}>Favorite Presets</h3>
          </div>
          <div className="flex flex-wrap gap-3">
            {favorites.map(id => (
              <button
                key={id}
                onClick={() => handleSelectTemplate(id)}
                className="flex items-center gap-2.5 rounded-xl px-4 py-2.5 text-xs font-bold transition duration-200 cursor-pointer"
                style={{ background: 'rgba(196,151,59,0.06)', border: '1px solid rgba(196,151,59,0.15)', color: '#C4973B' }}
                onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(196,151,59,0.1)'; e.currentTarget.style.borderColor = '#C4973B'; }}
                onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(196,151,59,0.06)'; e.currentTarget.style.borderColor = 'rgba(196,151,59,0.15)'; }}
              >
                <Star className="h-3.5 w-3.5" style={{ fill: '#C4973B', color: '#C4973B' }} />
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
            <Search className="absolute left-4 top-3.5 h-4 w-4" style={{ color: '#9C9590' }} />
            <input
              type="text"
              placeholder="Search by template name, category or tag..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full rounded-2xl pl-11 pr-4 py-3 text-sm outline-none transition duration-200"
              style={{ background: 'white', border: '1px solid #E8E0D6', color: '#1A1714' }}
              onFocus={(e) => { e.currentTarget.style.borderColor = '#C4973B'; e.currentTarget.style.boxShadow = '0 0 0 3px rgba(196,151,59,0.08)'; }}
              onBlur={(e) => { e.currentTarget.style.borderColor = '#E8E0D6'; e.currentTarget.style.boxShadow = 'none'; }}
            />
          </div>
        </div>

        {/* Categories Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar border-b" style={{ borderColor: '#E8E0D6' }}>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className="px-4.5 py-2.5 text-xs font-bold rounded-xl whitespace-nowrap transition cursor-pointer"
              style={
                activeCategory === cat
                  ? { background: 'linear-gradient(135deg, #C4973B, #D4A94E)', color: 'white', boxShadow: '0 4px 12px rgba(196,151,59,0.2)' }
                  : { background: 'rgba(0,0,0,0.03)', color: '#6B6560' }
              }
              onMouseEnter={(e) => { if (activeCategory !== cat) { e.currentTarget.style.background = 'rgba(0,0,0,0.06)'; e.currentTarget.style.color = '#1A1714'; } }}
              onMouseLeave={(e) => { if (activeCategory !== cat) { e.currentTarget.style.background = 'rgba(0,0,0,0.03)'; e.currentTarget.style.color = '#6B6560'; } }}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Grid of Template Cards with Mini Phone Previews */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredTemplates.length === 0 ? (
          <div className="col-span-full py-16 text-center text-sm" style={{ color: '#9C9590' }}>
            No templates matching your search criteria.
          </div>
        ) : (
          filteredTemplates.map((t) => (
            <div
              key={t.id}
              className="group relative overflow-hidden rounded-2xl p-4 transition-all duration-300 cursor-pointer"
              style={{ background: 'white', border: '1px solid #E8E0D6', boxShadow: '0 2px 10px rgba(26,23,20,0.03)' }}
              onClick={() => handleSelectTemplate(t.id)}
              onMouseEnter={(e) => { 
                e.currentTarget.style.borderColor = '#C4973B'; 
                e.currentTarget.style.boxShadow = '0 6px 20px rgba(196,151,59,0.15)'; 
                e.currentTarget.style.transform = 'translateY(-2px)';
              }}
              onMouseLeave={(e) => { 
                e.currentTarget.style.borderColor = '#E8E0D6'; 
                e.currentTarget.style.boxShadow = '0 2px 10px rgba(26,23,20,0.03)'; 
                e.currentTarget.style.transform = 'translateY(0)';
              }}
            >
              <div className="flex items-center justify-between mb-3 text-xs font-bold" style={{ color: '#6B6560' }}>
                <span className="rounded-full px-2.5 py-0.5 text-[10px] uppercase tracking-wider" style={{ background: 'rgba(196,151,59,0.08)', color: '#C4973B' }}>
                  {t.category}
                </span>
                <button 
                  onClick={(e) => { e.stopPropagation(); toggleFavorite(t.id); }}
                  className="cursor-pointer transition duration-200"
                >
                  <Star className="h-4.5 w-4.5" style={{ color: favorites.includes(t.id) ? '#C4973B' : '#9C9590', fill: favorites.includes(t.id) ? '#C4973B' : 'transparent' }} />
                </button>
              </div>

              {/* Mini Phone Receipt Preview */}
              <div className="relative h-40 w-full overflow-hidden rounded-xl border flex items-center justify-center transition-all duration-300" style={{ background: '#F3EDE4', borderColor: '#E8E0D6' }}>
                <MiniPhonePreview category={t.category} viewId={t.id} />
                {/* Hover overlay */}
                <div className="absolute inset-0 transition-all duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100" style={{ background: 'rgba(255,255,255,0.2)' }}>
                  <div className="rounded-full p-2 border backdrop-blur-sm" style={{ background: 'rgba(196,151,59,0.2)', borderColor: 'rgba(196,151,59,0.3)' }}>
                    <Plus className="h-4 w-4" style={{ color: '#C4973B' }} />
                  </div>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between">
                <div>
                  <h3 className="text-xs font-bold" style={{ color: '#1A1714' }}>{t.name}</h3>
                  <p className="text-[10px] mt-0.5" style={{ color: '#9C9590' }}>{t.desc}</p>
                </div>
                <button
                  onClick={(e) => { e.stopPropagation(); handleSelectTemplate(t.id); }}
                  className="rounded-lg p-2 text-xs transition duration-200 cursor-pointer"
                  style={{ background: 'rgba(196,151,59,0.1)', color: '#C4973B' }}
                  onMouseEnter={(e) => { e.currentTarget.style.background = 'linear-gradient(135deg, #C4973B, #D4A94E)'; e.currentTarget.style.color = 'white'; }}
                  onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(196,151,59,0.1)'; e.currentTarget.style.color = '#C4973B'; }}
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
