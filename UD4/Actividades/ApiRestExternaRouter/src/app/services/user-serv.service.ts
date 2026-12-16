import { inject, Service, signal } from '@angular/core';
import { Iuser } from '../interfaces/iuser.interface';
import { Ipageresp } from '../interfaces/ipageresp.interface';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Service()
export class UserServService {
  private httpClient = inject(HttpClient);
  private baseUrl: string = "http://localhost:8080/api/users";

  getUsersPage(page?: number): Observable<Ipageresp> {
    let peticion = this.baseUrl;
    if (page != undefined) {
      peticion += "?page=" + (page-1);
    }
    return this.httpClient.get<Ipageresp>(peticion);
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
