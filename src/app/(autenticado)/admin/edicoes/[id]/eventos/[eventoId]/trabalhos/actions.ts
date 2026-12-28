'use server';
import { exigirAdmin } from '@/lib/auth';

import prisma from '@/lib/prisma';
import { StatusSubmissao } from '@prisma/client';
import { revalidatePath } from 'next/cache';

export async function alterarStatusSubmissao(
    submissaoId: number,
    status: StatusSubmissao,
    edicaoId: string,
    eventoId: string
) {
  await exigirAdmin();
    await prisma.submissao.update({
        where: {
            id: submissaoId,
        },
        data: {
            status,
        },
    });

    revalidatePath(
        `/admin/edicoes/${edicaoId}/eventos/${eventoId}/trabalhos`
    );
}