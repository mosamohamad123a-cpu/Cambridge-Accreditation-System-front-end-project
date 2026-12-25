
import {
  Injectable,
  computed,
  signal,
  effect,
  inject
} from '@angular/core';

import { isPlatformBrowser } from '@angular/common';
import { PLATFORM_ID } from '@angular/core';

export type CertificateStatus =
  | 'Submitted'
  | 'Received'
  | 'Preparing'
  | 'Ready for Collection'
  | 'Collected'
  | 'Completed';

export type CertificateRole = 'Admin' | 'TrainingCenter';

export interface CertificateStatusHistory {
  id: number;
  certificateId: number;
  actorType: string;
  previousStatus: string;
  newStatus: string;
  changedAt: string;
}

export interface Certificate {
  id: number;
  requestId: number;
  trainingCenterId: number;
  courseId: number;
  studentId: number;
  status: CertificateStatus;
  createdAt: string;
  issueDate?: string;
  certificateNumber?: string;
}

export type NewCertificate = Omit<Certificate, 'id'>;

@Injectable({
  providedIn: 'root'
})
export class CertificateService {

  private readonly platformId = inject(PLATFORM_ID);
  private readonly isBrowser = isPlatformBrowser(this.platformId);

  private readonly storageKey = 'certificates';
  private readonly historyStorageKey = 'certificateStatusHistory';

  private readonly certificatesSignal = signal<Certificate[]>(
    this.loadCertificates()
  );

  private readonly historySignal = signal<CertificateStatusHistory[]>(
    this.loadHistory()
  );

  readonly certificates = this.certificatesSignal.asReadonly();
  readonly statusHistory = this.historySignal.asReadonly();

  constructor() {
    effect(() => {
      if (this.isBrowser) {
        localStorage.setItem(
          this.storageKey,
          JSON.stringify(this.certificatesSignal())
        );

        localStorage.setItem(
          this.historyStorageKey,
          JSON.stringify(this.historySignal())
        );
      }
    });
  }

  private loadCertificates(): Certificate[] {
    if (!this.isBrowser) return [];

    try {
      const saved = localStorage.getItem(this.storageKey);
      return saved ? JSON.parse(saved) as Certificate[] : [];
    } catch {
      return [];
    }
  }

  private loadHistory(): CertificateStatusHistory[] {
    if (!this.isBrowser) return [];

    try {
      const saved = localStorage.getItem(this.historyStorageKey);
      return saved
        ? JSON.parse(saved) as CertificateStatusHistory[]
        : [];
    } catch {
      return [];
    }
  }

  readonly nextId = computed(() =>
    Math.max(0, ...this.certificatesSignal().map(c => c.id)) + 1
  );

  readonly nextHistoryId = computed(() =>
    Math.max(0, ...this.historySignal().map(h => h.id)) + 1
  );

  getAll(): Certificate[] {
    return this.certificatesSignal();
  }

  getById(id: number): Certificate | undefined {
    return this.certificatesSignal().find(c => c.id === id);
  }

  getByRequest(requestId: number): Certificate[] {
    return this.certificatesSignal().filter(c => c.requestId === requestId);
  }

  getByCourse(courseId: number): Certificate[] {
    return this.certificatesSignal().filter(c => c.courseId === courseId);
  }

  getByStudent(studentId: number): Certificate[] {
    return this.certificatesSignal().filter(c => c.studentId === studentId);
  }

  getByCenter(trainingCenterId: number): Certificate[] {
    return this.certificatesSignal().filter(
      c => c.trainingCenterId === trainingCenterId
    );
  }

  getHistoryByCertificate(certificateId: number): CertificateStatusHistory[] {
    return this.historySignal()
      .filter(h => h.certificateId === certificateId)
      .sort(
        (a, b) =>
          new Date(a.changedAt).getTime() -
          new Date(b.changedAt).getTime()
      );
  }

  add(certificate: NewCertificate): Certificate {
    if (
      !Number.isInteger(certificate.trainingCenterId) ||
      certificate.trainingCenterId <= 0 ||
      !Number.isInteger(certificate.courseId) ||
      certificate.courseId <= 0 ||
      !Number.isInteger(certificate.studentId) ||
      certificate.studentId <= 0 ||
      !Number.isInteger(certificate.requestId) ||
      certificate.requestId <= 0
    ) {
      throw new Error('Invalid certificate data.');
    }

    const newCertificate: Certificate = {
      ...certificate,
      id: this.nextId()
    };

    this.certificatesSignal.update(current => [
      ...current,
      newCertificate
    ]);

    return newCertificate;
  }

  advanceStatus(
    certificateId: number,
    role: CertificateRole
  ): boolean {

    const certificate = this.getById(certificateId);

    if (!certificate) return false;

    const previousStatus = certificate.status;

    let nextStatus: CertificateStatus | null = null;

    if (role === 'Admin') {
      switch (previousStatus) {
        case 'Submitted':
          nextStatus = 'Received';
          break;

        case 'Received':
          nextStatus = 'Preparing';
          break;

        case 'Preparing':
          nextStatus = 'Ready for Collection';
          break;

        case 'Collected':
          nextStatus = 'Completed';
          break;
      }
    }

    if (
      role === 'TrainingCenter' &&
      previousStatus === 'Ready for Collection'
    ) {
      nextStatus = 'Collected';
    }

    // لا نسجل أي محاولة انتقال غير مسموحة
    if (!nextStatus) return false;

    // تحديث حالة الشهادة
    this.certificatesSignal.update(certificates =>
      certificates.map(c =>
        c.id === certificateId
          ? { ...c, status: nextStatus! }
          : c
      )
    );

    // تسجيل الانتقال الناجح
    const historyRecord: CertificateStatusHistory = {
      id: this.nextHistoryId(),
      certificateId,
      actorType: role,
      previousStatus,
      newStatus: nextStatus,
      changedAt: new Date().toISOString()
    };

    this.historySignal.update(history => [
      ...history,
      historyRecord
    ]);

    return true;
  }

  confirmCollection(certificateId: number): boolean {
    return this.advanceStatus(certificateId, 'TrainingCenter');
  }
}
