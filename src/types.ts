export type NoteStatus = 'pending' | 'in_progress' | 'done';

export interface Note {
  id: number;
  title: string;
  description: string;
  status: NoteStatus;
  category: number | null;
  created_at: string;
  updated_at: string;
}

export interface Category {
  id: number;
  name: string;
}

export type SubscriptionPlan = 'Free' | 'Pro';

export interface TaskStatistics {
  total: number;
  by_status: {
    todo_count: number;
    in_progress_count: number;
    done_count: number;
  };
  created_last_7_days: number;
}

export interface User {
  username: string;
  isLoggedIn: boolean;
  plan: SubscriptionPlan;
  notesCount: number;
  noteLimit: number;
  taskStatistics?: TaskStatistics;
}

export type ActiveTab = 'Home' | 'Analytics' | 'Auth' | 'Pricing';

export type SortOption = 'date-desc' | 'date-asc' | 'title-asc' | 'title-desc';

export interface UserProfile {
  username: string;
  email: string;
  full_name: string;
  phone_number: string;
  avatar_url: string;
  bio: string;
  is_subscribed: boolean;
  note_limit: number;
}
