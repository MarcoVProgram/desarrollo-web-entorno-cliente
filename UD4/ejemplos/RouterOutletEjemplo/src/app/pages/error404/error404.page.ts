import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-error404',
  styleUrl: './error404.page.css',
  templateUrl: './error404.page.html',
})
export class Error404Page {
  //private location = inject(Location);

  goBack(): void {
    //this.location.back();
  }
}
