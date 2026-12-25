
import { Injectable, computed, signal } from '@angular/core';

export interface Enrollment {
  id: number;
  studentId: number;
  courseId: number;
}

@Injectable({
  providedIn: 'root'
})
export class EnrollmentService {

 private readonly enrollmentsSignal = signal<Enrollment[]>([
  { id: 1, studentId: 1, courseId: 1 },
  { id: 2, studentId: 2, courseId: 1 }
]);

  readonly enrollments = this.enrollmentsSignal.asReadonly();

  readonly nextId = computed(() =>
    Math.max(0, ...this.enrollmentsSignal().map(e => e.id)) + 1
  );

  getAll(): Enrollment[] {
    return this.enrollmentsSignal();
  }

  getByCourse(courseId: number): Enrollment[] {
    return this.enrollmentsSignal().filter(
      e => e.courseId === courseId
    );
  }

  getByStudent(studentId: number): Enrollment[] {
    return this.enrollmentsSignal().filter(
      e => e.studentId === studentId
    );
  }

  add(enrollment: Omit<Enrollment, 'id'>): Enrollment {
  const newEnrollment: Enrollment = {
    ...enrollment,
    id: this.nextId()
  };

  this.enrollmentsSignal.update(current => [
    ...current,
    newEnrollment
  ]);

  return newEnrollment;
}
  getTotalStudentsByCourses(courseIds: number[]): number {
    const studentIds = new Set(
      this.enrollmentsSignal()
        .filter(e => courseIds.includes(e.courseId))
        .map(e => e.studentId)
    );

    return studentIds.size;
  }
}

