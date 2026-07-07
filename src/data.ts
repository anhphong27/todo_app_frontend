import { Category, Note } from './types';

export const INITIAL_CATEGORIES: Category[] = [
  { id: 1, name: 'Journal' },
  { id: 2, name: 'Work' },
  { id: 3, name: 'Ideas' },
  { id: 4, name: 'Archives' }
];

export const INITIAL_NOTES: Note[] = [
  {
    id: 1,
    title: 'Morning Reflections',
    description: 'Woke up feeling surprisingly refreshed today. The light filtering through the birch leaves created a beautiful speckled pattern on the desk. Grateful for quiet mornings before the rush starts.',
    category: 1,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    status: 'pending'
  },
  {
    id: 2,
    title: 'App Architecture',
    description: 'Consider moving the state management out of the main App.tsx into modular contexts or helper structures. Need to ensure high performance on low-spec mobile browsers, mimicking natural tactile flow.',
    category: 3,
    created_at: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
    updated_at: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
    status: 'done'
  },
  {
    id: 3,
    title: 'Meeting Notes: Q4',
    description: 'Focus on sustainability metrics. Ensure our tactile design strategy aligns with real ecological goals. Key points discussed with the board regarding zero-flicker rendering.',
    category: 2,
    created_at: new Date('2025-10-12T14:30:00.000Z').toISOString(),
    updated_at: new Date('2025-10-12T14:30:00.000Z').toISOString(),
    status: 'done'
  },
  {
    id: 4,
    title: 'Garden Plot Blueprint',
    description: 'Plans for the backyard orchard. Soil preparation requires compost layering. Planting list: heirloom apple trees, lavender borders, and creeping wild thyme for natural Ground cover.',
    category: 3,
    created_at: new Date('2025-09-28T09:00:00.000Z').toISOString(),
    updated_at: new Date('2025-09-28T09:00:00.000Z').toISOString(),
    status: 'pending'
  }
];
