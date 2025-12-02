# PowerShell script to build a Windows exe using PyInstaller
# Run this on Windows with Python installed.

python -m pip install --upgrade pip
pip install pyinstaller

# Build single-file console exe
pyinstaller --onefile --console mi_primer_programa.py

Write-Host "Build finished. Check the 'dist' folder for mi_primer_programa.exe"
