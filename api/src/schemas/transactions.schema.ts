import { z } from 'zod';
import { ObjectId } from 'mongodb';
import { TransactionType } from '@prisma/client';

const isValidObjectId = (id: string): boolean => ObjectId.isValid(id);

export const createTransactionSchema = z.object({
  description: z.string().min(1, 'Descrição obrigatória!'),
  amount: z.number().positive('O valor deve ser positivo'),
  date: z.coerce.date({
    errorMap: () => ({ message: 'Data inválida' }),
  }),
  categoryId: z.string().refine(isValidObjectId, { message: 'Categoria inválida' }),
  type: z.enum([TransactionType.expense, TransactionType.income], {
    errorMap: () => ({ message: 'Tipo inválido' }),
  }),
});

export const getTransactionsSchema = z.object({
  month: z.string().optional(),
  year: z.string().optional(),
  type: z
    .enum([TransactionType.expense, TransactionType.income], {
      errorMap: () => ({ message: 'Tipo inválido' }),
    })
    .optional(),
  categoryId: z.string().refine(isValidObjectId, { message: 'Categoria inválida' }).optional(),
});

export const getTransactionsSummarySchema = z.object({
  month: z.string({ message: 'O mês é obrigatório' }),
  year: z.string({ message: 'O ano é obrigatório' }),
});

export const getHistoricalTransactionsSchema = z.object({
  month: z.coerce.number().min(1).max(12),
  year: z.coerce.number().min(2000).max(2100),
  months: z.coerce.number().min(1).max(12).optional(),
});

export const deleteTransactionsSchema = z.object({
  id: z.string().refine(isValidObjectId, { message: 'ID inválido' }),
});

export const updateTransactionSchema = createTransactionSchema.partial();

export const updateTransactionParamsSchema = z.object({
  id: z.string().refine((id) => ObjectId.isValid(id), {
    message: 'ID inválido',
  }),
});

export type GetTransactionsQuery = z.infer<typeof getTransactionsSchema>;
export type GetHistoricalTransactionsQuery = z.infer<typeof getHistoricalTransactionsSchema>;
export type GetTransactionsSummaryQuery = z.infer<typeof getTransactionsSummarySchema>;
export type deleteTransacationParams = z.infer<typeof deleteTransactionsSchema>;
