import { Category, RoomTemplate } from './types';

export const NAV_LINKS = [
  { name: 'Home', path: '/' },
  { name: 'Tiles', path: '/category/tiles' },
  { name: 'Ceramics', path: '/category/ceramics' },
  { name: 'Visualizer', path: '/visualizer' },
  { name: 'Tile Calculator', path: '/calculator' },
  { name: 'Shop the Look', path: '/shop-the-look' },
  { name: 'About Us', path: '/about' },
  { name: 'Contact', path: '/contact' },
];

export const CATEGORIES: Category[] = [
  {
    id: 'tiles',
    name: 'Tiles',
    description: 'Explore our vast collection of floor and wall tiles.',
    imageUrl: 'https://picsum.photos/800/600?random=tiles_category',
  },
  {
    id: 'ceramics',
    name: 'Ceramics',
    description: 'Handcrafted ceramic pieces and decorative items for every home.',
    imageUrl: 'https://picsum.photos/800/600?random=ceramics_category',
  },
  {
    id: 'outdoor',
    name: 'Outdoor Solutions',
    description: 'Durable and stylish options for your outdoor spaces.',
    imageUrl: 'https://picsum.photos/800/600?random=outdoor_category',
  },
  {
    id: 'kitchen-bathroom',
    name: 'Kitchen & Bathroom',
    description: 'Specialized tiles and ceramics for wet areas.',
    imageUrl: 'https://picsum.photos/800/600?random=kitchen_bathroom_category',
  },
];

export const ROOM_TEMPLATES: RoomTemplate[] = [
  {
    id: 'living-room-1',
    name: 'Modern Living Room',
    imageUrl: 'https://picsum.photos/1200/800?random=living_room_modern',
  },
  {
    id: 'bathroom-1',
    name: 'Classic Bathroom',
    imageUrl: 'https://picsum.photos/1200/800?random=bathroom_classic',
  },
  {
    id: 'kitchen-1',
    name: 'Contemporary Kitchen',
    imageUrl: 'https://picsum.photos/1200/800?random=kitchen_contemp',
  },
  {
    id: 'patio-1',
    name: 'Outdoor Patio',
    imageUrl: 'https://picsum.photos/1200/800?random=patio_outdoor',
  },
];