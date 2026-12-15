import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-navbar',
  styleUrl: './navbar.css',
  templateUrl: './navbar.html',
})
export class Navbar {
  // Define la lista de actividades para el menú desplegable
  actividades = ['Fútbol', 'Pádel', 'Natación', 'Yoga'];
}
