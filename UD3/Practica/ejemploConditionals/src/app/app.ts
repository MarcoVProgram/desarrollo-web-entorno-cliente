import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { IfComponent } from './components/if/if.component';
import { SwitchComponent } from './components/switch/switch.component';
import { ForComponent } from './components/for/for.component';

@Component({
  imports: [IfComponent, SwitchComponent, ForComponent],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('ejemploConditionals');
  ejemploActivo : string;

  constructor() {
    this.ejemploActivo = "for";
  }
}
