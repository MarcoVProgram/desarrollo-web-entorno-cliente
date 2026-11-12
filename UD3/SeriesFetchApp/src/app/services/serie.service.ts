import { Service } from '@angular/core';
import { ISerie } from '../interfaces/iserie.interface';

@Service()
export class SerieService {
    private listSeries: ISerie[];
    private id: number;
    
    constructor() {
        this.listSeries = [];
        this.id = 0;
        this.refreshAllSeries();
    }

    private refreshAllSeries() {
        const url = 'https://peticiones.online/api/series';
        fetch(url)
            .then(response => response.json())
            .then(datos => {
                datos.forEach((element:any) => {
                    let serie: ISerie = element as ISerie;
                    this.listSeries.push(serie);
                    if (this.id < serie.id) {
                        this.id = serie.id;
                    }
                });
            })
    }
    getAllSeries(): ISerie[] {
        return this.listSeries;
    }

    addSerie(serie: ISerie): void {
        if (!this.listSeries.includes(serie) && serie != null) {
            serie.id = ++this.id;
            this.listSeries.push(serie);
            console.log("Hola")
        }
    }

    deleteSerie(borrar: ISerie): void {
        this.listSeries = this.listSeries.filter(serie => serie.title != borrar.title)
    }
}
