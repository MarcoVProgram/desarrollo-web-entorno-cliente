import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { UserServService } from '../../services/user-serv.service';
import { Iuser } from '../../interfaces/iuser.interface';
import { ActivatedRoute, Router } from '@angular/router';
import { rxResource } from '@angular/core/rxjs-interop';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-form-user',
  styleUrl: './form-user.page.css',
  templateUrl: './form-user.page.html',
})
export class FormUserPage {
  protected userForm: FormGroup;
  private servicio = inject(UserServService);
  protected isNew: boolean;
  private router = inject(Router);
  private activatedRoute = inject(ActivatedRoute);

  constructor() {
    this.isNew = true;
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
  }

  ngOnInit(): void {
    this.activatedRoute.params.subscribe((params: any) => {
      let id: number = params.id;
      if (id != undefined) {
        let userPetition = rxResource({
          stream: () => this.servicio.getUserById(id)
        });
        if (userPetition.hasValue()) {
          let user = userPetition.value();
          this.isNew = false;
          this.userForm = new FormGroup({
            _id: new FormControl(user._id),
            id: new FormControl(user.id),
            first_name: new FormControl(user.first_name, [
              Validators.required,
              Validators.minLength(2),
              Validators.maxLength(50),
            ]),
            last_name: new FormControl(user.last_name, [
              Validators.required,
              Validators.minLength(2),
              Validators.maxLength(75),
            ]),
            username: new FormControl(user.username, [Validators.required, Validators.minLength(5)]),
            email: new FormControl(user.email, [
              Validators.required,
              Validators.email,
              Validators.pattern(
                /^(([^<>()[\]\.,;:\s@\"]+(\.[^<>()[\]\.,;:\s@\"]+)*)|(\".+\"))@(([^<>()[\]\.,;:\s@\"]+\.)+[^<>()[\]\.,;:\s@\"]{2,})$/i,
              ),
            ]),
            image: new FormControl(user.image, [
              Validators.required,
              Validators.pattern(
                /https?:\/\/(www\.)?[-a-zA-Z0-9@:%._\+~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b([-a-zA-Z0-9()@:%_\+.~#?&//=]*)/,
              ),
            ]),
            password: new FormControl(user.password, [Validators.required]),
          });
        }
      }
    });
  }

  getDataForm(): void {
    let user: Iuser = this.userForm.value;
    this.servicio.anadirUser(user);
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
