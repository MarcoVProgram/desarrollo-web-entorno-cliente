import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AficionComponent } from './components/aficion/aficion.component';

@Component({
  imports: [RouterOutlet, AficionComponent],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('ejemplo2waydatabinding');
}
