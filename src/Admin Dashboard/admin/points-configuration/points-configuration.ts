
import { Component, inject } from '@angular/core';
import {
  FormBuilder,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';
import { PointsConfigurationService } from '../../../app/services/points-configuration.service';

@Component({
  selector: 'app-points-configuration',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './points-configuration.html',
  styleUrl: './points-configuration.css'
})
export class PointsConfiguration {

  private readonly fb = inject(FormBuilder);

  readonly pointsService = inject(PointsConfigurationService);

  readonly pointsForm = this.fb.group({
    certificateWeight: [
      this.pointsService.configuration().certificateWeight,
      [Validators.required, Validators.min(0)]
    ],

    trainingHourWeight: [
      this.pointsService.configuration().trainingHourWeight,
      [Validators.required, Validators.min(0)]
    ]
  });

  readonly exampleCertificateCount = 5;
  readonly exampleTrainingHours = 20;

  get examplePoints(): number {
    const certificateWeight =
      this.pointsForm.controls.certificateWeight.value ?? 0;

    const trainingHourWeight =
      this.pointsForm.controls.trainingHourWeight.value ?? 0;

    return (
      this.exampleCertificateCount * certificateWeight +
      this.exampleTrainingHours * trainingHourWeight
    );
  }

  saveConfiguration(): void {
    if (this.pointsForm.invalid) {
      this.pointsForm.markAllAsTouched();
      return;
    }

    const certificateWeight =
      this.pointsForm.controls.certificateWeight.value;

    const trainingHourWeight =
      this.pointsForm.controls.trainingHourWeight.value;

    if (certificateWeight === null || trainingHourWeight === null) {
      return;
    }

    this.pointsService.updateConfiguration({
      certificateWeight,
      trainingHourWeight
    });

    alert('Points configuration saved successfully.');
  }
}
