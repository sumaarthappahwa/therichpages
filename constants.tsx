
import { PortfolioItem, Service, Testimonial, Stat } from './types';

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  { id: '1', title: 'Royal Udaipur Wedding', category: 'Destination', imageUrl: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&q=80&w=800&h=1000' },
  { id: '2', title: 'Delhi Candid Moments', category: 'Candid', imageUrl: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=800&h=600' },
  { id: '3', title: 'Palace Pre-Wedding', category: 'Pre-Wedding', imageUrl: 'https://images.unsplash.com/photo-1621112904887-419379ce6824?auto=format&fit=crop&q=80&w=800&h=1000' },
  { id: '4', title: 'Grand Ballroom Celebration', category: 'Reception', imageUrl: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=800&h=600' },
  { id: '5', title: 'Intimate Home Nikkah', category: 'Candid', imageUrl: 'https://images.unsplash.com/photo-1604335399105-a0c585fd81a1?auto=format&fit=crop&q=80&w=800&h=600' },
  { id: '6', title: 'Sunset Vows in Jaipur', category: 'Destination', imageUrl: 'https://images.unsplash.com/photo-1544077960-604201fe74bc?auto=format&fit=crop&q=80&w=800&h=1000' },
];

export const SERVICES: Service[] = [
  {
    id: '1',
    title: 'Wedding Photography',
    description: 'Capturing every emotional nuance of your big day with a blend of candid and fine-art styles.',
    imageUrl: 'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '2',
    title: 'Pre-Wedding Shoots',
    description: 'Cinematic story-telling of your romance in breathtaking locations across the globe.',
    imageUrl: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '3',
    title: 'Destination Weddings',
    description: 'Expert coverage for luxury weddings at exotic locales, ensuring no distance compromises quality.',
    imageUrl: 'https://images.unsplash.com/photo-1532712938310-34cb3982ef74?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '4',
    title: 'Cinematic Films',
    description: 'High-definition wedding films that look like big-screen cinema, preserving your story forever.',
    imageUrl: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&q=80&w=800'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  { id: '1', name: 'Ananya & Rohan', text: 'The Rich Pages captured our wedding so beautifully. Every frame tells a story. They are truly the best in Delhi!', rating: 5 },
  { id: '2', name: 'Simran Kaur', text: 'Professional, punctual, and highly creative. The destination shoot in Udaipur was a dream come true.', rating: 5 },
  { id: '3', name: 'Priya & Arjun', text: 'Minimalistic yet luxury. Their team knows how to stay invisible while catching the most intimate moments.', rating: 5 }
];

export const STATS: Stat[] = [
  { id: '1', label: 'Weddings Shot', value: '500+' },
  { id: '2', label: 'Years Experience', value: '12' },
  { id: '3', label: 'Happy Clients', value: '1000+' },
  { id: '4', label: 'Destinations', value: '25' }
];
