Cómo crear un ejecutable de Windows (EXE) para `mi_primer_programa.py`

Resumen rápido

Requisitos (en Windows)
1. Python 3.8+ instalado en Windows (https://www.python.org).
2. Instalar PyInstaller:

```powershell
python -m pip install --upgrade pip
pip install pyinstaller
```

Construir el EXE (en Windows)
1. Abrir PowerShell o CMD en la carpeta del proyecto (la que contiene `mi_primer_programa.py`).
2. Ejecutar:

```powershell
pyinstaller --onefile --console mi_primer_programa.py
```


Probar en Windows
1. Copia `dist\mi_primer_programa.exe` a cualquier carpeta de Windows.
2. Haz doble clic o ejecútalo desde CMD; el programa pedirá entradas por consola.

Construir desde Linux para Windows (avanzado)

Archivos útiles incluidos

Construcción automática usando GitHub Actions

He añadido un workflow de GitHub Actions que compila `mi_primer_programa.py` en un EXE de Windows y sube el binario como artefacto.

Cómo usarlo:

1. Sube/commitea tus cambios a un repositorio remoto (GitHub).
2. En GitHub, ve a la pestaña Actions y ejecuta el workflow "Build Windows EXE" (o espera a un push a `main`/`master`).
3. Al finalizar, descarga el artefacto `mi_primer_programa-windows` desde la ejecución del workflow.

Ventajas: no necesitas una máquina Windows local; GitHub compila y genera el EXE por ti.

Si quieres, puedo intentar generar un EXE aquí usando Wine (si el contenedor lo permite) o generar un workflow de GitHub Actions que compila automáticamente y sube el artefacto. ¿Cuál prefieres?
