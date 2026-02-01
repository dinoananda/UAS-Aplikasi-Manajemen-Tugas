import { Task } from '@/types';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Calendar, Edit, Trash2 } from 'lucide-react';
import { format } from 'date-fns';
import { id } from 'date-fns/locale';

interface TaskCardProps {
  task: Task;
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
}

export function TaskCard({ task, onEdit, onDelete }: TaskCardProps) {
  const statusColors = {
    'todo': 'bg-yellow-500/10 text-yellow-700 dark:text-yellow-400 border-yellow-500/20',
    'in-progress': 'bg-blue-500/10 text-blue-700 dark:text-blue-400 border-blue-500/20',
    'done': 'bg-green-500/10 text-green-700 dark:text-green-400 border-green-500/20',
  };

  const priorityColors = {
    'low': 'bg-gray-500/10 text-gray-700 dark:text-gray-400 border-gray-500/20',
    'medium': 'bg-orange-500/10 text-orange-700 dark:text-orange-400 border-orange-500/20',
    'high': 'bg-red-500/10 text-red-700 dark:text-red-400 border-red-500/20',
  };

  const statusLabels = {
    'todo': 'To Do',
    'in-progress': 'In Progress',
    'done': 'Done',
  };

  const priorityLabels = {
    'low': 'Low',
    'medium': 'Medium',
    'high': 'High',
  };

  return (
    <Card className="hover:shadow-lg transition-shadow">
      <CardHeader>
        <div className="flex items-start justify-between gap-2">
          <CardTitle className="text-lg">{task.title}</CardTitle>
          <div className="flex gap-1">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => onEdit(task)}
              className="h-8 w-8"
            >
              <Edit className="h-4 w-4" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => onDelete(task.id)}
              className="h-8 w-8 text-destructive hover:text-destructive"
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardHeader>
      
      <CardContent>
        <p className="text-sm text-muted-foreground line-clamp-3">
          {task.description}
        </p>
        
        <div className="flex flex-wrap gap-2 mt-4">
          <Badge className={statusColors[task.status]}>
            {statusLabels[task.status]}
          </Badge>
          <Badge className={priorityColors[task.priority]}>
            {priorityLabels[task.priority]}
          </Badge>
        </div>
      </CardContent>
      
      <CardFooter className="text-sm text-muted-foreground">
        <div className="flex items-center gap-1">
          <Calendar className="h-4 w-4" />
          <span>
            {format(new Date(task.deadline), 'dd MMM yyyy', { locale: id })}
          </span>
        </div>
      </CardFooter>
    </Card>
  );
}
