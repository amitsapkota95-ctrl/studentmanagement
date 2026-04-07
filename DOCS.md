# EduPulse ERP: Production-Ready School Management System Architecture

## 1. High-Level System Architecture

EduPulse ERP is designed as a **modular, full-stack application** using a **Client-Server architecture** with real-time capabilities.

- **Frontend (Next.js/React)**: A responsive, role-based dashboard system. It uses **Tailwind CSS** for styling and **Framer Motion** for smooth transitions. State management is handled via **React Context/Hooks** and **SWR/React Query** for data fetching.
- **Backend (Node.js/Express)**: A stateless RESTful API server. It handles authentication, authorization (RBAC), and business logic.
- **Database (PostgreSQL)**: A highly normalized relational database to ensure data integrity across 5000+ students and complex relationships (enrollments, grades, timetables).
- **Real-time (Socket.io)**: A WebSocket layer for instant notifications (attendance alerts, announcements) and chat.
- **Caching (Redis)**: Used for session management, real-time message queuing, and caching frequent queries (e.g., timetables).
- **Storage (Cloudflare R2/S3)**: For student documents, report cards, and assignment uploads.

---

## 2. Database Schema (PostgreSQL)

### Core Tables

- **`users`**: `id`, `email`, `password_hash`, `role` (ENUM: admin, teacher, student, parent), `profile_id` (FK), `created_at`, `updated_at`
- **`students`**: `id`, `first_name`, `last_name`, `dob`, `gender`, `address`, `phone`, `enrollment_date`, `status` (active, inactive, graduated), `class_id` (FK)
- **`parents`**: `id`, `first_name`, `last_name`, `email`, `phone`, `address`, `occupation`
- **`student_parents`**: `student_id` (FK), `parent_id` (FK), `relationship` (father, mother, guardian)
- **`teachers`**: `id`, `first_name`, `last_name`, `email`, `phone`, `specialization`, `hire_date`, `status`
- **`classes`**: `id`, `name`, `grade_level`, `section`, `teacher_id` (Class Teacher FK)
- **`enrollments`**: `id`, `student_id` (FK), `class_id` (FK), `academic_year`, `status`
- **`subjects`**: `id`, `name`, `code`, `description`
- **`class_subjects`**: `id`, `class_id` (FK), `subject_id` (FK), `teacher_id` (FK)
- **`attendance`**: `id`, `student_id` (FK), `class_id` (FK), `date`, `status` (present, absent, late, excused), `remarks`, `recorded_by` (FK)
- **`exams`**: `id`, `name`, `date`, `subject_id` (FK), `class_id` (FK), `max_marks`, `weightage`
- **`results`**: `id`, `exam_id` (FK), `student_id` (FK), `marks_obtained`, `grade`, `remarks`
- **`timetables`**: `id`, `class_id` (FK), `day_of_week`, `start_time`, `end_time`, `subject_id` (FK), `teacher_id` (FK), `room_number`
- **`announcements`**: `id`, `title`, `content`, `target_role`, `class_id` (optional FK), `created_by` (FK), `created_at`
- **`messages`**: `id`, `sender_id` (FK), `receiver_id` (FK), `content`, `created_at`, `is_read`

---

## 3. API Design (REST)

### Authentication
- `POST /api/auth/login`: Authenticate user and return JWT.
- `POST /api/auth/logout`: Invalidate session.
- `GET /api/auth/me`: Get current user profile and permissions.

### SIS (Student Information System)
- `GET /api/students`: List students (with filters: class, grade, status).
- `POST /api/students`: Register a new student (Admission).
- `GET /api/students/:id`: Detailed student profile.
- `PUT /api/students/:id`: Update student info.

### Attendance
- `GET /api/attendance`: Get attendance records for a class/date.
- `POST /api/attendance`: Bulk record attendance (Teacher input).
- `GET /api/attendance/student/:id`: Attendance history for a student.

### Academics & Results
- `GET /api/exams`: List upcoming/past exams.
- `POST /api/exams`: Schedule a new exam (Admin/Teacher).
- `GET /api/results/:studentId`: Academic performance history.
- `POST /api/results`: Bulk upload marks (Teacher).

### Timetable
- `GET /api/timetable/class/:classId`: Get weekly schedule for a class.
- `GET /api/timetable/teacher/:teacherId`: Get schedule for a teacher.

### Communication
- `GET /api/announcements`: List relevant announcements.
- `POST /api/announcements`: Create a new announcement (Admin/Teacher).
- `GET /api/messages/:userId`: Get chat history with another user.

---

## 4. Folder Structure

