import { Component, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { exhaustMap, Subject } from 'rxjs';
import { GradePayload, GradeService } from '../../services/grade.service';

@Component({
  selector: 'tms-grade-submission',
  standalone: true,
  imports: [
    MatButtonModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatProgressSpinnerModule,
    ReactiveFormsModule,
  ],
  templateUrl: './grade-submission.component.html',
})
export class GradeSubmissionComponent {
  private api = inject(GradeService);
  private fb = inject(FormBuilder);
  // Reactive Form definition with initial model values and validators
  gradeForm = this.fb.group({
    studentId: [101, [Validators.required, Validators.min(1)]],
    courseId: [302, [Validators.required, Validators.min(1)]],
    score: [88, [Validators.required, Validators.min(0), Validators.max(100)]],
  });
  isSubmitting = false;
  submissionStatus = '';
  // A Subject is a manual event stream — template clicks push payloads into it
  private submitClick$ = new Subject<GradePayload>();
  constructor() {
    this.submitClick$
      .pipe(
        // exhaustMap: while the inner HTTP observable is active,
        // ALL new emissions from submitClick$ are silently dropped.
        // Dawit can click 50 times — only ONE POST request fires.
        exhaustMap((payload) => {
          this.isSubmitting = true;
          this.submissionStatus = 'Submitting grade to server...';
          return this.api.postGrade(payload);
        }),
        // takeUntilDestroyed: automatically unsubscribes when Angular
        // destroys this component, preventing memory leaks.
        // Placed inside constructor to inherit the active injection context.
        takeUntilDestroyed(),
      )
      .subscribe({
        next: (result: { id: string; success: boolean }) => {
          this.isSubmitting = false;
          this.submissionStatus = `Grade saved successfully! Record ID:
${result.id}`;
        },
        error: (err: unknown) => {
          this.isSubmitting = false;
          const message = err instanceof Error ? err.message : 'Server error';
          this.submissionStatus = `Submission failed: ${message}`;
        },
      });
  }
  // The template form submit handler pushes valid values into theprotected stream
  onSubmit() {
    if (this.gradeForm.valid) {
      const rawValue = this.gradeForm.getRawValue();
      this.submitClick$.next({
        studentId: Number(rawValue.studentId),
        courseId: Number(rawValue.courseId),
        score: Number(rawValue.score),
      });
    }
  }
}
