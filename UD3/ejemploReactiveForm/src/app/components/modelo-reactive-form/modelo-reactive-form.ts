import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { Iuser } from '../../interfaces/iuser.interface';
import { ServicioService } from '../../services/servicio.service';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-modelo-reactive-form',
  styleUrl: './modelo-reactive-form.css',
  templateUrl: './modelo-reactive-form.html',
})
export class ModeloReactiveForm {

  modeloFormulario: FormGroup;
  private servicio: ServicioService = inject(ServicioService);

  constructor() {
    this.modeloFormulario = new FormGroup({
      nombre: new FormControl(null, []),
      email: new FormControl(null, []),
      edad: new FormControl(null, []),
      dni: new FormControl(null, []),
      password: new FormControl(null, []),
      password2: new FormControl(null, [])
    });
  }

  guardarDatos(): void {
    let user = this.modeloFormulario.value as Iuser;
    console.log(user);
    this.servicio.registrarUsuario(user);
    // TODO LOGICA DE NEGOCIO
    this.modeloFormulario.reset();
  }
}
