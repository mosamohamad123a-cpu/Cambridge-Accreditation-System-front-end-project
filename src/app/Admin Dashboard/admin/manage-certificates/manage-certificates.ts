
import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';

import { CertificateService } from '../../../services/certificate';
import { CertificateRequestService } from '../../../services/certificate-request';
import { CourseService } from '../../../services/course.service';
import { StudentService } from '../../../services/student.service';
import { TrainingCenterService } from '../../../../center/training-center.service';

@Component({
  selector: 'app-manage-certificates',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './manage-certificates.html',
  styleUrl: './manage-certificates.css'
})
export class ManageCertificates {

  readonly certificateService = inject(CertificateService);
  private readonly requestService = inject(CertificateRequestService);
  private readonly courseService = inject(CourseService);
  private readonly studentService = inject(StudentService);
  private readonly centerService = inject(TrainingCenterService);

  selectedRequestId: number | null = null;

  get requests() {
    return this.requestService.getAll();
  }

  get selectedRequest() {
    if (this.selectedRequestId === null) return null;

    return this.requestService.getById(this.selectedRequestId) ?? null;
  }

  get selectedCertificates() {
    if (this.selectedRequestId === null) return [];

    return this.certificateService.getByRequest(this.selectedRequestId);
  }

  openRequest(requestId: number): void {
    this.selectedRequestId = requestId;
  }

  closeRequest(): void {
    this.selectedRequestId = null;
  }

  getCenterName(centerId: number): string {
    return this.centerService.getCenterById(centerId)?.name
      ?? 'Unknown Center';
  }

  getCourseName(courseId: number): string {
    return this.courseService.getById(courseId)?.title
      ?? 'Unknown Course';
  }

  getStudentName(studentId: number): string {
    return this.studentService.getById(studentId)?.fullName
      ?? 'Unknown Student';
  }

  getCertificateCount(requestId: number): number {
    return this.certificateService.getByRequest(requestId).length;
  }
  getCertificateHistory(certificateId: number) {
  return this.certificateService.getHistoryByCertificate(certificateId);
}

  advanceStatus(certificateId: number): void {
    const success = this.certificateService.advanceStatus(
      certificateId,
      'Admin'
    );

    if (!success) {
      alert('Invalid action: this certificate cannot move to the next status.');
    }
  }

  getNextStatus(status: string): string {
    const statuses: Record<string, string> = {
      Submitted: 'Received',
      Received: 'Preparing',
      Preparing: 'Ready for Collection',
      Collected: 'Completed'
    };

    return statuses[status] ?? '';
  }
}
