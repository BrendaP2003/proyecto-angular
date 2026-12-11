import { Component, input } from '@angular/core';

@Component({
  selector: 'app-logo',
  standalone: true,
  imports: [],
  templateUrl: './logo.component.html',
  styleUrl: './logo.component.css'
})
export class LogoComponent {

   imagen = input<string>('/access/logov1.1.png');

  eslogan = input<string>('Sabor que te hace volver');

}
