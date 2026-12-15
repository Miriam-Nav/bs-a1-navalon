# BS-A1 — Web de un club deportivo (Club Deportivo Ribera)

Proyecto de la actividad **BS-A1** (*Desarrollo de interfaces con Bootstrap y Tailwind · React, Vue.js y Angular*). Se trata de la web informativa de un club deportivo local desarrollada con **Angular** y **Bootstrap 5**, con componentes standalone y diseño responsive.

## Instalación y ejecución

Requisitos previos: tener instalado Node.js (versión LTS), npm y Angular CLI (`npm install -g @angular/cli`).

```bash
# 1. Clonar el repositorio y entrar en la carpeta del proyecto
git clone https://github.com/Miriam-Nav/bs-a1-navalon.git
cd bs-a1-navalon

# 2. Instalar dependencias
npm install

# 3. Iniciar el servidor de desarrollo
ng serve
```

Para generar la versión de producción:

```bash
ng build
```

## Estructura de componentes

Todos los componentes son **standalone** generados con `ng generate component` y se integran en `src/app/app.ts` y `src/app/app.html`:

- **`navbar`** (`src/app/components/navbar`): barra de navegación fija con menú hamburguesa en móvil, enlaces a todas las secciones (`#inicio`, `#horarios`, `#monitores`, `#contacto`) y menú desplegable (`dropdown`) de **Actividades** generado con `@for`.
- **`hero`** (`src/app/components/hero`): cabecera destacada con imagen de fondo deportiva, degradado oscuro, título principal, frase de bienvenida y botón de llamada a la acción hacia `#actividades`.
- **`actividades`** (`src/app/components/actividades`): define el array de actividades del club y las renderiza con `@for` dentro de una rejilla responsive (`col-12 col-md-6 col-lg-4`), pasando cada objeto al componente hijo `actividad-card`.
- **`actividad-card`** (`src/app/components/actividad-card`): recibe cada actividad mediante `input.required<Actividad>()`, pinta una tarjeta `.card` de Bootstrap con imagen, título, descripción y precio, y utiliza `@if` para mostrar el badge `Destacada` solo en determinadas actividades.
- **`horarios`** (`src/app/components/horarios`): muestra la tabla de horarios semanales de lunes a sábado (`table-responsive`, `table table-striped table-hover align-middle`) generada con `@for`.
- **`monitores`** (`src/app/components/monitores`): presenta al equipo de monitores con foto circular (`rounded-circle`), nombre y especialidad en una rejilla responsive (`col-12 col-md-6 col-lg-3`) generada con `@for`.
- **`faq`** (`src/app/components/faq`): sección de preguntas frecuentes con el componente `accordion` de Bootstrap generado con `@for` e identificadores dinámicos por pregunta.
- **`footer`** (`src/app/components/footer`): pie de página (`#contacto`) con dirección, teléfono, correo electrónico, enlaces a redes sociales con Bootstrap Icons y `aria-label`, y el año actual calculado con `new Date().getFullYear()`.

## Ampliaciones implementadas

- **Acordeón de preguntas frecuentes (`faq`)**: componente `accordion` de Bootstrap para consultar dudas sobre matrícula, clases de prueba, descuentos e instalaciones.
- **Interpolación de datos con pipes**: uso de `UpperCasePipe` para los títulos de las actividades y `CurrencyPipe` (`currency: 'EUR' : 'symbol' : '1.2-2'`) para formatear las cuotas mensuales en euros dentro de `actividad-card`.

## Origen de recursos y referencias

- **Imágenes**: fotografías libres de derechos obtenidas de [Unsplash](https://unsplash.com).
- **Documentación oficial**: [Angular](https://angular.dev), [Bootstrap 5](https://getbootstrap.com/docs) y [Bootstrap Icons](https://icons.getbootstrap.com).
- **Apoyo de IA**: se ha utilizado asistencia de IA para resolver dudas de Angular y Bootstrap, estructurar los componentes y revisar la accesibilidad básica.
