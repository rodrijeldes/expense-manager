import * as XLSX from "xlsx";
import { Expense } from "@/types/expense";
import { format } from "date-fns";
import { es } from "date-fns/locale";

export const exportToExcel = (
  expenses: Expense[],
  filters?: { category?: string; startDate?: string; endDate?: string }
) => {
  // Filtrar gastos si es necesario
  let filteredExpenses = expenses;

  if (filters) {
    if (filters.category && filters.category !== "Todos") {
      filteredExpenses = filteredExpenses.filter(
        (e) => e.category === filters.category
      );
    }
    if (filters.startDate) {
      filteredExpenses = filteredExpenses.filter(
        (e) => new Date(e.date) >= new Date(filters.startDate!)
      );
    }
    if (filters.endDate) {
      filteredExpenses = filteredExpenses.filter(
        (e) => new Date(e.date) <= new Date(filters.endDate!)
      );
    }
  }

  // Preparar datos para Excel
  const data = filteredExpenses.map((expense) => ({
    Descripción: expense.description,
    Categoría: expense.category,
    Monto: expense.amount,
    Fecha: format(new Date(expense.date), "dd/MM/yyyy", { locale: es }),
    Notas: expense.notes || "",
  }));

  // Calcular totales
  const total = filteredExpenses.reduce((sum, e) => sum + e.amount, 0);
  const totalByCategory: Record<string, number> = {};

  filteredExpenses.forEach((expense) => {
    totalByCategory[expense.category] =
      (totalByCategory[expense.category] || 0) + expense.amount;
  });

  // Agregar fila de total
  data.push({
    Descripción: "TOTAL",
    Categoría: "",
    Monto: total,
    Fecha: "",
    Notas: "",
  });

  // Crear hoja de trabajo
  const ws = XLSX.utils.json_to_sheet(data);

  // Ajustar ancho de columnas
  ws["!cols"] = [
    { wch: 25 },
    { wch: 15 },
    { wch: 12 },
    { wch: 12 },
    { wch: 20 },
  ];

  // Crear libro
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, "Gastos");

  // Agregar hoja de resumen
  const summaryData = Object.entries(totalByCategory).map(
    ([category, amount]) => ({
      Categoría: category,
      Total: amount,
    })
  );
  summaryData.push({
    Categoría: "TOTAL GENERAL",
    Total: total,
  });

  const wsSummary = XLSX.utils.json_to_sheet(summaryData);
  wsSummary["!cols"] = [{ wch: 20 }, { wch: 12 }];
  XLSX.utils.book_append_sheet(wb, wsSummary, "Resumen");

  // Descargar archivo
  const fileName = `gastos_${format(new Date(), "dd-MM-yyyy", {
    locale: es,
  })}.xlsx`;
  XLSX.writeFile(wb, fileName);
};

export const calculateTotalByCategory = (
  expenses: Expense[]
): Record<string, number> => {
  const totals: Record<string, number> = {};
  expenses.forEach((expense) => {
    totals[expense.category] = (totals[expense.category] || 0) + expense.amount;
  });
  return totals;
};

export const calculateTotalExpenses = (expenses: Expense[]): number => {
  return expenses.reduce((sum, expense) => sum + expense.amount, 0);
};

export const getExpensesByDateRange = (
  expenses: Expense[],
  startDate: string,
  endDate: string
): Expense[] => {
  return expenses.filter((expense) => {
    const expenseDate = new Date(expense.date).getTime();
    const start = new Date(startDate).getTime();
    const end = new Date(endDate).getTime();
    return expenseDate >= start && expenseDate <= end;
  });
};
