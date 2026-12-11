import { Component, input, computed } from '@angular/core';

@Component({
  selector: 'app-cardinfhistoria',
  standalone: true,
  templateUrl: './cardinfhistoria.component.html',
  styleUrl: './cardinfhistoria.component.css'
})
export class CardinfhistoriaComponent {

  titulo = input.required<string>();
  imagen = input.required<string>();
  texto = input.required<string>();

  palabraClave = input<string>('');

  tituloPartes = computed(() => {
    const titulo = this.titulo();
    const palabra = this.palabraClave();

    const posicion = titulo.indexOf(palabra);

    if (!palabra || posicion === -1) {
      return {
        antes: titulo,
        destacada: '',
        despues: ''
      };
    }

    return {
      antes: titulo.substring(0, posicion),
      destacada: palabra,
      despues: titulo.substring(posicion + palabra.length)
    };
  });
}