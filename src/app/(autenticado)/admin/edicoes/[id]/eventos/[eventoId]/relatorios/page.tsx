import { exigirAdmin } from '@/lib/auth';
import prisma from '@/lib/prisma';
import { notFound } from 'next/navigation';
import { EventNavbar } from '../components/EventNavbar';
import { ArrowLeft, BarChart3 } from 'lucide-react';
import RelatoriosClient from './RelatoriosClient';
import Link from 'next/link';

export default async function RelatoriosPage({
    params,
}: {
    params: Promise<{ id: string; eventoId: string }>;
}) {
  await exigirAdmin();
    const { id, eventoId } = await params;

    const evento = await prisma.evento.findUnique({
        where: { id: Number(eventoId) },
        include: {
            submissoes: {
                include: {
                    autores: {
                        include: {
                            curso: true,
                        },
                    },
                    temas: true,
                    atribuicoes: {
                        include: {
                            revisor: {
                                include: {
                                    departamento: {
                                        include: {
                                            UnidadeAcademica: true,
                                        },
                                    },
                                },
                            },
                        },
                    },
                },
            },

            atribuicoes: {
                include: {
                    submissao: {
                        include: {
                            temas: true,
                        },
                    },
                    revisor: {
                        include: {
                            departamento: {
                                include: {
                                    UnidadeAcademica: true,
                                },
                            },
                        },
                    },
                },
            },
        },
    });

    if (!evento) return notFound();

    console.log('ATRIBUICOES:', evento.atribuicoes.length);

    // ==========================
    // REVISORES
    // ==========================

    const revisoresMap = new Map<
        number,
        {
            id: number;
            nome: string;
            departamento: string;
            unidadeAcademica: string;
            totalTrabalhos: number;
            concluidas: number;
            pendentes: number;
        }
    >();

    for (const atribuicao of evento.atribuicoes) {
        const revisor = atribuicao.revisor;

        if (!revisoresMap.has(revisor.id)) {
            revisoresMap.set(revisor.id, {
                id: revisor.id,
                nome: revisor.nome,
                departamento:
                    revisor.departamento?.sigla ??
                    'Sem departamento',
                unidadeAcademica:
                    revisor.departamento?.UnidadeAcademica?.sigla ??
                    'Sem UA',
                totalTrabalhos: 0,
                concluidas: 0,
                pendentes: 0,
            });
        }

        const dadosRevisor = revisoresMap.get(revisor.id)!;

        dadosRevisor.totalTrabalhos += 1;

        if (atribuicao.status === 'CONCLUIDO') {
            dadosRevisor.concluidas += 1;
        } else {
            dadosRevisor.pendentes += 1;
        }
    }

    const revisores = Array.from(revisoresMap.values());

    // ==========================
    // ARTIGOS
    // ==========================

    const artigos = evento.submissoes.map((trabalho) => ({
        id: trabalho.id,
        titulo: trabalho.titulo,
        resumo: trabalho.resumo,
        status: trabalho.status,
        mediaFinal: trabalho.mediaFinal,

        autores: trabalho.autores.map((autor) => ({
            id: autor.id,
            nome: autor.nome,
            curso: autor.curso?.sigla ?? 'Sem curso',
        })),

        // O RelatoriosClient espera string[]
        temas: trabalho.temas.map((tema) => tema.nome),

        // Somente os revisores realmente atribuídos
        // a este trabalho.
        revisores: trabalho.atribuicoes.map((atribuicao) => ({
            id: atribuicao.revisor.id,
            nome: atribuicao.revisor.nome,
            departamento:
                atribuicao.revisor.departamento?.sigla ??
                'Sem departamento',
            unidadeAcademica:
                atribuicao.revisor.departamento?.UnidadeAcademica?.sigla ??
                'Sem UA',
            status: atribuicao.status,
            notaFinal: atribuicao.notaFinal,
            feedback: atribuicao.feedback,
        })),

        totalRevisores: trabalho.atribuicoes.length,

        avaliacoesConcluidas:
            trabalho.atribuicoes.filter(
                (atribuicao) =>
                    atribuicao.status === 'CONCLUIDO'
            ).length,

        avaliacoesPendentes:
            trabalho.atribuicoes.filter(
                (atribuicao) =>
                    atribuicao.status !== 'CONCLUIDO'
            ).length,
    }));

    // ==========================
    // INDICADORES
    // ==========================

    const totalTrabalhos = evento.submissoes.length;

    const trabalhosSubmetidos =
        evento.submissoes.filter(
            (trabalho) =>
                trabalho.status === 'SUBMETIDO'
        ).length;

    const trabalhosEmAvaliacao =
        evento.submissoes.filter(
            (trabalho) =>
                trabalho.status === 'EM_AVALIACAO'
        ).length;

    const trabalhosAceitos =
        evento.submissoes.filter(
            (trabalho) =>
                trabalho.status === 'ACEITO'
        ).length;

    const trabalhosRejeitados =
        evento.submissoes.filter(
            (trabalho) =>
                trabalho.status === 'REJEITADO'
        ).length;

    const avaliacoesConcluidas =
        evento.atribuicoes.filter(
            (atribuicao) =>
                atribuicao.status === 'CONCLUIDO'
        ).length;

    const avaliacoesPendentes =
        evento.atribuicoes.filter(
            (atribuicao) =>
                atribuicao.status !== 'CONCLUIDO'
        ).length;

    // ==========================
    // TEMAS
    // ==========================

    const temasMap = new Map<
        string,
        {
            id: number;
            nome: string;
            total: number;
        }
    >();

    for (const trabalho of evento.submissoes) {
        for (const tema of trabalho.temas) {
            if (!temasMap.has(tema.nome)) {
                temasMap.set(tema.nome, {
                    id: tema.id,
                    nome: tema.nome,
                    total: 0,
                });
            }

            temasMap.get(tema.nome)!.total += 1;
        }
    }

    const temas = Array.from(temasMap.values());

    // ==========================
    // STATUS
    // ==========================

    const status = [
        {
            nome: 'Submetido',
            total: trabalhosSubmetidos,
        },
        {
            nome: 'Em avaliação',
            total: trabalhosEmAvaliacao,
        },
        {
            nome: 'Aceito',
            total: trabalhosAceitos,
        },
        {
            nome: 'Rejeitado',
            total: trabalhosRejeitados,
        },
    ];

    // ==========================
    // MÉDIA DAS AVALIAÇÕES
    // ==========================

    const notas = evento.atribuicoes
        .filter(
            (atribuicao) =>
                atribuicao.status === 'CONCLUIDO' &&
                atribuicao.notaFinal !== null
        )
        .map(
            (atribuicao) =>
                atribuicao.notaFinal!
        );

    const mediaAvaliacoes =
        notas.length > 0
            ? notas.reduce(
                  (total, nota) => total + nota,
                  0
              ) / notas.length
            : 0;

    // ==========================
    // RENDER
    // ==========================

    return (
        <div className="max-w-7xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-700 pb-20">

            <header className="mb-10">

                <Link
                    href={`/admin/edicoes/${id}`}
                    className="group flex items-center gap-2 text-ufla-blue text-[10px] font-black uppercase tracking-[0.2em] mb-4 hover:text-blue-900 transition-colors"
                >
                    <ArrowLeft className="w-3 h-3 group-hover:-translate-x-1 transition-transform" />
                    Voltar para a Edição
                </Link>

                <div className="flex items-center gap-4">

                    <div className="p-3 bg-cyan-600 text-white rounded-2xl shadow-lg shadow-cyan-100">
                        <BarChart3 className="w-6 h-6" />
                    </div>

                    <div>

                        <h1 className="text-4xl font-black text-slate-900 tracking-tighter uppercase italic leading-none">
                            Relatórios
                        </h1>

                        <p className="text-slate-500 font-medium mt-1">
                            Indicadores e visualizações do evento{' '}
                            <span className="text-ufla-blue font-bold">
                                {evento.sigla}
                            </span>
                        </p>

                    </div>

                </div>

            </header>

            <EventNavbar
                edicaoId={id}
                eventoId={eventoId}
            />

            <RelatoriosClient
                indicadores={{
                    totalTrabalhos,
                    totalRevisores: revisores.length,
                    trabalhosSubmetidos,
                    trabalhosEmAvaliacao,
                    trabalhosAceitos,
                    trabalhosRejeitados,
                    avaliacoesConcluidas,
                    avaliacoesPendentes,
                    mediaAvaliacoes,
                }}
                status={status}
                revisores={revisores}
                artigos={artigos}
                temas={temas}
            />

        </div>
    );
}