
import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

import { CenterContextService } from '../center-context';
import { CourseService } from '../../services/course.service';
import { StudentService } from '../../services/student.service';
import { CertificateService } from '../../services/certificate';
import { CertificateRequestService } from '../../services/certificate-request';

@Component({
  selector: 'app-certificates',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './certificates.html',
  styleUrl: './certificates.css',
})
export class Certificates {

  private readonly fb = inject(FormBuilder);
  readonly centerContext = inject(CenterContextService);

  private readonly courseService = inject(CourseService);
  private readonly studentService = inject(StudentService);
  readonly certificateService = inject(CertificateService);
  readonly requestService = inject(CertificateRequestService);

  readonly certificateForm: FormGroup = this.fb.group({
    courseId: ['', Validators.required],
    studentIds: [[], Validators.required]
  });

  get centerId(): number | null {
    return this.centerContext.getSelectedCenterId();
  }

  get courses() {
    if (this.centerId === null) return [];

    return this.courseService.getAll().filter(
      course => course.trainingCenterId === this.centerId
    );
  }

  get students() {
    if (this.centerId === null) return [];

    return this.studentService.getAll().filter(
      student => student.trainingCenterId === this.centerId
    );
  }

  onStudentChange(studentId: number, checked: boolean): void {
    const control = this.certificateForm.get('studentIds');
    const selected: number[] = control?.value ?? [];

    const updated = checked
      ? [...selected, studentId]
      : selected.filter(id => id !== studentId);

    control?.setValue(updated);
    control?.markAsTouched();
  }

  isStudentSelected(studentId: number): boolean {
    const selected: number[] =
      this.certificateForm.get('studentIds')?.value ?? [];

    return selected.includes(studentId);
  }

  submitRequest(): void {
    if (this.certificateForm.invalid || this.centerId === null) {
      this.certificateForm.markAllAsTouched();
      return;
    }

    try {
      this.requestService.submitRequest({
        trainingCenterId: this.centerId,
        courseId: Number(this.certificateForm.value.courseId),
        studentIds: this.certificateForm.value.studentIds,
        requestedAt: new Date().toISOString()
      });

      this.certificateForm.reset({
        courseId: '',
        studentIds: []
      });

    } catch (error) {
      alert(error instanceof Error ? error.message : 'Request failed.');
    }
  }

  get myRequests() {
    if (this.centerId === null) return [];

    return this.requestService.getByCenter(this.centerId);
  }

  get myCertificates() {
    if (this.centerId === null) return [];

    return this.certificateService.getByCenter(this.centerId);
  }
  confirmCollection(certificateId: number): void {
  const confirmed = confirm('Are you sure you want to confirm collection?');

  if (!confirmed) return;

  const success = this.certificateService.confirmCollection(certificateId);

  if (!success) {
    alert('This certificate cannot be collected.');
  }
}
}
