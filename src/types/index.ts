export type UserRole = 'admin' | 'teacher' | 'student' | 'parent';

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  profileId?: string;
}

export interface Student {
  id: string;
  firstName: string;
  lastName: string;
  dob: string;
  gender: 'male' | 'female' | 'other';
  address: string;
  phone: string;
  enrollmentDate: string;
  status: 'active' | 'inactive' | 'graduated';
  classId: string;
}

export interface Teacher {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  specialization: string;
  hireDate: string;
  status: 'active' | 'inactive';
}

export interface Class {
  id: string;
  name: string;
  gradeLevel: string;
  section: string;
  teacherId: string;
}

export interface AttendanceRecord {
  id: string;
  studentId: string;
  classId: string;
  date: string;
  status: 'present' | 'absent' | 'late' | 'excused';
  remarks?: string;
  recordedBy: string;
}

export interface Exam {
  id: string;
  name: string;
  date: string;
  subjectId: string;
  classId: string;
  maxMarks: number;
}

export interface Result {
  id: string;
  examId: string;
  studentId: string;
  marksObtained: number;
  grade: string;
  remarks?: string;
}

export interface TimetableEntry {
  id: string;
  classId: string;
  dayOfWeek: number; // 0-6
  startTime: string;
  endTime: string;
  subjectId: string;
  teacherId: string;
  roomNumber: string;
}

export interface Announcement {
  id: string;
  title: string;
  content: string;
  targetRole: UserRole | 'all';
  classId?: string;
  createdBy: string;
  createdAt: string;
}
