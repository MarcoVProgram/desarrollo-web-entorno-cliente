import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { PiepaginaComponent } from './components/piepagina/piepagina.component';
import { NavegacionComponent } from './components/navegacion/navegacion.component';

@Component({
  imports: [RouterOutlet, PiepaginaComponent, NavegacionComponent],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('RouterOutletEjemplo');
}
