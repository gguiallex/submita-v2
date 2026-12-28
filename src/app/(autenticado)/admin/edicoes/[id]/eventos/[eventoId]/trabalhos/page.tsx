import { exigirAdmin } from '@/lib/auth';
import prisma from '@/lib/prisma';
import Link from 'next/link';
import { EventNavbar } from '../components/EventNavbar';
import {
    ArrowLeft,
    FileSearch,
    FileText,
    User,
    Clock,
    CheckCircle2,
    XCircle,
    ChevronRight,
    Search,
    CircleDashed,
} from 'lucide-react';

import { StatusSubmissao } from '@prisma/client';
import { alterarStatusSubmissao } from './actions';

export default async function TrabalhosEventoPage({
    params,
}: {
    params: Promise<{ id: string; eventoId: string }>;
}) {
  await exigirAdmin();
    const { id, eventoId } = await params;

    const evento = await prisma.evento.findUnique({
        where: {
            id: Number(eventoId),
        },
        include: {
            submissoes: {
                include: {
                    autores: {
                        include: {
                            curso: true,
                            departamento: true,
                        },
                    },
                    temas: true,
                },
                orderBy: {
                    createdAt: 'desc',
                },
            },
        },
    });

    if (!evento) {
        return (
            <div className="p-8 text-center font-bold text-red-500">
                Evento não encontrado
            </div>
        );
    }

    return (
        <div className="max-w-7xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-700 pb-20">

            {/* HEADER */}
            <header className="mb-10">
                <Link
                    href={`/admin/edicoes/${id}`}
                    className="group flex items-center gap-2 text-ufla-blue text-[10px] font-black uppercase tracking-[0.2em] mb-4 hover:text-blue-900 transition-colors"
                >
                    <ArrowLeft className="w-3 h-3 group-hover:-translate-x-1 transition-transform" />
                    Voltar para a Edição
                </Link>

                <div className="flex items-center gap-4">
                    <div className="p-3 bg-amber-600 text-white rounded-2xl shadow-lg shadow-amber-100">
                        <FileSearch className="w-6 h-6" />
                    </div>

                    <div>
                        <h1 className="text-4xl font-black text-slate-900 tracking-tighter uppercase italic leading-none">
                            Trabalhos Recebidos
                        </h1>

                        <p className="text-slate-500 font-medium mt-1">
                            Listagem de submissões para{' '}
                            <span className="text-ufla-blue font-bold">
                                {evento.sigla}
                            </span>
                        </p>
                    </div>
                </div>
            </header>


            {/* NAVBAR DO EVENTO */}

            <EventNavbar
                edicaoId={id}
                eventoId={eventoId}
            />


            {/* RESUMO DOS STATUS */}

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">

                <StatusResumo
                    label="Total"
                    quantidade={evento.submissoes.length}
                    classe="bg-slate-50 text-slate-700 border-slate-200"
                />

                <StatusResumo
                    label="Submetidos"
                    quantidade={
                        evento.submissoes.filter(
                            (s) => s.status === StatusSubmissao.SUBMETIDO
                        ).length
                    }
                    classe="bg-blue-50 text-blue-700 border-blue-100"
                />

                <StatusResumo
                    label="Aceitos"
                    quantidade={
                        evento.submissoes.filter(
                            (s) => s.status === StatusSubmissao.ACEITO
                        ).length
                    }
                    classe="bg-green-50 text-green-700 border-green-100"
                />

                <StatusResumo
                    label="Rejeitados"
                    quantidade={
                        evento.submissoes.filter(
                            (s) => s.status === StatusSubmissao.REJEITADO
                        ).length
                    }
                    classe="bg-red-50 text-red-700 border-red-100"
                />

            </div>


            {/* LISTA DE SUBMISSÕES */}

            <div className="space-y-4">

                {evento.submissoes.map((submissao) => (

                    <div
                        key={submissao.id}
                        className="group bg-white border border-slate-200 p-8 rounded-[2.5rem] shadow-sm hover:shadow-xl hover:border-amber-500 transition-all"
                    >

                        <div className="flex flex-col lg:flex-row justify-between gap-8">

                            {/* CONTEÚDO PRINCIPAL */}

                            <div className="flex-1 space-y-4">

                                {/* ID + DATA + STATUS */}

                                <div className="flex flex-wrap items-center gap-3">

                                    <span className="bg-amber-50 text-amber-600 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border border-amber-100">
                                        #{submissao.id}
                                    </span>

                                    <div className="flex items-center gap-1.5 text-slate-400">
                                        <Clock className="w-3 h-3" />

                                        <span className="text-[10px] font-bold uppercase tracking-widest">
                                            Submetido em{' '}
                                            {submissao.createdAt.toLocaleDateString(
                                                'pt-BR'
                                            )}
                                        </span>
                                    </div>

                                    <StatusBadge
                                        status={submissao.status}
                                    />

                                </div>


                                {/* TÍTULO */}

                                <h2 className="text-2xl font-black text-slate-800 tracking-tight leading-tight">
                                    {submissao.titulo}
                                </h2>


                                {/* AUTORES */}

                                <div>

                                    <p className="text-[9px] font-black uppercase tracking-widest text-slate-400 mb-2">
                                        Autores
                                    </p>

                                    <div className="flex flex-wrap gap-3">

                                        {submissao.autores.map((autor) => (

                                            <div
                                                key={autor.id}
                                                className="flex items-start gap-2 bg-slate-50 px-3 py-2 rounded-xl border border-slate-100"
                                            >

                                                <User className="w-3.5 h-3.5 text-slate-400 mt-0.5" />

                                                <div>

                                                    <p className="text-xs font-bold text-slate-700">
                                                        {autor.nome}
                                                    </p>

                                                    <p className="text-[9px] text-slate-400 font-medium">
                                                        {autor.email}
                                                    </p>

                                                    {(autor.curso || autor.departamento) && (
                                                        <p className="text-[9px] text-slate-400 mt-0.5">
                                                            {autor.curso?.sigla ??
                                                                autor.departamento?.sigla}
                                                        </p>
                                                    )}

                                                </div>

                                            </div>

                                        ))}

                                    </div>

                                </div>


                                {/* TEMAS */}

                                {submissao.temas.length > 0 && (

                                    <div className="flex flex-wrap gap-2">

                                        {submissao.temas.map((tema) => (

                                            <span
                                                key={tema.id}
                                                className="text-[9px] font-black uppercase tracking-widest text-ufla-blue/60 italic"
                                            >
                                                #{tema.nome}
                                            </span>

                                        ))}

                                    </div>

                                )}

                            </div>


                            {/* AÇÕES */}

                            <div className="flex flex-row lg:flex-col justify-end gap-3 min-w-[250px]">

                                {/* VISUALIZAR */}

                                <Link
                                    href={`/admin/edicoes/${id}/eventos/${eventoId}/trabalhos/${submissao.id}`}
                                    className="group flex-1 flex items-center justify-center gap-3 bg-gradient-to-r from-slate-900 to-slate-800 text-white py-4 px-6 rounded-[1.5rem] font-black text-[10px] uppercase tracking-[0.18em] hover:from-ufla-blue hover:to-blue-900 transition-all duration-300 shadow-lg hover:shadow-xl active:scale-[0.98]"
                                >

                                    <div className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center group-hover:bg-white/20 transition-all">
                                        <FileText className="w-4 h-4" />
                                    </div>

                                    <div className="flex flex-col items-start">

                                        <span className="text-[9px] text-white/60 font-bold tracking-widest">
                                            Abrir submissão
                                        </span>

                                        <span className="text-xs font-black uppercase">
                                            Visualizar Trabalho
                                        </span>

                                    </div>

                                    <ChevronRight className="w-4 h-4 ml-auto group-hover:translate-x-1 transition-transform" />

                                </Link>


                                {/* ACEITAR */}

                                {submissao.status !== StatusSubmissao.ACEITO && (

                                    <form
                                        action={async () => {
                                            'use server';

                                            await alterarStatusSubmissao(
                                                submissao.id,
                                                StatusSubmissao.ACEITO,
                                                id,
                                                eventoId
                                            );
                                        }}
                                    >

                                        <button
                                            type="submit"
                                            className="w-full flex items-center justify-center gap-2 bg-green-600 text-white py-4 px-5 rounded-[1.5rem] font-black text-[10px] uppercase tracking-widest hover:bg-green-700 transition-all shadow-md hover:shadow-lg active:scale-[0.98]"
                                        >
                                            <CheckCircle2 className="w-4 h-4" />
                                            Aceitar Trabalho
                                        </button>

                                    </form>

                                )}


                                {/* REJEITAR */}

                                {submissao.status !== StatusSubmissao.REJEITADO && (

                                    <form
                                        action={async () => {
                                            'use server';

                                            await alterarStatusSubmissao(
                                                submissao.id,
                                                StatusSubmissao.REJEITADO,
                                                id,
                                                eventoId
                                            );
                                        }}
                                    >

                                        <button
                                            type="submit"
                                            className="w-full flex items-center justify-center gap-2 bg-red-50 text-red-600 border border-red-100 py-4 px-5 rounded-[1.5rem] font-black text-[10px] uppercase tracking-widest hover:bg-red-100 transition-all active:scale-[0.98]"
                                        >
                                            <XCircle className="w-4 h-4" />
                                            Rejeitar Trabalho
                                        </button>

                                    </form>

                                )}

                            </div>

                        </div>

                    </div>

                ))}


                {/* NENHUM TRABALHO */}

                {evento.submissoes.length === 0 && (

                    <div className="py-24 text-center bg-slate-50 rounded-[3rem] border-2 border-dashed border-slate-200">

                        <Search className="w-12 h-12 text-slate-300 mx-auto mb-4 opacity-50" />

                        <p className="text-slate-400 font-bold uppercase tracking-widest text-xs">
                            Nenhum trabalho submetido para este evento ainda.
                        </p>

                    </div>

                )}

            </div>

        </div>
    );
}


