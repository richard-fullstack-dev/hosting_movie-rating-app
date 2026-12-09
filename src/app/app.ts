import { Component } from '@angular/core';
import { MovieService } from './movie.service';
import { AuthService } from './auth.service';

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

  constructor(public movieService: MovieService, public authService: AuthService) {}

  openLogin() {
    this.showLoginForm = true;
  }

  login() {
    this.errorMessage = this.authService.login(this.username, this.password);
    if (this.errorMessage === '') {
      this.showLoginForm = false;
      this.showWelcome = true;
      this.username = '';
      this.password = '';
    }
  }

  closeError() {
    this.errorMessage = '';
  }

  closeWelcome() {
    this.showWelcome = false;
  }

  askLogout() {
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