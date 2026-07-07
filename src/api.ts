import { Note, Category } from './types';

const API_BASE_URL = 'https://todo-app-lyqb.onrender.com/api/v1';

function getAuthHeaders() {
  const token = localStorage.getItem('access_token');
  return {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
}

async function handleResponse(response: Response) {
  if (!response.ok) {
    if (response.status === 401) {
      localStorage.removeItem('access_token');
      localStorage.removeItem('refresh_token');
      // optionally trigger a custom event here to force logout in UI
      window.dispatchEvent(new Event('auth_error'));
    }
    const errorData = await response.json().catch(() => ({}));
    
    let errorMessage = errorData.detail || errorData.non_field_errors?.[0];
    
    // If no generic detail/non_field_errors, try to extract the first field error
    if (!errorMessage && typeof errorData === 'object' && Object.keys(errorData).length > 0) {
      const firstKey = Object.keys(errorData)[0];
      const firstError = errorData[firstKey];
      if (Array.isArray(firstError) && firstError.length > 0) {
        errorMessage = `${firstKey}: ${firstError[0]}`;
      } else if (typeof firstError === 'string') {
        errorMessage = `${firstKey}: ${firstError}`;
      }
    }
    
    throw new Error(errorMessage || 'API request failed');
  }
  if (response.status === 204) return null;
  return response.json();
}

export const api = {
  auth: {
    login: async (credentials: any) => {
      const res = await fetch(`${API_BASE_URL}/auth/login/`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(credentials),
      });
      return handleResponse(res);
    },
    register: async (data: any) => {
      const res = await fetch(`${API_BASE_URL}/auth/register/`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      return handleResponse(res);
    },
    logout: async (data: { refresh_token: string }) => {
      const res = await fetch(`${API_BASE_URL}/auth/logout/`, {
        method: 'POST',
        headers: getAuthHeaders(),
        body: JSON.stringify(data),
      });
      return handleResponse(res);
    }
  },
  tasks: {
    list: async (): Promise<Note[]> => {
      const res = await fetch(`${API_BASE_URL}/tasks/`, { headers: getAuthHeaders() });
      return handleResponse(res);
    },
    create: async (data: Partial<Note>): Promise<Note> => {
      const res = await fetch(`${API_BASE_URL}/tasks/`, {
        method: 'POST',
        headers: getAuthHeaders(),
        body: JSON.stringify(data),
      });
      return handleResponse(res);
    },
    update: async (id: number, data: Partial<Note>): Promise<Note> => {
      const res = await fetch(`${API_BASE_URL}/tasks/${id}/`, {
        method: 'PATCH',
        headers: getAuthHeaders(),
        body: JSON.stringify(data),
      });
      return handleResponse(res);
    },
    delete: async (id: number) => {
      const res = await fetch(`${API_BASE_URL}/tasks/${id}/`, {
        method: 'DELETE',
        headers: getAuthHeaders(),
      });
      return handleResponse(res);
    },
  },
  categories: {
    list: async (): Promise<Category[]> => {
      const res = await fetch(`${API_BASE_URL}/categories/`, { headers: getAuthHeaders() });
      return handleResponse(res);
    },
    create: async (data: Partial<Category>): Promise<Category> => {
      const res = await fetch(`${API_BASE_URL}/categories/`, {
        method: 'POST',
        headers: getAuthHeaders(),
        body: JSON.stringify(data),
      });
      return handleResponse(res);
    },
    update: async (id: number, data: Partial<Category>): Promise<Category> => {
      const res = await fetch(`${API_BASE_URL}/categories/${id}/`, {
        method: 'PATCH',
        headers: getAuthHeaders(),
        body: JSON.stringify(data),
      });
      return handleResponse(res);
    },
    delete: async (id: number) => {
      const res = await fetch(`${API_BASE_URL}/categories/${id}/`, {
        method: 'DELETE',
        headers: getAuthHeaders(),
      });
      return handleResponse(res);
    },
  },
  payments: {
    upgrade: async () => {
      const res = await fetch(`${API_BASE_URL}/payments/upgrade/`, {
        method: 'POST',
        headers: getAuthHeaders(),
      });
      return handleResponse(res);
    },
  },
  dashboard: {
    stats: async () => {
      const res = await fetch(`${API_BASE_URL}/dashboard/stats/`, {
        method: 'GET',
        headers: getAuthHeaders(),
      });
      return handleResponse(res);
    },
  },
  profile: {
    get: async () => {
      const res = await fetch(`${API_BASE_URL}/auth/profile/`, {
        method: 'GET',
        headers: getAuthHeaders(),
      });
      return handleResponse(res);
    },
    update: async (data: any) => {
      const res = await fetch(`${API_BASE_URL}/auth/profile/`, {
        method: 'PATCH',
        headers: getAuthHeaders(),
        body: JSON.stringify(data),
      });
      return handleResponse(res);
    }
  }
};
