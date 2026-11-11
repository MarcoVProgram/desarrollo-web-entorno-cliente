import { Component, inject } from '@angular/core';
import { AbstractControl, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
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
      id: new FormControl(-1),
      nombre: new FormControl(null, [
        Validators.required,
        Validators.minLength(2),
        Validators.maxLength(50),
      ]),
      email: new FormControl(null, [Validators.required, Validators.email]),
      edad: new FormControl(null, [Validators.required, Validators.min(0), Validators.max(120)]),
      dni: new FormControl(null, [Validators.required, Validators.pattern(/^[0-9]{8}[A-Z]$/i)]),
      password: new FormControl(null, [Validators.required, Validators.minLength(5)]),
      password2: new FormControl(null, [Validators.required, Validators.minLength(5)]),
    }, [this.passValidator]);
  }

  guardarDatos(): void {
    let user = this.modeloFormulario.value as Iuser;
    console.log(user);
    if (user.id == -1) {
      this.servicio.registrarUsuario(user);
    } else {
//      this.servicio.actualizarUsuario(user);
    }
    // TODO LOGICA DE NEGOCIO
    this.modeloFormulario.reset();
    this.modeloFormulario.get('id')?.setValue(-1);
  }

  checkControl(formControlName: string, validator: string): boolean | undefined {
    return (
      this.modeloFormulario.get(formControlName)?.hasError(validator) &&
      this.modeloFormulario.get(formControlName)?.touched
    );
  }

  passValidator(formValue: AbstractControl): any {
    const pass1 = formValue.get('password')?.value;
    const pass2 = formValue.get('password2')?.value;
    return (pass1 != pass2) ? {'passwordnotmatches': true} : null;
  }

  /*
  // Inicializar ejemplo
  ngOnInit(): void {
    let user: Iuser = {
      id: 1,
      nombre: "Pepe",
      email: "example@me.com",
      edad: 25,
      dni: "12345678A",
      password: "12345",
      password2: "12345"
    }
    // Caso 1 - Asignar valor
    this.modeloFormulario.setValue(user);
    // Caso 2 - Rehacer con diferentes condicionales
    /*this.modeloFormulario = new FormGroup({
      id: new FormControl(-1),
      nombre: new FormControl(null, [
        Validators.required,
        Validators.minLength(2),
        Validators.maxLength(50),
      ]),
      email: new FormControl(null, [Validators.required, Validators.email]),
      edad: new FormControl(null, [Validators.required, Validators.min(0), Validators.max(120)]),
      dni: new FormControl(null, [Validators.required, Validators.pattern(/^[0-9]{8}[A-Z]$/i)]),
      password: new FormControl(null, [Validators.required, Validators.minLength(5)]),
      password2: new FormControl(null, [Validators.required, Validators.minLength(5)]),
    }, [this.passValidator]);*/
    /*
  }
  */
}
