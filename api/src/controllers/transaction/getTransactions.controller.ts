import type { FastifyReply, FastifyRequest } from 'fastify';
import type { GetTransactionsQuery } from '../../schemas/transactions.schema';
import type { TransactionFilter } from '../../types/transactions.type';
import dayjs from 'dayjs';
import utc from 'dayjs/plugin/utc';
import prisma from '../../config/prisma';

dayjs.extend(utc);

export const getTransactions = async (
  request: FastifyRequest<{ Querystring: GetTransactionsQuery }>,
  reply: FastifyReply,
): Promise<void> => {
  const userId = request.userId;
  if (!userId) {
    reply.status(401).send({ error: 'Usuário não autenticado' });
    return;
  }

  const { month, year, categoryId, type } = request.query;

  const filters: TransactionFilter = { userId };

if (month && year) {
  const startDate = dayjs.utc(`${year}-${month}-01`).startOf('month').toDate();
  const endDate = dayjs.utc(startDate).endOf('month').toDate();
  filters.date = { gte: startDate, lte: endDate };
}

if (categoryId) {
  filters.categoryId = categoryId;
}

if (type) {
  filters.type = type;
}

  try {
    const transactions = await prisma.transaction.findMany({
      where: filters,
      orderBy: { date: 'desc' },
      include: {
        category: {
          select: { color: true, name: true, type: true },
        },
      },
    });

    reply.send(transactions);
  } catch (err) {
    console.error('❌ Erro real:', err);
    request.log.error({ err }, 'Erro ao trazer transações');
    reply.status(500).send({ error: 'Erro do servidor' });
  }
};
