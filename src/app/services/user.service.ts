
import { Injectable, inject } from '@angular/core';

import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  private readonly authService = inject(AuthService);

  readonly currentUser = this.authService.currentUser;

  login(username: string, password: string): boolean {
    return this.authService.login(username, password);
  }

  logout(): void {
    this.authService.logout();
  }

  register(
    username: string,
    password: string,
    role: string,
    relatedId: number
  ): boolean {
    return this.authService.register(
      username,
      password,
      role,
      relatedId
    );
  }
}
