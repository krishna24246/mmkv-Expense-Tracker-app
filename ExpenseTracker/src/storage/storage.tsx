import { createMMKV } from 'react-native-mmkv';

export const storage = createMMKV();


export function getUserName(): string {
  try {
    return storage.getString('user_name') || '';
  } catch {
    return '';
  }
}

export function saveUserName(name: string): void {
  storage.set('user_name', name);
}


export function getUserBudget(): string {
  try {
    return storage.getString('user_budget') || '0';
  } catch {
    return '0';
  }
}

export function saveUserBudget(budget: string): void {
  storage.set('user_budget', budget);
}