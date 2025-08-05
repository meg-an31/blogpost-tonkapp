import type { User } from '../stores/authStore';

const LOCAL_USER_KEY = 'current_user';

export function saveCurrentUser(user: User) {
  localStorage.setItem(LOCAL_USER_KEY, JSON.stringify(user));
}

export function getCurrentUser(): User | null {
  const data = localStorage.getItem(LOCAL_USER_KEY);
  return data ? JSON.parse(data) : null;
}

export function clearCurrentUser() {
  localStorage.removeItem(LOCAL_USER_KEY);
}