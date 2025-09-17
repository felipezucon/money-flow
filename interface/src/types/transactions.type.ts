import type { CategorySummary, CategoryType } from './category.type';

export enum TransactionType {
  EXPENSE = 'expense',
  INCOME = 'income',
}

export interface Transaction {
  id: string;
  description: string;
  amount: number;
  date: string | Date;
  type: TransactionType;
  userId: string;
  createdAt: string | Date;
  updatedAt: string | Date;

  categoryId: string;
  category: CategoryType;
}

export interface CreateTransactionDTO {
  description: string;
  amount: number;
  date: string | Date;
  categoryId: string;
  type: TransactionType;
}

export interface TransactionFilter {
  month: string | number;
  year: string | number;
  categoryId?: string;
  type?: TransactionType;
}

export interface TransactionSummary {
  totalExpenses: number;
  totalIncomes: number;
  balance: number;
  expensesByCategory: CategorySummary[];
}

export interface MonthlyItem {
  name: string;
  income: number;
  expenses: number;
}
