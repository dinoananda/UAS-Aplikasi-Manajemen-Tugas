import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { TaskList } from './components/TaskList';
import { TaskForm } from './components/TaskForm';
import { DeleteConfirmDialog } from './components/DeleteConfirmDialog';
import { useLocalStorage } from './hooks/useLocalStorage';
import { Task, TaskFormData } from './types';

function App() {
  const { tasks, createTask, updateTask, deleteTask } = useLocalStorage();
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [deletingTaskId, setDeletingTaskId] = useState<string>('');

  const handleAddTask = () => {
    setEditingTask(null);
    setIsFormOpen(true);
  };

  const handleEditTask = (task: Task) => {
    setEditingTask(task);
    setIsFormOpen(true);
  };

  const handleDeleteTask = (id: string) => {
    setDeletingTaskId(id);
    setIsDeleteDialogOpen(true);
  };

  const handleConfirmDelete = () => {
    deleteTask(deletingTaskId);
    setDeletingTaskId('');
  };

  const handleSubmitForm = (data: TaskFormData) => {
    if (editingTask) {
      updateTask(editingTask.id, data);
    } else {
      createTask(data);
    }
  };

  const deletingTask = tasks.find(t => t.id === deletingTaskId);

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Navbar />
      
      <main className="container mx-auto px-4 py-8 flex-1">
        <TaskList
          tasks={tasks}
          onEdit={handleEditTask}
          onDelete={handleDeleteTask}
          onAdd={handleAddTask}
        />
      </main>

      <Footer />

      <TaskForm
        open={isFormOpen}
        onOpenChange={setIsFormOpen}
        onSubmit={handleSubmitForm}
        editTask={editingTask}
      />

      <DeleteConfirmDialog
        open={isDeleteDialogOpen}
        onOpenChange={setIsDeleteDialogOpen}
        onConfirm={handleConfirmDelete}
        taskTitle={deletingTask?.title}
      />
    </div>
  );
}

export default App;
