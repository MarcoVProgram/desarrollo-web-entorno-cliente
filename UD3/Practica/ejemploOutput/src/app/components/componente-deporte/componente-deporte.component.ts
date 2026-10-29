import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Ideporte } from '../../interfaces/ideporte.interface';

@Component({
  imports: [],
  selector: 'app-componente-deporte',
  styleUrl: './componente-deporte.component.css',
  templateUrl: './componente-deporte.component.html',
})
export class ComponenteDeporteComponent {
  @Input() deporte : string;
  @Input() color : string;
  @Output() inicio : EventEmitter<string> = new EventEmitter();
  @Output() fin : EventEmitter<string> = new EventEmitter();

  @Input() sport : Ideporte;
  constructor(){
    this.deporte = "";
    this.color = "";
    this.sport = {
      nombre: "",
      valor: 1,
      color: "azul"
    }
  }

  comenzar() : void {
    this.inicio.emit("border-5");
  }

  finalizar(): void {
    this.fin.emit("border-1");
  }
}
