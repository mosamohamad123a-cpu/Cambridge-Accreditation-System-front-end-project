
import { Component, inject } from '@angular/core';
import { TrainerContextService } from '../../../services/trainer-context';

@Component({
  selector: 'app-my-courses',
  standalone: true,
  imports: [],
  templateUrl: './my-courses.html',
  styleUrl: './my-courses.css',
})
export class MyCourses {
  readonly trainerContext = inject(TrainerContextService);
}
