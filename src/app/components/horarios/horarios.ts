import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-horarios',
  styleUrl: './horarios.css',
  templateUrl: './horarios.html',
})
export class Horarios {
  // Franjas horarias de lunes a sábado
  franjas = [
    {
      hora: '09:00 - 10:30',
      lunes: 'Yoga',
      martes: 'Natación',
      miercoles: 'Yoga',
      jueves: 'Natación',
      viernes: 'Yoga',
      sabado: 'Pádel',
    },
    {
      hora: '11:00 - 12:30',
      lunes: 'Natación',
      martes: 'Pádel',
      miercoles: 'Natación',
      jueves: 'Pádel',
      viernes: 'Funcional',
      sabado: 'Fútbol',
    },
    {
      hora: '17:30 - 19:00',
      lunes: 'Fútbol',
      martes: 'Baloncesto',
      miercoles: 'Fútbol',
      jueves: 'Baloncesto',
      viernes: 'Fútbol',
      sabado: 'Baloncesto',
    },
    {
      hora: '19:30 - 21:00',
      lunes: 'Funcional',
      martes: 'Pádel',
      miercoles: 'Funcional',
      jueves: 'Pádel',
      viernes: 'Natación',
      sabado: 'Cerrado',
    },
  ];
}
