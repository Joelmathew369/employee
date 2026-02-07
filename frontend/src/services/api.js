import axios from 'axios';

const API_BASE_URL = 'http://localhost:8000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const getEmployees = async () => {
  const response = await api.get('/employees/');
  return response.data;
};

export const getEmployee = async (id) => {
  const response = await api.get(`/employees/${id}/`);
  return response.data;
};

export const createEmployee = async (employeeData) => {
  const response = await api.post('/employees/', employeeData);
  return response.data;
};

export const updateEmployee = async (id, employeeData) => {
  const response = await api.put(`/employees/${id}/`, employeeData);
  return response.data;
};

export const deleteEmployee = async (id) => {
  await api.delete(`/employees/${id}/`);
};
