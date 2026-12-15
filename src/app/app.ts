import { Component } from '@angular/core';
import { Navbar } from './components/navbar/navbar';
import { Hero } from './components/hero/hero';
import { Actividades } from './components/actividades/actividades';
import { Horarios } from './components/horarios/horarios';
import { Monitores } from './components/monitores/monitores';
import { Faq } from './components/faq/faq';
import { Footer } from './components/footer/footer';

@Component({
  imports: [Navbar, Hero, Actividades, Horarios, Monitores, Faq, Footer],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {}
