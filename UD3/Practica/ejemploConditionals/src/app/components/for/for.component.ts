import { Component } from '@angular/core';
import { Iestudiante } from '../../interfaces/iestudiante.interface';

@Component({
  imports: [],
  selector: 'app-for',
  styleUrl: './for.component.css',
  templateUrl: './for.component.html',
})
export class ForComponent {
  estudiantes: Iestudiante[];

  constructor() {
    this.estudiantes = [
/*      {id: 1, name: "Aaron", age: 27},
      {id: 2, name: "Oscar", age: 499},
      {id: 3, name: "Diego", age: 20}*/
    ];
  }

  insertarEstudiante (): void {
    let estudiante: Iestudiante = {
      id: this.estudiantes.length + 1,
      name: "Nahiomy",
      age: 155
    }
    this.estudiantes.push(estudiante);
  }
  eliminarEstudiante (): void {
    this.estudiantes.pop();
  }
}
