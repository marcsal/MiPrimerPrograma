#!/usr/bin/env python3
"""Mi primer programa - Tarea 1 y Tarea 2

Instrucciones:
- Rellena las constantes `STUDENT_NAME` y `STUDENT_ID` con tus datos.
- Ejecuta: `python3 mi_primer_programa.py`
"""

STUDENT_NAME = "Marcos Salcedo"
STUDENT_ID = "msalcedo128"
COURSE = "Fundamentos de la Informática - PED2"

def tarea1():
    print("=== Tarea 1: Datos Personales ===")
    print(f"Nombre: {STUDENT_NAME}")
    print(f"ID: {STUDENT_ID}")
    print(f"Asignatura: {COURSE}")
    print("¡Hola! Bienvenido/a al programa.\n")

def get_number(prompt):
    while True:
        s = input(prompt).strip()
        if not s:
            print("Entrada vacía. Intenta de nuevo.")
            continue
        s = s.replace(',', '.')
        try:
            return float(s)
        except ValueError:
            print("Entrada inválida. Introduzca un número válido.")

def tarea2():
    print("=== Tarea 2: Máximo de dos números ===")
    a = get_number("Introduce el primer número: ")
    b = get_number("Introduce el segundo número: ")
    max_val = a if a >= b else b
    # Mostrar números respetando si son enteros
    def fmt(x):
        return int(x) if x.is_integer() else x
    print(f"El máximo entre {fmt(a)} y {fmt(b)} es {fmt(max_val)}.")
    print("Gracias por usar el programa. ¡Hasta pronto!")

if __name__ == "__main__":
    tarea1()
    tarea2()
