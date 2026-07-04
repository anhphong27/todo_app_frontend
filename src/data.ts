import { Category, Note } from './types';

export const INITIAL_CATEGORIES: Category[] = [
  { id: 'cat-journal', name: 'Journal', icon: 'BookOpen', color: 'bg-[#4A5D4E]/10 text-[#4A5D4E]' },
  { id: 'cat-work', name: 'Work', icon: 'Briefcase', color: 'bg-[#D27D56]/10 text-[#D27D56]' },
  { id: 'cat-ideas', name: 'Ideas', icon: 'Lightbulb', color: 'bg-[#BFE982]/20 text-[#4A5D4E]' },
  { id: 'cat-archives', name: 'Archives', icon: 'Archive', color: 'bg-gray-200/50 text-gray-600' }
];

export const INITIAL_NOTES: Note[] = [
  {
    id: 'note-1',
    title: 'Morning Reflections',
    content: 'Woke up feeling surprisingly refreshed today. The light filtering through the birch leaves created a beautiful speckled pattern on the desk. Grateful for quiet mornings before the rush starts.',
    categoryId: 'cat-journal',
    createdAt: new Date().toISOString(), // Just now
    status: 'Draft',
    favorite: true
  },
  {
    id: 'note-2',
    title: 'App Architecture',
    content: 'Consider moving the state management out of the main App.tsx into modular contexts or helper structures. Need to ensure high performance on low-spec mobile browsers, mimicking natural tactile flow.',
    categoryId: 'cat-ideas',
    createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(), // Yesterday
    status: 'Completed',
    favorite: false
  },
  {
    id: 'note-3',
    title: 'Meeting Notes: Q4',
    content: 'Focus on sustainability metrics. Ensure our tactile design strategy aligns with real ecological goals. Key points discussed with the board regarding zero-flicker rendering.',
    categoryId: 'cat-work',
    createdAt: new Date('2025-10-12T14:30:00.000Z').toISOString(), // Oct 12
    status: 'Completed',
    favorite: false,
    listItems: [
      { id: 'li-1', text: 'Verify SVG performance bottlenecks', checked: true },
      { id: 'li-2', text: 'Prepare presentation deck for the orchard project', checked: false }
    ]
  },
  {
    id: 'note-4',
    title: 'Garden Plot Blueprint',
    content: 'Plans for the backyard orchard. Soil preparation requires compost layering. Planting list: heirloom apple trees, lavender borders, and creeping wild thyme for natural Ground cover.',
    categoryId: 'cat-ideas',
    createdAt: new Date('2025-09-28T09:00:00.000Z').toISOString(),
    status: 'Draft',
    favorite: true,
    imageUrl: 'https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?auto=format&fit=crop&q=80&w=400'
  }
];
