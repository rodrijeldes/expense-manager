"use client";

import { Expense } from "@/types/expense";
import { format } from "date-fns";
import { es } from "date-fns/locale";
import { Trash2 } from "lucide-react";

interface ExpenseListProps {
  expenses: Expense[];
  onDeleteExpense: (id: string) => void;
}

export default function ExpenseList({
  expenses,
  onDeleteExpense,
}: ExpenseListProps) {
  const getCategoryColor = (category: string): string => {
    const colors: Record<string, string> = {
      Alimentación: "bg-green-100 text-green-800",
      Transporte: "bg-blue-100 text-blue-800",
      Salud: "bg-red-100 text-red-800",
      Entretenimiento: "bg-purple-100 text-purple-800",
      Utilidades: "bg-orange-100 text-orange-800",
      Educación: "bg-yellow-100 text-yellow-800",
      Otro: "bg-gray-100 text-gray-800",
    };
    return colors[category] || colors["Otro"];
  };

  if (expenses.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500 text-lg">No hay gastos registrados</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {expenses.map((expense) => (
        <div
          key={expense.id}
          className="bg-white p-4 rounded-lg shadow hover:shadow-md transition-shadow"
        >
          <div className="flex justify-between items-start">
            <div className="flex-1">
              <div className="flex items-center gap-3">
                <h3 className="font-semibold text-gray-800">
                  {expense.description}
                </h3>
                <span
                  className={`px-2 py-1 rounded-full text-xs font-medium ${getCategoryColor(
                    expense.category
                  )}`}
                >
                  {expense.category}
                </span>
              </div>
              <p className="text-sm text-gray-500 mt-1">
                {format(new Date(expense.date), "dd 'de' MMMM 'de' yyyy", {
                  locale: es,
                })}
              </p>
              {expense.notes && (
                <p className="text-sm text-gray-600 mt-1 italic">
                  {expense.notes}
                </p>
              )}
            </div>
            <div className="flex items-center gap-3 ml-4">
              <span className="text-lg font-bold text-gray-900">
                ${expense.amount.toFixed(2)}
              </span>
              <button
                onClick={() => {
                  if (
                    confirm("¿Estás seguro de que deseas eliminar este gasto?")
                  ) {
                    onDeleteExpense(expense.id);
                  }
                }}
                className="text-red-500 hover:text-red-700 transition-colors p-2 hover:bg-red-50 rounded"
              >
                <Trash2 size={18} />
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
