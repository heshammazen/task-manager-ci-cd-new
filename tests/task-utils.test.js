import test from 'node:test';
import assert from 'node:assert/strict';
import { createTask, toggleTask, deleteTask, getTaskStats } from '../src/task-utils.js';

test('createTask trims the title and creates an active task', () => {
  assert.deepEqual(createTask('  Finish assignment  ', 'task-1'), {
    id: 'task-1', title: 'Finish assignment', completed: false
  });
});

test('createTask rejects an empty title', () => {
  assert.throws(() => createTask('   ', 'task-2'), /cannot be empty/);
});

test('toggleTask changes only the task with the matching id', () => {
  const tasks = [
    { id: 'a', title: 'Read', completed: false },
    { id: 'b', title: 'Write', completed: false }
  ];
  const result = toggleTask(tasks, 'a');
  assert.equal(result[0].completed, true);
  assert.equal(result[1].completed, false);
  assert.equal(tasks[0].completed, false, 'original input is not mutated');
});

test('deleteTask removes the matching task and keeps the others', () => {
  const tasks = [{ id: 'a' }, { id: 'b' }];
  assert.deepEqual(deleteTask(tasks, 'a'), [{ id: 'b' }]);
});

test('getTaskStats returns total, completed, and remaining counts', () => {
  const tasks = [
    { id: 'a', completed: true },
    { id: 'b', completed: false },
    { id: 'c', completed: true }
  ];
  assert.deepEqual(getTaskStats(tasks), { total: 3, completed: 2, remaining: 1 });
});

test('getTaskStats handles an empty task list', () => {
  assert.deepEqual(getTaskStats([]), { total: 0, completed: 0, remaining: 0 });
});
