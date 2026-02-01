import { useState, useEffect } from 'react';
import { Task, TaskFormData } from '@/types';
import { localStorageHelper } from '@/lib/localStorage';

export function useLocalStorage() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Load tasks from localStorage on mount
  useEffect(() => {
    const loadedTasks = localStorageHelper.getTasks();
    setTasks(loadedTasks);
    setIsLoading(false);
  }, []);

  // Create a new task
  const createTask = (taskData: TaskFormData): void => {
    const newTask: Task = {
      id: crypto.randomUUID(),
      ...taskData,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    const updatedTasks = localStorageHelper.addTask(newTask);
    setTasks(updatedTasks);
  };

  // Update an existing task
  const updateTask = (id: string, taskData: Partial<Task>): void => {
    const updatedTasks = localStorageHelper.updateTask(id, taskData);
    setTasks(updatedTasks);
  };

  // Delete a task
  const deleteTask = (id: string): void => {
    const updatedTasks = localStorageHelper.deleteTask(id);
    setTasks(updatedTasks);
  };

  // Clear all tasks
  const clearAllTasks = (): void => {
    localStorageHelper.clearTasks();
    setTasks([]);
  };

  return {
    tasks,
    isLoading,
    createTask,
    updateTask,
    deleteTask,
    clearAllTasks,
  };
}
