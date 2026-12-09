import { Injectable, inject, signal } from '@angular/core';
import { Database, onValue, push, ref, remove, set, update } from '@angular/fire/database';
import { Movie, Rating } from './movie';

@Injectable({
  providedIn: 'root'
})
export class MovieService {
  selectedMovie = signal<Movie | null>(null);
  moreAddOrList = signal<'add' | 'list' | null>(null);
  movies = signal<Movie[]>([]);

  path: string = "movies";
  db = inject(Database);

  constructor() {
    this.listenToMovies();
  }

  listenToMovies() {
    const dbRef = ref(this.db, this.path);

    onValue(dbRef, (snapshot) => {
      if (!snapshot.exists()) {
        this.movies.set([]);
        console.error("No data found");
        return;
      }

      const data = snapshot.val();
      const list: Movie[] = Object.keys(data).map(key => {
        const movie = { ...data[key], key: key } as Movie;
        movie.rating = movie.rating ? Object.values(movie.rating) : [];
        return movie;
      });

      this.movies.set(list);
    });
  }

  addRating(movie: Movie, rating: Rating) {
    const ratings = [...(movie.rating || []), rating];

    let sum = 0;
    for (let i = 0; i < ratings.length; i++) {
      sum = sum + Number(ratings[i].score);
    }
    const avgRating = Math.round((sum / ratings.length) * 10) / 10;

    const movieRef = ref(this.db, this.path + '/' + (movie as any).key);
    update(movieRef, {
      rating: ratings,
      avgRating: avgRating,
    });
  }

  writeData(movie: Movie): void {
    const dbRef = ref(this.db, this.path);
    const newMovieRef = push(dbRef);

    set(newMovieRef, movie);
  }

  deleteMovie(movie: Movie): void {
    const movieRef = ref(this.db, this.path + '/' + (movie as any).key);
    remove(movieRef);
  }
}