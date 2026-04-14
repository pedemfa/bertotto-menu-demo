# Bertotto Boglione - Menú Demo

Replicación del menú de navegación del sitio web de [Bertotto Boglione](https://bertotto-boglione.com/producto/tanque-35000-l/), especialistas en soluciones industriales de almacenamiento.

## 🎨 Vista Previa

El menú replica la experiencia de navegación del sitio original, incluyendo:

- **Mega Menu desplegable** con 3 categorías principales (Plástico, Acero, Accesorios)
- **Submenús por industrias** (Oil & Gas, Minería, Agroindustria, Transporte, Estaciones de Servicio)
- **Animaciones suaves** y transiciones fluidas
- **Diseño responsive** adaptado a móviles, tablets y desktop
- **Zona de productos destacados** dentro del mega menú
- **Header sticky** con efecto al hacer scroll

## 🚀 Demo en Vivo

Accede a la demo aquí: [GitHub Pages Demo](https://pedemfa.github.io/bertotto-menu-demo)

## 📂 Estructura del Proyecto

```
bertotto-menu-demo/
├── index.html          # Página principal con el menú
├── css/
│   └── style.css       # Estilos completos del menú
├── js/
│   └── menu.js         # Interactividad y efectos
└── README.md           # Documentación
```

## 🔧 Cómo se creó este menú

### 1. Análisis del sitio original

El menu de Bertotto Boglione es un **Mega Menu** que aparece al hacer hover sobre "Productos". Contiene:

- **Tres columnas** con las categorías principales: Plástico, Acero y Accesorios
- **Cada categoría** tiene iconos, descripción y subcategorías desplegables
- **Sidebar** con productos destacados
- **Hover states** con transiciones suaves
- **Borde superior naranja** que indica la sección activa

### 2. Componentes técnicos necesarios

Para que el menú funcione fluidamente, necesitas:

| Componente | Propósito | Archivo |
|------------|-----------|---------|
| **CSS Grid/Flexbox** | Layout del mega menu responsivo | `style.css` |
| **CSS Transitions** | Animaciones suaves del menú | `style.css` |
| **CSS Variables** | Colores consistentes y theming | `:root` en CSS |
| **JavaScript (vanilla)** | Efectos de scroll y touch | `menu.js` |
| **Intersection Observer** | Animaciones al entrar en viewport | JS nativo |
| **Font Awesome** | Iconos de categorías y UI | CDN |
| **Google Fonts** | Tipografía Inter | CDN |

### 3. Técnicas clave para la fluidez

#### CSS para transiciones suaves:

```css
/* Retraso al cerrar para evitar parpadeos */
.mega-menu {
    opacity: 0;
    visibility: hidden;
    transform: translateY(-10px);
    transition: all 250ms ease;
}

.nav-item:hover .mega-menu {
    opacity: 1;
    visibility: visible;
    transform: translateY(0);
}
```

#### Header sticky con efecto:

```css
.main-header {
    position: sticky;
    top: 0;
    z-index: 1000;
    transition: all 250ms ease;
}

.main-header.scrolled {
    box-shadow: 0 4px 6px rgba(0,0,0,0.1);
    height: 70px;
}
```

#### JavaScript para scroll suave:

```javascript
// RequestAnimationFrame para rendimiento
function updateHeader() {
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    }
    // ...
}

window.addEventListener('scroll', function() {
    requestAnimationFrame(updateHeader);
}, { passive: true });
```

### 4. Diseño responsive

El menú se adapta automáticamente:

- **Desktop (≥1200px)**: Mega menu completo con 3 columnas
- **Tablet (768px-1199px)**: Mega menu con 2 columnas, sin sidebar
- **Móvil (<768px)**: Menú hamburguesa con versión simplificada

## 🎯 Características implementadas

### ☑️ Menú Principal
- Logo con efecto hover
- Enlaces de navegación con dropdowns
- Switch de idioma (ES/EN)
- Iconos de acciones (búsqueda, usuario, carrito)

### ☑️ Mega Menu "Productos"
- 3 categorías con iconos e información
- Subcategorías desplegables
- Productos destacados en sidebar
- CTA (Call to Action) en el footer del menú

### ☑️ Submenú "Industrias"
- Dropdown simple con iconos
- Sectores: Oil & Gas, Minería, Agro, Transporte, Estaciones
- Transición suave desde el header

### ☑️ Efectos visuales
- Animaciones CSS con keyframes
- Hover states en todos los elementos interactivos
- Sombras y elevaciones en cards
- Indicadores visuales de navegación

### ☑️ Performance
- CSS optimizado con variables
- JavaScript sin dependencias externas (solo vanilla)
- Event listeners pasivos para scroll
- Animaciones con GPU acceleration

## 📱 Responsive breakpoints

```css
/* Desktop grande */
@media (max-width: 1400px) { ... }

/* Desktop */
@media (max-width: 1200px) { ... }

/* Tablet */
@media (max-width: 992px) { ... }

/* Móvil grande */
@media (max-width: 768px) { ... }

/* Móvil */
@media (max-width: 480px) { ... }
```

## 🛠️ Cómo usar este menú

### 1. Clonar el repositorio:

```bash
git clone https://github.com/pedemfa/bertotto-menu-demo.git
cd bertotto-menu-demo
```

### 2. Abrir en navegador:

```bash
# Método simple
open index.html

# O con un servidor local
python -m http.server 8000
# Visita http://localhost:8000
```

### 3. Integrar en tu proyecto:

1. Copia el CSS de `css/style.css`
2. Copia el JS de `js/menu.js`
3. Adapta el HTML del `index.html` a tu estructura

## 🎨 Paleta de colores

| Color | Código | Uso |
|-------|--------|-----|
| Azul primario | `#1a365d` | Header, links, botones |
| Azul secundario | `#2c5282` | Hover states, icons |
| Naranja acento | `#dd6b20` | CTA, borde activo, precios |
| Gris texto | `#4a5568` | Cuerpo de texto |
| Gris claro | `#f7fafc` | Fondos, cards |

## 📄 Licencia

Proyecto de demostración creado con fines educativos. Diseño basado en el sitio original de Bertotto Boglione.

---

## 🔗 Enlaces útiles

- [Sitio original Bertotto Boglione](https://bertotto-boglione.com/)
- [Documentación CSS Grid](https://developer.mozilla.org/es/docs/Web/CSS/CSS_Grid_Layout)
- [Guía de animaciones CSS](https://developer.mozilla.org/es/docs/Web/CSS/CSS_Animations/Using_CSS_animations)

## 👨‍💻 Autor

**pedemfa**

Repositorio: https://github.com/pedemfa/bertotto-menu-demo
