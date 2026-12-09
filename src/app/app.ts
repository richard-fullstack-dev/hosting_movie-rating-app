import { Component } from '@angular/core';
import { MovieService } from './movie.service';
import { AuthService } from './auth.service';
import { LanguageService } from './language.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: false,
  styleUrl: './app.sass'
})
export class App {
  username: string = '';
  password: string = '';
  errorMessage: string = '';
  showLoginForm: boolean = false;
  showWelcome: boolean = false;
  showLogoutConfirm: boolean = false;

  constructor(
    public movieService: MovieService,
    public authService: AuthService,
    public language: LanguageService
  ) {}

  openLogin() {
    this.showLoginForm = true;
  }

  closeLogin() {
    this.showLoginForm = false;
  }

  login() {
    this.errorMessage = this.authService.login(this.username, this.password);

    if (this.errorMessage === '') {
      this.showLoginForm = false;
      this.showWelcome = true;
      this.username = '';
      this.password = '';

      setTimeout(() => {
        this.showWelcome = false;
      }, 2000);
    } else {
      setTimeout(() => {
        this.errorMessage = '';
      }, 2000);
    }
  }

  closeError() {
    this.errorMessage = '';
  }

  closeWelcome() {
    this.showWelcome = false;
  }

  askLogout() {
    this.showWelcome = false;
    this.showLogoutConfirm = true;
  }

  cancelLogout() {
    this.showLogoutConfirm = false;
  }

  confirmLogout() {
    this.authService.logout();
    this.showLogoutConfirm = false;
    this.showWelcome = false;
  }
}