import { Component, input } from '@angular/core';

@Component({
  selector: 'app-horario',
  standalone: true,
  imports: [],
  templateUrl: './horario.component.html',
  styleUrl: './horario.component.css'
})
export class HorarioComponent {

  dias = input<string>();

  horario = input<string>();

  titulo= input<string>();
}
