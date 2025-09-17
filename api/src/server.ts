import app from './app';
import initializeFirebaseAdmin from './config/firebase';
import { prismaConnect } from './config/prisma';
import { env } from './schemas/env';
import { initialiazeGlobalCategories } from './services/globalCategories.service';

const PORT = env.PORT;

initializeFirebaseAdmin();

const startServer = async () => {
  try {
    await prismaConnect();

    await initialiazeGlobalCategories();

    await app
      .listen({ port: PORT })
      .then(() => console.log(`Servidor rodando na porta ${PORT}`));
  } catch (err) {
    console.error(err);
  }
};

startServer();
