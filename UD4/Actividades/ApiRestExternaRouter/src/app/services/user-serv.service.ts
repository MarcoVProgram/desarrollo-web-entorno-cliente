import { inject, Service, signal } from '@angular/core';
import { Iuser } from '../interfaces/iuser.interface';
import { Ipageresp } from '../interfaces/ipageresp.interface';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Service()
export class UserServService {
  private httpClient = inject(HttpClient);
  private baseUrl: string = "https://peticiones.online/api/users";

  constructor() {
  }

  getUsersPage(page?: number): Observable<Ipageresp> {
    return this.httpClient.get<Ipageresp>(this.baseUrl + "?page=" + page);
  }

  getUserById(id: number): Observable<Iuser> {
    return this.httpClient.get<Iuser>(this.baseUrl + "/" + id);
  }

  anadirUser(add: Iuser): boolean {
    return false;
  }

  borrarUser(borrar: Iuser): boolean {
    return false;
  }
}
