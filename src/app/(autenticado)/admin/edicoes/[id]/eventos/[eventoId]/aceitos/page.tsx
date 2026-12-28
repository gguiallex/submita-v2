import { exigirAdmin } from '@/lib/auth';
import prisma from '@/lib/prisma';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import BotaoImprimir from '../BotaoImprimir';
import {
    ArrowLeft,
    CheckCircle2,
    FileText,
    GraduationCap,
} from 'lucide-react';

export default async function AceitosPage({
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
            submissoes: {
                where: {
                    status: 'ACEITO',
                },
                include: {
                    autores: {
                        include: {
                            curso: true,
                            departamento: true,
                        },
                    },
                },
                orderBy: {
                    titulo: 'asc',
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

                        <div className="p-3 bg-emerald-600 text-white rounded-2xl shadow-lg shadow-emerald-100">
                            <CheckCircle2 className="w-6 h-6" />
                        </div>

                        <div>

                            <h1 className="text-4xl font-black text-slate-900 tracking-tighter uppercase italic leading-none">
                                Trabalhos Aceitos
                            </h1>

                            <p className="text-slate-500 font-medium mt-1">
                                Lista de trabalhos aceitos no evento{' '}
                                <span className="text-ufla-blue font-bold">
                                    {evento.sigla}
                                </span>
                            </p>

                        </div>

                    </div>

                    <BotaoImprimir />

                </div>

            </header>


            {/* DOCUMENTO DE TRABALHOS ACEITOS */}
            <main
                id="aceitos-documento"
                className="bg-transparent"
            >

                {/* CABEÇALHO DO DOCUMENTO */}

                <section className="bg-white border border-slate-200 rounded-[3rem] shadow-sm p-10 md:p-14 mb-8 print:border-none print:shadow-none print:p-0 print:rounded-none print:mb-10">

                    <div className="text-center">

                        <div className="inline-flex items-center justify-center p-4 bg-emerald-50 text-emerald-600 rounded-2xl mb-6 print:hidden">
                            <CheckCircle2 className="w-8 h-8" />
                        </div>

                        <p className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400 mb-3">
                            Lista de Trabalhos Aceitos
                        </p>

                        <h2 className="text-4xl md:text-5xl font-black uppercase italic tracking-tighter text-slate-900">
                            {evento.sigla} {evento.edicao.ano}
                        </h2>

                        <p className="text-lg font-bold text-slate-500 mt-3">
                            {evento.titulo}
                        </p>

                    </div>

                </section>


                {/* LISTA */}

                <section className="bg-white border border-slate-200 rounded-[3rem] shadow-sm overflow-hidden print:border-none print:shadow-none print:rounded-none">

                    {/* CABEÇALHO DA TABELA */}

                    <div className="hidden md:grid grid-cols-[80px_1.1fr_1.5fr_2.5fr] gap-6 px-8 py-5 bg-slate-50 border-b border-slate-200 print:grid print:bg-slate-100">

                        <div className="text-[9px] font-black uppercase tracking-[0.2em] text-slate-400">
                            Nº
                        </div>

                        <div className="text-[9px] font-black uppercase tracking-[0.2em] text-slate-400">
                            Curso
                        </div>

                        <div className="text-[9px] font-black uppercase tracking-[0.2em] text-slate-400">
                            Autor(es)
                        </div>

                        <div className="text-[9px] font-black uppercase tracking-[0.2em] text-slate-400">
                            Título
                        </div>

                    </div>


                    {/* TRABALHOS */}

                    {evento.submissoes.map((submissao, index) => {

                        const cursos = Array.from(
                            new Set(
                                submissao.autores
                                    .map(
                                        (autor) =>
                                            autor.curso?.sigla ??
                                            autor.departamento?.sigla
                                    )
                                    .filter(Boolean)
                            )
                        );

                        const autores = submissao.autores
                            .map((autor) => autor.nome)
                            .join('; ');

                        return (
                            <article
                                key={submissao.id}
                                className="grid grid-cols-1 md:grid-cols-[80px_1.1fr_1.5fr_2.5fr] gap-4 md:gap-6 px-8 py-6 border-b border-slate-100 last:border-b-0 print:grid print:grid-cols-[45px_1.1fr_1.5fr_2.5fr] print:gap-4 print:px-4 print:py-4 print:break-inside-avoid"
                            >

                                {/* NÚMERO */}

                                <div className="flex items-start gap-3 md:block">

                                    <span className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center text-xs font-black print:w-auto print:h-auto print:bg-transparent print:text-slate-700 print:rounded-none print:justify-start">
                                        {index + 1}
                                    </span>

                                    <span className="md:hidden text-[9px] font-black uppercase tracking-widest text-slate-400 pt-2 print:hidden">
                                        Trabalho
                                    </span>

                                </div>


                                {/* CURSO */}

                                <div>

                                    <div className="md:hidden text-[9px] font-black uppercase tracking-[0.2em] text-slate-400 mb-1 print:hidden">
                                        Curso
                                    </div>

                                    <div className="flex items-center gap-2">

                                        <GraduationCap className="w-3.5 h-3.5 text-ufla-blue shrink-0 md:hidden print:hidden" />

                                        <span className="text-sm font-black text-slate-700">
                                            {cursos.length > 0
                                                ? cursos.join(', ')
                                                : '—'}
                                        </span>

                                    </div>

                                </div>


                                {/* AUTORES */}

                                <div>

                                    <div className="md:hidden text-[9px] font-black uppercase tracking-[0.2em] text-slate-400 mb-1 print:hidden">
                                        Autor(es)
                                    </div>

                                    <p className="text-sm font-bold text-slate-700 leading-relaxed">
                                        {autores || '—'}
                                    </p>

                                </div>


                                {/* TÍTULO */}

                                <div>

                                    <div className="md:hidden text-[9px] font-black uppercase tracking-[0.2em] text-slate-400 mb-1 print:hidden">
                                        Título
                                    </div>

                                    <p className="text-sm font-black text-slate-900 leading-relaxed">
                                        {submissao.titulo}
                                    </p>

                                </div>

                            </article>
                        );
                    })}


                    {/* NENHUM TRABALHO */}

                    {evento.submissoes.length === 0 && (

                        <div className="py-24 text-center">

                            <FileText className="w-12 h-12 text-slate-300 mx-auto mb-4 print:hidden" />

                            <h3 className="text-lg font-black text-slate-500 uppercase tracking-tight">
                                Nenhum trabalho aceito
                            </h3>

                            <p className="text-sm text-slate-400 mt-2">
                                Ainda não existem trabalhos aceitos para este evento.
                            </p>

                        </div>

                    )}

                </section>


                {/* TOTAL */}

                <section className="mt-8 bg-emerald-50 border border-emerald-100 rounded-[2rem] px-8 py-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 print:bg-white print:border-t print:border-slate-300 print:border-x-0 print:border-b-0 print:rounded-none print:px-0 print:mt-8">

                    <span className="text-[10px] font-black uppercase tracking-[0.2em] text-emerald-700 print:text-slate-600">
                        Total de trabalhos aceitos
                    </span>

                    <span className="text-3xl font-black text-emerald-700 print:text-slate-900">
                        {evento.submissoes.length}
                    </span>

                </section>


                {/* RODAPÉ */}

                <footer className="mt-12 pt-8 border-t border-slate-200 text-center print:mt-10">

                    <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">
                        SUBMITA — Sistema de Gestão de Submissões Acadêmicas
                    </p>

                    <p className="text-xs text-slate-400 mt-2">
                        {evento.sigla} · {evento.edicao.ano} · Lista de trabalhos aceitos
                    </p>

                </footer>

            </main>

        </div>
    );
}