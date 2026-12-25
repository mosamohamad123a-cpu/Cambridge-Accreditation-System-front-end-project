
import { Component, computed, inject } from '@angular/core';

import { TrainerService } from '../../../app/services/traniers.service';
import { CourseService } from '../../../app/services/course.service';
import { CertificateService } from '../../../app/services/certificate';
import { PointsConfigurationService } from '../../../app/services/points-configuration.service';

@Component({
  selector: 'app-trainer-points-ranking',
  standalone: true,
  imports: [],
  templateUrl: './trainer-points-ranking.html',
  styleUrl: './trainer-points-ranking.css'
})
export class TrainerPointsRanking {

  private readonly trainerService = inject(TrainerService);
  private readonly courseService = inject(CourseService);
  private readonly certificateService = inject(CertificateService);
  private readonly pointsService = inject(PointsConfigurationService);

  readonly trainerRanking = computed(() => {

    return this.trainerService.getAll()
      .map(trainer => {

        const courses = this.courseService.getByTrainer(trainer.id);

        const courseIds = courses.map(course => course.id);

        const certificates = this.certificateService.getAll()
          .filter(certificate =>
            courseIds.includes(certificate.courseId)
          );

        const totalTrainingHours = courses.reduce(
          (total, course) => total + course.trainingHours,
          0
        );

        const totalPoints = this.pointsService.calculatePoints(
          certificates.length,
          totalTrainingHours
        );

        return {
          id: trainer.id,
          name: trainer.name,
          specialization: trainer.specialization,
          totalCertificates: certificates.length,
          totalTrainingHours,
          totalPoints
        };
      })
      .sort((a, b) => b.totalPoints - a.totalPoints);
  });
}
