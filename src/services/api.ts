import axios from "axios";
import type { NewTaskBody, Task } from "../type";

axios.defaults.baseURL = "https://6b06dbe357fa1297bb564eb0.mockapi.io/api";

export const getTask = async () => {
  const res = await axios.get<Task[]>("/tasks", {
    params: { sortBy: "id", order: "desc" },
  });
  return res.data;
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