```
/
├── server/                 # Node.js Backend
│   ├── src/
│   │   ├── controllers/    # Request handlers
│   │   ├── middleware/     # Auth, RBAC, Validation
│   │   ├── models/         # DB Schemas (Prisma/TypeORM)
│   │   ├── routes/         # API Route definitions
│   │   ├── services/       # Business logic (e.g., scheduling logic)
│   │   ├── socket/         # WebSocket handlers
│   │   └── utils/          # Helpers (JWT, Logger)
│   ├── tests/              # Unit & Integration tests
│   └── server.ts           # Entry point
├── client/                 # Next.js Frontend
│   ├── src/
│   │   ├── components/
│   │   │   ├── ui/         # Reusable UI (Buttons, Inputs)
│   │   │   ├── layout/     # Sidebar, Navbar, PageWrapper
│   │   │   └── modules/    # Module-specific components (SIS, Attendance)
│   │   ├── hooks/          # Custom hooks (useAuth, useSocket)
│   │   ├── pages/          # Next.js routes
│   │   ├── services/       # API clients (Axios/Fetch)
│   │   ├── store/          # Global state (Zustand/Redux)
│   │   └── types/          # TS Interfaces
│   └── public/             # Static assets
└── shared/                 # Shared types and constants
```

---

## 5. Authentication & RBAC Design

### Strategy
- **JWT (JSON Web Tokens)**: Securely stored in HTTP-only cookies.
- **Refresh Tokens**: For long-lived sessions.

### Role Mapping
- **Admin**: Full access to all modules, settings, and user management.
- **Teacher**: Access to assigned classes, attendance, grading, and communication.
- **Student**: View-only access to own profile, timetable, results, and assignments.
- **Parent**: Access to linked students' attendance, grades, and teacher communication.

### Middleware Implementation
```typescript
const authorize = (roles: string[]) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ message: "Forbidden" });
    }
    next();
  };
};

// Usage: router.post('/api/attendance', authenticate, authorize(['admin', 'teacher']), ...)
```

---

## 6. Real-time System Design

### Attendance Notifications
1. Teacher submits attendance via `POST /api/attendance`.
2. Server saves to DB.
3. Server emits a Socket.io event to the specific `parent_room` (room ID = `parent_id`).
4. Parent app receives event and shows a push notification: *"Your child [Name] is marked Absent today."*

### Communication (Chat)
- Users are joined into rooms based on their `userId`.
- Group rooms for classes (e.g., `class_10A_room`).
- Real-time "Typing..." indicators and "Read" receipts.

---

## 7. MVP Development Roadmap

### Phase 1: Foundation (Weeks 1-3)
- DB Schema implementation.
- Auth system (Login/RBAC).
- Core SIS (Student/Teacher profiles).
- Basic Dashboard layout.

### Phase 2: Core Operations (Weeks 4-6)
- Attendance system (Daily input + History).
- Timetable management (Conflict-free logic).
- Basic Announcements.

### Phase 3: Academics & Communication (Weeks 7-9)
- Exam scheduling & Grading.
- Report card generation.
- Real-time Chat system.
- Parent/Student portals.

### Phase 4: Tier 2 & Optimization (Weeks 10-12)
- Fee Management (Invoices/Payments).
- Staff Management (Leave tracking).
- Analytics Dashboard.
- Performance tuning & Load testing.

---

## 8. Sample UI Structure (Dashboard Layout)

- **Sidebar**: Persistent navigation (SIS, Attendance, Academics, Fees, Settings).
- **Header**: Search bar, User profile, Notifications bell (real-time).
- **Main Content**:
  - **Admin**: Stats cards (Total Students, Teachers, Fee Collection), Recent Admissions, System Health.
  - **Teacher**: Today's Schedule, Pending Attendance, Recent Submissions.
  - **Student/Parent**: Attendance % Gauge, Upcoming Exams, Latest Grades, Timetable Widget.

---

## 9. Scaling Strategy (Handling 5000+ Students)

### Database Optimization
- **Indexing**: B-Tree indexes on `student_id`, `class_id`, `date` (attendance), and `email`.
- **Partitioning**: Partition the `attendance` and `results` tables by `academic_year` to keep query performance high.
- **Read Replicas**: Use read replicas for heavy reporting queries (Analytics).

### Caching Strategy
- **Redis**: Cache the weekly timetable for each class. Invalidate only on update.
- **CDN**: Use Cloudflare CDN for static assets and report card PDFs.

### Concurrency
- **Worker Threads**: Use background workers (BullMQ) for heavy tasks like generating 5000+ report cards or sending bulk SMS/Email notifications.
- **Rate Limiting**: Implement per-user rate limiting to prevent API abuse.

### Logging & Monitoring
- **ELK Stack / Winston**: Structured logging for all API requests.
- **Prometheus/Grafana**: Monitor server health, DB connections, and response times.
- **Sentry**: Real-time error tracking for both frontend and backend.
