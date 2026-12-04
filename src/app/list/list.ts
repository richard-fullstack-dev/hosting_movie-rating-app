import { Component } from '@angular/core';
import { MovieService } from '../movie.service';
import { Movie } from '../movie';

@Component({
  selector: 'app-list',
  standalone: false,
  templateUrl: './list.html',
  styleUrl: './list.sass',
})
export class List {
  constructor(public movieService: MovieService) {}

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
}
