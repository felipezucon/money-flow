import type { FastifyReply, FastifyRequest } from 'fastify';
import type { GetHistoricalTransactionsQuery } from '../../schemas/transactions.schema';
import dayjs from 'dayjs';
import utc from 'dayjs/plugin/utc';
import prisma from '../../config/prisma';
import 'dayjs/locale/pt-br';

dayjs.extend(utc);
dayjs.locale('PT-BR');

export const getHistoricalTransactions = async (
  request: FastifyRequest<{ Querystring: GetHistoricalTransactionsQuery }>,
  reply: FastifyReply,
): Promise<void> => {
  const userId = request.userId;

  if (!userId) {
    reply.status(401).send({ error: 'Usuário não autenticado' });
    return;
  }

  const { month, year, months = 6 } = request.query;

  const baseDate = new Date(year, month - 1, 1);

  const startDate = dayjs
    .utc(baseDate)
    .subtract(month - 1, 'month')
    .startOf('month')
    .toDate();

  const endDate = dayjs.utc(baseDate).endOf('month').toDate();

  try {
    const transactions = await prisma.transaction.findMany({
      where: {
        userId,
        date: {
          gte: startDate,
          lte: endDate,
        },
      },
      select: {
        amount: true,
        type: true,
        date: true,
      },
    });

    const monthlyData = Array.from({ length: months }, (_, i) => {
      const date = dayjs.utc(baseDate).subtract(months - 1 - i, 'month');

      return {
        name: date.format('MMM/YYYY'),
        income: 0,
        expenses: 0,
      };
    });

    // biome-ignore lint/complexity/noForEach: <explanation>
    transactions.forEach((transactions) => {
      const monthKey = dayjs.utc(transactions.date).format('MMM/YYYY');
      const monthData = monthlyData.find((m) => m.name === monthKey);

      if(monthData){
        if(transactions.type === 'income'){
            monthData.income += transactions.amount
        } else {
            monthData.expenses += transactions.amount
        }
      }
    });

reply.send({ historial: monthlyData})

  } catch (err) {}
};
