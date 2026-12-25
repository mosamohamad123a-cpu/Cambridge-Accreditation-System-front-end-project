
import { Component, inject } from '@angular/core';
import {
  FormBuilder,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

import { AuthService } from '../services/auth.service';
import { trainingCenters } from '../training-centers/training-centers';
import { trainers } from '../trainers/trainers';

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './singup.html',
  styleUrl: './singup.css'
})
export class Signup {

  private readonly fb = inject(FormBuilder);
  private readonly router = inject(Router);
  private readonly authService = inject(AuthService);

  readonly trainingCenters = trainingCenters;
  readonly trainers = trainers;

  errorMessage = '';

  readonly signupForm = this.fb.group({
    username: ['', Validators.required],
    password: ['', [Validators.required, Validators.minLength(6)]],
    role: ['TrainingCenter', Validators.required],
    relatedId: ['', Validators.required]
  });

  register(): void {

    if (this.signupForm.invalid) {
      this.signupForm.markAllAsTouched();
      return;
    }

    const username = this.signupForm.controls.username.value ?? '';
    const password = this.signupForm.controls.password.value ?? '';
    const role = this.signupForm.controls.role.value ?? '';
    const relatedId = Number(
      this.signupForm.controls.relatedId.value
    );

    const success = this.authService.register(
      username,
      password,
      role,
      relatedId
    );

    if (!success) {
      this.errorMessage =
        'Registration failed. Username may already exist or selected record is invalid.';
      return;
    }

    this.errorMessage = '';

    alert('Account created successfully. Please sign in.');

    this.router.navigate(['/login']);
  }
}
