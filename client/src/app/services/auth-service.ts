import { HttpClient } from '@angular/common/http';
import { computed, effect, inject, Service, signal } from '@angular/core';
import { Router } from '@angular/router';
import { firstValueFrom } from 'rxjs';

import { environment } from '../../environments/environment';
import { IUser } from '../models/user';

const USER_STORAGE_KEY = 'user';

@Service()
export class AuthService {
  readonly #userSignal = signal<IUser | null>(null);
  private http = inject(HttpClient);
  private router = inject(Router);

  user = this.#userSignal.asReadonly();

  readonly isLoggedIn = computed(() => this.user());

  constructor() {
    this.loadUserFromStorage();

    effect(() => {
      const user = this.user();
      if (user) {
        localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(user));
      }
    });
  }

  loadUserFromStorage(): void {
    const json = localStorage.getItem(USER_STORAGE_KEY);
    if (json) {
      const user = JSON.parse(json);
      this.#userSignal.set(user);
    }
  }

  async login(email: string, password: string): Promise<IUser> {
    const login$ = this.http.post<IUser>(`${environment.apiRoot}/login`, {
      email,
      password,
    });
    const user = await firstValueFrom(login$);

    this.#userSignal.set(user);

    return user;
  }

  async logout(): Promise<void> {
    localStorage.removeItem(USER_STORAGE_KEY);
    this.#userSignal.set(null);
    await this.router.navigateByUrl('/login');
  }
}
