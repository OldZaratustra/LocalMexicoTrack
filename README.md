# Sistema para Negocios Locales — Aguascalientes, México 🇲🇽

**Software libre y abierto para empoderar a pequeños y medianos negocios locales en Aguascalientes, México.**

## ¿Qué es este proyecto?

Este es un sistema de gestión diseñado específicamente para negocios locales en Aguascalientes. El objetivo es ofrecer una herramienta accesible, moderna y gratuita que permita a comercios, tiendas y empresas locales administrar sus operaciones del día a día — pedidos, inventario, clientes y más — sin depender de software costoso o soluciones genéricas que no se adaptan a la realidad de los negocios en la región.

### Principios del proyecto

- **Open Source**: Código abierto para que cualquier negocio lo use, modifique y adapte a sus necesidades.
- **Enfocado en lo local**: Pensado para las necesidades reales de negocios en Aguascalientes y México.
- **Moderno y ligero**: Construido con Svelte + Vite para ofrecer una experiencia rápida y fluida.
- **Comunidad primero**: Contribuciones, ideas y feedback de la comunidad local son bienvenidos.

## 🤖 Construido con Claude (Anthropic)

Este proyecto se desarrolla activamente con la ayuda de **Claude**, el asistente de IA de Anthropic. Estamos aplicando al [**Claude for Open Source Program**](https://www.anthropic.com/claude-for-open-source) para obtener **Claude Max**, lo cual nos permitiría acelerar el desarrollo y ofrecer mejores funcionalidades más rápido a los negocios que dependen de esta herramienta.

> *"Open-source maintainers and contributors keep the ecosystem running. The Claude for Open Source Program is our way of saying thank you for all your hard work."* — Anthropic

Si este proyecto te es útil o crees en el impacto que puede tener en negocios locales, **dale una ⭐ al repositorio** — cada estrella nos acerca más a herramientas mejores para la comunidad.

## Tech Stack

- **Frontend**: [Svelte](https://svelte.dev/) + [Vite](https://vitejs.dev/)
- **Lenguaje**: JavaScript
- **Estilos**: CSS global + estilos por componente

## Estructura del Proyecto

```
my-svelte-app
├── public
│   └── index.html         # Archivo HTML principal
├── src
│   ├── main.js            # Punto de entrada de la aplicación
│   ├── App.svelte         # Componente principal de Svelte
│   ├── components/        # Componentes reutilizables
│   │   └── Header.svelte
│   ├── routes/            # Componentes de rutas/páginas
│   │   └── Home.svelte
│   ├── lib/
│   │   ├── stores/        # Stores de Svelte (estado global)
│   │   │   └── index.js
│   │   └── utils/         # Funciones utilitarias
│   │       └── index.js
│   └── styles/
│       └── global.css     # Estilos globales
├── package.json
├── vite.config.js
├── svelte.config.js
├── jsconfig.json
└── README.md
```

## Instalación

1. **Clonar el repositorio:**
   ```bash
   git clone https://github.com/tu-usuario/sistema-negocios-ags.git
   cd my-svelte-app
   ```

2. **Instalar dependencias:**
   ```bash
   npm install
   ```

3. **Iniciar el servidor de desarrollo:**
   ```bash
   npm run dev
   ```

4. **Abrir en el navegador:**
   ```
   http://localhost:3000
   ```

## ¿Cómo contribuir?

¡Todas las contribuciones son bienvenidas! Ya sea que quieras:

- 🐛 Reportar un bug
- 💡 Sugerir una funcionalidad
- 🔧 Enviar un pull request
- 📖 Mejorar la documentación

Abre un [issue](../../issues) o envía un PR directamente.

## Roadmap

- [ ] Sistema de pedidos (órdenes nuevas, historial, estados)
- [ ] Gestión de inventario
- [ ] Catálogo de productos
- [ ] Gestión de clientes
- [ ] Reportes y estadísticas básicas
- [ ] Soporte multi-negocio
- [ ] PWA (Progressive Web App) para uso móvil

## Licencia

Este proyecto está bajo la licencia **MIT** — úsalo libremente.

---

Hecho con ❤️ desde Aguascalientes, México.