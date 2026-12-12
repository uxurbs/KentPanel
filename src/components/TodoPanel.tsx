import { useState, type FormEvent } from 'react';
import { CheckSquare, Plus, Trash2 } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import {
  EMERGENCY_TODO_TEMPLATES,
  filterTodos,
  summarizeTodos,
  validateTodoText,
  type TodoFilter,
  type TodoItem,
} from '../utils/todos';

interface TodoPanelProps {
  todos: TodoItem[];
  onAddTodo: (text: string) => void;
  onAddTemplates: (texts: string[]) => void;
  onToggleTodo: (id: string) => void;
  onDeleteTodo: (id: string) => void;
  onClearCompleted: () => void;
}

export function TodoPanel({
  todos,
  onAddTodo,
  onAddTemplates,
  onToggleTodo,
  onDeleteTodo,
  onClearCompleted,
}: TodoPanelProps) {
  const { t } = useLanguage();
  const [inputText, setInputText] = useState('');
  const [filter, setFilter] = useState<TodoFilter>('all');
  const [error, setError] = useState<string | null>(null);

  const summary = summarizeTodos(todos);
  const visibleTodos = filterTodos(todos, filter);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validation = validateTodoText(inputText);
    if (!validation.valid) {
      setError(validation.error ?? t.todos.placeholder);
      return;
    }
    onAddTodo(inputText.trim());
    setInputText('');
    setError(null);
  };

  return (
    <section
      id="yapilacaklar"
      aria-label={t.todos.title}
      className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl flex flex-col overflow-hidden"
    >
      {/* Header + Add Input */}
      <div className="p-3.5 sm:p-5 border-b border-slate-100 dark:border-slate-800 space-y-2.5 sm:space-y-3.5">
        <div className="flex items-center justify-between gap-2">
          <div>
            <h2 className="font-display text-sm sm:text-base font-semibold text-slate-900 dark:text-slate-100">
              {t.todos.title}
            </h2>
            <p
              data-testid="todo-summary"
              className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 tabular-nums"
            >
              {summary.completed} / {summary.total} {t.todos.completedSuffix}
            </p>
          </div>
          {summary.completed > 0 && (
            <button
              type="button"
              onClick={onClearCompleted}
              className="text-xs font-medium text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 transition-colors cursor-pointer"
            >
              {t.todos.clearCompleted}
            </button>
          )}
        </div>

        <form onSubmit={handleSubmit} className="space-y-1.5" noValidate>
          <div className="flex items-center gap-2">
            <label htmlFor="todo-new-input" className="sr-only">
              {t.todos.placeholder}
            </label>
            <input
              id="todo-new-input"
              type="text"
              value={inputText}
              onChange={(e) => {
                setInputText(e.target.value);
                if (error) setError(null);
              }}
              placeholder={t.todos.placeholder}
              className="flex-1 h-10 sm:h-9 px-3 text-sm sm:text-xs bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:border-sky-600 dark:focus:border-sky-400"
            />
            <button
              type="submit"
              className="h-10 sm:h-9 px-4 sm:px-3.5 text-xs font-semibold text-white bg-slate-900 dark:bg-sky-600 hover:bg-slate-800 dark:hover:bg-sky-500 rounded-lg inline-flex items-center gap-1 shrink-0 transition-colors cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t.todos.add}</span>
            </button>
          </div>
          {error && (
            <p className="text-xs text-red-600 dark:text-red-400" role="alert">
              {error}
            </p>
          )}
        </form>

        {/* Filter Segmented Tabs */}
        <div
          role="tablist"
          aria-label={t.todos.title}
          className="inline-flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-lg"
        >
          {(
            [
              { key: 'all', label: `${t.todos.all} (${summary.total})` },
              { key: 'active', label: `${t.todos.active} (${summary.remaining})` },
              { key: 'completed', label: `${t.todos.done} (${summary.completed})` },
            ] as const
          ).map((tab) => {
            const active = filter === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(tab.key)}
                className={`px-3 sm:px-2.5 py-1.5 sm:py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer tabular-nums ${
                  active
                    ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Task List or Empty State */}
      <div className="flex-1 flex flex-col justify-between">
        {visibleTodos.length === 0 ? (
          <div
            data-testid="todo-empty-state"
            className="px-5 py-8 text-center space-y-3 my-auto"
          >
            <CheckSquare
              className="w-6 h-6 text-slate-300 dark:text-slate-600 mx-auto"
              aria-hidden="true"
            />
            <p className="text-xs font-medium text-slate-700 dark:text-slate-300">
              {todos.length === 0 ? t.todos.emptyAll : t.todos.emptyFiltered}
            </p>
            {todos.length === 0 && (
              <button
                type="button"
                onClick={() => onAddTemplates(EMERGENCY_TODO_TEMPLATES)}
                className="px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg transition-colors cursor-pointer"
              >
                {t.todos.addTemplates}
              </button>
            )}
          </div>
        ) : (
          <ul
            data-testid="todo-list"
            className="divide-y divide-slate-100 dark:divide-slate-800 max-h-80 overflow-y-auto"
          >
            {visibleTodos.map((item) => (
              <li
                key={item.id}
                data-testid="todo-item"
                className="px-3.5 sm:px-5 py-2.5 sm:py-3 flex items-center justify-between gap-3 hover:bg-slate-50/70 dark:hover:bg-slate-800/40 transition-colors"
              >
                <label className="flex items-center gap-3 min-w-0 flex-1 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={item.completed}
                    onChange={() => onToggleTodo(item.id)}
                    className="w-5 h-5 sm:w-4 sm:h-4 rounded border-slate-300 dark:border-slate-600 text-sky-600 focus:ring-sky-600 shrink-0 cursor-pointer"
                  />
                  <span
                    className={`text-sm truncate ${
                      item.completed
                        ? 'line-through text-slate-400 dark:text-slate-500'
                        : 'text-slate-900 dark:text-slate-100'
                    }`}
                  >
                    {item.text}
                  </span>
                </label>

                <button
                  type="button"
                  onClick={() => onDeleteTodo(item.id)}
                  aria-label={item.text}
                  className="p-1.5 text-slate-400 hover:text-red-600 dark:hover:text-red-400 transition-colors shrink-0 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
