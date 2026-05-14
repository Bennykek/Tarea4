import { Component } from '@angular/core';
import { Featured } from './shared/featured/featured';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Featured],
  templateUrl: './app.html',
  styleUrls: ['./app.scss']
})
export class App {
  menuOpen = false;

  toggleMenu() {
    this.menuOpen = !this.menuOpen;
  }
}