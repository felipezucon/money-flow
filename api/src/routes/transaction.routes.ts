import type { FastifyInstance } from 'fastify';
import createTransaction from '../controllers/transaction/createTransaction.controller';
import { zodToJsonSchema } from 'zod-to-json-schema';
import {
  createTransactionSchema,
  deleteTransactionsSchema,
  getHistoricalTransactionsSchema,
  getTransactionsSchema,
  getTransactionsSummarySchema,
  updateTransactionParamsSchema,
  updateTransactionSchema,
} from '../schemas/transactions.schema';
import { getTransactions } from '../controllers/transaction/getTransactions.controller';
import { getTransactionsSummary } from '../controllers/transaction/getSummary.controller';
import { deleteTransacation } from '../controllers/transaction/delete.controller';
import { authMiddleware } from '../middlewares/auth.middleware';
import { getHistoricalTransactions } from '../controllers/transaction/getHistoricalTransactions.controller';
import updateTransaction from '../controllers/transaction/update.controller';

const transactionRoutes = async (fastify: FastifyInstance): Promise<void> => {
  fastify.addHook('preHandler', authMiddleware);

  fastify.route({
    method: 'POST',
    url: '/',
    schema: { body: zodToJsonSchema(createTransactionSchema) },
    handler: createTransaction,
  });

  fastify.route({
    method: 'GET',
    url: '/',
    schema: { querystring: zodToJsonSchema(getTransactionsSchema) },
    handler: getTransactions,
  });

  fastify.route({
    method: 'GET',
    url: '/summary',
    schema: { querystring: zodToJsonSchema(getTransactionsSummarySchema) },
    handler: getTransactionsSummary,
  });

  fastify.route({
    method: 'GET',
    url: '/historical',
    schema: { querystring: zodToJsonSchema(getHistoricalTransactionsSchema) },
    handler: getHistoricalTransactions,
  });

  fastify.route({
    method: 'DELETE',
    url: '/:id',
    schema: { params: zodToJsonSchema(deleteTransactionsSchema) },
    handler: deleteTransacation,
  });

  fastify.route({
  method: 'PUT',
  url: '/:id',
  schema: {
    params: zodToJsonSchema(updateTransactionParamsSchema), 
    body: zodToJsonSchema(updateTransactionSchema),         
  },
  handler: updateTransaction,
});

};

export default transactionRoutes;
