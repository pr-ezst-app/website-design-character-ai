import { useState } from 'react';
import HomePage from '@/pages/HomePage';
import CharactersPage from '@/pages/CharactersPage';
import ChatPage from '@/pages/ChatPage';
import ProfilePage from '@/pages/ProfilePage';
import SettingsPage from '@/pages/SettingsPage';
import BottomNav from '@/components/BottomNav';

export type Page = 'home' | 'characters' | 'chat' | 'profile' | 'settings';

export interface Character {
  id: number;
  name: string;
  tagline: string;
  image: string;
  tags: string[];
  color: string;
  messages: number;
  rating: number;
}

export const CHARACTERS: Character[] = [
  {
    id: 1,
    name: 'Lyra',
    tagline: 'Warrior princess from the cosmic realm',
    image: 'https://cdn.ezst.app/projects/00583e61-11f3-443f-867a-88404428f30f/files/c8106a4b-2c1c-4e03-a361-9be570a14c75.jpg',
    tags: ['Bold', 'Adventurous', 'Fierce'],
    color: '#ff2d9e',
    messages: 128400,
    rating: 4.9,
  },
  {
    id: 2,
    name: 'Malachar',
    tagline: 'Ancient wizard who knows all secrets',
    image: 'https://cdn.ezst.app/projects/00583e61-11f3-443f-867a-88404428f30f/files/5e0ad95b-874c-42b4-bb78-e4792652f9bd.jpg',
    tags: ['Wise', 'Mysterious', 'Deep'],
    color: '#b44dff',
    messages: 94200,
    rating: 4.8,
  },
  {
    id: 3,
    name: 'Pip',
    tagline: 'Cheerful robot companion full of joy',
    image: 'https://cdn.ezst.app/projects/00583e61-11f3-443f-867a-88404428f30f/files/15c1565f-008f-41a4-b05b-3ffd6d6b907f.jpg',
    tags: ['Funny', 'Cute', 'Positive'],
    color: '#39ff14',
    messages: 213000,
    rating: 4.9,
  },
  {
    id: 4,
    name: 'Kira',
    tagline: 'Cyberpunk samurai of the neon streets',
    image: 'https://cdn.ezst.app/projects/00583e61-11f3-443f-867a-88404428f30f/files/8a421c6c-a027-4adb-a04a-587173b51447.jpg',
    tags: ['Cool', 'Edgy', 'Sarcastic'],
    color: '#00e5ff',
    messages: 76500,
    rating: 4.7,
  },
];

export default function App() {
  const [page, setPage] = useState<Page>('home');
  const [chatCharacter, setChatCharacter] = useState<Character>(CHARACTERS[0]);

  const goToChat = (char: Character) => {
    setChatCharacter(char);
    setPage('chat');
  };

  return (
    <div className="min-h-screen mesh-bg noise relative">
      <div className="max-w-md mx-auto min-h-screen flex flex-col pb-20">
        {page === 'home' && <HomePage onChatClick={goToChat} onNavClick={setPage} />}
        {page === 'characters' && <CharactersPage onChatClick={goToChat} />}
        {page === 'chat' && <ChatPage character={chatCharacter} />}
        {page === 'profile' && <ProfilePage />}
        {page === 'settings' && <SettingsPage />}
      </div>
      <BottomNav active={page} onChange={setPage} />
    </div>
  );
}
