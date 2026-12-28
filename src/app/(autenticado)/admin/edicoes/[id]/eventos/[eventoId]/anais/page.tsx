import { exigirAdmin } from '@/lib/auth';
import prisma from '@/lib/prisma';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import BotaoImprimir from '../BotaoImprimir';
import {
    ArrowLeft,
    BookOpen,
    FileText,
    User,
    Tag,
    GraduationCap,
} from 'lucide-react';

export default async function AnaisPage({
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
                    temas: true,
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

                        <div className="p-3 bg-indigo-600 text-white rounded-2xl shadow-lg shadow-indigo-100">
                            <BookOpen className="w-6 h-6" />
                        </div>

                        <div>

                            <h1 className="text-4xl font-black text-slate-900 tracking-tighter uppercase italic leading-none">
                                Anais
                            </h1>

                            <p className="text-slate-500 font-medium mt-1">
                                Trabalhos aceitos no evento{' '}
                                <span className="text-ufla-blue font-bold">
                                    {evento.sigla}
                                </span>
                            </p>

                        </div>

                    </div>

                    <BotaoImprimir />

                </div>

            </header>


            {/* DOCUMENTO DOS ANAIS */}
            <main
                id="anais-documento"
                className="bg-transparent"
            >

                {/* CAPA / IDENTIFICAÇÃO DOS ANAIS */}

                <section className="bg-white border border-slate-200 rounded-[3rem] shadow-sm p-10 md:p-14 mb-8 text-center print:border-none print:shadow-none print:p-0 print:rounded-none print:mb-12">

                    <div className="inline-flex items-center justify-center p-4 bg-indigo-50 text-indigo-600 rounded-2xl mb-6 print:hidden">
                        <BookOpen className="w-8 h-8" />
                    </div>

                    <p className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400 mb-3">
                        Anais do Evento
                    </p>

                    <h2 className="text-4xl md:text-5xl font-black uppercase italic tracking-tighter text-slate-900">
                        {evento.sigla} {evento.edicao.ano}
                    </h2>

                    <p className="text-lg font-bold text-slate-500 mt-3">
                        {evento.titulo}
                    </p>

                    <div className="mt-6 flex justify-center">
                        <span className="bg-indigo-50 text-indigo-700 border border-indigo-100 px-4 py-2 rounded-full text-[10px] font-black uppercase tracking-widest">
                            {evento.submissoes.length}{' '}
                            {evento.submissoes.length === 1
                                ? 'trabalho aceito'
                                : 'trabalhos aceitos'}
                        </span>
                    </div>

                </section>


                {/* TRABALHOS */}

                <div className="space-y-8 print:space-y-0">

                    {evento.submissoes.map((submissao, index) => (

                        <article
                            key={submissao.id}
                            className="anais-trabalho bg-white border border-slate-200 rounded-[3rem] shadow-sm p-8 md:p-12 print:rounded-none print:border-0 print:shadow-none print:p-0 print:mb-12"
                        >

                            {/* IDENTIFICAÇÃO */}

                            <div className="flex items-center gap-3 mb-6">

                                <span className="w-9 h-9 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center text-xs font-black print:border print:border-slate-300 print:bg-white">
                                    {index + 1}
                                </span>

                                <span className="text-[9px] font-black uppercase tracking-[0.2em] text-slate-400">
                                    Trabalho aceito
                                </span>

                            </div>


                            {/* TÍTULO */}

                            <h2 className="text-3xl md:text-4xl font-black text-slate-900 tracking-tight leading-tight mb-8">
                                {submissao.titulo}
                            </h2>


                            {/* AUTORES */}

                            {!evento.submissaoAnonima && (

                                <section className="mb-8">

                                    <div className="flex items-center gap-2 mb-4">

                                        <User className="w-4 h-4 text-ufla-blue" />

                                        <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">
                                            Autores
                                        </h3>

                                    </div>

                                    <div className="space-y-2">

                                        {submissao.autores.map((autor) => (

                                            <div
                                                key={autor.id}
                                                className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3"
                                            >

                                                <span className="font-black text-slate-800">
                                                    {autor.nome}
                                                </span>

                                                {(autor.curso || autor.departamento) && (

                                                    <span className="text-xs font-bold text-slate-400 flex items-center gap-1">

                                                        <GraduationCap className="w-3 h-3" />

                                                        {autor.curso?.sigla ??
                                                            autor.departamento?.sigla}

                                                    </span>

                                                )}

                                            </div>

                                        ))}

                                    </div>

                                </section>

                            )}


                            {/* RESUMO */}

                            {submissao.resumo && (

                                <section className="mb-8">

                                    <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-3">
                                        Resumo
                                    </h3>

                                    <p className="text-slate-600 leading-relaxed text-base md:text-lg">
                                        {submissao.resumo}
                                    </p>

                                </section>

                            )}


                            {/* PALAVRAS-CHAVE */}

                            {submissao.palavrasChave && (

                                <section className="mb-8">

                                    <div className="flex items-center gap-2 mb-3">

                                        <Tag className="w-3.5 h-3.5 text-emerald-600" />

                                        <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">
                                            Palavras-chave
                                        </h3>

                                    </div>

                                    <p className="text-sm font-bold text-slate-700">
                                        {submissao.palavrasChave}
                                    </p>

                                </section>

                            )}


                            {/* TEMAS */}

                            {submissao.temas.length > 0 && (

                                <div className="flex flex-wrap gap-2 pt-5 border-t border-slate-100">

                                    {submissao.temas.map((tema) => (

                                        <span
                                            key={tema.id}
                                            className="bg-emerald-50 text-emerald-700 border border-emerald-100 px-3 py-1.5 rounded-lg text-[9px] font-black uppercase tracking-widest"
                                        >
                                            {tema.nome}
                                        </span>

                                    ))}

                                </div>

                            )}

                        </article>

                    ))}


                    {/* NENHUM TRABALHO */}

                    {evento.submissoes.length === 0 && (

                        <div className="bg-slate-50 border-2 border-dashed border-slate-200 rounded-[3rem] py-24 text-center print:border-none print:bg-white">

                            <FileText className="w-12 h-12 text-slate-300 mx-auto mb-4 print:hidden" />

                            <h3 className="text-lg font-black text-slate-500 uppercase tracking-tight">
                                Nenhum trabalho aceito
                            </h3>

                            <p className="text-sm text-slate-400 mt-2">
                                Ainda não existem trabalhos aceitos para este evento.
                            </p>

                        </div>

                    )}

                </div>


                {/* RODAPÉ */}

                <footer className="mt-12 pt-8 border-t border-slate-200 text-center print:mt-16">

                    <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">
                        SUBMITA — Sistema de Gestão de Submissões Acadêmicas
                    </p>

                    <p className="text-xs text-slate-400 mt-2">
                        {evento.sigla} · {evento.edicao.ano} ·{' '}
                        {evento.submissoes.length}{' '}
                        {evento.submissoes.length === 1
                            ? 'trabalho publicado'
                            : 'trabalhos publicados'}
                    </p>

                </footer>

            </main>

        </div>
    );
}