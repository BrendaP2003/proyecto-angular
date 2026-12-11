import { Component, input } from '@angular/core';

@Component({
  selector: 'app-contact-form',
  standalone: true,
  imports: [],
  templateUrl: './contact-form.component.html',
  styleUrl: './contact-form.component.css'
})
export class ContactFormComponent {

  titulo = input.required<string>();
subtitulo = input.required<string>();

nombreLabel = input.required<string>();
nombrePlaceholder = input.required<string>();

emailLabel = input.required<string>();
emailPlaceholder = input.required<string>();

telefonoLabel = input.required<string>();
telefonoPlaceholder = input.required<string>();

mensajeLabel = input.required<string>();
mensajePlaceholder = input.required<string>();

privacidadTexto = input.required<string>();
botonTexto = input.required<string>();
}
