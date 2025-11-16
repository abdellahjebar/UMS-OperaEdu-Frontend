import { apiClient } from '../lib/api-client';
import type { LoginRequest, AuthResponse, StudentDto, DepartmentDto, CourseDto, SectionDto, EnrollmentDto } from '../types';

export const authApi = {
  login: async (credentials: LoginRequest): Promise<AuthResponse> => {
    const { data } = await apiClient.post<AuthResponse>('/auth/login', credentials);
    return data;
  },
};

export const studentsApi = {
  getAll: async (): Promise<StudentDto[]> => {
    const { data } = await apiClient.get<StudentDto[]>('/students');
    return data;
  },
  
  getById: async (id: string): Promise<StudentDto> => {
    const { data } = await apiClient.get<StudentDto>(`/students/${id}`);
    return data;
  },
};

export const departmentsApi = {
  getAll: async (): Promise<DepartmentDto[]> => {
    const { data} = await apiClient.get<DepartmentDto[]>('/departments');
    return data;
  },
};

export const coursesApi = {
  getAll: async (): Promise<CourseDto[]> => {
    const { data } = await apiClient.get<CourseDto[]>('/courses');
    return data;
  },
  
  getById: async (id: string): Promise<CourseDto> => {
    const { data } = await apiClient.get<CourseDto>(`/courses/${id}`);
    return data;
  },
};

export const sectionsApi = {
  getAll: async (): Promise<SectionDto[]> => {
    const { data } = await apiClient.get<SectionDto[]>('/sections');
    return data;
  },
  
  getById: async (id: string): Promise<SectionDto> => {
    const { data } = await apiClient.get<SectionDto>(`/sections/${id}`);
    return data;
  },
};

export const enrollmentsApi = {
  getByStudent: async (studentId: string): Promise<EnrollmentDto[]> => {
    const { data } = await apiClient.get<EnrollmentDto[]>(`/enrollments/student/${studentId}`);
    return data;
  },
  
  create: async (enrollmentData: { studentId: string; sectionId: string }): Promise<{ id: string }> => {
    const { data } = await apiClient.post<{ id: string }>('/enrollments', enrollmentData);
    return data;
  },
  
  withdraw: async (enrollmentId: string): Promise<void> => {
    await apiClient.post(`/enrollments/${enrollmentId}/withdraw`);
  },
};
