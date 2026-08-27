import { Routes } from '@angular/router';
export const routes: Routes = [
  {
    path: 'dashboard',
    loadComponent: () =>
      import('./features/student-dashboard/student-dashboard.component').then(
        (m) => m.StudentDashboardComponent,
      ),
  },
  {
    path: 'courses/:id',
    loadComponent: () =>
      import('./features/course-detail/course-detail').then((m) => m.CourseDetailComponent),
  },
  {
path: 'dashboard',
loadComponent: () =>
import('./features/instructor-dashboard/instructor-dashboard')
.then(m => m.InstructorDashboardComponent)
},
  {
    path: 'enrollments',
    loadComponent: () =>
      import('./features/enrollment-list/enrollment-list').then(
        (m) => m.EnrollmentListComponent,
      ),
  },
  {

path: 'grade-submission',
loadComponent: () =>
import('./features/grade-submission/grade-submission.component')
.then(m => m.GradeSubmissionComponent),
},
  
  // ... your existing routes (enrollment-list, etc.)
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
];


