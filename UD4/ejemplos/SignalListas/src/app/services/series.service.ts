import { Service, signal } from '@angular/core';
import { Iseries } from '../interfaces/iseries.interface';

@Service()
export class SeriesService {
    private readonly arrSeries = signal<Iseries[]>([]);
    readonly series = this.arrSeries.asReadonly();
    
    private id: number;

    constructor() {
        this.id = 20;

        fetch('https://peticiones.online/api/series')
            .then(response => response.json())
            .then(datos => {
                this.arrSeries.set(datos as Iseries[]);
            });
    }

    deleteByTitle(title: string): void {
        this.arrSeries.update(arr => arr.filter(s => s.title !== title));
    }

    getSeriesById(_id: string): Iseries | undefined {
        return this.arrSeries().find(s => s._id == _id);
    }

    insertSerie(serie: Iseries) {
        if (!this.arrSeries().includes(serie) && serie != null) {
            serie.id = this.id;
            serie._id = crypto.randomUUID();
            this.arrSeries.update(lista => [...lista, serie]);
            this.id++;
        }
    }

    updateSerie(serie: Iseries) {
        let i = this.arrSeries().findIndex(s => s.id == serie.id);
        serie._id = this.arrSeries()[i]._id;
        this.arrSeries.update(lista => [...lista.filter(s => s.id !== serie.id), serie]);
    }
}
