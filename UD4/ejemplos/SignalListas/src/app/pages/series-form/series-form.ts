import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { SeriesService } from '../../services/series.service';
import { Iseries } from '../../interfaces/iseries.interface';

@Component({
  imports: [RouterLink, ReactiveFormsModule],
  selector: 'app-series-form',
  styleUrl: './series-form.css',
  templateUrl: './series-form.html',
})
export class SeriesForm {
  serieForm: FormGroup;
  service = inject(SeriesService);
  activatedRoute = inject(ActivatedRoute);
  router = inject(Router);
  isNew: boolean;

  constructor() {
    this.isNew = true;
    this.serieForm = new FormGroup({
      id: new FormControl(null, []),
      title: new FormControl(null, [Validators.required]),
      creator: new FormControl(null, [Validators.required]),
      rating: new FormControl(null, [Validators.required, Validators.min(0), Validators.max(10)]),
      dates: new FormControl(null, [Validators.required]),
      image: new FormControl(null, [Validators.required]),
      channel: new FormControl(null, [Validators.required]),
    });
  }

  getDataForm() {
    let serie = this.serieForm.value as Iseries;
    if (this.isNew) {
      serie.id = -1;
      this.service.insertSerie(serie);
    } else {
      this.service.updateSerie(serie);
    }
    this.serieForm.reset();
    this.router.navigate(['/series'])
  }

  ngOnInit(): void {
    this.activatedRoute.params.subscribe((params: any) => {
      let _id: string = params._id;
      if (_id != undefined) {
        // TODO pedir servicio
        let serie = this.service.getSeriesById(_id);
        if (serie != undefined) {
          this.isNew = false;
          this.serieForm = new FormGroup({
            id: new FormControl(serie.id, []),
            title: new FormControl(serie.title, [Validators.required]),
            creator: new FormControl(serie.creator, [Validators.required]),
            rating: new FormControl(serie.rating, [
              Validators.required,
              Validators.min(0),
              Validators.max(10),
            ]),
            dates: new FormControl(serie.dates, [Validators.required]),
            image: new FormControl(serie.image, [Validators.required]),
            channel: new FormControl(serie.channel, [Validators.required]),
          });
        } else {
          alert('No se encuentra la serie en nuestro servidor');
        }
      }
    });
  }
}
