import { Component, inject } from '@angular/core';
import {
  RouterOutlet,
  RouterLink,
  RouterLinkActive
} from '@angular/router';

import { TrainerContextService } from '../services/trainer-context';

@Component({
  selector: 'app-trainer',
  standalone: true,
  imports: [
    RouterOutlet,
    RouterLink,
    RouterLinkActive
  ],
  templateUrl: './trainer.html',
  styleUrl: './trainer.css'
})
export class Trainer {
  private readonly trainerContext = inject(TrainerContextService);

  constructor() {
    this.trainerContext.setTrainerId(1);
  }
}