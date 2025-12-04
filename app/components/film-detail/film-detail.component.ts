import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { FilmService } from '../../services/film.service';

@Component({
  selector: 'app-film-detail',
  templateUrl: './film-detail.component.html',
  styleUrls: ['./film-detail.component.css']
})
export class FilmDetailComponent {
  filmId!: number;
  category = '';
  language = '';
  rating = '';
  rentalRate: number | null = null;
  rentalDuration: number | null = null;
  releaseYear: number | null = null;
  title = '';

  message: string | null = null;
  error: string | null = null;
  updating = false;

  constructor(
    private route: ActivatedRoute,
    private filmService: FilmService
  ) {
    this.filmId = Number(this.route.snapshot.paramMap.get('id'));
  }

  private setStatus(ok: boolean, msg: string): void {
    if (ok) {
      this.message = msg;
      this.error = null;
    } else {
      this.error = msg;
      this.message = null;
    }
  }

  updateCategory(): void {
    if (!this.category.trim()) { return; }
    this.updating = true;
    this.filmService.updateCategory(this.filmId, this.category.trim()).subscribe({
      next: () => { this.updating = false; this.setStatus(true, 'Category updated.'); },
      error: () => { this.updating = false; this.setStatus(false, 'Failed to update category.'); }
    });
  }

  updateLanguage(): void {
    if (!this.language.trim()) { return; }
    this.updating = true;
    this.filmService.updateLanguage(this.filmId, this.language.trim()).subscribe({
      next: () => { this.updating = false; this.setStatus(true, 'Language updated.'); },
      error: () => { this.updating = false; this.setStatus(false, 'Failed to update language.'); }
    });
  }

  updateRating(): void {
    if (!this.rating.trim()) { return; }
    this.updating = true;
    this.filmService.updateRating(this.filmId, this.rating.trim()).subscribe({
      next: () => { this.updating = false; this.setStatus(true, 'Rating updated.'); },
      error: () => { this.updating = false; this.setStatus(false, 'Failed to update rating.'); }
    });
  }

  updateRentalRate(): void {
    if (this.rentalRate == null) { return; }
    this.updating = true;
    this.filmService.updateRentalRate(this.filmId, this.rentalRate).subscribe({
      next: () => { this.updating = false; this.setStatus(true, 'Rental rate updated.'); },
      error: () => { this.updating = false; this.setStatus(false, 'Failed to update rental rate.'); }
    });
  }

  updateRentalDuration(): void {
    if (this.rentalDuration == null) { return; }
    this.updating = true;
    this.filmService.updateRentalDuration(this.filmId, this.rentalDuration).subscribe({
      next: () => { this.updating = false; this.setStatus(true, 'Rental duration updated.'); },
      error: () => { this.updating = false; this.setStatus(false, 'Failed to update rental duration.'); }
    });
  }

  updateReleaseYear(): void {
    if (this.releaseYear == null) { return; }
    this.updating = true;
    this.filmService.updateReleaseYear(this.filmId, this.releaseYear).subscribe({
      next: () => { this.updating = false; this.setStatus(true, 'Release year updated.'); },
      error: () => { this.updating = false; this.setStatus(false, 'Failed to update release year.'); }
    });
  }

  updateTitle(): void {
    if (!this.title.trim()) { return; }
    this.updating = true;
    this.filmService.updateTitle(this.filmId, this.title.trim()).subscribe({
      next: () => { this.updating = false; this.setStatus(true, 'Title updated.'); },
      error: () => { this.updating = false; this.setStatus(false, 'Failed to update title.'); }
    });
  }
}
