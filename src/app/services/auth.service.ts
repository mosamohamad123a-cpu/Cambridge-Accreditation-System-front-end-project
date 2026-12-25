
import {
  Injectable,
  signal,
  PLATFORM_ID,
  inject
} from '@angular/core';

import { isPlatformBrowser } from '@angular/common';

import { User } from './user';
import { trainingCenters } from '../training-centers/training-centers';
import { trainers } from '../trainers/trainers';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private readonly platformId = inject(PLATFORM_ID);

  private get isBrowser(): boolean {
    return isPlatformBrowser(this.platformId);
  }

  private readonly users: User[] = [
    {
      id: 1,
      username: 'admin',
      password: 'Admin123!',
      role: 'Admin'
    },
    {
      id: 2,
      username: 'center',
      password: 'Center123!',
      role: 'TrainingCenter',
      trainingCenterId: trainingCenters[0].id
    },
    {
      id: 3,
      username: 'trainer',
      password: 'Trainer123!',
      role: 'Trainer',
      trainerId: trainers[0].id
    }
  ];

  private readonly currentUserSignal = signal<User | null>(null);

  readonly currentUser = this.currentUserSignal.asReadonly();

  private readonly SESSION_KEY = 'authSessionId';
  private readonly USER_KEY = 'authUserId';

  constructor() {
    this.restoreSession();
  }

  // Login
  login(username: string, password: string): boolean {

    const user = this.users.find(
      account =>
        account.username === username &&
        account.password === password
    );

    if (!user) {
      return false;
    }

    if (this.isBrowser) {
      sessionStorage.setItem(
        this.SESSION_KEY,
        crypto.randomUUID()
      );

      sessionStorage.setItem(
        this.USER_KEY,
        String(user.id)
      );
    }

    this.currentUserSignal.set(user);

    return true;
  }

  // Logout
  logout(): void {

    if (this.isBrowser) {
      sessionStorage.removeItem(this.SESSION_KEY);
      sessionStorage.removeItem(this.USER_KEY);
    }

    this.currentUserSignal.set(null);
  }

  // Get current user
  getCurrentUser(): User | null {
    return this.currentUserSignal();
  }

  // Check authentication
  isAuthenticated(): boolean {

    if (!this.isBrowser) {
      return false;
    }

    return (
      !!sessionStorage.getItem(this.SESSION_KEY) &&
      this.currentUserSignal() !== null
    );
  }

  // Check role
  hasRole(role: string): boolean {
    return this.currentUserSignal()?.role === role;
  }

  // Get dashboard route
  getDashboardRoute(): string {

    const user = this.currentUserSignal();

    if (user?.role === 'Admin') {
      return '/admin';
    }

    if (user?.role === 'TrainingCenter') {
      return '/center';
    }

    if (user?.role === 'Trainer') {
      return '/trainer';
    }

    return '/login';
  }

  // Register new account
  register(
    username: string,
    password: string,
    role: string,
    relatedId: number
  ): boolean {

    if (
      !username.trim() ||
      !password ||
      (role !== 'TrainingCenter' && role !== 'Trainer')
    ) {
      return false;
    }

    const usernameExists = this.users.some(
      user =>
        user.username.toLowerCase() ===
        username.trim().toLowerCase()
    );

    if (usernameExists) {
      return false;
    }

    const newId =
      Math.max(...this.users.map(user => user.id)) + 1;

    if (role === 'TrainingCenter') {

      const centerExists = trainingCenters.some(
        center => center.id === relatedId
      );

      if (!centerExists) {
        return false;
      }

      this.users.push({
        id: newId,
        username: username.trim(),
        password,
        role: 'TrainingCenter',
        trainingCenterId: relatedId
      });

      return true;
    }

    const trainerExists = trainers.some(
      trainer => trainer.id === relatedId
    );

    if (!trainerExists) {
      return false;
    }

    this.users.push({
      id: newId,
      username: username.trim(),
      password,
      role: 'Trainer',
      trainerId: relatedId
    });

    return true;
  }

  // Restore session
  private restoreSession(): void {

    if (!this.isBrowser) {
      return;
    }

    const sessionId =
      sessionStorage.getItem(this.SESSION_KEY);

    const userId =
      Number(sessionStorage.getItem(this.USER_KEY));

    if (!sessionId || !userId) {
      return;
    }

    const user = this.users.find(
      account => account.id === userId
    );

    if (user) {
      this.currentUserSignal.set(user);
    } else {
      this.logout();
    }
  }
}
