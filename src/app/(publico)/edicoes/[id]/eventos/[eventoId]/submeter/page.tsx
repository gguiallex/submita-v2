import prisma from '@/lib/prisma';
import FormSubmissao from './FormSubmissao';
import { notFound, redirect } from 'next/navigation';
import { getUsuarioLogado } from '@/lib/auth';

export default async function SubmissaoPage({
    params
}: {
    params: Promise<{ id: string, eventoId: string }>
}) {
    const usuario = await getUsuarioLogado();

    if (!usuario) {
        redirect('/login');
    }

    // 1. Extrai os dois IDs do parâmetro da URL
    const { id, eventoId } = await params;

    const evento = await prisma.evento.findUnique({
        where: { id: Number(eventoId) },
        include: { temas: true }
    });

    const departamentos = await prisma.departamento.findMany({
        orderBy: { sigla: 'asc' }
    });

    const autores = await prisma.usuario.findMany({
        where: {
            ehAutor: true,
        },
        include: {
            departamento: true,
            curso: true,
        },
        orderBy: {
            nome: 'asc',
        },
    });

    if (!evento) return notFound();

    return (
        <main className="min-h-screen bg-slate-50 py-20 px-4">
            <div className="max-w-4xl mx-auto">
                <FormSubmissao
                    edicaoId={id}
                    eventoId={eventoId}
                    eventoSigla={evento.sigla}
                    temas={evento.temas}
                    autores={autores}
                    exigirResumo={evento.exigirResumo}
                    exigirPdf={evento.exigirPdf}
                    submissaoAnonima={evento.submissaoAnonima}
                />
            </div>
        </main>
    );
}