
import { Injectable, signal } from '@angular/core';

export interface PointsConfiguration {
  certificateWeight: number;
  trainingHourWeight: number;
}

@Injectable({
  providedIn: 'root'
})
export class PointsConfigurationService {

  private readonly storageKey = 'pointsConfiguration';

  private readonly defaultConfiguration: PointsConfiguration = {
    certificateWeight: 10,
    trainingHourWeight: 2
  };

  private readonly configurationSignal = signal<PointsConfiguration>(
    this.loadConfiguration()
  );

  readonly configuration = this.configurationSignal.asReadonly();

  private loadConfiguration(): PointsConfiguration {
    try {
      const saved = localStorage.getItem(this.storageKey);

      if (saved) {
        const parsed = JSON.parse(saved);

        if (
          Number.isFinite(parsed.certificateWeight) &&
          parsed.certificateWeight >= 0 &&
          Number.isFinite(parsed.trainingHourWeight) &&
          parsed.trainingHourWeight >= 0
        ) {
          return parsed as PointsConfiguration;
        }
      }
    } catch {
      // Use default configuration if saved data is invalid.
    }

    return this.defaultConfiguration;
  }

  updateConfiguration(configuration: PointsConfiguration): void {
    if (
      !Number.isFinite(configuration.certificateWeight) ||
      configuration.certificateWeight < 0 ||
      !Number.isFinite(configuration.trainingHourWeight) ||
      configuration.trainingHourWeight < 0
    ) {
      return;
    }

    this.configurationSignal.set(configuration);

    localStorage.setItem(
      this.storageKey,
      JSON.stringify(configuration)
    );
  }

  calculatePoints(
    certificateCount: number,
    trainingHours: number
  ): number {
    const config = this.configurationSignal();

    return (
      certificateCount * config.certificateWeight +
      trainingHours * config.trainingHourWeight
    );
  }
}
