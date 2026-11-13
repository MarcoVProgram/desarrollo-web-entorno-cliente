import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { SerieService } from '../../services/serie.service';
import { ISerie } from '../../interfaces/iserie.interface';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-series-form',
  styleUrl: './series-form.component.css',
  templateUrl: './series-form.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
})
export class SeriesFormComponent {
  protected serieForm: FormGroup;
  private seriesService = inject(SerieService);

  constructor() {
    this.serieForm = new FormGroup({
      id: new FormControl(-1),
      title: new FormControl(null, [Validators.required]),
      creator: new FormControl(null, [Validators.required]),
      rating: new FormControl(null, [Validators.required]),
      dates: new FormControl(null, [Validators.required]),
      channel: new FormControl(null, [Validators.required]),
      image: new FormControl(null, [Validators.required]),
    });
  }

  getDataForm() {
    let serie: ISerie = this.serieForm.value;
    this.seriesService.nuevaSerie(serie);
    this.serieForm.reset();
    this.serieForm.get('id')?.setValue(-1);
  }

  checkControl(formControlName: string, validator: string): boolean | undefined {
    return (
      this.serieForm.get(formControlName)?.hasError(validator) &&
      this.serieForm.get(formControlName)?.touched
    );
  }
}
