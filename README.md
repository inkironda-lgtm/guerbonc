# GUERBON COMUNICACIÓN · sitio web

Sitio estático: HTML + CSS + JavaScript sin dependencias ni paso de compilación. No usa base de datos, backend, Node.js ni servicios externos (la tipografía Poppins está incluida en `assets/fonts`). Un solo servidor que sirva archivos alcanza.

## 1. Probarlo en tu computadora
Descomprimí la carpeta y abrí `index.html` con el navegador. Si preferís verlo como en un servidor: `python3 -m http.server 8000` dentro de la carpeta y entrá a http://localhost:8000.

## 2. Estructura
```
guerbon-web/
├─ index.html         estructura, SEO (title, description, Open Graph) y orden de carga
├─ .htaccess          HTTPS, compresión, caché y seguridad (Apache/LiteSpeed)
├─ robots.txt · sitemap.xml
├─ content/           TODOS los textos y datos (lo único que vas a editar)
│  ├─ site.js         títulos, menú, textos de sección, pie
│  ├─ slides.js       los 5 slides del inicio
│  ├─ team.js         las 7 personas
│  ├─ services.js     qué hacemos (servicios)
│  ├─ works.js        trabajos del carrusel 3D (cada línea es una tarjeta)
│  ├─ why.js          argumentos de "¿Para qué sirve contratar una agencia?"
│  └─ contact.js      WhatsApp, Instagram, email
├─ assets/
│  ├─ brand/          logos, favicon, og-image
│  ├─ slides/         fotos y videos de los slides
│  ├─ team/           fotos del equipo
│  ├─ images/         imágenes institucionales y de servicios (+ curvas de nivel)
│  ├─ works/          imágenes de trabajos (mosaico del slider y sección Trabajos)
│  ├─ video/ · icons/ · fonts/
├─ css/               tokens.css (colores y tipografía) · main.css (diseño)
└─ js/                main.js (arma la página) · slider.js · carousel.js (carrusel de trabajos) · icons.js
```

## 3. Reemplazar textos
Abrí el archivo de `content/` que corresponda con cualquier editor de texto y cambiá lo que dice `[AGREGAR ...]`. Los textos provisionales se ven con subrayado punteado en la web. Respetá las comillas y las comas.

## 4. Reemplazar imágenes y videos
1. Copiá el archivo a la carpeta que corresponda (por ejemplo `assets/team/ana-perez.jpg`). Usá nombres en minúsculas, sin espacios ni tildes.
2. Escribí esa ruta en el campo `photo` o `image` del archivo de `content/`. No hay que tocar ningún otro archivo.
Medidas orientativas: fondos de slide 1600×640 px (JPG o WebP, menos de 400 KB); mosaico de trabajos 18 imágenes cuadradas de 600×600 px; trabajos del carrusel 1200×1500 px (vertical 4:5); retratos cuadrados de 600×600 px; servicios 800×600 px. Videos de slide: MP4 (H.264) de menos de 8 MB y sin audio.
Las fotos actuales del mosaico y del equipo vienen del PDF de referencia y son de baja resolución (150 px y 107 px): conviene reemplazarlas por los originales.

## 5. Actualizar los 5 slides
Editá `content/slides.js`: cada slide tiene un `layout` (`text`: título y texto sobre imagen; `grid`: mosaico de trabajos; `team`: texto + retratos + especialidades), `image`, `focus` (qué parte de la foto queda a la vista), `video` y `button` (`null` si no lleva). Para cambiar la duración, `MS` en `js/slider.js` (en milisegundos).

## 6. Antes de publicar
- En `index.html` reemplazá `TU-DOMINIO` (canonical, og:url, og:image y JSON-LD), y completá title y descripciones.
- Hacé lo mismo en `robots.txt` y `sitemap.xml`.
- Cargá Instagram y email en `content/contact.js` cuando los tengas.
- Los logos son PNG de 530×154 px. Cuando consigas el SVG, reemplazá los archivos de `assets/brand/` (y rehacé `favicon.png` y `og-image.png`: el favicon actual es provisional, un recorte de la "g").

## 7. Subir a DonWeb
Funciona igual con cualquier camino, porque son solo archivos. Subí el **contenido** de la carpeta (no la carpeta contenedora) a la carpeta pública del dominio.
- **cPanel / Ferozo:** Administrador de archivos → carpeta del dominio (suele ser `public_html`) → Subir el `.zip` → Extraer. Verificá que `.htaccess` quedó (activá "Mostrar archivos ocultos").
- **Por SSH:** `rsync -avz --exclude README.md ./ usuario@IP:/ruta/del/dominio/`
- **CloudPanel (Nginx):** creá un sitio de tipo **Static**, subí los archivos a la carpeta raíz del sitio. El `.htaccess` no se usa: los encabezados de seguridad se agregan en *Vhost*, dentro de `server {}`, con líneas `add_header` (por ejemplo `add_header X-Content-Type-Options "nosniff" always;`). La redirección a HTTPS la resuelve el certificado del propio CloudPanel.
No asumas que cPanel y CloudPanel están instalados a la vez: usá el que tenga tu servidor.

## 8. Dominio y SSL
1. Dominio: apuntalo al servidor con un registro A hacia la IP dedicada (o con los nameservers que indique DonWeb si el dominio se administra ahí). Si usás Cloudflare, el registro va en Cloudflare con el proxy activado.
2. SSL: activá el certificado gratuito (Let's Encrypt/AutoSSL) desde el panel. Los nombres de menú varían según el panel.
3. Recién con el SSL activo, probá `https://tu-dominio` y confirmá que `http://` redirige. En Cloudflare, usá el modo de cifrado "Full" para evitar bucles.

## 9. Requisitos del servidor
Apache u OpenLiteSpeed (o Nginx) sirviendo archivos estáticos, HTTPS, y para el `.htaccess` los módulos rewrite, deflate, expires y headers (cPanel los trae). Sin PHP, sin base de datos, sin Node.js. El sitio completo pesa menos de 200 KB sin imágenes propias.

## Notas
- Los textos se arman con JavaScript: Google los indexa, pero sin JS solo se ve un aviso con los enlaces de WhatsApp.
- Se respeta "reducir movimiento" del sistema: sin avance automático, sin desplazamiento de curvas y sin animaciones.
