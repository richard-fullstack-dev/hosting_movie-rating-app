import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { MovieService } from '../movie.service';
import { LanguageService } from '../language.service';
import { Movie } from '../movie';

@Component({
  selector: 'app-create',
  standalone: false,
  templateUrl: './create.html',
  styleUrl: './create.sass',
})
export class Create {

  movie: Movie = new Movie();

  constructor(
    public movieService: MovieService,
    private router: Router,
    public language: LanguageService
  ) { }

  create() {
    this.movieService.writeData(this.movie);
    this.movie = new Movie();
    this.router.navigateByUrl('homepage');
  }

  get isFormValid(): boolean {
    if (!this.movie.title || this.movie.title.length < 3) return false;
    if (!this.movie.genre || this.movie.genre.length < 3) return false;
    if (!this.movie.year || this.movie.year < 1940 || this.movie.year > 2030) return false;
    return true;
  }
}