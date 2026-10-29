import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-switch',
  styleUrl: './switch.component.css',
  templateUrl: './switch.component.html',
})
export class SwitchComponent {
  roles: string[];
  role: string;

  constructor() {
    this.roles = ['admin', 'editor', 'suscriptor', 'user', 'guest'];
    this.role = this.roles[Math.floor(Math.random() * this.roles.length)];
  }
}
