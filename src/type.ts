export interface Task {
    id: string;
    description: string;
    title: string;
    completed: boolean;
    createdAt: string
  
}
export interface NewTaskBody {
    title: string;
    description: string;
  
}