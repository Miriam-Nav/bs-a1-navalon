import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-monitores',
  styleUrl: './monitores.css',
  templateUrl: './monitores.html',
})
export class Monitores {
  // Monitores del club
  monitores = [
    {
      id: 1,
      nombre: 'Carlos Serrano',
      especialidad: 'Fútbol y Baloncesto',
      foto: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80',
    },
    {
      id: 2,
      nombre: 'Laura Martínez',
      especialidad: 'Pádel',
      foto: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80',
    },
    {
      id: 3,
      nombre: 'David Navarro',
      especialidad: 'Natación y Funcional',
      foto: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
    },
    {
      id: 4,
      nombre: 'Elena Ruiz',
      especialidad: 'Yoga',
      foto: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80',
    },
  ];
}
