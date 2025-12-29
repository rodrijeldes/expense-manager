# Estructura del Proyecto

## Carpetas Principales

```
expense-manager/
 src/
    app/
       layout.tsx          # Layout raíz de la aplicación
       page.tsx            # Página principal
       globals.css         # Estilos globales
       favicon.ico         # Icono de la aplicación
    components/
       ExpenseManager.tsx  # Componente principal
       ExpenseForm.tsx     # Formulario de gastos
       ExpenseList.tsx     # Lista de gastos
       ExpenseFilter.tsx   # Filtros de gastos
       SummaryTab.tsx      # Pestaña de resumen y gráficos
    types/
       expense.ts          # Tipos y interfaces TypeScript
    utils/
        expenseUtils.ts     # Funciones de utilidad
 public/                      # Archivos estáticos públicos
 .vscode/                     # Configuración de VS Code
 .gitignore                   # Archivos ignorados por git
 next.config.ts              # Configuración de Next.js
 tailwind.config.ts          # Configuración de Tailwind CSS
 tsconfig.json               # Configuración de TypeScript
 package.json                # Dependencias del proyecto
 README.md                    # Documentación

```

## Archivos Clave

### src/types/expense.ts
Define las interfaces y tipos para manejar gastos:
- `Expense`: Interfaz principal para un gasto
- `Category`: Tipo para categorías disponibles
- `CATEGORIES`: Array con todas las categorías

### src/utils/expenseUtils.ts
Funciones de utilidad para la lógica de negocio:
- `exportToExcel()`: Exporta gastos a archivo Excel
- `calculateTotalByCategory()`: Calcula totales por categoría
- `calculateTotalExpenses()`: Calcula total de gastos
- `getExpensesByDateRange()`: Filtra gastos por rango de fechas

### src/components/ExpenseManager.tsx
Componente principal que:
- Gestiona el estado de gastos
- Maneja localStorage
- Controla las pestañas (Gastos/Resumen)
- Coordina los componentes secundarios

### src/components/ExpenseForm.tsx
Modal para crear nuevos gastos con validación de campos.

### src/components/ExpenseList.tsx
Muestra la lista de gastos con opciones para eliminar.

### src/components/ExpenseFilter.tsx
Proporciona filtros por categoría y rango de fechas.

### src/components/SummaryTab.tsx
Muestra resumen con:
- Total general
- Tabla de gastos por categoría
- Gráfico de pastel
- Gráfico de barras

## Dependencias Principales

- **next@16.1.1**: Framework React
- **react@19**: Librería UI
- **typescript@5**: Tipado estático
- **tailwindcss@4**: Estilos
- **recharts@2**: Gráficos
- **xlsx@0.18**: Exportación Excel
- **date-fns@3**: Manejo de fechas
- **lucide-react@0.x**: Iconos

## Scripts Disponibles

- `npm run dev`: Inicia servidor de desarrollo
- `npm run build`: Compila para producción
- `npm run start`: Ejecuta la aplicación compilada
- `npm run lint`: Verifica el código con ESLint

## Notas de Desarrollo

- Los gastos se guardan en `localStorage` con la clave `"expenses"`
- Las fechas se usan en formato ISO (YYYY-MM-DD)
- Los montos se almacenan como números
- Los estilos usan Tailwind CSS utilities
- Se usa ESLint para mantener consistencia del código
