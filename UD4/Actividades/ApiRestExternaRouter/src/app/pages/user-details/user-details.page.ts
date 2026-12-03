import { Component, inject } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { UserServService } from '../../services/user-serv.service';
import { Iuser } from '../../interfaces/iuser.interface';

@Component({
  imports: [],
  selector: 'app-user-details',
  styleUrl: './user-details.page.css',
  templateUrl: './user-details.page.html',
})
export class UserDetailsPage {
  private activatedRoute = inject(ActivatedRoute);
  private service = inject(UserServService);
  private miUser: Iuser | undefined;
  private router = inject(Router);

  constructor() {
    this.miUser = undefined;
  }

  ngOnInit(): void {
    this.activatedRoute.params.subscribe((params: any) => {
      let id: number = params.id;
      if (id != undefined) {

      }
    });
  }

  eliminarUser(user: Iuser) {

  }

  actualizarUser(user: Iuser) {

  }

  volverListado() {
    this.router.navigate(['home']);
  }
}
