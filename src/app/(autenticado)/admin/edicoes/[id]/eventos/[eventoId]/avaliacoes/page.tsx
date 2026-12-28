import { exigirAdmin } from '@/lib/auth';
import prisma from '@/lib/prisma';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import BotaoImprimir from '../BotaoImprimir';
import {
    ArrowLeft,
    ClipboardCheck,
    FileText,
    User,
    CheckCircle2,
    Clock3,
} from 'lucide-react';

export default async function AvaliacoesPage({
    params,
}: {
    params: Promise<{
        id: string;
        eventoId: string;
    }>;
}) {
  await exigirAdmin();
    const { id, eventoId } = await params;

    const evento = await prisma.evento.findUnique({
        where: {
            id: Number(eventoId),
        },
        include: {
            edicao: true,
            atribuicoes: {
                include: {
                    submissao: {
                        select: {
                            id: true,
                            titulo: true,
                            status: true,
                        },
                    },
                    revisor: {
                        include: {
                            curso: true,
                            departamento: true,
                        },
                    },
                },
                orderBy: {
                    dataAtribuicao: 'asc',
                },
            },
        },
    });

    if (!evento) {
        return notFound();
    }

    return (
        <div className="max-w-7xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-700 pb-20">

            {/* HEADER DA PÁGINA — NÃO IMPRIME */}
            <header className="mb-10 print:hidden">

                <Link
                    href={`/admin/edicoes/${id}/eventos/${eventoId}`}
                    className="group flex items-center gap-2 text-ufla-blue text-[10px] font-black uppercase tracking-[0.2em] mb-4 hover:text-blue-900 transition-colors"
                >
                    <ArrowLeft className="w-3 h-3 group-hover:-translate-x-1 transition-transform" />
                    Voltar para o Evento
                </Link>

                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">

                    <div className="flex items-center gap-4">

                        <div className="p-3 bg-blue-600 text-white rounded-2xl shadow-lg shadow-blue-100">
                            <ClipboardCheck className="w-6 h-6" />
                        </div>

                        <div>

                            <h1 className="text-4xl font-black text-slate-900 tracking-tighter uppercase italic leading-none">
                                Avaliações
                            </h1>

                            <p className="text-slate-500 font-medium mt-1">
                                Avaliações e atribuições do evento{' '}
                                <span className="text-ufla-blue font-bold">
                                    {evento.sigla}
                                </span>
                            </p>

                        </div>

                    </div>

                    <BotaoImprimir />

                </div>

            </header>


            {/* DOCUMENTO DE AVALIAÇÕES */}
            <main
                id="avaliacoes-documento"
                className="bg-transparent"
            >

                {/* CABEÇALHO DO DOCUMENTO */}

                <section className="bg-white border border-slate-200 rounded-[3rem] shadow-sm p-10 md:p-14 mb-8 print:border-none print:shadow-none print:p-0 print:rounded-none print:mb-10">

                    <div className="text-center">

                        <div className="inline-flex items-center justify-center p-4 bg-blue-50 text-blue-600 rounded-2xl mb-6 print:hidden">
                            <ClipboardCheck className="w-8 h-8" />
                        </div>

                        <p className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400 mb-3">
                            Relatório de Avaliações
                        </p>

                        <h2 className="text-4xl md:text-5xl font-black uppercase italic tracking-tighter text-slate-900">
                            {evento.sigla} {evento.edicao.ano}
                        </h2>

                        <p className="text-lg font-bold text-slate-500 mt-3">
                            {evento.titulo}
                        </p>

                    </div>

                </section>


                {/* RESUMO */}

                <section className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8 print:grid-cols-3">

                    <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm print:rounded-none print:shadow-none">
                        <p className="text-[9px] font-black uppercase tracking-[0.2em] text-slate-400">
                            Total de atribuições
                        </p>

                        <p className="text-3xl font-black text-slate-900 mt-2">
                            {evento.atribuicoes.length}
                        </p>
                    </div>

                    <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm print:rounded-none print:shadow-none">
                        <p className="text-[9px] font-black uppercase tracking-[0.2em] text-slate-400">
                            Concluídas
                        </p>

                        <p className="text-3xl font-black text-emerald-600 mt-2">
                            {
                                evento.atribuicoes.filter(
                                    (atribuicao) =>
                                        atribuicao.status === 'CONCLUIDO'
                                ).length
                            }
                        </p>
                    </div>

                    <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm print:rounded-none print:shadow-none">
                        <p className="text-[9px] font-black uppercase tracking-[0.2em] text-slate-400">
                            Pendentes
                        </p>

                        <p className="text-3xl font-black text-amber-600 mt-2">
                            {
                                evento.atribuicoes.filter(
                                    (atribuicao) =>
                                        atribuicao.status !== 'CONCLUIDO'
                                ).length
                            }
                        </p>
                    </div>

                </section>


                {/* LISTA DE AVALIAÇÕES */}

                <section className="bg-white border border-slate-200 rounded-[3rem] shadow-sm overflow-hidden print:border-none print:shadow-none print:rounded-none">

                    {/* CABEÇALHO */}

                    <div className="hidden md:grid grid-cols-[40px_1.8fr_1.3fr_0.8fr_0.7fr_0.9fr_2fr] gap-3 px-6 py-5 bg-slate-50 border-b border-slate-200 print:grid print:grid-cols-[30px_1.8fr_1.3fr_0.8fr_0.7fr_0.9fr_2fr] print:bg-slate-100">

                        <div className="text-[9px] font-black uppercase tracking-[0.15em] text-slate-400">
                            Nº
                        </div>

                        <div className="text-[9px] font-black uppercase tracking-[0.15em] text-slate-400">
                            Trabalho
                        </div>

                        <div className="text-[9px] font-black uppercase tracking-[0.15em] text-slate-400">
                            Revisor
                        </div>

                        <div className="text-[9px] font-black uppercase tracking-[0.15em] text-slate-400">
                            Status
                        </div>

                        <div className="text-[9px] font-black uppercase tracking-[0.15em] text-slate-400">
                            Nota
                        </div>

                        <div className="text-[9px] font-black uppercase tracking-[0.15em] text-slate-400">
                            Data
                        </div>

                        <div className="text-[9px] font-black uppercase tracking-[0.15em] text-slate-400">
                            Feedback
                        </div>

                    </div>


                    {/* ATRIBUIÇÕES */}

                    {evento.atribuicoes.map((atribuicao, index) => {

                        const concluida =
                            atribuicao.status === 'CONCLUIDO';

                        return (
                            <article
                                key={atribuicao.id}
                                className="grid grid-cols-1 md:grid-cols-[40px_1.8fr_1.3fr_0.8fr_0.7fr_0.9fr_2fr] gap-4 md:gap-3 px-6 py-6 border-b border-slate-100 last:border-b-0 print:grid print:grid-cols-[30px_1.8fr_1.3fr_0.8fr_0.7fr_0.9fr_2fr] print:gap-3 print:px-4 print:py-4 print:break-inside-avoid"
                            >

                                {/* NÚMERO */}

                                <div className="flex items-start gap-3 md:block">

                                    <span className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center text-xs font-black print:w-auto print:h-auto print:bg-transparent print:text-slate-700 print:justify-start">
                                        {index + 1}
                                    </span>

                                    <span className="md:hidden text-[9px] font-black uppercase tracking-widest text-slate-400 pt-2 print:hidden">
                                        Avaliação
                                    </span>

                                </div>


                                {/* TRABALHO */}

                                <div>

                                    <div className="md:hidden text-[9px] font-black uppercase tracking-[0.2em] text-slate-400 mb-1 print:hidden">
                                        Trabalho
                                    </div>

                                    <div className="flex items-start gap-2">

                                        <FileText className="w-4 h-4 text-ufla-blue shrink-0 mt-0.5 md:hidden print:hidden" />

                                        <div>

                                            <p className="text-sm font-black text-slate-900 leading-relaxed">
                                                {atribuicao.submissao.titulo}
                                            </p>

                                            <p className="text-[10px] text-slate-400 font-bold mt-1">
                                                #{atribuicao.submissao.id}
                                            </p>

                                        </div>

                                    </div>

                                </div>


                                {/* REVISOR */}

                                <div>

                                    <div className="md:hidden text-[9px] font-black uppercase tracking-[0.2em] text-slate-400 mb-1 print:hidden">
                                        Revisor
                                    </div>

                                    <div className="flex items-start gap-2">

                                        <User className="w-4 h-4 text-indigo-500 shrink-0 mt-0.5 md:hidden print:hidden" />

                                        <div>

                                            <p className="text-sm font-black text-slate-700">
                                                {atribuicao.revisor.nome}
                                            </p>

                                            {(atribuicao.revisor.curso ||
                                                atribuicao.revisor.departamento) && (
                                                <p className="text-[10px] font-bold text-slate-400 mt-1">
                                                    {atribuicao.revisor.curso?.sigla ??
                                                        atribuicao.revisor.departamento?.sigla}
                                                </p>
                                            )}

                                        </div>

                                    </div>

                                </div>


                                {/* STATUS */}

                                <div>

                                    <div className="md:hidden text-[9px] font-black uppercase tracking-[0.2em] text-slate-400 mb-1 print:hidden">
                                        Status
                                    </div>

                                    <span
                                        className={
                                            concluida
                                                ? 'inline-flex items-center gap-1.5 bg-emerald-50 text-emerald-700 border border-emerald-100 px-2.5 py-1.5 rounded-lg text-[9px] font-black uppercase tracking-widest'
                                                : 'inline-flex items-center gap-1.5 bg-amber-50 text-amber-700 border border-amber-100 px-2.5 py-1.5 rounded-lg text-[9px] font-black uppercase tracking-widest'
                                        }
                                    >
                                        {concluida ? (
                                            <CheckCircle2 className="w-3 h-3" />
                                        ) : (
                                            <Clock3 className="w-3 h-3" />
                                        )}

                                        {concluida
                                            ? 'Concluída'
                                            : 'Pendente'}
                                    </span>

                                </div>


                                {/* NOTA */}

                                <div>

                                    <div className="md:hidden text-[9px] font-black uppercase tracking-[0.2em] text-slate-400 mb-1 print:hidden">
                                        Nota
                                    </div>

                                    <span className="text-sm font-black text-slate-800">
                                        {atribuicao.notaFinal !== null &&
                                        atribuicao.notaFinal !== undefined
                                            ? atribuicao.notaFinal.toFixed(2)
                                            : '—'}
                                    </span>

                                </div>


                                {/* DATA */}

                                <div>

                                    <div className="md:hidden text-[9px] font-black uppercase tracking-[0.2em] text-slate-400 mb-1 print:hidden">
                                        Data
                                    </div>

                                    <span className="text-xs font-bold text-slate-500">
                                        {atribuicao.dataAtribuicao
                                            ? new Date(
                                                  atribuicao.dataAtribuicao
                                              ).toLocaleDateString('pt-BR')
                                            : '—'}
                                    </span>

                                </div>


                                {/* FEEDBACK */}

                                <div className="min-w-0">

                                    <div className="md:hidden text-[9px] font-black uppercase tracking-[0.2em] text-slate-400 mb-1 print:hidden">
                                        Feedback
                                    </div>

                                    <p className="text-xs font-medium text-slate-600 leading-relaxed">
                                        {atribuicao.feedback?.trim()
                                            ? atribuicao.feedback
                                            : '—'}
                                    </p>

                                </div>

                            </article>
                        );
                    })}


                    {/* NENHUMA ATRIBUIÇÃO */}

                    {evento.atribuicoes.length === 0 && (

                        <div className="py-24 text-center">

                            <ClipboardCheck className="w-12 h-12 text-slate-300 mx-auto mb-4 print:hidden" />

                            <h3 className="text-lg font-black text-slate-500 uppercase tracking-tight">
                                Nenhuma avaliação encontrada
                            </h3>

                            <p className="text-sm text-slate-400 mt-2">
                                Ainda não existem avaliações ou atribuições
                                cadastradas para este evento.
                            </p>

                        </div>

                    )}

                </section>


                {/* RODAPÉ */}

                <footer className="mt-12 pt-8 border-t border-slate-200 text-center print:mt-10">

                    <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">
                        SUBMITA — Sistema de Gestão de Submissões Acadêmicas
                    </p>

                    <p className="text-xs text-slate-400 mt-2">
                        {evento.sigla} · {evento.edicao.ano} ·{' '}
                        {evento.atribuicoes.length}{' '}
                        {evento.atribuicoes.length === 1
                            ? 'avaliação registrada'
                            : 'avaliações registradas'}
                    </p>

                </footer>

            </main>

        </div>
    );
}