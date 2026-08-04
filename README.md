# Boned Travel — Landing page (demo/pitch)

Landing page de una sola página para **Boned Travel**, agencia de envíos de paquetes y venta
de pasajes aéreos a Cuba. Este sitio es una **v1 de demo** para una propuesta comercial freelance
— sin backend, sin base de datos, 100% HTML, CSS y JavaScript planos (sin frameworks ni build
tools), pensado para desplegarse en minutos y para poder evolucionar si el cliente lo contrata.

## Estructura del proyecto

```
boned-travel/
├── index.html              # única página, secciones delimitadas con comentarios HTML
├── css/
│   └── styles.css          # estilos (variables de marca, componentes, responsive)
├── js/
│   ├── main.js              # arranca los demás módulos al cargar la página
│   ├── nav.js                # menú móvil
│   ├── faq-accordion.js      # acordeón de preguntas frecuentes
│   └── whatsapp-widget.js    # botón flotante de WhatsApp
├── assets/
│   ├── images/
│   │   ├── logo/              # logo (placeholder hasta recibir el archivo real del cliente)
│   │   ├── hero/               # imagen del hero (placeholder)
│   │   ├── icons/               # espacio para iconos adicionales
│   │   └── testimonials/        # fotos de testimonios reales (a futuro)
│   └── favicon/
└── README.md
```

No hay `package.json` ni proceso de build: al no usar ningún framework, el sitio funciona
abriendo `index.html` directamente o subiendo la carpeta tal cual a cualquier hosting estático.

## Cómo correr el proyecto localmente

**Opción 1 — abrir el archivo directamente**
Doble clic en `index.html` (o clic derecho → abrir con tu navegador). Funciona porque todo es
HTML/CSS/JS con rutas relativas, sin dependencias externas.

**Opción 2 — servidor local (recomendado para ver bien el comportamiento responsive/rutas)**

```bash
npx serve .
```

o, si usas la extensión "Live Server" de VS Code, clic derecho sobre `index.html` → "Open with
Live Server".

## Cómo desplegar

### Vercel / Netlify (para mandar un link de demo)

No requiere build command ni output directory especiales — es un sitio estático puro:

1. Sube la carpeta a un repositorio de GitHub (o arrastra la carpeta directamente en el dashboard
   de Netlify).
2. En Vercel: "Add New Project" → importar el repo → Framework Preset: **Other** → Build Command:
   vacío → Output Directory: `.` (raíz).
3. En Netlify: "Add new site" → "Deploy manually" (arrastrar carpeta) o conectar el repo con
   Build command vacío y Publish directory `.`.

### Hostinger (u otro hosting compartido)

1. Comprime la carpeta del proyecto (o solo su contenido) en un `.zip`.
2. Entra al Administrador de Archivos de Hostinger (o cliente FTP) y sube el contenido dentro de
   `public_html/`.
3. Asegúrate de que `index.html` quede en la raíz de `public_html/` (o de la subcarpeta del
   dominio/subdominio que uses).

No se necesita Node ni ningún proceso de compilación en el servidor.

## Paleta de color

Basada en la identidad actual del logo (círculo negro + "BT" dorado), elevada para verse como
diseño profesional en vez de plantilla genérica:

| Variable CSS | Color | Uso |
|---|---|---|
| `--bt-black` | `#14110F` | Negro cálido — fondos oscuros, texto principal |
| `--bt-gold` | `#B8933E` | Dorado principal — botones, acentos |
| `--bt-gold-light` | `#E4C874` | Dorado claro — hover, detalles |
| `--bt-cream` | `#FAF6EE` | Crema — fondo general (en vez de blanco puro) |
| `--bt-stone` | `#6B6560` | Gris cálido — texto secundario |
| `--bt-turquoise` | `#1C7C79` | **Propuesta**, uso muy moderado — guiño sutil al Caribe/bandera cubana (un punto en el hero, nada más). Fácil de quitar si no convence: buscar `--bt-turquoise` en `css/styles.css`. |

Todas las variables están declaradas en `:root` al inicio de `css/styles.css`.

## Secciones con contenido de ejemplo (a reemplazar)

Buscar `PLACEHOLDER` en `index.html` para ubicarlas rápido:

- **Tarifas** — precios de referencia, falta la lista real de tarifas del cliente.
- **Testimonios** — reseñas de ejemplo, falta reemplazar con testimonios reales.
- **FAQ** — algunas respuestas (métodos de pago, artículos permitidos) están genéricas.

## Ganchos para Fase 2 (automatización)

Buscar `FASE 2` en `index.html` y `js/whatsapp-widget.js`:

- Cotizador automático de envío (peso + destino → tarifa instantánea).
- Rastreo de paquete (número de guía → estado del envío).
- Registro de clics en los CTA de WhatsApp para medir conversión real (analítica).

Estas no están implementadas — el diseño y la estructura ya las contemplan para no tener que
rehacer la página cuando se construyan.
