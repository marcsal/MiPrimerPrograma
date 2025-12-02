# Mi primer programa

Descripción mínima para la Prueba de Evaluación a Distancia nº2.

Archivos:
- `mi_primer_programa.py` : script en Python que contiene Tarea 1 y Tarea 2.
`mi_primer_programa.py` : script en Python que contiene **Tarea 1** (mostrar datos personales y saludo).

Versión web (sin servidor) — **Tarea 2**:

Se ha añadido una versión web ligera que implementa únicamente la **Tarea 2** (máximo de dos números). Los archivos son:

- `index.html` : interfaz web con la Tarea 2.
- `script.js`  : lógica JavaScript para la Tarea 2.

Mejoras visuales recientes:

- `style.css`: nuevo estilo moderno, paleta de colores y animaciones.
- Interfaz más vistosa con encabezado, icono, botones de ejemplo, botón "Borrar" y "Copiar" resultado.
- Soporta pulsar Enter para calcular y copia directa al portapapeles (navegadores compatibles).

Uso rápido de la web:

1. Abre `index.html` (doble clic en Windows o `xdg-open index.html` en Linux).
2. Rellena o usa un botón de ejemplo, pulsa "Calcular máximo" o presiona Enter.
3. Usa "Copiar" para copiar el texto del resultado.

Página adicional — Tarea 1 (versión web, paleta cálida):

- `tarea1.html` : interfaz web para la Tarea 1 (datos personales y saludo) con esquema de colores cálidos.
- `tarea1.js`   : lógica para mostrar el saludo, guardar datos en localStorage y copiar el resultado.
- `style-t1.css`: estilos específicos de la Tarea 1 (paleta cálida) para diferenciar visualmente de la Tarea 2.

Cómo abrir la Tarea 1:

1. Abre `tarea1.html` por doble clic en Windows o con `xdg-open tarea1.html` en Linux.
2. Rellena tu nombre e ID, pulsa "Mostrar datos y saludo". Puedes guardar con "Guardar" para que aparezcan la próxima vez.


Cómo abrir en Windows (sin servidor):

1. Copia la carpeta `miPrimerPrograma` a tu equipo con Windows o accede a ella desde la ubicación compartida.
2. Haz doble clic en `index.html` desde el Explorador de Windows; se abrirá en el navegador por defecto.

Cómo abrir en Linux:

1. En una terminal, navega a la carpeta `miPrimerPrograma` y abre `index.html` con tu navegador:

```bash
xdg-open index.html
```

Notas:
- No se necesita servidor web; la página funciona con el esquema `file://` en navegadores modernos.
- `mi_primer_programa.py` ejecuta la Tarea 1 por consola. Si quieres ejecutar ambas tareas desde una sola interfaz, puedo integrarlas más adelante.

Cómo usar:

1. (Opcional) Edita la parte superior de `mi_primer_programa.py` y sustituye:

```python
STUDENT_NAME = "NOMBRE APELLIDO"
STUDENT_ID = "ID O NIA"
```

por tus datos reales.

2. En Linux abre una terminal en esta carpeta y ejecuta:

```bash
````markdown
# Mi primer programa

Descripción mínima para la Prueba de Evaluación a Distancia nº2.

Estructura del proyecto (archivos clave):

- `mi_primer_programa.py` : script en Python que contiene la Tarea 1 (mostrar datos personales y saludo) para consola.
- `tarea1/` : carpeta con la versión web de la **Tarea 1**:
	- `tarea1/tarea1.html` — interfaz web (paleta cálida).
	- `tarea1/tarea1.js` — lógica: mostrar, guardar en localStorage, copiar.
	- `tarea1/style-t1.css` — estilos cálidos.
- `tarea2/` : carpeta con la versión web de la **Tarea 2**:
	- `tarea2/index.html` — interfaz web (paleta fría / moderna).
	- `tarea2/script.js` — lógica del máximo de dos números.
	- `tarea2/style.css` — estilos.

Notas rápidas:

- Ambas versiones web funcionan abriendo los archivos localmente (no requieren servidor).
- Hay un `index.html` en la raíz que actúa como índice y enlaza a las dos tareas.

Cómo abrir (localmente):

- Abrir Tarea 1 (web):

```bash
xdg-open tarea1/tarea1.html
```

- Abrir Tarea 2 (web):

```bash
xdg-open tarea2/index.html
```

- Abrir índice (si quieres elegir):

```bash
xdg-open index.html
```

Ejecutar Tarea 1 por consola (Python):

```bash
python3 mi_primer_programa.py
```

Notas:

- No se necesita servidor web; los archivos funcionan con el esquema `file://` en navegadores modernos.
- Si quieres que elimine los antiguos archivos que estaban en la raíz y dejar únicamente las carpetas, dímelo y lo hago.

````
