# Proyecto Amor v2.0 💖

Una aplicación web interactiva y gamificada diseñada para celebrar y guardar recuerdos especiales de pareja. Construida con una estética **Pixel Art** y **Retro**, funciona como una cápsula del tiempo digital.

## ✨ Características

*   **Gamificación:** Sistema de niveles, experiencia (XP) y "Puntos de Amor" que se ganan desbloqueando recuerdos.
*   **Mapa de Aventuras:** Línea de tiempo interactiva estilo mapa de videojuego.
*   **Galería Multimedia:** Sube y visualiza fotos de tus "quests" (citas, viajes) o fotos sueltas.
*   **Persistencia en la Nube:** Todos los datos (aventuras, fotos, puntos, comentarios) se guardan en **Supabase** en tiempo real.
*   **Minijuegos:** "Arcade del Amor" para ganar (o gastar) puntos.
*   **Diseño Responsivo:** Funciona perfecto en móvil y escritorio.

## 🚀 Tecnologías

*   **Frontend:** HTML5, Vanilla JavaScript.
*   **Estilos:** Tailwind CSS (vía CDN).
*   **Backend:** Supabase (PostgreSQL + Realtime).
*   **Almacenamiento:** Supabase Storage.
*   **Iconos:** Material Symbols & Google Fonts (Pixel fonts).

## 🛠️ Configuración e Instalación

Este proyecto es una aplicación estática (Single Page Application - SPA) que no requiere compilación.

1.  **Clonar el repositorio:**
    ```bash
    git clone https://github.com/tu-usuario/proyecto-amor.git
    ```
2.  **Abrir `index.html`:**
    Simplemente abre el archivo `index.html` en tu navegador o usa una extensión como "Live Server" en VS Code.

## ☁️ Despliegue (GitHub Pages)

Para publicar esta app en internet:

1.  Sube este código a un repositorio de GitHub.
2.  Ve a **Settings** > **Pages**.
3.  En "Source", selecciona `main` branch.
4.  ¡Listo! GitHub te dará un link público.

## 📝 Base de Datos (Supabase)

El proyecto requiere una tabla `couples_data` y un bucket `imagenes` en Supabase. Si necesitas replicarlo, ejecuta los scripts SQL adjuntos en la carpeta raíz (`SUPABASE_SETUP.sql`).

---
Hecho con ❤️ para nuestro Player 2.
