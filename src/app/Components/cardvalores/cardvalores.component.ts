import { Component, input, computed } from '@angular/core';

export interface ValorItem {
  nombre: string;
  descripcion: string;
  imagen: string;
}
@Component({
  selector: 'app-cardvalores',
  standalone: true,
  imports: [],
  templateUrl: './cardvalores.component.html',
  styleUrl: './cardvalores.component.css'
})
export class CardvaloresComponent {

  titulo = input.required<string>();

  subtitulo = input<string>('LO QUE NOS REPRESENTA');

  valores = input.required<ValorItem[]>();

  tituloPartes = computed(() => {
    const partes = this.titulo().trim().split(' ');

    return {
      antes: partes.slice(0, -1).join(' '),
      destacada: partes[partes.length - 1] ?? ''
    };
  });

}