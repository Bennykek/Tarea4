import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-featured',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './featured.html',
  styleUrls: ['./featured.scss']
})
export class Featured {

  foods = [
    { image: 'comida.png' },
    { image: 'comida.png' },
    { image: 'comida.png' },
    { image: 'comida.png' }
  ];
}