import axios from 'axios';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Types
export interface Admin {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  dateOfBirth?: string;
  gender: 'male' | 'female' | 'other';
  createdAt: string;
  updatedAt: string;
}

export interface Employee {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  address: string;
  gender: 'male' | 'female' | 'other';
  leaves: Leave[];
  createdAt: string;
  updatedAt: string;
}

export interface Leave {
  id: number;
  employee: Employee;
  reason: string;
  startDate: string;
  endDate: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateAdminDto {
  firstName: string;
  lastName: string;
  email: string;
  dateOfBirth?: string;
  gender: 'male' | 'female' | 'other';
  password: string;
}

export interface UpdateAdminDto {
  firstName?: string;
  lastName?: string;
  email?: string;
  dateOfBirth?: string;
  gender?: 'male' | 'female' | 'other';
  password?: string;
}

export interface CreateEmployeeDto {
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  address: string;
  gender: 'male' | 'female' | 'other';
}

export interface UpdateEmployeeDto {
  firstName?: string;
  lastName?: string;
  email?: string;
  phoneNumber?: string;
  address?: string;
  gender?: 'male' | 'female' | 'other';
}

export interface CreateLeaveDto {
  employeeId: number;
  reason: string;
  startDate: string;
  endDate: string;
}

export interface UpdateLeaveDto {
  employeeId?: number;
  reason?: string;
  startDate?: string;
  endDate?: string;
}

export interface LoginDto {
  email: string;
  password: string;
}

export interface LoginResponse {
  accessToken: string;
}

// Auth API
export const authApi = {
  login: (data: LoginDto): Promise<{ data: LoginResponse }> =>
    api.post('/auth/login', data),
};

// Admin API
export const adminApi = {
  getAll: (): Promise<{ data: Admin[] }> => api.get('/admins'),
  getById: (id: number): Promise<{ data: Admin }> => api.get(`/admins/${id}`),
  create: (data: CreateAdminDto): Promise<{ data: Admin }> => api.post('/admins', data),
  update: (id: number, data: UpdateAdminDto): Promise<{ data: Admin }> =>
    api.patch(`/admins/${id}`, data),
  delete: (id: number): Promise<void> => api.delete(`/admins/${id}`),
};

// Employee API
export const employeeApi = {
  getAll: (): Promise<{ data: Employee[] }> => api.get('/employees'),
  getById: (id: number): Promise<{ data: Employee }> => api.get(`/employees/${id}`),
  create: (data: CreateEmployeeDto): Promise<{ data: Employee }> => api.post('/employees', data),
  update: (id: number, data: UpdateEmployeeDto): Promise<{ data: Employee }> =>
    api.patch(`/employees/${id}`, data),
  delete: (id: number): Promise<void> => api.delete(`/employees/${id}`),
};

// Leave API
export const leaveApi = {
  getAll: (): Promise<{ data: Leave[] }> => api.get('/leaves'),
  getById: (id: number): Promise<{ data: Leave }> => api.get(`/leaves/${id}`),
  create: (data: CreateLeaveDto): Promise<{ data: Leave }> => api.post('/leaves', data),
  update: (id: number, data: UpdateLeaveDto): Promise<{ data: Leave }> =>
    api.patch(`/leaves/${id}`, data),
  delete: (id: number): Promise<void> => api.delete(`/leaves/${id}`),
};

export default api;
