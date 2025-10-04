import { Injectable, signal } from '@angular/core';

export type User = { username: string; role: 'admin' | 'user' };

@Injectable({ providedIn: 'root' })
export class AuthService {
  private storageKey = 'dc_auth_token';
  currentUser = signal<User | null>(this.getStoredUser());

  private getStoredUser(): User | null {
    try {
      const raw = localStorage.getItem(this.storageKey);
      return raw ? (JSON.parse(raw) as User) : null;
    } catch { return null; }
  }

  login(username: string, password: string): boolean {
    // DEMO: reemplazar por petición a tu API con JWT en producción
    if ((username === 'admin' && password === 'admin123') || (username === 'admin@doncachapa.com' && password === 'admin123')) {
      const user: User = { username, role: 'admin' };
      localStorage.setItem(this.storageKey, JSON.stringify(user));
      this.currentUser.set(user);
      return true;
    }
    if (username === 'invitado' && password === '1234') {
      const user: User = { username, role: 'user' };
      localStorage.setItem(this.storageKey, JSON.stringify(user));
      this.currentUser.set(user);
      return true;
    }
    return false;
  }

  logout() {
    localStorage.removeItem(this.storageKey);
    this.currentUser.set(null);
  }

  isLoggedIn(): boolean { return this.currentUser() !== null; }
  isAdmin(): boolean { return this.currentUser()?.role === 'admin'; }
}
