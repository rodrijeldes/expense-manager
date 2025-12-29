export interface Expense {
  id: string;
  description: string;
  amount: number;
  category: string;
  date: string;
  notes?: string;
}

export type Category =
  | "Alimentación"
  | "Transporte"
  | "Salud"
  | "Entretenimiento"
  | "Utilidades"
  | "Educación"
  | "Otro";

export const CATEGORIES: Category[] = [
  "Alimentación",
  "Transporte",
  "Salud",
  "Entretenimiento",
  "Utilidades",
  "Educación",
  "Otro",
];
