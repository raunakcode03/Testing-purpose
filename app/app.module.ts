import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { FilmListComponent } from './components/film-list/film-list.component';
import { FilmFormComponent } from './components/film-form/film-form.component';
import { FilmDetailComponent } from './components/film-detail/film-detail.component';
import { FilmActorsComponent } from './components/film-actors/film-actors.component';
import { FilmsByYearComponent } from './components/films-by-year/films-by-year.component';

@NgModule({
  declarations: [
    AppComponent,
    DashboardComponent,
    FilmListComponent,
    FilmFormComponent,
    FilmDetailComponent,
    FilmActorsComponent,
    FilmsByYearComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,
    FormsModule,
    ReactiveFormsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
