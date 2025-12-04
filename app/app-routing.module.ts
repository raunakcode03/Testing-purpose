import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { FilmListComponent } from './components/film-list/film-list.component';
import { FilmFormComponent } from './components/film-form/film-form.component';
import { FilmDetailComponent } from './components/film-detail/film-detail.component';
import { FilmActorsComponent } from './components/film-actors/film-actors.component';
import { FilmsByYearComponent } from './components/films-by-year/films-by-year.component';

const routes: Routes = [
  { path: '', component: DashboardComponent },
  { path: 'films', component: FilmListComponent },
  { path: 'films/new', component: FilmFormComponent },
  { path: 'films/:id', component: FilmDetailComponent },
  { path: 'films/:id/actors', component: FilmActorsComponent },
  { path: 'films/by-year', component: FilmsByYearComponent },
  { path: '**', redirectTo: '' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
