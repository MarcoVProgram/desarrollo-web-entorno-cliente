import { Component, effect, inject, input } from '@angular/core';
import { Router } from '@angular/router';
import { UserServService } from '../../services/user-serv.service';
import { Iuser } from '../../interfaces/iuser.interface';
import { rxResource } from '@angular/core/rxjs-interop';
import { AlertService } from '../../services/alert.service';

@Component({
  imports: [],
  selector: 'app-user-details',
  styleUrl: './user-details.page.css',
  templateUrl: './user-details.page.html',
})
export class UserDetailsPage {
  private service = inject(UserServService);
  private router = inject(Router);
  private alertService = inject(AlertService);

  // Inputs
  protected id = input<number>();

  miUser = rxResource({
    params: () => this.id(),
    stream: ({ params: id }) => this.service.getUserPorId(id),
  });

  constructor() {
    // Efecto cargando
    effect(() => {
      if (this.miUser.isLoading()) {
        this.alertService.cargando();
      } else {
        this.alertService.cerrarCargando();
      }
    });
  }

  async eliminarUser(user: Iuser) {
    // Metodo 1 de borrar, await con confirmación
    const confirmar = await this.alertService.confirmarBorrado();
    if (!confirmar) {
      return;
    }
    this.service.borrarUser(user).subscribe({
      next: () => this.alertService.exito('Eliminado', 'El usuario se ha eliminado.'),
      error: (err) => this.alertService.error('No se ha podido eliminar el usuario.', err),
    });
    this.router.navigate(['home']);
  }

  actualizarUser(user: Iuser) {
    this.router.navigate(['updateuser', user.id]);
  }

  volverListado() {
    this.router.navigate(['home']);
  }
}
