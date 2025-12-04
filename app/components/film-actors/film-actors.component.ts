import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { FilmService } from '../../services/film.service';
import { Actor } from '../../models/actor.model';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-film-actors',
  templateUrl: './film-actors.component.html',
  styleUrls: ['./film-actors.component.css']
})
export class FilmActorsComponent implements OnInit {
  filmId!: number;
  actors: Actor[] = [];
  loading = false;
  error: string | null = null;

  actorForm: FormGroup;
  submitting = false;
  message: string | null = null;

  constructor(
    private route: ActivatedRoute,
    private filmService: FilmService,
    private fb: FormBuilder
  ) {
    this.filmId = Number(this.route.snapshot.paramMap.get('id'));
    this.actorForm = this.fb.group({
      firstName: ['', Validators.required],
      lastName: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    this.loadActors();
  }

  loadActors(): void {
    this.loading = true;
    this.error = null;
    this.filmService.getActorsByFilm(this.filmId).subscribe({
      next: actors => {
        this.actors = actors;
        this.loading = false;
      },
      error: () => {
        this.error = 'Failed to load actors.';
        this.loading = false;
      }
    });
  }

  submitActor(): void {
    if (this.actorForm.invalid) {
      this.actorForm.markAllAsTouched();
      return;
    }
    this.submitting = true;
    this.message = null;
    this.error = null;
    this.filmService.assignActorToFilm(this.filmId, this.actorForm.value).subscribe({
      next: () => {
        this.submitting = false;
        this.message = 'Actor assigned successfully.';
        this.actorForm.reset();
        this.loadActors();
      },
      error: () => {
        this.submitting = false;
        this.error = 'Failed to assign actor.';
      }
    });
  }
}
