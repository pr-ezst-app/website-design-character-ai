import { useState } from 'react';
import Icon from '@/components/ui/icon';

interface Toggle {
  id: string;
  label: string;
  description: string;
  value: boolean;
  color: string;
}

export default function SettingsPage() {
  const [toggles, setToggles] = useState<Toggle[]>([
    { id: 'notifications', label: 'Notifications', description: 'New messages and updates', value: true, color: '#b44dff' },
    { id: 'sounds', label: 'Sound Effects', description: 'Chat sounds and alerts', value: false, color: '#00e5ff' },
    { id: 'mature', label: 'Mature Content', description: '18+ character themes', value: false, color: '#ff2d9e' },
    { id: 'analytics', label: 'Analytics', description: 'Help improve the platform', value: true, color: '#ffd700' },
  ]);

  const toggle = (id: string) => {
    setToggles((ts) => ts.map((t) => t.id === id ? { ...t, value: !t.value } : t));
  };

  const sections = [
    {
      title: 'Account',
      items: [
        { icon: 'User', label: 'Edit Profile', sub: 'Name, avatar, bio' },
        { icon: 'Lock', label: 'Change Password', sub: 'Security settings' },
        { icon: 'Mail', label: 'Email', sub: 'user@example.com' },
      ],
    },
    {
      title: 'Appearance',
      items: [
        { icon: 'Palette', label: 'Theme', sub: 'Dark (current)' },
        { icon: 'Type', label: 'Font Size', sub: 'Medium' },
        { icon: 'Globe', label: 'Language', sub: 'English' },
      ],
    },
    {
      title: 'Support',
      items: [
        { icon: 'HelpCircle', label: 'Help Center', sub: 'FAQs and guides' },
        { icon: 'MessageSquare', label: 'Feedback', sub: 'Share your thoughts' },
        { icon: 'Star', label: 'Rate the App', sub: 'Love it? Let us know!' },
      ],
    },
  ];

  return (
    <div className="flex flex-col min-h-full px-5">
      {/* Header */}
      <div className="pt-10 pb-6">
        <h1 className="text-2xl font-bold text-white" style={{ fontFamily: 'Syne, sans-serif' }}>
          Settings ✦
        </h1>
        <p className="text-sm text-white/40 mt-1">Customize your experience</p>
      </div>

      {/* Toggles */}
      <div
        className="rounded-2xl overflow-hidden mb-5"
        style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)' }}
      >
        <p className="text-xs font-bold text-white/30 uppercase tracking-widest px-4 pt-4 pb-2">
          Preferences
        </p>
        {toggles.map((t, i) => (
          <div
            key={t.id}
            className="flex items-center justify-between px-4 py-3"
            style={i < toggles.length - 1 ? { borderBottom: '1px solid rgba(255,255,255,0.05)' } : {}}
          >
            <div className="flex-1">
              <p className="text-sm font-semibold text-white">{t.label}</p>
              <p className="text-xs text-white/30">{t.description}</p>
            </div>
            <button
              onClick={() => toggle(t.id)}
              className="relative w-12 h-6 rounded-full transition-all duration-300 flex-shrink-0"
              style={{
                background: t.value ? t.color : 'rgba(255,255,255,0.12)',
                boxShadow: t.value ? `0 0 12px ${t.color}66` : 'none',
              }}
            >
              <span
                className="absolute top-1 w-4 h-4 rounded-full bg-white transition-all duration-300"
                style={{ left: t.value ? '28px' : '4px' }}
              />
            </button>
          </div>
        ))}
      </div>

      {/* Sections */}
      {sections.map((section) => (
        <div
          key={section.title}
          className="rounded-2xl overflow-hidden mb-4"
          style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)' }}
        >
          <p className="text-xs font-bold text-white/30 uppercase tracking-widest px-4 pt-4 pb-2">
            {section.title}
          </p>
          {section.items.map((item, i) => (
            <button
              key={item.label}
              className="w-full flex items-center gap-4 px-4 py-3 text-left transition-all hover:bg-white/5"
              style={i < section.items.length - 1 ? { borderBottom: '1px solid rgba(255,255,255,0.05)' } : {}}
            >
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                style={{ background: 'rgba(180,77,255,0.15)' }}
              >
                <Icon name={item.icon} size={15} style={{ color: '#b44dff' }} />
              </div>
              <div className="flex-1">
                <p className="text-sm font-semibold text-white">{item.label}</p>
                <p className="text-xs text-white/30">{item.sub}</p>
              </div>
              <Icon name="ChevronRight" size={14} style={{ color: 'rgba(255,255,255,0.2)' }} />
            </button>
          ))}
        </div>
      ))}

      {/* Version */}
      <div className="pb-4 flex flex-col items-center gap-1">
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center mb-2"
          style={{ background: 'linear-gradient(135deg, #b44dff, #ff2d9e)' }}
        >
          <Icon name="Sparkles" size={18} style={{ color: '#fff' }} />
        </div>
        <p className="text-xs text-white/30">CharacterAI v1.0.0</p>
        <p className="text-xs text-white/15">Made with ✦ and imagination</p>
      </div>
    </div>
  );
}
