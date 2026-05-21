import { Page } from '@/App';
import Icon from '@/components/ui/icon';

interface Props {
  active: Page;
  onChange: (p: Page) => void;
}

const items: { id: Page; icon: string; label: string }[] = [
  { id: 'home', icon: 'Sparkles', label: 'Home' },
  { id: 'characters', icon: 'Users', label: 'Characters' },
  { id: 'chat', icon: 'MessageCircle', label: 'Chat' },
  { id: 'profile', icon: 'User', label: 'Profile' },
  { id: 'settings', icon: 'Settings2', label: 'Settings' },
];

export default function BottomNav({ active, onChange }: Props) {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50">
      <div className="max-w-md mx-auto">
        <div
          className="mx-3 mb-3 rounded-2xl flex items-center justify-around px-2 py-3"
          style={{
            background: 'rgba(12,10,20,0.92)',
            backdropFilter: 'blur(20px)',
            border: '1px solid rgba(180,77,255,0.2)',
            boxShadow: '0 8px 40px rgba(0,0,0,0.6), 0 0 40px rgba(180,77,255,0.08)',
          }}
        >
          {items.map((item) => {
            const isActive = active === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onChange(item.id)}
                className="flex flex-col items-center gap-1 px-3 py-1 rounded-xl transition-all duration-200"
                style={{
                  color: isActive ? '#b44dff' : 'rgba(255,255,255,0.4)',
                  transform: isActive ? 'scale(1.1)' : 'scale(1)',
                }}
              >
                <div
                  className="relative"
                  style={{
                    filter: isActive ? 'drop-shadow(0 0 6px #b44dff)' : 'none',
                  }}
                >
                  <Icon name={item.icon} size={20} />
                  {isActive && (
                    <span
                      className="absolute -top-1 -right-1 w-1.5 h-1.5 rounded-full"
                      style={{ background: '#ff2d9e', boxShadow: '0 0 6px #ff2d9e' }}
                    />
                  )}
                </div>
                <span className="text-[10px] font-semibold tracking-wide" style={{ fontFamily: 'Syne, sans-serif' }}>
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
