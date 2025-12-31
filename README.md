# 🚗 AutoLimpio Car Wash

Landing page profesional para un servicio de autolavado de autos.

## 📋 Descripción

AutoLimpio es una landing page moderna y responsive diseñada para un negocio de car wash de autoservicio. Presenta los servicios disponibles, la ubicación del negocio y un formulario de contacto.

## 🛠️ Tecnologías Utilizadas

- **React 18** - Biblioteca de interfaz de usuario
- **TypeScript** - Tipado estático para JavaScript
- **Vite** - Herramienta de build rápida
- **Tailwind CSS** - Framework de CSS utilitario

## 📁 Estructura del Proyecto

```
autolimpio-car-wash/
├── components/
│   ├── Header.tsx          # Barra de navegación
│   ├── HeroSection.tsx     # Sección principal con CTA
│   ├── ServicesSection.tsx # Catálogo de servicios
│   ├── ServiceCard.tsx     # Tarjeta de servicio individual
│   ├── LocationSection.tsx # Mapa y ubicación
│   ├── ContactSection.tsx  # Formulario de contacto
│   ├── Footer.tsx          # Pie de página
│   └── icons/              # Iconos SVG
├── App.tsx                 # Componente principal
├── index.tsx               # Punto de entrada
├── index.html              # HTML base
└── package.json            # Dependencias
```

## 🚀 Instalación y Ejecución

### Prerrequisitos

- Node.js (v18 o superior)
- npm o yarn

### Pasos

1. **Clonar el repositorio**
   ```bash
   git clone <url-del-repositorio>
   cd autolimpio-car-wash
   ```

2. **Instalar dependencias**
   ```bash
   npm install
   ```

3. **Configurar variables de entorno** (opcional)
   - Copiar `.env.local.example` a `.env.local`
   - Agregar tu API key de Gemini si usas funciones de IA

4. **Ejecutar en modo desarrollo**
   ```bash
   npm run dev
   ```

5. **Abrir en el navegador**
   - Visitar `http://localhost:5173`

## ✨ Funcionalidades

- **Navegación suave** - Scroll animado entre secciones
- **Diseño responsive** - Se adapta a móviles, tablets y desktop
- **Tarjetas de servicios** - Efectos hover con animaciones
- **Mapa integrado** - Google Maps embebido
- **Formulario de contacto** - Validación de campos

## 📦 Scripts Disponibles

| Comando | Descripción |
|---------|-------------|
| `npm run dev` | Inicia servidor de desarrollo |
| `npm run build` | Compila para producción |
| `npm run preview` | Previsualiza el build |

## 📄 Licencia

Este proyecto está bajo la Licencia MIT.
