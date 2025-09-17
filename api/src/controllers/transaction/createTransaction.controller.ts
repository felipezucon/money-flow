import type { FastifyReply, FastifyRequest } from 'fastify';
import { createTransactionSchema } from '../../schemas/transactions.schema';
import prisma from '../../config/prisma';

const createTransaction = async (
  request: FastifyRequest,
  reply: FastifyReply,
): Promise<void> => {
  const userId = request.userId;
  if (!userId) {
    reply.status(401).send({ error: 'Usuário não autenticado' });
    return;
  }

  const result = createTransactionSchema.safeParse(request.body);

  if (!result.success) {
    const errorMessage = result.error.errors[0].message || 'Validação inválida';

    reply.status(400).send({ error: errorMessage });
    return;
  }

  const data = result.data;

  try {
    const transactionCreated = await prisma.transaction.create({
      data: {
        description: data.description,
        amount: data.amount,
        date: data.date,
        type: data.type,
        userId: userId,
        categoryId: data.categoryId,
         
      },
    });

    reply
      .status(201)
      .send({ message: 'Transação criada com sucesso', transactionCreated });
  } catch (error) {
    request.log.error('Erro ao criar transação:', error);
    reply.status(500).send({ error: 'Erro interno no servidor' });
  }
};

export default createTransaction;
