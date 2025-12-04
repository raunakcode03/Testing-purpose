import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { FilmService } from '../../services/film.service';
import { Film } from '../../models/film.model';
import { Router } from '@angular/router';

@Component({
  selector: 'app-film-form',
  templateUrl: './film-form.component.html',
  styleUrls: ['./film-form.component.css']
})
export class FilmFormComponent {
  filmForm: FormGroup;
  submitting = false;
  successMessage: string | null = null;
  errorMessage: string | null = null;

  constructor(
    private fb: FormBuilder,
    private filmService: FilmService,
    private router: Router
  ) {
    this.filmForm = this.fb.group({
      title: ['', [Validators.required, Validators.maxLength(255)]],
      description: [''],
      category: [''],
      language: [''],
      releaseYear: [null],
      rentalDuration: [null],
      rentalRate: [null],
      rating: ['']
    });
  }

  submit(): void {
    if (this.filmForm.invalid) {
      this.filmForm.markAllAsTouched();
      return;
    }
    this.submitting = true;
    this.successMessage = null;
    this.errorMessage = null;
    const film: Film = this.filmForm.value;
    this.filmService.createFilm(film).subscribe({
      next: created => {
        this.submitting = false;
        this.successMessage = `Film "${created.title}" created successfully.`;
        this.filmForm.reset();
      },
      error: () => {
        this.submitting = false;
        this.errorMessage = 'Failed to create film. Check backend or network.';
      }
    });
  }

  get title() { return this.filmForm.get('title'); }
}
