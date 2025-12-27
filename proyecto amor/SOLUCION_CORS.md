# Guía para Solucionar Error de CORS en Firebase Storage

El error que ves (`CORS policy`) ocurre porque Google protege tu almacenamiento para que nadie pueda subir archivos desde "orígenes desconocidos". Como estás abriendo el archivo desde tu PC (o lo harás desde GitHub), necesitamos decirle a Google: **"Permite subir archivos desde cualquier lugar"**.

## Paso 1: Abrir la Consola de Google Cloud
No necesitas instalar nada. Haremos esto desde el navegador.

1. Abre este enlace: [Google Cloud Shell](https://ssh.cloud.google.com/cloudshell/editor?project=pagina-amor-48482)
   *(Asegúrate de estar logueado con la misma cuenta de Google que usaste para crear el Firebase)*.
2. Espera a que cargue la terminal en la parte inferior.

## Paso 2: Crear el archivo de configuración
En esa terminal negra que aparece, escribe (o copia y pega) esto y presiona ENTER:

```bash
cat > cors.json <<EOF
[
  {
    "origin": ["*"],
    "method": ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    "maxAgeSeconds": 3600
  }
]
EOF
```

## Paso 3: Aplicar la configuración
Ahora, ejecuta este comando para aplicar la configuración a tu "cubeta" (bucket) específica:

```bash
gsutil cors set cors.json gs://pagina-amor-48482.firebasestorage.app
```

## Paso 4: ¡Listo!
Verás un mensaje confirmando (o simplemente volverá al prompt sin errores).

Ahora vuelve a tu página web, recárgala (Ctrl + F5) e intenta subir la imagen de nuevo. ¡Debería funcionar!

---

### 💡 Tip Extra: Usar "Live Server"
Actualmente estás abriendo el archivo directamente (tu navegador dice `origin 'null'`). Es mejor usar un pequeño servidor local.
1. En VS Code, ve a Extensiones (el ícono de cubos a la izquierda).
2. Busca "Live Server" (de Ritwick Dey) e instálalo.
3. Una vez instalado, haz clic derecho en tu `index.html` y elige **"Open with Live Server"**.
Esto abrirá tu página en `http://127.0.0.1:5500`, que es mucho más estable para desarrollo.
