export interface TodoItem {
  id: string;
  text: string;
  completed: boolean;
  createdAt: string;
}

export type TodoFilter = 'all' | 'active' | 'completed';

export interface TodoValidationResult {
  valid: boolean;
  error?: string;
}

export function validateTodoText(text: string): TodoValidationResult {
  const trimmed = text.trim();
  if (trimmed.length === 0) {
    return { valid: false, error: 'Görev metni boş bırakılamaz.' };
  }
  if (trimmed.length < 2) {
    return { valid: false, error: 'En az 2 karakterli bir görev yazın.' };
  }
  return { valid: true };
}

export function filterTodos(items: TodoItem[], filter: TodoFilter): TodoItem[] {
  switch (filter) {
    case 'active':
      return items.filter((item) => !item.completed);
    case 'completed':
      return items.filter((item) => item.completed);
    case 'all':
    default:
      return items;
  }
}

export function summarizeTodos(items: TodoItem[]): {
  total: number;
  completed: number;
  remaining: number;
} {
  let completed = 0;
  for (const item of items) {
    if (item.completed) completed += 1;
  }
  return {
    total: items.length,
    completed,
    remaining: items.length - completed,
  };
}

export const EMERGENCY_TODO_TEMPLATES: string[] = [
  'Deprem çantası su ve el feneri pillerini kontrol et',
  'Acil toplanma alanı konumunu kaydet',
  'Doğalgaz ve su ana vana yerlerini aileye göster',
];
