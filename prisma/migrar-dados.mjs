// Rode UMA vez, depois de fazer backup do banco: node --env-file=.env prisma/migrar-dados.mjs
// Converte senhas em texto puro para hash e padroniza o status das avaliações.
import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const db = new PrismaClient();

const usuarios = await db.usuario.findMany({ select: { id: true, email: true, senha: true } });
let convertidas = 0;

for (const u of usuarios) {
    const email = u.email.trim().toLowerCase();
    const jaTemHash = !u.senha || /^\$2[aby]\$/.test(u.senha);

    await db.usuario.update({
        where: { id: u.id },
        data: { email, ...(jaTemHash ? {} : { senha: await bcrypt.hash(u.senha, 12) }) },
    });

    if (!jaTemHash) convertidas++;
}

const { count } = await db.atribuicao.updateMany({
    where: { status: 'CONCLUIDA' },
    data: { status: 'CONCLUIDO' },
});

await db.usuario.updateMany({ where: { role: 'REVISOR' }, data: { ehRevisor: true } });

console.log(`Senhas convertidas: ${convertidas}. Avaliações padronizadas: ${count}.`);
await db.$disconnect();
