
import { Component, inject } from '@angular/core';
import { TrainerContextService } from '../../../services/trainer-context';

@Component({
  selector: 'app-my-students',
  standalone: true,
  imports: [],
  templateUrl: './my-students.html',
  styleUrl: './my-students.css',
})
export class MyStudents {
  readonly trainerContext = inject(TrainerContextService);
}
