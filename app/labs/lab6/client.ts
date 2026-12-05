import axios from "axios";

export const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;
export const STATUS_API = `${HTTP_SERVER}/lab6/status`;
export const TODOS_API = `${HTTP_SERVER}/lab6/todos`;
export const USERS_API = `${HTTP_SERVER}/api/users`;

export type Todo = {
  _id: string;
  title: string;
  description?: string;
  completed: boolean;
};

export type LabUser = {
  _id: string;
  username: string;
  password?: string;
  firstName: string;
  lastName: string;
  email?: string;
  role: string;
  section?: string;
};

export const fetchStatus = async () => {
  const { data } = await axios.get(STATUS_API);
  return data;
};

export const fetchTodos = async (completed?: boolean) => {
  const url = completed === undefined ? TODOS_API : `${TODOS_API}?completed=${completed}`;
  const { data } = await axios.get(url);
  return data;
};

export const createTodo = async (todo: Partial<Todo>) => {
  const { data } = await axios.post(TODOS_API, todo);
  return data;
};

export const updateTodo = async (todo: Todo) => {
  const { data } = await axios.put(`${TODOS_API}/${todo._id}`, todo);
  return data;
};

export const deleteTodo = async (todoId: string) => {
  const { data } = await axios.delete(`${TODOS_API}/${todoId}`);
  return data;
};

export const findAllUsers = async () => {
  const { data } = await axios.get(USERS_API);
  return data;
};

export const findUsersByRole = async (role: string) => {
  const { data } = await axios.get(`${USERS_API}?role=${role}`);
  return data;
};

export const findUsersByPartialName = async (name: string) => {
  const { data } = await axios.get(`${USERS_API}?name=${encodeURIComponent(name)}`);
  return data;
};

export const createUser = async (user: Partial<LabUser>) => {
  const { data } = await axios.post(USERS_API, user);
  return data;
};

export const updateUser = async (user: LabUser) => {
  const { data } = await axios.put(`${USERS_API}/${user._id}`, user);
  return data;
};

export const deleteUser = async (userId: string) => {
  const { data } = await axios.delete(`${USERS_API}/${userId}`);
  return data;
};
