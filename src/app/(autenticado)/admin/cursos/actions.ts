'use server'
import { exigirAdmin } from '@/lib/auth';

import prisma from '@/lib/prisma';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

export async function salvarCurso(formData: FormData) {
  await exigirAdmin();
    const id = formData.get('id');
    const sigla = formData.get('sigla') as string;
    const nome = formData.get('nome') as string;
    const unidadeAcademicaId = Number(
        formData.get('unidadeAcademicaId')
    );

    if (id) {
        await prisma.curso.update({
            where: { id: Number(id) },
            data: {
                sigla,
                nome,
                unidadeAcademicaId: unidadeAcademicaId,
            },
        });
    } else {
        await prisma.curso.create({
            data: {
                sigla,
                nome,
                unidadeAcademicaId: unidadeAcademicaId,
            },
        });
    }

    revalidatePath('/admin/cursos');
    redirect('/admin/cursos');
}

export async function excluirCurso(id: number) {
  await exigirAdmin();
  try {
    await prisma.curso.delete({ where: { id } });
    revalidatePath('/admin/cursos');
  } catch (error) {
    throw new Error("Não é possível excluir: existem usuários ou autores vinculados.");
  }
}