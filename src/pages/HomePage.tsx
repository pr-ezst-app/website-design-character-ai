import { Character, CHARACTERS, Page } from '@/App';
import Icon from '@/components/ui/icon';

interface Props {
  onChatClick: (char: Character) => void;
  onNavClick: (p: Page) => void;
}

function formatCount(n: number) {
  if (n >= 1000) return (n / 1000).toFixed(0) + 'K';
  return String(n);
}

export default function HomePage({ onChatClick, onNavClick }: Props) {
  const featured = CHARACTERS[2];

  return (
    <div className="flex flex-col min-h-full">
      {/* Header */}
      <div className="flex items-center justify-between px-5 pt-8 pb-4">
        <div>
          <p className="text-xs font-semibold tracking-[0.2em] uppercase" style={{ color: '#b44dff' }}>
            Welcome back
          </p>
          <h1 className="text-2xl font-bold text-white" style={{ fontFamily: 'Syne, sans-serif' }}>
            CharacterAI ✦
          </h1>
        </div>
        <button
          onClick={() => onNavClick('profile')}
          className="w-10 h-10 rounded-full flex items-center justify-center border border-white/10"
          style={{ background: 'linear-gradient(135deg, #b44dff, #ff2d9e)' }}
        >
          <span className="text-white font-bold text-sm">U</span>
        </button>
      </div>

      {/* Hero featured card */}
      <div className="px-5 mb-6">
        <div
          className="relative rounded-2xl overflow-hidden cursor-pointer"
          onClick={() => onChatClick(featured)}
          style={{
            background: 'linear-gradient(135deg, rgba(57,255,20,0.1), rgba(0,229,255,0.05))',
            border: '1px solid rgba(57,255,20,0.2)',
            boxShadow: '0 20px 60px rgba(57,255,20,0.1)',
          }}
        >
          <div className="flex items-center gap-4 p-5">
            <div className="relative flex-shrink-0">
              <img
                src={featured.image}
                alt={featured.name}
                className="w-24 h-24 rounded-xl object-cover"
                style={{ boxShadow: `0 8px 30px ${featured.color}55` }}
              />
              <span
                className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-background"
                style={{ background: '#39ff14', boxShadow: '0 0 8px #39ff14' }}
              />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <span
                  className="tag text-black"
                  style={{ background: featured.color }}
                >
                  Featured
                </span>
                <span className="text-yellow-400 text-xs">⭐ {featured.rating}</span>
              </div>
              <h2 className="text-xl font-bold text-white" style={{ fontFamily: 'Syne, sans-serif' }}>
                {featured.name}
              </h2>
              <p className="text-sm text-white/60 truncate">{featured.tagline}</p>
              <div className="flex gap-1 mt-2 flex-wrap">
                {featured.tags.map((t) => (
                  <span key={t} className="tag text-white/70" style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.1)' }}>
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
          <div
            className="px-5 pb-4 flex items-center justify-between"
          >
            <span className="text-xs text-white/40">{formatCount(featured.messages)} chats</span>
            <button
              className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all"
              style={{ background: featured.color, color: '#000' }}
            >
              <Icon name="MessageCircle" size={14} />
              Start Chat
            </button>
          </div>
        </div>
      </div>

      {/* Stats strip */}
      <div className="px-5 mb-6">
        <div className="grid grid-cols-3 gap-3">
          {[
            { label: 'Characters', value: '500+', icon: 'Users', color: '#b44dff' },
            { label: 'Chats Today', value: '12K', icon: 'MessageCircle', color: '#ff2d9e' },
            { label: 'Avg Rating', value: '4.8', icon: 'Star', color: '#ffd700' },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl p-3 flex flex-col items-center gap-1"
              style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)' }}
            >
              <Icon name={stat.icon} size={16} style={{ color: stat.color }} />
              <span className="text-lg font-bold text-white" style={{ fontFamily: 'Syne, sans-serif' }}>{stat.value}</span>
              <span className="text-[10px] text-white/40 uppercase tracking-wider">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Popular characters */}
      <div className="px-5 mb-4">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-white" style={{ fontFamily: 'Syne, sans-serif' }}>
            Popular Now
          </h2>
          <button
            className="text-xs font-semibold flex items-center gap-1"
            style={{ color: '#b44dff' }}
            onClick={() => onNavClick('characters')}
          >
            See all <Icon name="ChevronRight" size={14} />
          </button>
        </div>

        <div className="flex flex-col gap-3">
          {CHARACTERS.slice(0, 3).map((char, i) => (
            <div
              key={char.id}
              className="flex items-center gap-4 p-3 rounded-xl cursor-pointer transition-all duration-200 hover:scale-[1.01]"
              onClick={() => onChatClick(char)}
              style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)' }}
            >
              <span className="text-xs text-white/20 font-bold w-4 text-center" style={{ fontFamily: 'Syne, sans-serif' }}>
                {i + 1}
              </span>
              <img src={char.image} alt={char.name} className="w-12 h-12 rounded-xl object-cover flex-shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-white text-sm" style={{ fontFamily: 'Syne, sans-serif' }}>{char.name}</p>
                <p className="text-xs text-white/40 truncate">{char.tagline}</p>
              </div>
              <div className="flex flex-col items-end gap-1">
                <span className="text-xs" style={{ color: char.color }}>●</span>
                <span className="text-xs text-white/30">{formatCount(char.messages)}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Create CTA */}
      <div className="px-5 pb-2">
        <button
          onClick={() => onNavClick('characters')}
          className="w-full py-4 rounded-2xl flex items-center justify-center gap-3 font-semibold text-white transition-all duration-200 hover:scale-[1.02]"
          style={{
            background: 'linear-gradient(135deg, #b44dff22, #ff2d9e22)',
            border: '1px solid rgba(180,77,255,0.3)',
          }}
        >
          <div
            className="w-8 h-8 rounded-xl flex items-center justify-center"
            style={{ background: 'linear-gradient(135deg, #b44dff, #ff2d9e)' }}
          >
            <Icon name="Plus" size={16} />
          </div>
          <span style={{ fontFamily: 'Syne, sans-serif' }}>Create Your Character</span>
          <Icon name="Sparkles" size={14} style={{ color: '#ffd700' }} />
        </button>
      </div>
    </div>
  );
}
