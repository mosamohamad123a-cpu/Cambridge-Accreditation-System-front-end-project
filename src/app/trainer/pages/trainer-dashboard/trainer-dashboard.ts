
import { Component, inject } from '@angular/core';
import { TrainerContextService } from '../../../services/trainer-context';

@Component({
  selector: 'app-trainer-dashboard',
  standalone: true,
  imports: [],
  templateUrl: './trainer-dashboard.html',
  styleUrl: './trainer-dashboard.css',
})
export class TrainerDashboard {
  readonly trainerContext = inject(TrainerContextService);
}