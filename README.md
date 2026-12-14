<div align="center">

# Criado Barber Studio

**Web comercial oficial de la barbería de Adrián Criado en Laguna de Duero, Valladolid.**

![HTML5](https://img.shields.io/badge/HTML5-111214?style=for-the-badge&logo=html5&logoColor=c2a676)
![CSS3](https://img.shields.io/badge/CSS3-111214?style=for-the-badge&logo=css3&logoColor=c2a676)
![JavaScript](https://img.shields.io/badge/JavaScript-111214?style=for-the-badge&logo=javascript&logoColor=c2a676)
![Responsive](https://img.shields.io/badge/Diseño_Responsive-c2a676?style=for-the-badge&labelColor=111214)

<br>

<img src="docs/screenshots/desktop-hero.jpg" alt="Portada de Criado Barber Studio en escritorio" width="100%">

</div>

---

## Sobre el proyecto

**Criado Barber Studio** es una página web estática diseñada a medida para funcionar como escaparate digital de la barbería. Combina una estética sobria y editorial —alternando tonos pizarra oscuro, piedra caliza y acentos en latón— con una navegación directa pensada para que cualquier visitante consulte tarifas, horarios o reserve cita en segundos.

## Qué incluye

- **Portada y presentación del estudio:** enfoque visual cuidado con acceso inmediato a la reserva de cita, dirección y horario.
- **Carta de servicios y tarifas:** organizada por categorías (*Cabello*, *Barba* y *Combinados y promociones*) con precios claros y legibles.
- **Galería de trabajos reales:** muestra fotográfica del estudio con visor ampliado (*lightbox*) navegable con ratón o teclado y enlace directo a Instagram.
- **Ubicación, horarios y reservas:** acceso rápido a [Booksy](https://booksy.com/es-es/145037_criado-barber_barberia_47263_laguna-de-duero), llamada telefónica directa y ruta en Google Maps.
- **Adaptación completa a móvil:** menú desplegable táctil, jerarquía cuidada y botones siempre accesibles en pantallas pequeñas.
- **Textos legales y SEO local:** incluye Aviso Legal, Política de Privacidad, Política de Cookies, `robots.txt` y datos estructurados de negocio local.

---

## Vistas de la web

### Escritorio

<table>
  <tr>
    <td width="50%" align="center">
      <img src="docs/screenshots/desktop-servicios.jpg" alt="Sección de servicios y tarifas en escritorio" width="100%"><br>
      <sub><b>Carta de servicios y tarifas</b></sub>
    </td>
    <td width="50%" align="center">
      <img src="docs/screenshots/desktop-trabajos.jpg" alt="Galería de trabajos reales en escritorio" width="100%"><br>
      <sub><b>Galería de trabajos reales</b></sub>
    </td>
  </tr>
</table>

### Móvil

<div align="center">
  <table>
    <tr>
      <td align="center">
        <img src="docs/screenshots/mobile-home.jpg" alt="Vista móvil de la portada" width="260"><br>
        <sub><b>Portada móvil</b></sub>
      </td>
      <td align="center">
        <img src="docs/screenshots/mobile-servicios.jpg" alt="Vista móvil de servicios y tarifas" width="260"><br>
        <sub><b>Servicios en móvil</b></sub>
      </td>
    </tr>
  </table>
</div>

---

## Diseño y enfoque técnico

El sitio está construido con **HTML, CSS y JavaScript puro**, sin frameworks ni librerías externas, lo que garantiza una carga rápida y un mantenimiento sencillo.

- **Paleta de color:** pizarra profunda (`#111214`), piedra caliza (`#ddd6cb`), marfil (`#eae4da`) y latón (`#c2a676`).
- **Tipografía:** *Cormorant Garamond* para titulares y *Plus Jakarta Sans* para lectura e interfaz.
- **Detalles de experiencia:** animaciones suaves al hacer scroll (respetando la preferencia de movimiento reducido del sistema), navegación accesible por teclado y carga diferida de imágenes.

## Estructura del proyecto

```text
CriadoBarber/
├── index.html                 # Página principal
├── aviso-legal.html           # Aviso legal
├── politica-privacidad.html   # Política de privacidad
├── politica-cookies.html      # Política de cookies
├── robots.txt                 # Reglas de rastreo para buscadores
├── css/
│   ├── tokens.css             # Colores, tipografías y variables de diseño
│   └── styles.css             # Estilos y adaptación responsive
├── js/
│   └── main.js                # Menú móvil, lightbox de galería y animaciones
├── assets/images/             # Logotipo oficial y fotografías reales del estudio
└── docs/screenshots/          # Capturas utilizadas en este README
```

## Cómo verla en local

No necesita instalación ni compilación:

1. Clona o descarga el repositorio.
2. Abre `index.html` directamente en tu navegador (o usa una extensión como *Live Server* en VS Code para previsualizar cambios al instante).

---

<div align="center">
  <sub>
    <strong>Criado Barber Studio</strong> · Avenida del Estadio, 17 · 47140 Laguna de Duero, Valladolid<br>
    <a href="https://booksy.com/es-es/145037_criado-barber_barberia_47263_laguna-de-duero">Reservar cita en Booksy</a> ·
    <a href="https://www.instagram.com/criadobarber/">Instagram @criadobarber</a>
  </sub>
</div>
