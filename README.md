#  Gestor de Gastos

Una aplicación web moderna para gestionar y controlar tus gastos personales de forma sencilla y efectiva.

##  Características

-  **Registro de Gastos**: Crea nuevos gastos con descripción, monto, categoría, fecha y notas
-  **Visualización**: Lista completa de todos tus gastos con detalles
-  **Filtrado**: Filtra gastos por categoría y rango de fechas
-  **Resumen Detallado**: 
  - Total general de gastos
  - Gasto por categoría
  - Gráficos de pastel y barras
  - Porcentajes de distribución
-  **Exportación a Excel**: Descarga tus gastos en archivos Excel con datos y resumen
-  **Almacenamiento Local**: Tus datos se guardan automáticamente en el navegador
-  **Interfaz Responsiva**: Funciona perfectamente en desktop, tablet y móvil

##  Tecnologías Utilizadas

- **React 18**: Librería de interfaz de usuario
- **Next.js 16**: Framework de React con renderizado
- **TypeScript**: Tipado estático para mayor seguridad
- **Tailwind CSS**: Framework de estilos utilitarios
- **Recharts**: Librería de gráficos interactivos
- **XLSX**: Exportación de datos a Excel
- **date-fns**: Gestión de fechas
- **Lucide React**: Iconos SVG

##  Categorías de Gastos

-  Alimentación
-  Transporte
-  Salud
-  Entretenimiento
-  Utilidades
-  Educación
-  Otro

##  Instalación y Uso

### Requisitos previos
- Node.js 18+ instalado
- npm o yarn

### Instalación

1. Navega a la carpeta del proyecto:
`` bash
cd expense-manager
`` 

2. Instala las dependencias (ya instaladas en la primera configuración):
`` bash
npm install
`` 

### Ejecución en desarrollo

`` bash
npm run dev
`` 

La aplicación estará disponible en `http://localhost:3000`

### Compilación para producción

`` bash
npm run build
npm start
`` 

##  Guía de Uso

### Agregar un Gasto

1. Haz clic en el botón **"Nuevo Gasto"**
2. Completa los siguientes campos:
   - **Descripción**: Qué fue la compra (obligatorio)
   - **Monto**: Cantidad gastada (obligatorio)
   - **Categoría**: Selecciona una categoría
   - **Fecha**: Cuándo se realizó el gasto
   - **Notas**: Información adicional (opcional)
3. Haz clic en **"Agregar Gasto"**

### Filtrar Gastos

En la sección **"Mis Gastos"**:
1. Selecciona una **Categoría** (o "Todos" para ver todos)
2. Establece un **rango de fechas** si deseas
3. Los filtros se aplican automáticamente
4. Haz clic en **"Limpiar Filtros"** para restaurar la vista completa

### Ver Resumen

1. Haz clic en la pestaña **"Resumen"**
2. Verás:
   - Total general de gastos
   - Tabla con el gasto por categoría y porcentajes
   - Gráfico de pastel (distribución)
   - Gráfico de barras (comparación)

### Exportar a Excel

1. Aplica los filtros que desees (opcional)
2. Haz clic en el botón **"Descargar Excel"**
3. Se descargará un archivo con:
   - Hoja 1: Lista completa de gastos filtrados
   - Hoja 2: Resumen con totales por categoría

### Eliminar un Gasto

1. En la lista de gastos, busca el gasto a eliminar
2. Haz clic en el icono ****
3. Confirma la eliminación

##  Almacenamiento de Datos

Los gastos se almacenan automáticamente en el **localStorage** del navegador. Esto significa:
-  Tus datos persisten entre sesiones
-  No necesitas una base de datos
-  Los datos nunca se envían a un servidor
-  Los datos se pierden si limpias la caché del navegador

##  Responsividad

La aplicación está optimizada para:
-  Computadoras de escritorio
-  Laptops
-  Tablets
-  Teléfonos móviles

##  Solución de Problemas

### No aparecen mis gastos anteriores
- Los datos están guardados en localStorage. Verifica que no hayas limpiado la caché.
- Abre las herramientas de desarrollador (F12) y verifica que `localStorage` no esté vacío.

### El Excel no se descarga
- Asegúrate de tener al menos un gasto registrado
- Intenta nuevamente con un gasto filtrado

### La aplicación se ve extraña
- Limpia la caché y recarga la página (Ctrl+Shift+R en Windows/Linux, Cmd+Shift+R en Mac)

##  Notas de Desarrollo

- El proyecto usa **ESLint** para mantener la calidad del código
- TypeScript proporciona seguridad de tipos
- Los estilos se gestionan con **Tailwind CSS**
- Los gráficos se generan con **Recharts**

##  Licencia

Este proyecto está disponible para uso personal.

##  Ideas de Mejoras Futuras

-  Más opciones de gráficos (líneas, áreas)
-  Presupuestos y alertas
-  Conversión de monedas
-  Reporte mensual/anual
-  Autenticación de usuarios
-  Sincronización en la nube
-  Envío de reportes por correo

---

**¡Disfruta organizando tus gastos! **
