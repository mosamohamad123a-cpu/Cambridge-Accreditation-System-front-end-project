
import { Component, inject } from '@angular/core';
import { TrainerContextService } from '../../../services/trainer-context';

@Component({
  selector: 'app-my-certificates',
  standalone: true,
  imports: [],
  templateUrl: './my-certificates.html',
  styleUrl: './my-certificates.css',
})
export class MyCertificates {
  readonly trainerContext = inject(TrainerContextService);
}
