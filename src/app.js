import { createTask, toggleTask, deleteTask, getTaskStats } from './task-utils.js';

const form = document.querySelector('#task-form');
const input = document.querySelector('#task-input');
const list = document.querySelector('#task-list');
const emptyState = document.querySelector('#empty-state');
const totalCount = document.querySelector('#total-count');
const remainingCount = document.querySelector('#remaining-count');
const completedCount = document.querySelector('#completed-count');
const filterButtons = [...document.querySelectorAll('[data-filter]')];
const clearCompletedButton = document.querySelector('#clear-completed');

let tasks = loadTasks();
let currentFilter = 'all';

function loadTasks() {
  try {
    const saved = JSON.parse(localStorage.getItem('task-manager-items') ?? '[]');
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

function saveTasks() {
  localStorage.setItem('task-manager-items', JSON.stringify(tasks));
}

function render() {
  const visibleTasks = tasks.filter((task) => {
    if (currentFilter === 'active') return !task.completed;
    if (currentFilter === 'completed') return task.completed;
    return true;
  });

  list.replaceChildren();
  visibleTasks.forEach((task) => {
    const item = document.createElement('li');
    item.className = `task-item${task.completed ? ' is-completed' : ''}`;

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = task.completed;
    checkbox.className = 'task-checkbox';
    checkbox.setAttribute('aria-label', `Mark ${task.title} as ${task.completed ? 'active' : 'completed'}`);
    checkbox.addEventListener('change', () => {
      tasks = toggleTask(tasks, task.id);
      saveTasks();
      render();
    });

    const title = document.createElement('span');
    title.className = 'task-title';
    title.textContent = task.title;

    const remove = document.createElement('button');
    remove.type = 'button';
    remove.className = 'delete-button';
    remove.textContent = 'Delete';
    remove.setAttribute('aria-label', `Delete ${task.title}`);
    remove.addEventListener('click', () => {
      tasks = deleteTask(tasks, task.id);
      saveTasks();
      render();
    });

    item.append(checkbox, title, remove);
    list.append(item);
  });

  const stats = getTaskStats(tasks);
  totalCount.textContent = stats.total;
  remainingCount.textContent = stats.remaining;
  completedCount.textContent = stats.completed;
  emptyState.hidden = visibleTasks.length > 0;
  clearCompletedButton.disabled = stats.completed === 0;
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  try {
    tasks = [createTask(input.value), ...tasks];
    input.value = '';
    saveTasks();
    render();
    input.focus();
  } catch {
    input.setCustomValidity('Please enter a task.');
    input.reportValidity();
  }
});

input.addEventListener('input', () => input.setCustomValidity(''));

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    currentFilter = button.dataset.filter;
    filterButtons.forEach((item) => {
      const selected = item === button;
      item.classList.toggle('active', selected);
      item.setAttribute('aria-pressed', String(selected));
    });
    render();
  });
});

clearCompletedButton.addEventListener('click', () => {
  tasks = tasks.filter((task) => !task.completed);
  saveTasks();
  render();
});

render();
