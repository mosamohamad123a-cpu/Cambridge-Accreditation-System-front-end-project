
import { Injectable, computed, inject, signal } from '@angular/core';

import { TrainerService } from './traniers.service';
import { CourseService } from './course.service';
import { StudentService } from './student.service';
import { EnrollmentService } from './enrollment';
import { CertificateService } from './certificate';
import { PointsConfigurationService } from './points-configuration.service';

@Injectable({
  providedIn: 'root'
})
export class TrainerContextService {

  private readonly trainerService = inject(TrainerService);
  private readonly courseService = inject(CourseService);
  private readonly studentService = inject(StudentService);
  private readonly enrollmentService = inject(EnrollmentService);
  private readonly certificateService = inject(CertificateService);
private readonly pointsConfigurationService = inject(PointsConfigurationService);
  private readonly trainerIdSignal = signal<number | null>(null);

  readonly trainerId = this.trainerIdSignal.asReadonly();

  setTrainerId(id: number): void {
    this.trainerIdSignal.set(id);
  }

  readonly currentTrainer = computed(() => {
    const id = this.trainerIdSignal();

    if (id === null) return null;

    return this.trainerService.getById(id) ?? null;
  });

  readonly assignedCourses = computed(() => {
    const id = this.trainerIdSignal();

    if (id === null) return [];

    return this.courseService.getByTrainer(id);
  });

  readonly totalCourses = computed(() =>
    this.assignedCourses().length
  );

  // Students enrolled in the trainer's courses
  readonly relatedStudents = computed(() => {
    const courseIds = this.assignedCourses().map(course => course.id);

    const studentIds = new Set(
      this.enrollmentService.getAll()
        .filter(enrollment => courseIds.includes(enrollment.courseId))
        .map(enrollment => enrollment.studentId)
    );

    return Array.from(studentIds)
      .map(id => this.studentService.getById(id))
      .filter(student => student !== undefined);
  });

  readonly totalStudents = computed(() =>
    this.relatedStudents().length
  );

  // Certificates issued for the trainer's courses
  readonly relatedCertificates = computed(() => {
  const trainerId = this.trainerIdSignal();

  if (trainerId === null) return [];

  const courseIds = this.assignedCourses().map(course => course.id);

  console.log('Trainer ID:', trainerId);
  console.log('Assigned Course IDs:', courseIds);
  console.log('All Certificates:', this.certificateService.getAll());

  return this.certificateService.getAll().filter(
    certificate => courseIds.includes(certificate.courseId)
  );
});

  readonly totalCertificates = computed(() =>
    this.relatedCertificates().length
  );
  // Total training hours assigned to the trainer
readonly totalTrainingHours = computed(() =>
  this.assignedCourses().reduce(
    (total, course) => total + course.trainingHours,
    0
  )
);

// Total points calculated using Admin configuration
readonly totalPoints = computed(() =>
  this.pointsConfigurationService.calculatePoints(
    this.totalCertificates(),
    this.totalTrainingHours()
  )
);
}
