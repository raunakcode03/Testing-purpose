import { Component, OnInit } from '@angular/core';
import { FilmService } from '../../services/film.service';

interface FilmYearCount {
  year: number;
  count: number;
}

@Component({
  selector: 'app-films-by-year',
  templateUrl: './films-by-year.component.html',
  styleUrls: ['./films-by-year.component.css']
})
export class FilmsByYearComponent implements OnInit {
  data: FilmYearCount[] = [];
  loading = false;
  error: string | null = null;

  constructor(private filmService: FilmService) { }

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.loading = true;
    this.error = null;
    this.filmService.getFilmCountByYear().subscribe({
      next: res => {
        this.data = res.sort((a, b) => a.year - b.year);
        this.loading = false;
      },
      error: () => {
        this.error = 'Failed to load film counts by year.';
        this.loading = false;
      }
    });
  }

  get maxCount(): number {
    return this.data.reduce((max, d) => d.count > max ? d.count : max, 0);
  }

  barWidth(count: number): string {
    const max = this.maxCount || 1;
    const pct = (count / max) * 100;
    return pct.toFixed(0) + '%';
  }
}
