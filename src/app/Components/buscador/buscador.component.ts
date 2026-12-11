import { Component } from '@angular/core';
import { BuscadorService } from '../../buscador.service';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-buscador',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './buscador.component.html',
  styleUrl: './buscador.component.css'
})
export class BuscadorComponent {


  constructor(
    public buscadorService: BuscadorService,
    private router: Router
  ){}

  buscar(): void {

  const termino = this.buscadorService.terminoBusqueda().trim();

  if (!termino) {
    return;
  }

  this.router.navigate(['/menu']);

}
}
