import { ChangeDetectionStrategy, Component, Inject, Input } from '@angular/core';
import { ISerie } from '../../interfaces/iserie.interface';
import { SerieService } from '../../services/serie.service';

@Component({
  imports: [],
  selector: 'app-series-card',
  styleUrl: './series-card.component.css',
  templateUrl: './series-card.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
})
export class SeriesCardComponent {
  @Input() miSerie !: ISerie;
  protected serieService: SerieService = Inject(SerieService);

  deleteSerie(serie: ISerie) {
    this.serieService.deleteSerie(serie);
  }
}
