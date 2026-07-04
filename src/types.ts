export type NoteStatus = 'Draft' | 'Completed' | 'Archived';

export interface ListItem {
  id: string;
  text: string;
  checked: boolean;
}

export interface Note {
  id: string;
  title: string;
  content: string;
  categoryId: string;
  createdAt: string;
  status: NoteStatus;
  favorite: boolean;
  imageUrl?: string;
  listItems?: ListItem[];
}

export interface Category {
  id: string;
  name: string;
  icon: string; // lucide icon name
  color: string; // custom hex or tailwind class
}

export type SubscriptionPlan = 'Seedling' | 'Orchard';

export interface User {
  email: string;
  isLoggedIn: boolean;
  plan: SubscriptionPlan;
  purchasedBoosters: string[]; // e.g. 'plus_50', 'plus_100'
  notesCount: number;
}

export type ActiveTab = 'Home' | 'Analytics' | 'Auth' | 'Pricing';

export type SortOption = 'date-desc' | 'date-asc' | 'title-asc' | 'title-desc';
