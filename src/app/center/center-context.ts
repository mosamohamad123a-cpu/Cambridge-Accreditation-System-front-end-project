
import { Injectable, signal, computed, inject } from '@angular/core';

import { TrainingCenterService } from '../../center/training-center.service';

export type { TrainingCenter } from '../../center/training-center.service';

@Injectable({
  providedIn: 'root'
})
export class CenterContextService {

  private centerService = inject(TrainingCenterService);

  // استخدام نفس بيانات المراكز الموجودة في Admin
  centers = this.centerService.getCenters();

  // تخزين رقم المركز المختار
  private selectedCenterIdSignal = signal<number | null>(null);

  selectedCenterId = this.selectedCenterIdSignal.asReadonly();

  // جلب بيانات المركز المختار تلقائياً
  selectedCenter = computed(() => {
    const id = this.selectedCenterIdSignal();

    if (id === null) {
      return null;
    }

    return this.centerService.getCenterById(id) ?? null;
  });

  // اختيار مركز موجود
  selectCenter(id: number): boolean {
    const center = this.centerService.getCenterById(id);

    if (!center) {
      return false;
    }

    this.selectedCenterIdSignal.set(id);
    return true;
  }

  // جلب رقم المركز المختار
  getSelectedCenterId(): number | null {
    return this.selectedCenterIdSignal();
  }
}
