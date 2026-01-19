
import { Destination } from './types';

export const DESTINATIONS: Destination[] = [
  {
    id: 'bhubaneswar',
    name: 'Bhubaneswar',
    tagline: 'The Temple City of India',
    description: 'Our journey begins in the capital city of Odisha, home to over 700 ancient temples that whisper tales of Kalinga architecture.',
    image: 'https://images.unsplash.com/photo-1626297316740-496696b95c0f?auto=format&fit=crop&q=80&w=1200',
    pathPoint: 0.1,
    details: ['Lingaraj Temple', 'Udayagiri Caves', 'Handicrafts']
  },
  {
    id: 'nandankanan',
    name: 'Nandankanan',
    tagline: 'Garden of the Gods',
    description: 'A sanctuary nestled in the forest, famous for its white tigers and rare flora. A perfect blend of wildlife and tranquility.',
    image: 'https://images.unsplash.com/photo-1594411130638-34f378036224?auto=format&fit=crop&q=80&w=1200',
    pathPoint: 0.3,
    details: ['White Tigers', 'Botanical Garden', 'Safari']
  },
  {
    id: 'dhauli',
    name: 'Dhauli Hills',
    tagline: 'The Hill of Peace',
    description: 'Where the fierce Ashoka turned towards peace. The Shanti Stupa overlooks the Daya river, reflecting on a golden past.',
    image: 'https://images.unsplash.com/photo-1628151433013-644726618e00?auto=format&fit=crop&q=80&w=1200',
    pathPoint: 0.5,
    details: ['Shanti Stupa', 'Rock Edicts', 'Daya River View']
  },
  {
    id: 'konark',
    name: 'Konark',
    tagline: 'The Celestial Chariot',
    description: 'Behold the architectural marvel of the Sun Temple, designed as a massive chariot pulling the sun across the heavens.',
    image: 'https://images.unsplash.com/photo-1627918451160-59f3d61b369c?auto=format&fit=crop&q=80&w=1200',
    pathPoint: 0.75,
    details: ['Sun Temple', 'Chandrabhaga Beach', 'Stone Carvings']
  },
  {
    id: 'puri',
    name: 'Puri',
    tagline: 'The Holy Abode',
    description: 'Ending our coastal trail at the sacred city of Lord Jagannath, where the sea breeze cleanses the soul.',
    image: 'https://images.unsplash.com/photo-1579353977828-2a4eab540b9a?auto=format&fit=crop&q=80&w=1200',
    pathPoint: 0.95,
    details: ['Jagannath Temple', 'Golden Beach', 'Mahaprasad']
  }
];

export const COLORS = {
  primary: '#db5e48', // Terracotta Orange
  bgLight: '#fafaf9',
  bgDark: '#1a1c1e',
  muted: '#6A7D5C',   // Olive
  accent: '#C8A64D',  // Gold
  path: '#C8A64D'
};
