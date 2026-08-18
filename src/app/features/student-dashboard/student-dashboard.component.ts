// These are the Angular functions we need. signal() and computed() come from Angular's core.
import { Component, signal, computed } from "@angular/core";
// The @Component decorator tells Angular: "This class is a visual component."
// It is metadata it describes how this class connects to the HTML template.
import { CourseCardComponent } from "../../ui/course-card/course-card";
import { Course } from "../../models/course.model";
import { rxResource } from "@angular/core/rxjs-interop";

@Component({
  selector: 'app-student-dashboard',
  standalone: true,
  imports: [CourseCardComponent], // This tells Angular: "I use CourseCardComponent in my template"
  templateUrl: './student-dashboard.component.html',
  styleUrl: './student-dashboard.component.scss',
})
export class StudentDashboardComponent {
  availableCourses = signal<Course[]>([
    {
      id: 1,
      title: 'Advanced Java Services',
      code: 'CSE-101',
      maxCapacity: 30,
      enrollmentCount: 10,
    },
    {
      id: 2,
      title: 'Angular UI Lab',
      code: 'CSE-210',
      maxCapacity: 25,
      enrollmentCount: 25,
    },
    {
      id: 3,
      title: 'Database Design',
      code: 'CSE-305',
      maxCapacity: 20,
      enrollmentCount: 18,
    },
    {
      id: 4,
      title: 'API Security Workshop',
      code: 'CSE-420',
      maxCapacity: 40,
      enrollmentCount: 15,
    },
  ]);
  // ✅ Add this signal
  selectedCourse = signal<Course | null>(null);

  handleEnroll(course: Course): void {
    this.selectedCourse.set(course); // store the last clicked course
    console.log('Enrollment requested for:', course.title);
  }
}

