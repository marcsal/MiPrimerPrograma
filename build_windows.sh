#!/usr/bin/env bash
# Try to build a Windows exe using wine (advanced, may require setup)
set -e
echo "This script attempts to build a Windows exe with PyInstaller under Wine. It may fail depending on your environment."

if ! command -v wine >/dev/null 2>&1; then
  echo "wine not found. Install wine or run the PowerShell script on a Windows machine." >&2
  exit 1
fi

# Create a temporary virtualenv for Python (Windows) - user must have a Python Windows installation under wine (not trivial)
echo "This is an advanced option. It is recommended to run build_windows.ps1 on Windows instead." 
