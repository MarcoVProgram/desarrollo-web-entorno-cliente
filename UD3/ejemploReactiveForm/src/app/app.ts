import { Component, signal } from '@angular/core';
import { ModeloReactiveForm } from './components/modelo-reactive-form/modelo-reactive-form';

@Component({
  imports: [ModeloReactiveForm],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('ejemploReactiveForm');
}
