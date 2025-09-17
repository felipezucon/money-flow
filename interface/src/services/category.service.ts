import type { CategoryType } from '@/types/category.type';
import { api } from './api';

export const getCategories = async (): Promise<CategoryType[]> => {
  try {
    const response = await api.get('/categories');

    return response.data;
  } catch (err) {
    console.error(err);
    throw new Error();
  }
};
