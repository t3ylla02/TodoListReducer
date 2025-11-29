import { useReducer } from 'react';

export interface Task {
  id: string;
  text: string;
  completed: boolean;
}

type TaskAction =
  | { type: 'ADD_TASK'; payload: string }
  | { type: 'TOGGLE_TASK'; payload: string };

// Reducer function to manage tasks
function taskReducer(state: Task[], action: TaskAction): Task[] {
  switch (action.type) {
    case 'ADD_TASK':
      const newTask: Task = {
        id: Date.now().toString(),
        text: action.payload,
        completed: false
      };
      return [...state, newTask];
    
    case 'TOGGLE_TASK':
      return state.map(task =>
        task.id === action.payload 
          ? { ...task, completed: !task.completed } 
          : task
      );
    
    default:
      return state;
  }
}

export function useTodos() {
  const [tasks, dispatch] = useReducer(taskReducer, []);

  const addTask = (text: string) => {
    dispatch({ type: 'ADD_TASK', payload: text });
  };

  const toggleTask = (id: string) => {
    dispatch({ type: 'TOGGLE_TASK', payload: id });
  };

  return {
    tasks,
    addTask,
    toggleTask
  };
}