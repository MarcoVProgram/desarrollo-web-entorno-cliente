import { Component, inject } from '@angular/core';
import { UserServService } from '../../services/user-serv.service';
import { UserCardComponent } from '../../components/user-card/user-card.component';

@Component({
  imports: [UserCardComponent],
  selector: 'app-home',
  styleUrl: './home.page.css',
  templateUrl: './home.page.html',
})
export class HomePage {
  private servicio = inject(UserServService);
  listaUsuarios = this.servicio.users;

  refrescarWeb() {
    this.servicio.fetchContent();
  }
}
