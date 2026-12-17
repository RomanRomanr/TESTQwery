import axios from "axios";
import type { NewTaskBody, Task } from "../type";

axios.defaults.baseURL = "https://6b06dbe357fa1297bb564eb0.mockapi.io/api";

export const getTask = async (searchQwery:string) => {
  try {
    const res = await axios.get<Task[]>("/tasks", {
      params: { sortBy: "id", order: "desc", search: searchQwery },
    });
    return res.data;
  }
  catch{ return[]}
};
export const AddTask = async (newTask: NewTaskBody) => {
  const res = await axios.post<Task>("/tasks", newTask);
  return res.data;
};
export const deleteTask = async (taskId: string) => {
  const res = await axios.delete<Task>(`/tasks/${taskId}`);
  return res.data;
};
export const upDateTask = async (task:Task) => {
  const res = await axios.put<Task>(`/tasks/${task.id}`, task);
  return res.data;
};