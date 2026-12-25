
import { Component, inject } from '@angular/core';

import {
  FormGroup,
  FormControl,
  Validators,
  ReactiveFormsModule
} from '@angular/forms';

import {
  TrainingCenterService,
  TrainingCenter
} from '../../center/training-center.service';

@Component({
  selector: 'app-manage-centers',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './manage-centers.html',
  styleUrl: './manage-centers.css'
})
export class ManageCenters {

  private centerService = inject(TrainingCenterService);

  get centers(): TrainingCenter[] {
    return this.centerService.getCenters()();
  }

  centerForm = new FormGroup({
    name: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required]
    }),

    location: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required]
    }),

    description: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required]
    }),

    accreditationStatus: new FormControl('Active', {
      nonNullable: true,
      validators: [Validators.required]
    }),

    accreditationDate: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required]
    })
  });

  editingId: number | null = null;
  showForm = false;

  // Add center
  addCenter(): void {
    this.editingId = null;

    this.centerForm.reset({
      name: '',
      location: '',
      description: '',
      accreditationStatus: 'Active',
      accreditationDate: ''
    });

    this.showForm = true;
  }

  // Save or update center
  saveCenter(): void {

    if (this.centerForm.invalid) {
      this.centerForm.markAllAsTouched();
      return;
    }

    const formData = this.centerForm.getRawValue();

    if (this.editingId !== null) {

      this.centerService.updateCenter(
        this.editingId,
        formData
      );

    } else {

      this.centerService.addCenter(formData);

    }

    this.cancelForm();
  }

  // Edit center
  editCenter(center: TrainingCenter): void {

    this.editingId = center.id;

    this.centerForm.patchValue({
      name: center.name,
      location: center.location,
      description: center.description,
      accreditationStatus: center.accreditationStatus,
      accreditationDate: center.accreditationDate
    });

    this.showForm = true;
  }

  // Withdraw accreditation
  withdrawAccreditation(center: TrainingCenter): void {

    const confirmed = window.confirm(
      `Are you sure you want to withdraw accreditation from ${center.name}?`
    );

    if (confirmed) {
      this.centerService.withdrawAccreditation(center.id);
    }
  }

  // Cancel form
  cancelForm(): void {

    this.showForm = false;
    this.editingId = null;

    this.centerForm.reset({
      name: '',
      location: '',
      description: '',
      accreditationStatus: 'Active',
      accreditationDate: ''
    });
  }
}
