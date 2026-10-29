import { Component } from '@angular/core';
import { Iaficion } from '../../interfaces/iaficion.interface';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [FormsModule],
  selector: 'app-aficion',
  styleUrl: './aficion.component.css',
  templateUrl: './aficion.component.html',
})
export class AficionComponent {
  private arrAficiones : Iaficion[];
  private newAficion : Iaficion;

  constructor() {
    this.arrAficiones = [];
    this.newAficion = {
      aficion: "",
      nombre: ""
    }
  }

  guardarDatos() {
    this.arrAficiones.push(this.newAficion);
    this.newAficion = {
      aficion: "",
      nombre: ""
    }
    console.log(this.arrAficiones);
  }

  cargarDatos(): string {
    let html: string = "<ul>";
    this.arrAficiones.forEach(af => {
      html += `<li>${af.aficion} | ${af.nombre}</li>`
    });
    html += "</ul>"
    return html;
  }
}
