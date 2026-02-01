import { Task } from '@/types';

const STORAGE_KEY = 'task-management-data';

export const localStorageHelper = {
  // Get all tasks from localStorage
  getTasks: (): Task[] => {
    try {
      const data = localStorage.getItem(STORAGE_KEY);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error('Error reading from localStorage:', error);
      return [];
    }
  },

  // Save tasks to localStorage
  saveTasks: (tasks: Task[]): void => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    } catch (error) {
      console.error('Error saving to localStorage:', error);
    }
  },

  // Add a new task
  addTask: (task: Task): Task[] => {
    const tasks = localStorageHelper.getTasks();
    const newTasks = [...tasks, task];
    localStorageHelper.saveTasks(newTasks);
    return newTasks;
  },

  // Update a task
  updateTask: (id: string, updatedTask: Partial<Task>): Task[] => {
    const tasks = localStorageHelper.getTasks();
    const newTasks = tasks.map(task =>
      task.id === id ? { ...task, ...updatedTask, updatedAt: new Date().toISOString() } : task
    );
    localStorageHelper.saveTasks(newTasks);
    return newTasks;
  },

  // Delete a task
  deleteTask: (id: string): Task[] => {
    const tasks = localStorageHelper.getTasks();
    const newTasks = tasks.filter(task => task.id !== id);
    localStorageHelper.saveTasks(newTasks);
    return newTasks;
  },

  // Clear all tasks
  clearTasks: (): void => {
    localStorage.removeItem(STORAGE_KEY);
  }
};
