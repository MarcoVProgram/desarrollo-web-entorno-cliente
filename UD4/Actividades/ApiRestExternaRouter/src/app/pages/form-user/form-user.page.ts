import { Component, computed, effect, inject, input } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { UserServService } from '../../services/user-serv.service';
import { Iuser } from '../../interfaces/iuser.interface';
import { Router, RouterLink } from '@angular/router';
import { rxResource } from '@angular/core/rxjs-interop';

@Component({
  imports: [ReactiveFormsModule, RouterLink],
  selector: 'app-form-user',
  styleUrl: './form-user.page.css',
  templateUrl: './form-user.page.html',
})
export class FormUserPage {
  protected userForm: FormGroup;

  // Inyecciones
  private servicio = inject(UserServService);
  private router = inject(Router);

  // Inputs
  protected id = input<number>();
  protected isNew = computed(() => !this.id());

  user = rxResource({
    params: () => this.id(),
    stream: ({ params: id }) => this.servicio.getUserPorId(id),
  });

  constructor() {
    this.userForm = new FormGroup({
      _id: new FormControl(null),
      id: new FormControl(-1),
      first_name: new FormControl(null, [
        Validators.required,
        Validators.minLength(2),
        Validators.maxLength(50),
      ]),
      last_name: new FormControl(null, [
        Validators.required,
        Validators.minLength(2),
        Validators.maxLength(75),
      ]),
      username: new FormControl(null, [Validators.required, Validators.minLength(5)]),
      email: new FormControl(null, [
        Validators.required,
        Validators.email,
        Validators.pattern(
          /^(([^<>()[\]\.,;:\s@\"]+(\.[^<>()[\]\.,;:\s@\"]+)*)|(\".+\"))@(([^<>()[\]\.,;:\s@\"]+\.)+[^<>()[\]\.,;:\s@\"]{2,})$/i,
        ),
      ]),
      image: new FormControl(null, [
        Validators.required,
        Validators.pattern(
          /https?:\/\/(www\.)?[-a-zA-Z0-9@:%._\+~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b([-a-zA-Z0-9()@:%_\+.~#?&//=]*)/,
        ),
      ]),
      password: new FormControl(null, [Validators.required]),
    });

    effect(() => {
      if (this.user.hasValue()) {
        const u = this.user.value();
        if (u) {
          this.userForm.patchValue(u);
        }
      }
    });
  }

  getDataForm(): void {
    let user: Iuser = this.userForm.value as Iuser;
    if (this.isNew()) {
      user.id = -1;
      this.servicio.crearUser(user).subscribe({
        // TODO notificaciones
      });
    } else {
      this.servicio.actualizarUser(user).subscribe({
        // TODO more notificaciones
      });
    }
    this.userForm.reset();
    this.router.navigate(['home']);
  }

  checkControl(formControlName: string, validator: string): boolean | undefined {
    return (
      this.userForm.get(formControlName)?.hasError(validator) &&
      this.userForm.get(formControlName)?.touched
    );
  }
}
