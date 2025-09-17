import type { FastifyReply, FastifyRequest } from 'fastify';
import prisma from '../../config/prisma';
import {
  createTransactionSchema,
  updateTransactionSchema,
} from '../../schemas/transactions.schema';

const updateTransaction = async (
  request: FastifyRequest<{ Params: { id: string } }>,
  reply: FastifyReply,
): Promise<void> => {
  const userId = request.userId;
  const { id } = request.params;

  if (!userId) {
    reply.status(401).send({ error: 'Usuário não autenticado' });
    return;
  }

  const result = updateTransactionSchema.safeParse(request.body);

  if (!result.success) {
    const errorMessage = result.error.errors[0].message || 'Dados inválidos';
    reply.status(400).send({ error: errorMessage });
    return;
  }

  const data = result.data;

  try {
    const existingTransaction = await prisma.transaction.findUnique({
      where: { id },
    });

    if (!existingTransaction || existingTransaction.userId !== userId) {
      reply.status(404).send({ error: 'Transação não encontrada ou não autorizada' });
      return;
    }

    const updatedTransaction = await prisma.transaction.update({
      where: { id },
      data: {
        description: data.description,
        amount: data.amount,
        date: data.date,
        type: data.type,
        categoryId: data.categoryId,
      },
    });

    reply.status(200).send({ message: 'Transação atualizada com sucesso', updatedTransaction });
  } catch (error) {
    request.log.error('Erro ao atualizar transação:', error);
    reply.status(500).send({ error: 'Erro interno no servidor' });
  }
};

export default updateTransaction;
