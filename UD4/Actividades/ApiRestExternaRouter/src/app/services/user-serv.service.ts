import { inject, Service, signal } from '@angular/core';
import { Iuser } from '../interfaces/iuser.interface';
import { Ipageresp } from '../interfaces/ipageresp.interface';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';

@Service()
export class UserServService {
  private httpClient = inject(HttpClient);
  private baseUrl: string = 'http://localhost:8080/api/users';
  cambios = signal<number>(0);

  getUsersPage(page?: number, texto?: string): Observable<Ipageresp> {
    let peticion = this.baseUrl;
    if (page != undefined) {
      peticion += '?page=' + (page - 1);
    }
    if (texto) {
      peticion += (page != undefined ? '&' : '?') + 'texto=' + texto;
    }
    // Se pueden aplicar todos los filtros de esta manera que se quiera dentro de la API REST
    return this.httpClient.get<Ipageresp>(peticion);
  }

  getUserPorId(id: number): Observable<Iuser> {
    return this.httpClient.get<Iuser>(this.baseUrl + '/' + id);
  }

  // Actualizar listas vagas => usar cambios y añadir: .pipe(tap(() => this.cambios.update((n) => n + 1)))

  crearUser(add: Iuser): Observable<Iuser> {
    return this.httpClient
      .post<Iuser>(this.baseUrl, add)
      .pipe(tap(() => this.cambios.update((n) => n + 1)));
  }

  actualizarUser(cambios: Iuser) {
    return this.httpClient
      .put<Iuser>(this.baseUrl + '/' + cambios.id, cambios)
      .pipe(tap(() => this.cambios.update((n) => n + 1)));
  }

  borrarUser(borrar: Iuser): Observable<Iuser> {
    return this.httpClient
      .delete<Iuser>(this.baseUrl + '/' + borrar.id)
      .pipe(tap(() => this.cambios.update((n) => n + 1)));
  }
}
