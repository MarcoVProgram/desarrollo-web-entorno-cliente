import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FormularioComponent } from './components/formulario/formulario.component';
import { WorkerListComponents } from './components/worker-list/worker-list.components';

@Component({
  imports: [FormularioComponent, WorkerListComponents],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('FormulariosAngular');
}
