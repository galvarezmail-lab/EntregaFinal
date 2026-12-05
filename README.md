🍰 Divina Tentación - Pastelería Artesanal
Sitio eCommerce tipo Landing Page y tienda interactiva para Divina Tentación, una pastelería artesanal ubicada en La Plata, Buenos Aires, Argentina. 
El proyecto permite explorar el catálogo de productos, filtrarlos por categoría, alternar entre modo oscuro y modo claro, y gestionar pedidos mediante un carrito de compras lateral.


✨ Características Principales
•	Hero Section con Video de Fondo: Pantalla de inicio a pantalla completa con video ambiental en reproducción automática y llamada a la acción directa al catálogo.
•	Selector de Tema (Modo Nocturno / Modo Claro): Alternancia dinámica entre un tema oscuro elegante (por defecto) y un tema claro cálido utilizando variables CSS (:root y body.light-mode).
•	Catálogo con Filtrado Dinámico: 24 productos artesanales organizados y filtrables en tiempo real por categorías:
    -   Todos los productos
    -   Budines
    -   Tartas
    -   Tortas
•	Carrito de Compras Interactivo:
    -   Panel lateral desplegable (drawer) con superposición oscura.
    -   Notificaciones emergentes (toast) al agregar productos.
    -   Control de cantidades (+ / -), cálculo de subtotales y total formateado en pesos argentinos ($).
    -   Eliminación individual de ítems mediante icono de Font Awesome.
    -   Simulación de compra exitosa con generación de número de pedido aleatorio (#1000 - #3500).
•	Sección de Reseñas: Testimonios destacados de clientes.
•	Contacto y Ubicación: Información de contacto, mapa interactivo incrustado de Google Maps (Av. 53 Nº 320. La Plata), enlace externo a Maps y formulario de consulta.
•	Diseño Responsivo: Adaptable a celulares, tablets y pantallas de escritorio.


🛠️ Tecnologías Utilizadas
•	HTML5: Estructura semántica (header, main, section, aside, footer).
•	CSS3: Flexbox, CSS Grid, Custom Properties (variables CSS), transiciones suaves y Media Queries.
•	JavaScript (Vanilla ES6+): Manipulación del DOM, manejo de eventos, filtrado de elementos y lógica de estado del carrito de compras.
•	Font Awesome 6.5.1: Iconografía vectorial para controles, carrito, contacto y redes sociales.


📁 Estructura del Proyecto
divina-tentacion/
├── index.html          # Estructura principal de la página y catálogo
├── style.css           # Estilos, temas claro/oscuro y diseño responsivo
├── script.js           # Lógica de navegación, filtros, tema y carrito
├── README.md           # Documentación del proyecto
└── assets/
    ├── images/         # Fotografías de tortas, tartas y budines
    └── videos/         # Video de fondo de la sección inicio (pasteleria_video.mp4)


🚀 Instalación y Uso
No requiere instalación de dependencias ni servidores complejos:
1.	Clona o descarga este repositorio en tu equipo.
2.	Asegúrate de mantener la carpeta assets/ con las imágenes y el video en las rutas correspondientes.
3.	Abre el archivo index.html directamente en cualquier navegador web moderno (Chrome, Firefox, Edge, Safari) o utilizando una extensión como Live Server en VSCode.
