import { Component, Input } from '@angular/core';
import { Persona } from '../../persona.model';
import { PersonasService } from '../../personas.service';

@Component({
  selector: 'app-persona',
  standalone: false,
  
  templateUrl: './persona.component.html',
  styleUrl: './persona.component.css'
})
export class PersonaComponent {
  @Input() persona: Persona;
  @Input() indice: number;

  constructor(private personService: PersonasService) {}

  emitirSaludo() {
    this.personService.saludar.emit(this.indice);
  }
}
