/** Pure task helpers shared by the browser app and automated tests. */
export function createTask(title, id = globalThis.crypto?.randomUUID?.() ?? String(Date.now())) {
  const cleanTitle = String(title ?? '').trim();
  if (!cleanTitle) throw new Error('Task title cannot be empty.');
  return { id, title: cleanTitle, completed: false };
}

export function toggleTask(tasks, id) {
  return tasks.map((task) => task.id === id
    ? { ...task, completed: !task.completed }
    : task);
}

export function deleteTask(tasks, id) {
  return tasks.filter((task) => task.id !== id);
}

export function getTaskStats(tasks) {
  const completed = tasks.filter((task) => task.completed).length;
  return { total: tasks.length, completed, remaining: tasks.length - completed };
}
