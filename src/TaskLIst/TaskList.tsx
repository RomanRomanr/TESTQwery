import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { Task } from "../type";
import css from "./Task.module.css";
import { deleteTask, upDateTask } from "../services/api";
import { useState, type ChangeEvent } from "react";
import { useDebouncedCallback } from "use-debounce";
interface TaskListProps {
  tasks: Task[];
  // onToggle: (id: number) => void;
}

const TaskList = ({ tasks }: TaskListProps) => {
  const [inputValue, setInpitValue] = useState('')
  const queryClient = useQueryClient();
  const mutation = useMutation({
    mutationFn: (id: string) => deleteTask(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tasks"] });
    },
  });
   const mutationCheck = useMutation({
     mutationFn: (task:Task) =>
       upDateTask(task),
     onSuccess: () => {
       queryClient.invalidateQueries({ queryKey: ["tasks"] });
     },
   });
  const handleDelete = (id: string) => {
    mutation.mutate(id)
  }
  
  
  const handleChange = useDebouncedCallback(
    // function
    (e: ChangeEvent<HTMLInputElement, HTMLInputElement>) => {
      console.log(e.target.value);
      if (e.target.value.includes("!")) return;
      setInpitValue(e.target.value);
    },
    // delay in ms
    1000,
  );
  
  
  return (
    <> 
    
      <ul className={css.list}>
       <input  type="text" onChange={handleChange} defaultValue={inputValue}/> 
      {tasks.map((task) => {
        const isDeleting = mutation.isPending && mutation.variables === task.id;
        const isChecking = mutationCheck.isPending && mutationCheck.variables?.id === task.id;
        return (
          <li className={`${css.listelem} ${task.completed ? css.listelemCom : ""}`} key={task.id}>
            <input
              className={`${css.check} ${task.completed ? css.checkCom : ""}`}
              type="checkbox"
              id={`task-${task.id}`}
              checked={task.completed}
              onChange={() => {
                mutationCheck.mutate({ ...task, completed: !task.completed });
              }}
              disabled={isChecking}
            />
            <h3 className={`${css.h3} ${task.completed ? css.h3Com : ""}`}>
              {task.title}
            </h3>
            <p className={`${css.p} ${task.completed ? css.h3Com : ""}`}>
              {task.description}
            </p>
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
    </>
  );
};

export default TaskList;
