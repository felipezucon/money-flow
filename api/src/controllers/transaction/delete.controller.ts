import type { FastifyReply, FastifyRequest } from 'fastify';
import type { deleteTransacationParams } from '../../schemas/transactions.schema';
import prisma from '../../config/prisma';

export const deleteTransacation = async (
  request: FastifyRequest<{ Params: deleteTransacationParams }>,
  reply: FastifyReply,
): Promise<void> => {
  const userId = request.userId;
  const { id } = request.params;

  if (!userId) {
    reply.status(401).send({ error: 'Usuário não autenticado' });
    return;
  }

  try {
    const transaction = await prisma.transaction.findFirst({
      where: {
        id,
        userId,
      },
    });

    if (!transaction) {
      reply.status(400).send({ error: 'ID de transação inválido' });
      return;
    }

    await prisma.transaction.delete({ where: { id } });
    reply.status(200).send({ message: 'Transação deletada com sucesso' });
  } catch (err) {
    request.log.error({ message: 'Erro ao deletar transação' });
    reply.status(500).send({ err: 'Erro do servidor' });
  }
};
