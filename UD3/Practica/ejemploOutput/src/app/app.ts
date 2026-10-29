import { Component, signal } from '@angular/core';
import { ComponenteDeporteComponent } from './components/componente-deporte/componente-deporte.component';
import { Ideporte } from './interfaces/ideporte.interface';

@Component({
  imports: [ComponenteDeporteComponent],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('ejemploOutput');
  private deportes : string[];
  private colores : string[];
  private deporte : Ideporte;
  private estiloBordes : string;
  constructor() {
    this.estiloBordes = "border-2";
    this.deportes = ["Ajedrez", "F1", "MotoGPT", "Futbolín de mesa"];
    this.colores = ["azul", "rojo", "verde", "violeta"];
    this.deporte = {
      nombre: "Objeto Deporte",
      valor: -1,
      color: "violeta"
    }
    /*for (let i=0; i<100; i++) {
      this.deportes.push("Deporte Nº " + i);
    }*/
  }

  getRandomColor() {
    return this.colores[Math.floor(Math.random()*this.colores.length)];
  }

  comenzar($event: string) {
    this.estiloBordes = $event;
  }

  finalizar($event: string) {
    this.estiloBordes = $event;
  }
}
