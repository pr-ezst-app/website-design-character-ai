import { useState } from 'react';
import { Character, CHARACTERS } from '@/App';
import Icon from '@/components/ui/icon';

interface Props {
  onChatClick: (char: Character) => void;
}

const FILTERS = ['All', 'Popular', 'Wise', 'Bold', 'Funny', 'Cool'];

function formatCount(n: number) {
  if (n >= 1000) return (n / 1000).toFixed(0) + 'K';
  return String(n);
}

export default function CharactersPage({ onChatClick }: Props) {
  const [filter, setFilter] = useState('All');
  const [search, setSearch] = useState('');
  const [showCreate, setShowCreate] = useState(false);

  const [newChar, setNewChar] = useState({ name: '', tagline: '', personality: '' });

  const filtered = CHARACTERS.filter((c) => {
    const matchSearch = c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.tagline.toLowerCase().includes(search.toLowerCase());
    const matchFilter = filter === 'All' || filter === 'Popular' ||
      c.tags.some((t) => t.toLowerCase() === filter.toLowerCase());
    return matchSearch && matchFilter;
  });

  return (
    <div className="flex flex-col min-h-full">
      {/* Header */}
      <div className="px-5 pt-8 pb-4">
        <h1 className="text-2xl font-bold text-white mb-1" style={{ fontFamily: 'Syne, sans-serif' }}>
          Characters ✦
        </h1>
        <p className="text-sm text-white/40">Find your perfect AI companion</p>
      </div>

      {/* Search */}
      <div className="px-5 mb-4">
        <div
          className="flex items-center gap-3 px-4 py-3 rounded-xl"
          style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.08)' }}
        >
          <Icon name="Search" size={16} style={{ color: 'rgba(255,255,255,0.3)' }} />
          <input
            className="flex-1 bg-transparent text-white text-sm outline-none placeholder:text-white/30"
            placeholder="Search characters..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      {/* Filters */}
      <div className="px-5 mb-5 flex gap-2 overflow-x-auto scrollbar-hide pb-1">
        {FILTERS.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className="flex-shrink-0 px-4 py-1.5 rounded-full text-xs font-semibold transition-all duration-200"
            style={
              filter === f
                ? { background: 'linear-gradient(135deg, #b44dff, #ff2d9e)', color: '#fff' }
                : { background: 'rgba(255,255,255,0.06)', color: 'rgba(255,255,255,0.5)', border: '1px solid rgba(255,255,255,0.08)' }
            }
          >
            {f}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="px-5 grid grid-cols-2 gap-4 mb-5">
        {filtered.map((char) => (
          <div
            key={char.id}
            className="character-card rounded-2xl overflow-hidden cursor-pointer"
            onClick={() => onChatClick(char)}
            style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)' }}
          >
            <div className="relative">
              <img src={char.image} alt={char.name} className="w-full aspect-square object-cover" />
              <div
                className="absolute inset-0"
                style={{ background: `linear-gradient(to top, ${char.color}33 0%, transparent 50%)` }}
              />
              <div className="absolute top-2 right-2 flex items-center gap-1 px-2 py-0.5 rounded-full"
                style={{ background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(8px)' }}>
                <span className="text-yellow-400 text-[10px]">⭐</span>
                <span className="text-white text-[10px] font-semibold">{char.rating}</span>
              </div>
            </div>
            <div className="p-3">
              <h3 className="font-bold text-white text-sm mb-0.5" style={{ fontFamily: 'Syne, sans-serif' }}>
                {char.name}
              </h3>
              <p className="text-[11px] text-white/50 mb-2 line-clamp-1">{char.tagline}</p>
              <div className="flex items-center justify-between">
                <div className="flex gap-1 flex-wrap">
                  {char.tags.slice(0, 1).map((t) => (
                    <span
                      key={t}
                      className="tag"
                      style={{ background: `${char.color}22`, color: char.color }}
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <span className="text-[10px] text-white/30">{formatCount(char.messages)}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Create character button */}
      <div className="px-5 pb-2">
        <button
          onClick={() => setShowCreate(!showCreate)}
          className="w-full py-4 rounded-2xl flex items-center justify-center gap-3 font-semibold transition-all duration-200 hover:scale-[1.01]"
          style={{
            background: showCreate
              ? 'linear-gradient(135deg, #b44dff, #ff2d9e)'
              : 'rgba(180,77,255,0.12)',
            color: '#fff',
            border: showCreate ? 'none' : '1px solid rgba(180,77,255,0.3)',
          }}
        >
          <Icon name={showCreate ? 'X' : 'Plus'} size={18} />
          <span style={{ fontFamily: 'Syne, sans-serif' }}>
            {showCreate ? 'Cancel' : 'Create New Character'}
          </span>
        </button>

        {/* Create form */}
        {showCreate && (
          <div
            className="mt-4 rounded-2xl p-5 flex flex-col gap-4 animate-fade-in"
            style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(180,77,255,0.2)' }}
          >
            <h3 className="font-bold text-white" style={{ fontFamily: 'Syne, sans-serif' }}>
              ✦ New Character
            </h3>
            {[
              { key: 'name', label: 'Character Name', placeholder: 'e.g. Zara the Oracle' },
              { key: 'tagline', label: 'Tagline', placeholder: 'A one-line description...' },
              { key: 'personality', label: 'Personality', placeholder: 'Describe how they speak and behave...' },
            ].map((field) => (
              <div key={field.key}>
                <label className="text-xs text-white/40 font-semibold uppercase tracking-wider mb-1 block">
                  {field.label}
                </label>
                <input
                  className="w-full px-4 py-3 rounded-xl text-white text-sm outline-none placeholder:text-white/20"
                  style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)' }}
                  placeholder={field.placeholder}
                  value={newChar[field.key as keyof typeof newChar]}
                  onChange={(e) => setNewChar({ ...newChar, [field.key]: e.target.value })}
                />
              </div>
            ))}
            <button
              className="w-full py-3 rounded-xl font-semibold text-white transition-all duration-200 hover:scale-[1.02]"
              style={{ background: 'linear-gradient(135deg, #b44dff, #ff2d9e)' }}
            >
              <span style={{ fontFamily: 'Syne, sans-serif' }}>Create Character ✦</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
