import { inject, Service, signal } from '@angular/core';
import { Iuser } from '../interfaces/iuser.interface';
import { Ipageresp } from '../interfaces/ipageresp.interface';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Service()
export class UserServService {
  private listUsers = signal<Iuser[]>([]);
  readonly users = this.listUsers.asReadonly();
  private userPage: Ipageresp | undefined;
  private id: number;

  // TODO migracion a httpClient
  private httpClient = inject(HttpClient);
  private baseUrl: string = "https://peticiones.online/api/users";

  constructor() {
    this.userPage = undefined;
    this.id = 0;
    this.fetchContent();
  }

  fetchContent(): void {
    const url = 'https://peticiones.online/api/users';
    fetch(url)
      .then((response) => response.json())
      .then((data) => {
        this.userPage = data;
        if (this.userPage != undefined) {
          this.listUsers.set(this.userPage.results);
          this.listUsers().forEach(element => {
            if (element.id > this.id) {
              this.id = element.id;
            }
          });
        }
      });
  }

  getAllSeries(): Observable<Iuser[]> {
    return this.httpClient.get<Iuser[]>(this.baseUrl);
  }

  getUserById(id: number): Iuser | undefined {
    return this.listUsers().find(u => u.id = id);
  }

  anadirUser(add: Iuser): void {
    const index = this.listUsers().findIndex((user) => user._id === add._id);
    if (index == -1) {
      add._id = crypto.randomUUID();
      add.id = ++this.id;
      this.listUsers.update((arr) => [...arr, add]);
    }
  }

  borrarUser(borrar: Iuser): void {
    this.listUsers.update((arr) => arr.filter(s => s.id !== borrar.id));
  }
}
