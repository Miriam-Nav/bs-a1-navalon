import { CurrencyPipe, UpperCasePipe } from '@angular/common';
import { Component, input } from '@angular/core';

// Define la forma de cada objeto actividad
export interface Actividad {
  id: number;
  nombre: string;
  descripcion: string;
  precio: number;
  imagen: string;
  destacada: boolean;
}

@Component({
  imports: [UpperCasePipe, CurrencyPipe],
  selector: 'app-actividad-card',
  styleUrl: './actividad-card.css',
  templateUrl: './actividad-card.html',
})
export class ActividadCard {
  // Recibe la actividad desde el componente padre Actividades
  actividad = input.required<Actividad>();
}
