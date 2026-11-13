import { Injectable, Service } from '@angular/core';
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

    refreshAllSeries() {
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

    nuevaSerie(serie: ISerie): void {
        if (!this.listSeries.includes(serie) && serie != null) {
            serie.id = ++this.id;
            this.listSeries.push(serie);
            console.log("Hola")
        }
    }

    borrarSerie(borrar: ISerie): void {
        const index = this.listSeries.findIndex(serie => serie.id === borrar.id);
        if (index !== -1) {
            this.listSeries.splice(index, 1);
        }
    }
}
