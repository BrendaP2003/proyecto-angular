import { Component, input } from '@angular/core';

@Component({
  selector: 'app-fondoglobal',
  standalone: true,
  imports: [],
  templateUrl: './fondoglobal.component.html',
  styleUrl: './fondoglobal.component.css'
})
export class FondoglobalComponent {

  imagen = input<string>('/access/fondo.png');


}
