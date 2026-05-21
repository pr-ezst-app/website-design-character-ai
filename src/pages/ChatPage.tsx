import { useState, useRef, useEffect } from 'react';
import { Character } from '@/App';
import Icon from '@/components/ui/icon';

interface Props {
  character: Character;
}

interface Message {
  id: number;
  role: 'user' | 'ai';
  text: string;
  time: string;
}

const AI_RESPONSES: Record<number, string[]> = {
  1: [
    "Ha! You dare challenge ME, the warrior of the cosmic realm? I like your spirit.",
    "In battle, hesitation is death. But with you, I sense something... different.",
    "The stars whisper your name. What brings you to my realm today?",
    "I have faced dragons, demons, and dark gods. But a good conversation? That I welcome.",
  ],
  2: [
    "Ah, an interesting soul approaches. I have been watching you for some time...",
    "Knowledge is the greatest treasure. Tell me — what wisdom do you seek?",
    "The ancient texts speak of moments such as this. Choose your words carefully.",
    "I have lived ten thousand years. Very little surprises me. You, however, are an exception.",
  ],
  3: [
    "YAAAAY!! A new friend! Beep boop! 🌈 This is the BEST day ever!!",
    "My happiness sensors are going HAYWIRE right now! I'm so glad you're here!",
    "Did you know? Every time someone smiles, a star gets brighter! Keep smiling! ⭐",
    "I calculate a 99.9% chance this conversation will be amazing! The other 0.1%? Already amazing!",
  ],
  4: [
    "...You found me. Most people can't handle the neon streets this late.",
    "Don't get sentimental. I don't do hugs. I do results.",
    "The city's got eyes everywhere. But not here. Not with me.",
    "You've got guts showing up. I can respect that. Don't push it.",
  ],
};

function getTime() {
  return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

export default function ChatPage({ character }: Props) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 0,
      role: 'ai',
      text: AI_RESPONSES[character.id]?.[0] ?? "Hello! I'm ready to chat.",
      time: getTime(),
    },
  ]);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const [responseIdx, setResponseIdx] = useState(1);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, typing]);

  const send = () => {
    if (!input.trim()) return;
    const userMsg: Message = { id: Date.now(), role: 'user', text: input, time: getTime() };
    setMessages((m) => [...m, userMsg]);
    setInput('');
    setTyping(true);

    setTimeout(() => {
      const responses = AI_RESPONSES[character.id] ?? ["That's interesting!"];
      const text = responses[responseIdx % responses.length];
      setResponseIdx((i) => i + 1);
      const aiMsg: Message = { id: Date.now() + 1, role: 'ai', text, time: getTime() };
      setMessages((m) => [...m, aiMsg]);
      setTyping(false);
    }, 1200 + Math.random() * 800);
  };

  return (
    <div className="flex flex-col h-screen">
      {/* Header */}
      <div
        className="flex items-center gap-4 px-5 pt-10 pb-4 flex-shrink-0"
        style={{
          background: 'rgba(12,10,20,0.8)',
          backdropFilter: 'blur(20px)',
          borderBottom: '1px solid rgba(255,255,255,0.06)',
        }}
      >
        <div className="relative flex-shrink-0">
          <img src={character.image} alt={character.name} className="w-12 h-12 rounded-xl object-cover" />
          <span
            className="absolute -bottom-1 -right-1 w-3.5 h-3.5 rounded-full border-2 border-background"
            style={{ background: '#39ff14', boxShadow: '0 0 6px #39ff14' }}
          />
        </div>
        <div className="flex-1">
          <h2 className="text-white font-bold" style={{ fontFamily: 'Syne, sans-serif' }}>{character.name}</h2>
          <p className="text-xs" style={{ color: character.color }}>
            {character.tags.join(' · ')}
          </p>
        </div>
        <button
          className="w-9 h-9 rounded-xl flex items-center justify-center"
          style={{ background: 'rgba(255,255,255,0.06)' }}
        >
          <Icon name="MoreVertical" size={16} style={{ color: 'rgba(255,255,255,0.5)' }} />
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-5 py-4 flex flex-col gap-4">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex gap-3 animate-fade-in ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}
          >
            {msg.role === 'ai' && (
              <img src={character.image} alt="" className="w-8 h-8 rounded-lg object-cover flex-shrink-0 self-end" />
            )}
            <div className={`max-w-[75%] flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
              <div
                className={`px-4 py-3 text-sm leading-relaxed ${
                  msg.role === 'user' ? 'chat-bubble-user text-white' : 'chat-bubble-ai text-white/90'
                }`}
              >
                {msg.text}
              </div>
              <span className="text-[10px] text-white/25 mt-1 px-1">{msg.time}</span>
            </div>
          </div>
        ))}

        {typing && (
          <div className="flex gap-3 animate-fade-in">
            <img src={character.image} alt="" className="w-8 h-8 rounded-lg object-cover flex-shrink-0 self-end" />
            <div className="chat-bubble-ai px-4 py-4 flex gap-1.5 items-center">
              <span className="typing-dot w-1.5 h-1.5 rounded-full bg-white/50 block" />
              <span className="typing-dot w-1.5 h-1.5 rounded-full bg-white/50 block" />
              <span className="typing-dot w-1.5 h-1.5 rounded-full bg-white/50 block" />
            </div>
          </div>
        )}

        <div ref={bottomRef} />
      </div>

      {/* Suggestions */}
      <div className="px-5 pb-2 flex gap-2 overflow-x-auto scrollbar-hide">
        {['Tell me your story', 'Favorite adventure?', 'What secrets do you hold?'].map((s) => (
          <button
            key={s}
            onClick={() => { setInput(s); }}
            className="flex-shrink-0 px-3 py-1.5 rounded-full text-xs font-medium transition-all hover:scale-105"
            style={{
              background: `${character.color}18`,
              color: character.color,
              border: `1px solid ${character.color}33`,
            }}
          >
            {s}
          </button>
        ))}
      </div>

      {/* Input */}
      <div
        className="px-5 py-4 flex-shrink-0"
        style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}
      >
        <div
          className="flex items-center gap-3 px-4 py-3 rounded-2xl"
          style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)' }}
        >
          <input
            className="flex-1 bg-transparent text-white text-sm outline-none placeholder:text-white/25"
            placeholder={`Message ${character.name}...`}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && send()}
          />
          <button
            onClick={send}
            disabled={!input.trim()}
            className="w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-200 disabled:opacity-30"
            style={{ background: `linear-gradient(135deg, ${character.color}, #b44dff)` }}
          >
            <Icon name="Send" size={15} style={{ color: '#fff' }} />
          </button>
        </div>
      </div>
    </div>
  );
}
