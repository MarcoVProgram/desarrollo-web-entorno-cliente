import { Component } from '@angular/core';
import { RouterLinkActive, RouterLink } from '@angular/router';

@Component({
  imports: [RouterLinkActive, RouterLink],
  selector: 'app-navegacion',
  styleUrl: './navegacion.component.css',
  templateUrl: './navegacion.component.html',
})
export class NavegacionComponent {}
