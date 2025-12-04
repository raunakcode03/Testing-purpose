import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { Film } from '../models/film.model';
import { Actor } from '../models/actor.model';

@Injectable({
  providedIn: 'root'
})
export class FilmService {
  private baseUrl = `${environment.apiBaseUrl}/films`;

  constructor(private http: HttpClient) { }

  createFilm(film: Film): Observable<Film> {
    return this.http.post<Film>(`${this.baseUrl}/post`, film);
  }

  updateCategory(id: number, category: string): Observable<Film> {
    return this.http.put<Film>(`${this.baseUrl}/update/category/${id}`, { category });
  }

  updateLanguage(id: number, language: string): Observable<Film> {
    return this.http.put<Film>(`${this.baseUrl}/update/language/${id}`, { language });
  }

  updateRating(id: number, rating: string): Observable<Film> {
    return this.http.put<Film>(`${this.baseUrl}/update/rating/${id}`, { rating });
  }

  updateRentalRate(id: number, rentalRate: number): Observable<Film> {
    return this.http.put<Film>(`${this.baseUrl}/update/rentalrate/${id}`, { rentalRate });
  }

  updateRentalDuration(id: number, rentalDuration: number): Observable<Film> {
    return this.http.put<Film>(`${this.baseUrl}/update/rentaldurtion/${id}`, { rentalDuration });
  }

  updateReleaseYear(id: number, releaseYear: number): Observable<Film> {
    return this.http.put<Film>(`${this.baseUrl}/update/releaseyear/${id}`, { releaseYear });
  }

  updateTitle(id: number, title: string): Observable<Film> {
    return this.http.put<Film>(`${this.baseUrl}/update/title/${id}`, { title });
  }

  assignActorToFilm(id: number, actor: Actor): Observable<any> {
    return this.http.put(`${this.baseUrl}/${id}/actor`, actor);
  }

  getFilmsByCategory(category: string): Observable<Film[]> {
    return this.http.get<Film[]>(`${this.baseUrl}/category/${encodeURIComponent(category)}`);
  }

  getFilmsByLanguage(language: string): Observable<Film[]> {
    return this.http.get<Film[]>(`${this.baseUrl}/language/${encodeURIComponent(language)}`);
  }

  getActorsByFilm(id: number): Observable<Actor[]> {
    return this.http.get<Actor[]>(`${this.baseUrl}/${id}/actors`);
  }

  getFilmCountByYear(): Observable<{ year: number; count: number }[]> {
    return this.http.get<{ year: number; count: number }[]>(`${this.baseUrl}/countbyyear`);
  }
}
