import test from 'node:test';
import assert from 'node:assert/strict';
import { filterTodos, summarizeTodos, validateTodoText, type TodoItem } from './todos';

const SAMPLE_TODOS: TodoItem[] = [
  { id: '1', text: 'El fenerini kontrol et', completed: false, createdAt: '2026-12-12T10:00:00Z' },
  { id: '2', text: 'Su stoğunu yenile', completed: true, createdAt: '2026-12-12T10:05:00Z' },
  { id: '3', text: 'Powerbank şarj et', completed: false, createdAt: '2026-12-12T10:10:00Z' },
];

test('validateTodoText rejects blank or single-character tasks', () => {
  assert.equal(validateTodoText('   ').valid, false);
  assert.equal(validateTodoText('a').valid, false);
  assert.equal(validateTodoText('Fener al').valid, true);
});

test('filterTodos separates all, active, and completed tasks', () => {
  assert.equal(filterTodos(SAMPLE_TODOS, 'all').length, 3);
  assert.equal(filterTodos(SAMPLE_TODOS, 'active').length, 2);
  assert.equal(filterTodos(SAMPLE_TODOS, 'completed').length, 1);
});

test('summarizeTodos counts completed and remaining tasks', () => {
  assert.deepEqual(summarizeTodos(SAMPLE_TODOS), {
    total: 3,
    completed: 1,
    remaining: 2,
  });
});
