"use client";

import { useState, useEffect } from "react";
import { Expense } from "@/types/expense";
import ExpenseForm from "@/components/ExpenseForm";
import ExpenseList from "@/components/ExpenseList";
import ExpenseFilter from "@/components/ExpenseFilter";
import SummaryTab from "@/components/SummaryTab";
import { exportToExcel } from "@/utils/expenseUtils";
import { Plus, Download } from "lucide-react";

export default function ExpenseManager() {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [filteredExpenses, setFilteredExpenses] = useState<Expense[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [activeTab, setActiveTab] = useState<"gastos" | "resumen">("gastos");
  const [selectedCategory, setSelectedCategory] = useState<string>("Todos");
  const [startDate, setStartDate] = useState<string>("");
  const [endDate, setEndDate] = useState<string>("");

  // Cargar gastos del localStorage
  useEffect(() => {
    const saved = localStorage.getItem("expenses");
    if (saved) {
      const parsed = JSON.parse(saved);
      setExpenses(parsed);
      setFilteredExpenses(parsed);
    }
  }, []);

  // Guardar gastos en localStorage
  useEffect(() => {
    localStorage.setItem("expenses", JSON.stringify(expenses));
  }, [expenses]);

  const handleAddExpense = (expense: Expense) => {
    setExpenses([expense, ...expenses]);
    setShowForm(false);
  };

  const handleDeleteExpense = (id: string) => {
    setExpenses(expenses.filter((e) => e.id !== id));
  };

  const handleFilter = (filtered: Expense[]) => {
    setFilteredExpenses(filtered);
  };

  const handleExportExcel = () => {
    exportToExcel(filteredExpenses, {
      category: selectedCategory,
      startDate,
      endDate,
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Header */}
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <h1 className="text-3xl font-bold text-gray-900">
            💰 Gestor de Gastos
          </h1>
          <p className="text-gray-600 mt-1">
            Administra y controla tus gastos fácilmente
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Tabs */}
        <div className="flex gap-4 mb-6 border-b">
          <button
            onClick={() => setActiveTab("gastos")}
            className={`px-4 py-3 font-medium border-b-2 transition-colors ${
              activeTab === "gastos"
                ? "border-blue-600 text-blue-600"
                : "border-transparent text-gray-600 hover:text-gray-800"
            }`}
          >
            Mis Gastos
          </button>
          <button
            onClick={() => setActiveTab("resumen")}
            className={`px-4 py-3 font-medium border-b-2 transition-colors ${
              activeTab === "resumen"
                ? "border-blue-600 text-blue-600"
                : "border-transparent text-gray-600 hover:text-gray-800"
            }`}
          >
            Resumen
          </button>
        </div>

        {activeTab === "gastos" ? (
          <>
            {/* Botones de Acción */}
            <div className="flex gap-3 mb-6 flex-wrap">
              <button
                onClick={() => setShowForm(true)}
                className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors font-medium"
              >
                <Plus size={20} />
                Nuevo Gasto
              </button>
              <button
                onClick={handleExportExcel}
                className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors font-medium"
                disabled={filteredExpenses.length === 0}
              >
                <Download size={20} />
                Descargar Excel
              </button>
            </div>

            {/* Filtro */}
            <ExpenseFilter
              expenses={expenses}
              onFilter={(filtered) => {
                setFilteredExpenses(filtered);
                // Actualizar el estado de filtros
                const category =
                  filtered.length > 0 ? filtered[0].category : "Todos";
                setSelectedCategory(category);
              }}
            />

            {/* Lista de Gastos */}
            <div className="mt-6">
              <ExpenseList
                expenses={filteredExpenses}
                onDeleteExpense={handleDeleteExpense}
              />
            </div>
          </>
        ) : (
          <SummaryTab
            expenses={filteredExpenses.length > 0 ? filteredExpenses : expenses}
          />
        )}
      </main>

      {/* Form Modal */}
      {showForm && (
        <ExpenseForm
          onAddExpense={handleAddExpense}
          onClose={() => setShowForm(false)}
        />
      )}
    </div>
  );
}
