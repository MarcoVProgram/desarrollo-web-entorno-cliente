import { Component, signal } from '@angular/core';
import { ComponenteHijo2Component } from './components/componente-hijo2/componente-hijo2.component';
import { ComponenteHijoComponent } from './components/componente-hijo/componente-hijo.component';
import { ComponenteHijo3 } from './components/componente-hijo3/componente-hijo3';

@Component({
  imports: [ComponenteHijo2Component, ComponenteHijoComponent, ComponenteHijo3],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('PrimeraAppAngular');
}
