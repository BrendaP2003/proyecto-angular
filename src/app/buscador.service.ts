import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class BuscadorService {

  // Guarda el texto de búsqueda
  terminoBusqueda = signal<string>('');

  // Actualiza el texto
  actualizarBusqueda(termino: string): void {
    this.terminoBusqueda.set(termino);
  }





}
