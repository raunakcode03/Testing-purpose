import { Component, OnInit } from '@angular/core';
import { FilmService } from '../../services/film.service';
import { Film } from '../../models/film.model';

@Component({
  selector: 'app-film-list',
  templateUrl: './film-list.component.html',
  styleUrls: ['./film-list.component.css']
})
export class FilmListComponent implements OnInit {
  films: Film[] = [];
  loading = false;
  error: string | null = null;

  categoryFilter = '';
  languageFilter = '';

  constructor(private filmService: FilmService) { }

  ngOnInit(): void { }

  searchByCategory(): void {
    if (!this.categoryFilter.trim()) {
      this.films = [];
      return;
    }
    this.loading = true;
    this.error = null;
    this.filmService.getFilmsByCategory(this.categoryFilter.trim()).subscribe({
      next: films => {
        this.films = films;
        this.loading = false;
      },
      error: () => {
        this.error = 'Failed to load films by category.';
        this.loading = false;
      }
    });
  }

  searchByLanguage(): void {
    if (!this.languageFilter.trim()) {
      this.films = [];
      return;
    }
    this.loading = true;
    this.error = null;
    this.filmService.getFilmsByLanguage(this.languageFilter.trim()).subscribe({
      next: films => {
        this.films = films;
        this.loading = false;
      },
      error: () => {
        this.error = 'Failed to load films by language.';
        this.loading = false;
      }
    });
  }

  clear(): void {
    this.categoryFilter = '';
    this.languageFilter = '';
    this.films = [];
    this.error = null;
  }
}
