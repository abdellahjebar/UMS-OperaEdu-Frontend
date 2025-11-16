// Enums
export enum UserType {
  Student = 1,
  Faculty = 2,
  Staff = 3,
  Admin = 4,
  Alumni = 5
}

export enum AcademicStatus {
  Active = 1,
  Probation = 2,
  Suspended = 3,
  Withdrawn = 4,
  Graduated = 5,
  OnLeave = 6
}

export enum EnrollmentStatus {
  Enrolled = 1,
  Dropped = 2,
  Withdrawn = 3,
  Completed = 4,
  Failed = 5,
  InProgress = 6
}

export enum FacultyTitle {
  Professor = 1,
  AssociateProfessor = 2,
  AssistantProfessor = 3,
  Lecturer = 4,
  Instructor = 5,
  AdjunctProfessor = 6
}

export enum Term {
  Semester1 = 1,
  Semester2 = 2,
  Fall = 3,
  Spring = 4,
  Summer = 5,
  Winter = 6
}

export enum DegreeType {
  Certificate = 1,
  Associate = 2,
  Bachelor = 3,
  Master = 4,
  Doctorate = 5,
  Licence = 10,
  LicenceProfessionnelle = 11,
  Master1 = 12,
  Master2 = 13,
  MasterSpecialise = 14,
  Doctorat = 15
}

// DTOs
export interface LoginRequest {
  email: string;
  password: string;
}

export interface AuthResponse {
  accessToken: string;
  refreshToken: string;
  userId: string;
  email: string;
  fullName: string;
  userType: string;
  roles: string[];
}

export interface StudentDto {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  phoneNumber?: string;
  dateOfBirth: string;
  studentNumber?: string;
  enrollmentDate: string;
  expectedGraduationDate?: string;
  programId: string;
  academicStatus: AcademicStatus;
  gpa: number;
  totalCredits: number;
  isActive: boolean;
}

export interface DepartmentDto {
  id: string;
  name: string;
  code: string;
  description?: string;
  headOfDepartmentId?: string;
  building?: string;
  phone?: string;
  email?: string;
}

export interface CourseDto {
  id: string;
  code: string;
  name: string;
  description: string;
  credits: number;
  departmentId: string;
}

export interface ProgramDto {
  id: string;
  name: string;
  code: string;
  degreeType: DegreeType;
  departmentId: string;
  requiredCredits: number;
  durationYears: number;
  description?: string;
}

export interface SectionDto {
  id: string;
  courseId: string;
  sectionNumber: string;
  term: Term;
  year: number;
  instructorId: string;
  maxCapacity: number;
  currentEnrollment: number;
  startDate: string;
  endDate: string;
  createdAt: string;
  updatedAt?: string;
}

export interface EnrollmentDto {
  id: string;
  studentId: string;
  sectionId: string;
  enrollmentDate: string;
  status: EnrollmentStatus;
  numericGrade?: number;
  gradePoints?: number;
}

export interface FacultyDto {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  phoneNumber?: string;
  employeeNumber?: string;
  departmentId: string;
  title: FacultyTitle;
  hireDate: string;
  officeLocation?: string;
  officeHours?: string;
  createdAt: string;
  updatedAt?: string;
}

export interface ErrorResponse {
  statusCode: number;
  title: string;
  detail: string;
  traceId: string;
  errors?: Record<string, string[]>;
}
