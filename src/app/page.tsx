import ExpenseManager from '@/components/ExpenseManager';

export const metadata = {
  title: 'Gestor de Gastos - Administra tus gastos',
  description: 'Aplicación para gestionar y controlar tus gastos personales',
};

export default function Home() {
  return <ExpenseManager />;
}
