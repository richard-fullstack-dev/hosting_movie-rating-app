import { Component, OnInit } from '@angular/core';
import { MovieService } from '../movie.service';
import { AuthService } from '../auth.service';
import { LanguageService } from '../language.service';
import { Movie } from '../movie';

@Component({
  selector: 'app-list',
  standalone: false,
  templateUrl: './list.html',
  styleUrl: './list.sass',
})
export class List implements OnInit {
  movieToDelete: Movie | null = null;

  constructor(
    public movieService: MovieService,
    public authService: AuthService,
    public language: LanguageService
  ) {}

  ngOnInit() {
    this.movieService.selectedMovie.set(null);
    this.movieService.moreAddOrList.set(null);
  }

  get movies() {
    return this.movieService.movies();
  }

  openAdd(movie: Movie) {
    this.movieService.selectedMovie.set(movie);
    this.movieService.moreAddOrList.set('add');
  }

  openList(movie: Movie) {
    this.movieService.selectedMovie.set(movie);
    this.movieService.moreAddOrList.set('list');
  }

  onImageError(movie: Movie) {
    movie.imageUrl = '';
  }

  askDelete(movie: Movie) {
    this.movieToDelete = movie;
  }

  cancelDelete() {
    this.movieToDelete = null;
  }

  confirmDelete(movie: Movie) {
    this.movieService.deleteMovie(movie);
    this.movieToDelete = null;
  }
}