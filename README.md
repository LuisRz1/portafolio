# Portafolio — Luis Angulo Ruiz

Sitio estático de una sola página para presentar los sistemas que desarrollo en el
Proyecto Especial Chavimochic y los productos desplegados en Vercel.

**Publicado:** <https://luisrz1.github.io/portafolio/>

## Contenido

- **Geoportal SGDA** — visor SIG y calidad de agua (sistema interno).
- **CHAVIsystems** — intranet modular del PECH (sistema interno).
- **gestionTI2026** — inventario, ventas y producción agraria (sistema interno).
- **Chavimochic Marketplace** — tienda virtual de productos agrícolas (sistema interno).
- **Sistema de Facturación** — Laravel + worker de WhatsApp en Railway.
- **BattleGraph** — landing y MVP para el hackathon de Minedu.
- **Silk** — landing de reciclaje e impresión 3D.
- **Smarty IoT** — interfaz de control de dispositivos.
- **SeparadorPDF** — aplicación de escritorio para separar y foliar PDFs.
- **Recover** — control plane para PayPal AI Hackathon.
- **Órbita: La última luz** — documentación y diseño de un juego para NASA Space Apps.

## Desarrollo local

El sitio no tiene dependencias ni build. Sirve la carpeta con cualquier servidor estático:

```bash
python -m http.server 8099
```

Abre `http://localhost:8099/`.

## Despliegue en Vercel

```bash
vercel --prod
```

No requiere configuración adicional: `index.html` es la entrada y `vercel.json`
define caché para los recursos de `assets/`.

## Estructura

```
index.html
vercel.json
assets/
  app.js            Filtros, navegación móvil y animaciones de entrada
  styles.css        Diseño responsive y tipografías locales
  fonts/            Sora e Inter en WOFF2
  proyectos/        Portadas: capturas reales y composiciones SVG
```

Las portadas de los sistemas internos son composiciones ilustrativas y no contienen
datos institucionales. Las capturas de BattleGraph y Silk corresponden a sus sitios
públicos desplegados.

## Enlaces

- GitHub: <https://github.com/LuisRz1>
- BattleGraph: <https://battlegraf-landing-five.vercel.app>
- Silk: <https://silk-landing-two.vercel.app>
- Smarty IoT: <https://iot-web-proyect.vercel.app>
