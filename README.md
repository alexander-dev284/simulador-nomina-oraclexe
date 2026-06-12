# Simulador de Nómina Web con Conexión a Oracle XE

Este proyecto es una aplicación web interactiva que simula el cálculo de nómina y boletas de pago para trabajadores bajo la legislación laboral ecuatoriana, integrando un backend en Node.js/Express, persistencia relacional en una base de datos Oracle Database Express Edition (XE) 21c y una interfaz moderna reactiva en React + Vite.

## Características Principales

* **Autenticación con Base de Datos:** Pantalla de acceso seguro que valida dinámicamente las credenciales del usuario directo contra la base de datos Oracle (esquema de conexión, ej. `SYSTEM`).
* **Cálculos Dinámicos "Al Vuelo":** Para cumplir con los principios de normalización relacional, la tabla de base de datos solo almacena los datos de entrada primitivos. Los cálculos (Sueldo Bruto, Descuento Personal del Seguro Social IESS del 9.35% y Sueldo Neto) se realizan dinámicamente en tiempo de ejecución.
* **Algoritmo de Número a Letras:** Conversión ortográfica automática de la cifra final del sueldo neto a palabras escritas en mayúsculas.
* **Internacionalización (i18n):** Traducción completa al vuelo entre Español (ES) e Inglés (EN), incluyendo las cifras textuales en dólares/centavos.
* **Historial Log Paginado y Filtrado:** Visualización interactiva de registros persistidos en la BD, divididos en páginas de 50 filas con filtro de búsqueda por cédula o nombre en tiempo real.
* **Regla de Negocio (Edad Mínima):** Validación estricta que detiene e interrumpe el registro si la fecha de nacimiento indica que el trabajador es menor de 18 años.
* **Acciones de Recibo:** Impresión corporativa optimizada con estilos de impresión CSS y descarga automática del recibo como archivo plano de texto `.txt`.

## Requisitos de Entorno

* Node.js v18 o superior.
* Oracle Database Express Edition (XE) corriendo en `localhost:1521/xe`.
* Administrador de paquetes `pnpm` o `npm`.

## Instalación y Configuración

1. **Clonar el repositorio:**
   ```bash
   git clone https://github.com/alexander-dev284/simulador-nomina-oraclexe.git
   cd simulador-nomina-oraclexe
   ```

2. **Instalar dependencias:**
   ```bash
   pnpm install
   ```

3. **Inicializar la tabla en Oracle XE:**
   Asegúrese de tener configurado el servicio de Oracle corriendo localmente. Puedes crear e inicializar la tabla de historial ejecutando el script de inicialización (`recreate_db.js`) que se encuentra en la carpeta de entregables externos:
   ```bash
   node recreate_db.js
   ```

## Ejecución del Proyecto

1. **Iniciar el servidor Backend:**
   El backend expone la API REST en el puerto 3001. Ejecutar:
   ```bash
   node server.js
   ```

2. **Iniciar el servidor Frontend (Vite):**
   En una terminal separada, arrancar el servidor de desarrollo de Vite en `http://localhost:5173/`:
   ```bash
   pnpm run dev
   ```

## Estructura del Proyecto

* `server.js`: API REST en Express y algoritmos dinámicos de cálculo de nómina y número a letras.
* `src/App.jsx`: Componente principal que maneja los estados, interfaz responsiva, autenticación Basic Auth y consumo de endpoints.
* `src/index.css`: Hoja de estilos basada en el diseño visual Premium Glassmorphism (efectos de desenfoque de fondo y transparencias).
* `index.html`: Estructura HTML base.
* `vite.config.js`: Configuración de empaquetado del frontend.
