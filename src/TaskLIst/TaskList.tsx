import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { Task } from "../type";
import css from "./Task.module.css";
import { deleteTask } from "../services/api";
interface TaskListProps {
  tasks: Task[];
  // onToggle: (id: number) => void;
}

const TaskList = ({ tasks }: TaskListProps) => {
  const queryClient = useQueryClient();
  const mutation = useMutation({
    mutationFn: (id: string) => deleteTask(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tasks"] });
    },
  });
  const handleDelete = (id: string) => {
    mutation.mutate(id)
  }
  
  return (
    <ul className={css.list}>
      {tasks.map((task) => {
        const isDeleting = mutation.isPending && mutation.variables === task.id;
        return (
          <li className={css.listelem} key={task.id}>
            <input
              className={css.check}
              type="checkbox"
              id={`task-${task.id}`}
              checked={task.completed}
              readOnly
              // onChange={() => onToggle(task.id)}
            />
            <h3 className={css.h3}>{task.title}</h3>
            <p className={css.p}>{task.description}</p>
            <button
              className={css.delbtn}
              onClick={() => handleDelete(task.id)}
              disabled={isDeleting}
            >
              {isDeleting ? "Deleting" : "Delete"}
            </button>
          </li>
        );
      })} 
    </ul>
  );
};

export default TaskList;
