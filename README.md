# app-legal

Portal estático de **documentación legal** para aplicaciones móviles desarrolladas de forma independiente.

Este repositorio está pensado para alojar políticas de privacidad y, en el futuro, otros documentos legales (términos y condiciones, etc.), y publicarlos de forma gratuita mediante **GitHub Pages**.

---

## Estructura de directorios

```text
app-legal/
├── index.html                 # Portal principal (ES, idioma predeterminado)
├── en/
│   └── index.html             # Portal principal (EN)
├── README.md
├── .gitignore
├── .nojekyll                  # Evita el procesamiento Jekyll en GitHub Pages
│
├── assets/
│   ├── css/
│   │   └── styles.css         # Estilos comunes
│   ├── js/
│   │   └── main.js            # Mejoras opcionales (las páginas funcionan sin JS)
│   └── images/                # Recursos locales (sin CDN externos)
│
└── apps/
    └── secret-nights/
        ├── index.html         # Página de la app (ES)
        ├── privacy.html       # Política de privacidad (ES) ← URL para tiendas
        └── en/
            ├── index.html     # Página de la app (EN)
            └── privacy.html   # Privacy Policy (EN)
```

Cada nueva aplicación debe tener su propio directorio en `apps/<slug-de-la-app>/`.

---

## Cómo ejecutar el proyecto en local

Al ser estático, basta con servir los ficheros por HTTP (recomendado) o abrirlos en el navegador.

### servidor local con Python

```bash
python3 -m http.server 8080
```

## Cómo activar GitHub Pages

1. En el repositorio de GitHub: **Settings → Pages**.
2. En **Build and deployment → Source**, elige **Deploy from a branch**.
3. Branch: `main`.
4. Folder: `/ (root)`.
5. Guarda los cambios.
6. Espera unos minutos a que se publique el sitio.

El fichero `.nojekyll` evita que GitHub Pages procese el contenido con Jekyll.


---

## Cómo incorporar una nueva aplicación

1. Crea un directorio: `apps/<slug>/` (usa kebab-case, por ejemplo `apps/mi-nueva-app/`).
2. Añade al menos:
   - `apps/<slug>/index.html` (página de la app en español)
   - `apps/<slug>/privacy.html` (política en español)
   - `apps/<slug>/en/privacy.html` (política en inglés)
   - Opcional: `apps/<slug>/en/index.html`
3. Reutiliza `../../assets/css/styles.css` (ajusta el número de `../` según la profundidad).
4. Añade una tarjeta en:
   - `index.html`
   - `en/index.html`
5. Actualiza este README con las nuevas URLs.

No es necesario modificar la estructura general del portal ni el CSS común.

---


## Licencia del contenido

El código HTML/CSS/JS de este portal puede reutilizarse para las apps del mismo desarrollador. El texto de las políticas debe revisarse y adaptarse antes de su uso público. Este material **no constituye asesoramiento legal**.
