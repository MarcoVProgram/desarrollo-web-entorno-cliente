import { Component, effect, inject, signal } from '@angular/core';
import { UserServService } from '../../services/user-serv.service';
import { UserCardComponent } from '../../components/user-card/user-card.component';
import { rxResource } from '@angular/core/rxjs-interop';
import { AlertService } from '../../services/alert.service';

@Component({
  imports: [UserCardComponent],
  selector: 'app-home',
  styleUrl: './home.page.css',
  templateUrl: './home.page.html',
})
export class HomePage {
  private servicio = inject(UserServService);
  private alertService = inject(AlertService);

  paginaPedida = signal<number>(1); // Actualizar para moverse
  textoBusqueda = signal<string>('');

  pagina = rxResource({
    params: () => ({
      page: this.paginaPedida(),
      texto: this.textoBusqueda(),
      cambios: this.servicio.cambios(),
    }), // Actualizar para moverse
    stream: ({ params }) => this.servicio.getUsersPage(params.page, params.texto),
  });

  constructor() {
    // Efecto cargando
    effect(() => {
      if (this.pagina.isLoading()) {
        this.alertService.cargando();
      } else {
        this.alertService.cerrarCargando();
      }
    });
  }

  movePage(page: number) {
    this.paginaPedida.set(page);
  }
  search(texto: string) {
    this.textoBusqueda.set(texto.trim());
  }
  resetSearch() {
    this.textoBusqueda.set('');
  }
}
