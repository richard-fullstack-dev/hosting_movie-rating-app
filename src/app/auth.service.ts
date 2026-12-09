import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  login(username: string, password: string): string {
    if (username !== 'admin') {
      return 'wrongUser';
    }
    if (password !== 'admin') {
      return 'wrongPass';
    }
    localStorage.setItem('admin', 'true');
    return '';
  }

  logout(): void {
    localStorage.removeItem('admin');
  }

  isLoggedIn(): boolean {
    return localStorage.getItem('admin') === 'true';
  }
}