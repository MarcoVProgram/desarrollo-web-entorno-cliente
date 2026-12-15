import { inject, Service, signal } from '@angular/core';
import { Iuser } from '../interfaces/iuser.interface';
import { Ipageresp } from '../interfaces/ipageresp.interface';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Service()
export class UserServService {
  private httpClient = inject(HttpClient);
  private baseUrl: string = "https://peticiones.online/api/users";

  getUsersPage(page?: number): Observable<Ipageresp> {
    return this.httpClient.get<Ipageresp>(this.baseUrl + "?page=" + page);
  }

  getUserPorId(id: number): Observable<Iuser> {
    return this.httpClient.get<Iuser>(this.baseUrl + "/" + id);
  }

  crearUser(add: Iuser): Observable<Iuser> {
    return this.httpClient.post<Iuser>(this.baseUrl, add);
  }

  actualizarUser(cambios: Iuser) {
    return this.httpClient.put<Iuser>(this.baseUrl + "/" + cambios.id, cambios);
  }

  borrarUser(borrar: Iuser): Observable<Iuser> {
    return this.httpClient.delete<Iuser>(this.baseUrl + "/" + borrar.id);
  }
}
