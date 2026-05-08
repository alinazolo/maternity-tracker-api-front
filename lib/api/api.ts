import axios from 'axios';
// import { refreshSession } from './clientApi';

export const nextServer = axios.create({
  baseURL: "/api",
  withCredentials: true,
});

