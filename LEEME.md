# Flujo de Fondos · Belén Patricio Contadora Pública

App de flujo de fondos para asalariados y monotributistas. Se instala en el celular
(Android y iPhone) desde un link, funciona sin conexión y **los datos quedan sólo en el
teléfono de cada persona**. Desde la pestaña *Informe* se genera un PDF (o una planilla
para Excel) y se comparte por WhatsApp o mail con la contadora.

## Contenido
- `index.html`: la app completa.
- `manifest.webmanifest` y `sw.js`: lo que la hace instalable y usable sin conexión.
- `img/`, `icons/`, `fonts/`, `vendor/`: logo, íconos, tipografías y el generador de PDF.

## Varias personas en un mismo celular
Tocando el nombre arriba a la derecha se cambia de persona o se agrega otra. Cada una tiene
sus propios movimientos e informes. Una *copia de seguridad* se puede importar en otro
celular: si esa persona ya existe, se actualizan sus datos; si no, se agrega.

## Datos de contacto de Belén
Están al principio del script de `index.html` (objeto `CONTADORA`): WhatsApp 249 402-6025
y mail cmbpatricio@gmail.com ya cargados. Aparecen en *Ajustes*, en
*Informe*, en el aviso de tope del monotributo y al pie de cada PDF.

## Publicarla (GitHub Pages, gratis)
1. Crear un repositorio **público** (por ejemplo `mi-flujo`) y subir el contenido de esta carpeta.
2. Settings → Pages → *Deploy from a branch* → `main` / `(root)` → Save.
3. En un par de minutos queda en `https://USUARIO.github.io/mi-flujo/`. Ese es el link para
   pasarle a cada cliente: lo abre en Chrome (Android) o Safari (iPhone) y la instala.

El repositorio no contiene datos de nadie: cada cliente guarda lo suyo en su teléfono.

## Actualizar
Cambiá los archivos y subí el número de `CACHE` en `sw.js` (por ejemplo `flujo-de-fondos-v7`):
los celulares toman la versión nueva la próxima vez que abran la app. Los datos no se tocan.
