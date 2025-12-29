"use client";

import { Expense, CATEGORIES } from "@/types/expense";
import { useState } from "react";

interface ExpenseFilterProps {
  expenses: Expense[];
  onFilter: (filtered: Expense[]) => void;
}

export default function ExpenseFilter({
  expenses,
  onFilter,
}: ExpenseFilterProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("Todos");
  const [startDate, setStartDate] = useState<string>("");
  const [endDate, setEndDate] = useState<string>("");

  const handleFilterChange = () => {
    let filtered = expenses;

    if (selectedCategory !== "Todos") {
      filtered = filtered.filter((e) => e.category === selectedCategory);
    }

    if (startDate) {
      filtered = filtered.filter(
        (e) => new Date(e.date) >= new Date(startDate)
      );
    }

    if (endDate) {
      filtered = filtered.filter((e) => new Date(e.date) <= new Date(endDate));
    }

    onFilter(filtered);
  };

  const handleReset = () => {
    setSelectedCategory("Todos");
    setStartDate("");
    setEndDate("");
    onFilter(expenses);
  };

  const handleCategoryChange = (value: string) => {
    setSelectedCategory(value);
  };

  const handleStartDateChange = (value: string) => {
    setStartDate(value);
  };

  const handleEndDateChange = (value: string) => {
    setEndDate(value);
  };

  // Aplicar filtros automáticamente cuando cambien
  const applyFilters = () => {
    handleFilterChange();
  };

  return (
    <div className="bg-white p-4 rounded-lg shadow space-y-4">
      <h3 className="font-semibold text-gray-800">Filtrar Gastos</h3>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Categoría
          </label>
          <select
            value={selectedCategory}
            onChange={(e) => {
              handleCategoryChange(e.target.value);
              handleFilterChange();
            }}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="Todos">Todos</option>
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Desde
          </label>
          <input
            type="date"
            value={startDate}
            onChange={(e) => {
              handleStartDateChange(e.target.value);
              handleFilterChange();
            }}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Hasta
          </label>
          <input
            type="date"
            value={endDate}
            onChange={(e) => {
              handleEndDateChange(e.target.value);
              handleFilterChange();
            }}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
      </div>

      <button
        onClick={handleReset}
        className="w-full bg-gray-300 text-gray-800 py-2 rounded-lg hover:bg-gray-400 transition-colors font-medium"
      >
        Limpiar Filtros
      </button>
    </div>
  );
}
