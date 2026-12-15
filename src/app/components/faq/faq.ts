import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-faq',
  styleUrl: './faq.css',
  templateUrl: './faq.html',
})
export class Faq {
  // Preguntas frecuentes
  preguntas = [
    {
      id: 1,
      pregunta: '¿Hay que pagar matrícula al apuntarse?',
      respuesta:
        'La matrícula cuesta 15 € una sola vez al darte de alta. Incluye el carné de socio y el acceso a los vestuarios.',
    },
    {
      id: 2,
      pregunta: '¿Puedo probar una clase antes de inscribirme?',
      respuesta:
        'Sí, ofrecemos una primera sesión de prueba gratuita en cualquier actividad reservando por teléfono o correo.',
    },
    {
      id: 3,
      pregunta: '¿Se puede combinar más de una actividad al mes?',
      respuesta:
        'Sí, si te apuntas a dos o más actividades aplicamos un 15 % de descuento sobre la cuota mensual total.',
    },
    {
      id: 4,
      pregunta: '¿Qué instalaciones tiene el club?',
      respuesta:
        'Disponemos de campo de fútbol de césped artificial, cuatro pistas de pádel cubiertas, piscina climatizada, pista polideportiva y sala de yoga.',
    },
  ];
}
