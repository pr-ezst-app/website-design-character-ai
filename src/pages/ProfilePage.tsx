import { CHARACTERS } from '@/App';
import Icon from '@/components/ui/icon';

const STATS = [
  { label: 'Chats', value: '247', icon: 'MessageCircle', color: '#b44dff' },
  { label: 'Characters', value: '12', icon: 'Users', color: '#ff2d9e' },
  { label: 'Days Active', value: '34', icon: 'Calendar', color: '#00e5ff' },
];

const ACHIEVEMENTS = [
  { emoji: '⚡', label: 'First Chat', done: true },
  { emoji: '🔥', label: '7-Day Streak', done: true },
  { emoji: '🌟', label: 'Character Creator', done: false },
  { emoji: '👑', label: 'Power User', done: false },
];

export default function ProfilePage() {
  return (
    <div className="flex flex-col min-h-full px-5">
      {/* Header */}
      <div className="pt-10 pb-6 flex flex-col items-center">
        <div className="relative mb-4">
          <div
            className="w-24 h-24 rounded-2xl flex items-center justify-center text-3xl font-bold"
            style={{
              background: 'linear-gradient(135deg, #b44dff, #ff2d9e)',
              boxShadow: '0 8px 40px rgba(180,77,255,0.4)',
              fontFamily: 'Syne, sans-serif',
            }}
          >
            U
          </div>
          <button
            className="absolute -bottom-2 -right-2 w-7 h-7 rounded-lg flex items-center justify-center"
            style={{ background: 'linear-gradient(135deg, #ffd700, #ff8c00)' }}
          >
            <Icon name="Pencil" size={12} style={{ color: '#000' }} />
          </button>
        </div>
        <h1 className="text-xl font-bold text-white" style={{ fontFamily: 'Syne, sans-serif' }}>User Name</h1>
        <p className="text-sm text-white/40 mt-1">Member since May 2026</p>

        <div
          className="mt-3 px-4 py-1.5 rounded-full text-xs font-semibold"
          style={{ background: 'rgba(255,215,0,0.15)', color: '#ffd700', border: '1px solid rgba(255,215,0,0.3)' }}
        >
          ✦ Premium Member
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3 mb-6">
        {STATS.map((s) => (
          <div
            key={s.label}
            className="rounded-2xl p-4 flex flex-col items-center gap-2"
            style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)' }}
          >
            <Icon name={s.icon} size={18} style={{ color: s.color }} />
            <span className="text-2xl font-bold text-white" style={{ fontFamily: 'Syne, sans-serif' }}>{s.value}</span>
            <span className="text-[10px] text-white/30 uppercase tracking-wider">{s.label}</span>
          </div>
        ))}
      </div>

      {/* Favorite Characters */}
      <div className="mb-6">
        <h2 className="text-base font-bold text-white mb-3" style={{ fontFamily: 'Syne, sans-serif' }}>
          Favorite Characters
        </h2>
        <div className="flex gap-3 overflow-x-auto pb-1">
          {CHARACTERS.map((char) => (
            <div key={char.id} className="flex-shrink-0 flex flex-col items-center gap-2">
              <div className="relative">
                <img
                  src={char.image}
                  alt={char.name}
                  className="w-14 h-14 rounded-xl object-cover"
                  style={{ border: `2px solid ${char.color}66` }}
                />
                <span
                  className="absolute -bottom-1 -right-1 w-3 h-3 rounded-full border-2 border-background"
                  style={{ background: char.color }}
                />
              </div>
              <span className="text-[10px] text-white/50 font-medium">{char.name}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Achievements */}
      <div className="mb-6">
        <h2 className="text-base font-bold text-white mb-3" style={{ fontFamily: 'Syne, sans-serif' }}>
          Achievements
        </h2>
        <div className="grid grid-cols-2 gap-3">
          {ACHIEVEMENTS.map((a) => (
            <div
              key={a.label}
              className="flex items-center gap-3 p-3 rounded-xl"
              style={{
                background: a.done ? 'rgba(180,77,255,0.1)' : 'rgba(255,255,255,0.03)',
                border: a.done ? '1px solid rgba(180,77,255,0.3)' : '1px solid rgba(255,255,255,0.06)',
                opacity: a.done ? 1 : 0.5,
              }}
            >
              <span className="text-2xl">{a.emoji}</span>
              <div>
                <p className="text-xs font-semibold text-white" style={{ fontFamily: 'Syne, sans-serif' }}>{a.label}</p>
                <p className="text-[10px] text-white/30">{a.done ? 'Unlocked' : 'Locked'}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Sign out */}
      <div className="pb-4">
        <button
          className="w-full py-3 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 transition-all hover:scale-[1.01]"
          style={{ background: 'rgba(255,45,45,0.1)', color: '#ff5555', border: '1px solid rgba(255,45,45,0.2)' }}
        >
          <Icon name="LogOut" size={15} />
          Sign Out
        </button>
      </div>
    </div>
  );
}
