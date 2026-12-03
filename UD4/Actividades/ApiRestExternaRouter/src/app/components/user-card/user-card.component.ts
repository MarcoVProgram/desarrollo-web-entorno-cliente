import { Component, inject, Input } from '@angular/core';
import { Iuser } from '../../interfaces/iuser.interface';
import { UserServService } from '../../services/user-serv.service';
import { Router } from '@angular/router';

@Component({
  imports: [],
  selector: 'app-user-card',
  styleUrl: './user-card.component.css',
  templateUrl: './user-card.component.html',
})
export class UserCardComponent {
  @Input() miUser!: Iuser;
  private serv = inject(UserServService);
  private router = inject(Router);

  verDetallesUser(user: Iuser) {
    this.router.navigate(['user', user.id]);
  }

  actualizarUser(user: Iuser) {
    this.router.navigate(['updateuser', user.id]);
  }

  borrarUser(user: Iuser) {
    this.serv.borrarUser(user);
  }
}
