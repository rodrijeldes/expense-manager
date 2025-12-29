"use client";

import { Expense } from "@/types/expense";
import {
  calculateTotalByCategory,
  calculateTotalExpenses,
} from "@/utils/expenseUtils";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Legend,
  Tooltip,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";

interface SummaryProps {
  expenses: Expense[];
}

export default function SummaryTab({ expenses }: SummaryProps) {
  const total = calculateTotalExpenses(expenses);
  const byCategory = calculateTotalByCategory(expenses);

  const categoryData = Object.entries(byCategory).map(([name, value]) => ({
    name,
    value: Number(value.toFixed(2)),
  }));

  const COLORS = [
    "#10b981",
    "#3b82f6",
    "#ef4444",
    "#a855f7",
    "#f97316",
    "#eab308",
    "#6b7280",
  ];

  const getCategoryColor = (index: number): string => {
    return COLORS[index % COLORS.length];
  };

  return (
    <div className="space-y-6">
      {/* Total General */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-lg shadow-lg p-6 text-white">
        <h3 className="text-lg font-semibold opacity-90">Total de Gastos</h3>
        <p className="text-4xl font-bold mt-2">${total.toFixed(2)}</p>
      </div>

      {/* Tabla de Totales por Categoría */}
      <div className="bg-white rounded-lg shadow p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">
          Gasto por Categoría
        </h3>
        {categoryData.length === 0 ? (
          <p className="text-gray-500 text-center py-8">
            No hay datos disponibles
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-100 border-b">
                <tr>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">
                    Categoría
                  </th>
                  <th className="px-4 py-3 text-right text-sm font-semibold text-gray-700">
                    Monto
                  </th>
                  <th className="px-4 py-3 text-right text-sm font-semibold text-gray-700">
                    Porcentaje
                  </th>
                </tr>
              </thead>
              <tbody>
                {categoryData.map((item, index) => (
                  <tr key={item.name} className="border-b hover:bg-gray-50">
                    <td className="px-4 py-3 text-sm text-gray-800">
                      <div className="flex items-center gap-2">
                        <div
                          className="w-4 h-4 rounded"
                          style={{ backgroundColor: getCategoryColor(index) }}
                        />
                        {item.name}
                      </div>
                    </td>
                    <td className="px-4 py-3 text-sm text-right font-semibold text-gray-900">
                      ${item.value.toFixed(2)}
                    </td>
                    <td className="px-4 py-3 text-sm text-right text-gray-600">
                      {((item.value / total) * 100).toFixed(1)}%
                    </td>
                  </tr>
                ))}
                <tr className="bg-gray-100 font-semibold">
                  <td className="px-4 py-3 text-sm text-gray-800">TOTAL</td>
                  <td className="px-4 py-3 text-sm text-right text-gray-900">
                    ${total.toFixed(2)}
                  </td>
                  <td className="px-4 py-3 text-sm text-right text-gray-600">
                    100%
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Gráficos */}
      {categoryData.length > 0 && (
        <>
          {/* Gráfico de Pastel */}
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">
              Distribución de Gastos
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }: any) =>
                    `${name} ${(percent * 100).toFixed(0)}%`
                  }
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {categoryData.map((_, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={getCategoryColor(index)}
                    />
                  ))}
                </Pie>
                <Tooltip formatter={(value: any) => `$${value.toFixed(2)}`} />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Gráfico de Barras */}
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">
              Comparación por Categoría
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart
                data={categoryData}
                margin={{ top: 20, right: 30, left: 0, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis
                  dataKey="name"
                  angle={-45}
                  textAnchor="end"
                  height={80}
                />
                <YAxis />
                <Tooltip formatter={(value: any) => `$${value.toFixed(2)}`} />
                <Bar dataKey="value" fill="#3b82f6" radius={[8, 8, 0, 0]}>
                  {categoryData.map((_, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={getCategoryColor(index)}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </>
      )}
    </div>
  );
}
