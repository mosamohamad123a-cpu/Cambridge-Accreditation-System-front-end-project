
import {
  Injectable,
  computed,
  inject,
  signal,
  effect
} from '@angular/core';

import { isPlatformBrowser } from '@angular/common';
import { PLATFORM_ID } from '@angular/core';

import { CertificateService } from './certificate';
import { CourseService } from './course.service';
import { StudentService } from './student.service';
import { TrainingCenterService } from '../../center/training-center.service';

export interface CertificateRequest {
  id: number;
  trainingCenterId: number;
  courseId: number;
  studentIds: number[];
  requestedAt: string;
}

export type NewCertificateRequest = Omit<CertificateRequest, 'id'>;

@Injectable({
  providedIn: 'root'
})
export class CertificateRequestService {

  private readonly platformId = inject(PLATFORM_ID);
  private readonly isBrowser = isPlatformBrowser(this.platformId);

  private readonly storageKey = 'certificateRequests';

  private readonly certificateService = inject(CertificateService);
  private readonly courseService = inject(CourseService);
  private readonly studentService = inject(StudentService);
  private readonly centerService = inject(TrainingCenterService);

  private readonly requestsSignal = signal<CertificateRequest[]>(
    this.loadRequests()
  );

  readonly requests = this.requestsSignal.asReadonly();

  constructor() {
    effect(() => {
      if (this.isBrowser) {
        localStorage.setItem(
          this.storageKey,
          JSON.stringify(this.requestsSignal())
        );
      }
    });
  }

  private loadRequests(): CertificateRequest[] {
    if (!this.isBrowser) return [];

    try {
      const saved = localStorage.getItem(this.storageKey);
      return saved ? JSON.parse(saved) as CertificateRequest[] : [];
    } catch {
      return [];
    }
  }

  readonly nextId = computed(() =>
    Math.max(0, ...this.requestsSignal().map(r => r.id)) + 1
  );

  getAll(): CertificateRequest[] {
    return this.requestsSignal();
  }

  getByCenter(centerId: number): CertificateRequest[] {
    return this.requestsSignal().filter(
      request => request.trainingCenterId === centerId
    );
  }

  getById(id: number): CertificateRequest | undefined {
    return this.requestsSignal().find(request => request.id === id);
  }

  submitRequest(request: NewCertificateRequest): CertificateRequest {

    if (
      !Number.isInteger(request.trainingCenterId) ||
      request.trainingCenterId <= 0 ||
      !this.centerService.getCenterById(request.trainingCenterId)
    ) {
      throw new Error('Invalid training center.');
    }

    if (!Number.isInteger(request.courseId) || request.courseId <= 0) {
      throw new Error('Invalid course ID.');
    }

    const course = this.courseService.getById(request.courseId);

    if (!course || course.trainingCenterId !== request.trainingCenterId) {
      throw new Error('Invalid course for this training center.');
    }

    if (!Array.isArray(request.studentIds) || request.studentIds.length === 0) {
      throw new Error('At least one student must be selected.');
    }

    if (request.studentIds.some(id => !Number.isInteger(id) || id <= 0)) {
      throw new Error('Invalid student ID.');
    }

    if (new Set(request.studentIds).size !== request.studentIds.length) {
      throw new Error('Duplicate students are not allowed.');
    }

    for (const studentId of request.studentIds) {
      const student = this.studentService.getById(studentId);

      if (!student || student.trainingCenterId !== request.trainingCenterId) {
        throw new Error('Invalid student for this training center.');
      }
    }

    const newRequest: CertificateRequest = {
      ...request,
      id: this.nextId(),
      studentIds: [...request.studentIds],
      requestedAt: request.requestedAt || new Date().toISOString()
    };

    const certificates = request.studentIds.map(studentId => ({
      requestId: newRequest.id,
      trainingCenterId: request.trainingCenterId,
      courseId: request.courseId,
      studentId,
      status: 'Submitted' as const,
      createdAt: new Date().toISOString()
    }));

    this.requestsSignal.update(current => [...current, newRequest]);

    certificates.forEach(certificate => {
      this.certificateService.add(certificate);
    });

    return newRequest;
  }
}
