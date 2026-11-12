import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SeriesListComponent } from './components/series-list/series-list.component';
import { SeriesFormComponent } from './components/series-form/series-form.component';

@Component({
  imports: [SeriesListComponent, SeriesFormComponent],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('SeriesFetchApp');
}
