# Cuaderno de proyectos — Luis Gustavo Angulo Ruiz

Portafolio personal con estética de cuaderno de campo: papel rayado, anotaciones a lápiz,
fotos pegadas con cinta y capturas reales de los sistemas.

**Publicado:** <https://luisrz1.github.io/portafolio/>

## Contenido

- **Agentes de IA** — asistentes RAG, Text-to-SQL, automatizaciones con LLM y flujos con herramientas, mencionados en el perfil y en el stack.

- **Geoportal SGDA** — visor SIG y calidad de agua del PECH, con 6 capturas reales:
  mapas, catastro, campañas, reporte de calidad y asistente de IA.
- **CHAVIsystems** — intranet modular de laboratorio, catastro, inventario y servicios,
  con capturas reales y datos personales difuminados.
- **BattleGraph**, **Silk**, **Smarty IoT** y **Órbita** — productos desplegados en Vercel.
- **Sistema de Facturación**, **gestionTI2026**, **Marketplace**, **SeparadorPDF** y **Recover** —
  productos internos, de escritorio y de hackathon.

## Datos de contacto

- Teléfono: +51 925 923 740
- Correo: luisanguloruiz23@gmail.com
- LinkedIn: <https://www.linkedin.com/in/luis-gustavo-angulo-ruiz-755829306/>
- GitHub: <https://github.com/LuisRz1>

## Desarrollo local

Sin dependencias ni build. Sirve la carpeta con cualquier servidor estático:

```bash
python -m http.server 8099
```

Abre `http://localhost:8099/`.

## Publicación

El sitio se publica automáticamente con GitHub Pages desde la rama `main`.
Cada `git push` actualiza <https://luisrz1.github.io/portafolio/>.

También incluye `vercel.json` para desplegarlo en Vercel si se necesita:

```bash
vercel --prod
```

## Estructura

```
index.html
assets/
  app.js              Filtros, menú móvil y animaciones de entrada
  styles.css          Papel, tipografías manuscritas y diseño responsive
  perfil.jpg          Foto de perfil
  sistemas/           Capturas reales de Geoportal, CHAVIsystems y Órbita
  proyectos/          Capturas de productos, BattleGraph, Silk y portadas ilustrativas
  fonts/              Caveat, Patrick Hand y Courier Prime
  og-image.png        Imagen para compartir en redes
```

Las capturas de sistemas internos se incluyen como muestra de trabajo. Los nombres y
datos personales de terceros fueron difuminados. Las portadas de proyectos sin acceso
son ilustraciones, no capturas de pantalla. Al hacer clic en una captura se abre una
galería con navegación por teclado, botones y miniaturas. En móvil, las galerías
múltiples se recorren con un deslizamiento horizontal.
