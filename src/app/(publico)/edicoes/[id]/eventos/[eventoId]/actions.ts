'use server';

import prisma from '@/lib/prisma';
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { getUsuarioLogado } from '@/lib/auth';

export async function submeterTrabalho(formData: FormData) {
  const usuario = await getUsuarioLogado();

  if (!usuario) {
    redirect('/login');
  }

  const titulo = formData.get('titulo') as string;
  const resumo = formData.get('resumo') as string;
  const palavrasChave = formData.get('palavrasChave') as string;
  const eventoId = Number(formData.get('eventoId'));

  const temasDataRaw = formData.get('temasData') as string;

  const temasIdsArray = JSON.parse(
    temasDataRaw || '[]'
  ) as number[];

  const autoresIds = JSON.parse(
    (formData.get('autoresData') as string) || '[]'
  ) as number[];

  const arquivo = formData.get('arquivo') as File;

  const nomeArquivo =
    arquivo && arquivo.name !== 'undefined'
      ? arquivo.name
      : null;

  if (!autoresIds.includes(usuario.id)) {
    autoresIds.push(usuario.id);
  }

  await prisma.submissao.create({
    data: {
      titulo,
      resumo,
      palavrasChave,
      arquivoUrl: nomeArquivo,
      status: 'SUBMETIDO',

      evento: {
        connect: {
          id: eventoId,
        },
      },

      autores: {
        connect: autoresIds.map(id => ({
          id,
        })),
      },

    temas: {
      connect: temasIdsArray.map((id) => ({
        id,
      })),
    },
  },
  });

revalidatePath('/autor');

redirect('/autor');
}