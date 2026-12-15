import { Component } from '@angular/core';
import { Actividad, ActividadCard } from '../actividad-card/actividad-card';

@Component({
  imports: [ActividadCard],
  selector: 'app-actividades',
  styleUrl: './actividades.css',
  templateUrl: './actividades.html',
})
export class Actividades {
  // Listado de actividades disponibles en el club
  actividades: Actividad[] = [
    {
      id: 1,
      nombre: 'Fútbol',
      descripcion: 'Entrenamientos en equipo y partidos amistosos en campo de césped artificial.',
      precio: 35,
      imagen: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=600&q=80',
      destacada: true,
    },
    {
      id: 2,
      nombre: 'Pádel',
      descripcion: 'Clases por niveles en pistas de cristal cubiertas con grupos reducidos.',
      precio: 42,
      imagen: 'https://images.unsplash.com/photo-1554068865-24cecd4e34b8?auto=format&fit=crop&w=600&q=80',
      destacada: true,
    },
    {
      id: 3,
      nombre: 'Natación',
      descripcion: 'Sesiones de perfeccionamiento y natación libre en piscina climatizada.',
      precio: 38,
      imagen: 'https://images.unsplash.com/photo-1530549387789-4c1017266635?auto=format&fit=crop&w=600&q=80',
      destacada: false,
    },
    {
      id: 4,
      nombre: 'Yoga',
      descripcion: 'Clases enfocadas en flexibilidad, postura y respiración para todos los niveles.',
      precio: 30,
      imagen: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=600&q=80',
      destacada: false,
    },
    {
      id: 5,
      nombre: 'Baloncesto',
      descripcion: 'Entrenamientos de técnica individual, táctica y liga local de fin de semana.',
      precio: 34,
      imagen: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=600&q=80',
      destacada: false,
    },
    {
      id: 6,
      nombre: 'Entrenamiento funcional',
      descripcion: 'Circuitos de fuerza y resistencia adaptados a cada persona.',
      precio: 40,
      imagen: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=600&q=80',
      destacada: true,
    },
  ];
}
