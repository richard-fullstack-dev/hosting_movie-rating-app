import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  login(username: string, password: string): string {
    if (username !== 'admin') {
      return 'Falscher Benutzername!';
    }
    if (password !== 'admin') {
      return 'Falsches Passwort!';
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