/* =========================================================
   COMPONENTE - RESUMO DE STATUS
========================================================= */

function StatusResumo({
    label,
    quantidade,
    classe,
}: {
    label: string;
    quantidade: number;
    classe: string;
}) {
    return (
        <div
            className={`border rounded-2xl px-5 py-4 ${classe}`}
        >
            <p className="text-[9px] font-black uppercase tracking-widest opacity-70">
                {label}
            </p>

            <p className="text-2xl font-black mt-1">
                {quantidade}
            </p>
        </div>
    );
}


/* =========================================================
   COMPONENTE - BADGE DE STATUS
========================================================= */

function StatusBadge({
    status,
}: {
    status: StatusSubmissao;
}) {

    switch (status) {

        case StatusSubmissao.ACEITO:

            return (
                <span className="flex items-center gap-1.5 bg-green-50 text-green-700 px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest border border-green-100">
                    <CheckCircle2 className="w-3 h-3" />
                    Aceito
                </span>
            );

        case StatusSubmissao.REJEITADO:

            return (
                <span className="flex items-center gap-1.5 bg-red-50 text-red-700 px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest border border-red-100">
                    <XCircle className="w-3 h-3" />
                    Rejeitado
                </span>
            );

        case StatusSubmissao.EM_AVALIACAO:

            return (
                <span className="flex items-center gap-1.5 bg-amber-50 text-amber-700 px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest border border-amber-100">
                    <CircleDashed className="w-3 h-3" />
                    Em revisão
                </span>
            );

        default:

            return (
                <span className="flex items-center gap-1.5 bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest border border-blue-100">
                    <Clock className="w-3 h-3" />
                    Submetido
                </span>
            );
    }
}