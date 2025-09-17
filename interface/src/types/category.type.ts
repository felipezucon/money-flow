import type { TransactionType } from './transactions.type';

export interface CategoryType {
  id: string;
  name: string;
  color: string;
  type: TransactionType;
}

export interface CategorySummary {
  categoryId: string;
  categoryName: string;
  categoryColor: string;
  amount: number;
  percentage: number;
}
