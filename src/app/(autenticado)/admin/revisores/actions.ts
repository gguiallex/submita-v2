'use server'
import { exigirAdmin } from '@/lib/auth';

import prisma from '@/lib/prisma';
import { revalidatePath } from 'next/cache';

export async function salvarRevisorMestre(formData: FormData) {
  await exigirAdmin();
    const nome = formData.get('nome') as string;
    const email = formData.get('email') as string;
    const departamentoId = Number(formData.get('departamentoId'));
    const temasIds = JSON.parse(formData.get('temasData') as string) as number[];

    await prisma.usuario.upsert({
        where: { email },
        update: {
            nome,
            departamentoId,
            role: 'REVISOR',
            ehRevisor: true,
            especialidades: {
                set: [], // Reseta as expertises para atualizar
                connect: temasIds.map(id => ({ id }))
            }
        },
        create: {
            nome,
            email,
            departamentoId,
            role: 'REVISOR',
            ehRevisor: true,
            especialidades: {
                connect: temasIds.map(id => ({ id }))
            }
        }
    });

    revalidatePath('/admin/revisores');
}

export async function excluirRevisorMestre(id: number) {
  await exigirAdmin();
    await prisma.usuario.delete({
        where: { id }
    });
    revalidatePath('/admin/revisores');
}