import { Component, inject, Input } from '@angular/core';
import { Iuser } from '../../interfaces/iuser.interface';
import { UserServService } from '../../services/user-serv.service';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';
import { AlertService } from '../../services/alert.service';

@Component({
  imports: [],
  selector: 'app-user-card',
  styleUrl: './user-card.component.css',
  templateUrl: './user-card.component.html',
})
export class UserCardComponent {
  @Input() miUser!: Iuser;
  private serv = inject(UserServService);
  private alertService = inject(AlertService);
  private router = inject(Router);

  verDetallesUser(user: Iuser) {
    this.router.navigate(['user', user.id]);
  }

  actualizarUser(user: Iuser) {
    this.router.navigate(['updateuser', user.id]);
  }

  borrarUser(user: Iuser) {
    // Metodo 2 de borrar, promesa con confirmación
    this.alertService.confirmarBorrado().then((confirmar) => {
      if (!confirmar) {
        return;
      }
      this.serv.borrarUser(user).subscribe({
        next: () => this.alertService.exito('Eliminado', 'El usuario se ha eliminado.'),
        error: (err) => this.alertService.error('No se ha podido eliminar el usuario.', err),
      });
    });
  }
}
