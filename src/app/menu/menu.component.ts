
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { Platillo } from '../platillo';
import { PlatilloService } from '../platillo.service';
import { CardplatilloComponent } from '../Components/cardplatillo/cardplatillo.component';
import { BuscadorService } from '../buscador.service';



@Component({
  selector: 'app-menu',
  standalone: true,
  imports: [
    FormsModule,
    CardplatilloComponent
  ],
  templateUrl: './menu.component.html',
  styleUrl: './menu.component.css'
})
export class MenuComponent {

  // Lista completa de platillos
  platillos: Platillo[] = [];

  // Filtro seleccionado inicialmente
  categoriaSeleccionada = 'All';

 

  constructor(
    private platilloService: PlatilloService,
    public buscadorService: BuscadorService
  ) {
    this.platillos = this.platilloService.getPlatillos();
  }

  // Cambiar el filtro seleccionado
  seleccionarCategoria(categoria: string): void {
    this.categoriaSeleccionada = categoria;
  }

  // Obtener los platillos filtrados
  get platillosFiltrados(): Platillo[] {

    return this.platillos.filter(platillo => {

      const coincideCategoria =
        this.categoriaSeleccionada === 'All' ||
        platillo.tipo === this.categoriaSeleccionada;

      const busqueda = this.buscadorService.terminoBusqueda().trim().toLowerCase();

      const coincideBusqueda =
        platillo.nombre.toLowerCase().includes(busqueda) ||
        platillo.descripcion.toLowerCase().includes(busqueda);

      return coincideCategoria && coincideBusqueda;

    });

  }

}
