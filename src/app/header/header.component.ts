import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { BuscadorComponent } from '../Components/buscador/buscador.component';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, BuscadorComponent],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent {

  menu = [
    {
      nombre: 'Home',
      
      ruta: '/'
    },
    {
      nombre: 'Menú',
     
      ruta: '/menu'
    },
    {
      nombre: 'Sobre Nosotros',
      
      ruta: '/sobrenosotros'
    },
    {
      nombre: 'Contactanos',
      
      ruta: '/contactanos'
    }
  ];

}