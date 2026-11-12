import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ISerie } from '../../interfaces/iserie.interface';
import { SerieService } from '../../services/serie.service';
import { SeriesCardComponent } from '../series-card/series-card.component';

@Component({
  imports: [SeriesCardComponent],
  selector: 'app-series-list',
  styleUrl: './series-list.component.css',
  templateUrl: './series-list.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
})
export class SeriesListComponent {
  private colSeries: ISerie[];
  private seriesService = inject(SerieService);

  constructor() {
    this.colSeries = [];
  }

  ngOnInit(): void {
    this.colSeries = this.seriesService.getAllSeries();
  }
}
