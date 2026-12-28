import { exigirAdmin } from '@/lib/auth';
import prisma from '@/lib/prisma';
import Link from 'next/link';
import { ArrowLeft, Printer } from 'lucide-react';
import { StatusSubmissao } from '@prisma/client';

export default async function RelatorioAceitosPage({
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
            edicao: true,
            submissoes: {
                where: {
                    status: StatusSubmissao.ACEITO,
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
        return (
            <div className="p-8 text-center font-bold text-red-500">
                Evento não encontrado.
            </div>
        );
    }

    return (
        <div className="max-w-7xl mx-auto pb-20 print:max-w-none print:pb-0">

            {/* Cabeçalho da página */}
            <header className="mb-8 print:hidden">
                <Link
                    href={`/admin/edicoes/${id}/eventos/${eventoId}/trabalhos`}
                    className="group flex items-center gap-2 text-ufla-blue text-[10px] font-black uppercase tracking-[0.2em] mb-4 hover:text-blue-900 transition-colors"
                >
                    <ArrowLeft className="w-3 h-3 group-hover:-translate-x-1 transition-transform" />
                    Voltar para Trabalhos
                </Link>

                <div className="flex items-center justify-between gap-6">
                    <div>
                        <h1 className="text-4xl font-black text-slate-900 tracking-tighter uppercase italic">
                            Trabalhos Aceitos
                        </h1>

                        <p className="text-slate-500 font-medium mt-2">
                            Listagem oficial de trabalhos aprovados para o{' '}
                            <span className="font-bold text-ufla-blue">
                                {evento.sigla}
                            </span>
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={() => window.print()}
                        className="flex items-center gap-3 bg-ufla-blue text-white px-6 py-4 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-blue-900 transition-all shadow-lg shadow-blue-100"
                    >
                        <Printer className="w-4 h-4" />
                        Imprimir
                    </button>
                </div>
            </header>

            {/* Cabeçalho que aparece no documento impresso */}
            <section className="hidden print:block mb-8">
                <div className="text-center border-b-2 border-slate-900 pb-6">
                    <p className="text-sm font-bold uppercase tracking-widest">
                        Universidade Federal de Lavras
                    </p>

                    <h1 className="text-2xl font-black uppercase mt-3">
                        {evento.sigla}
                    </h1>

                    <p className="text-lg font-bold mt-1">
                        {evento.titulo}
                    </p>

                    <p className="text-sm mt-2">
                        Edição {evento.edicao.ano}
                    </p>

                    <h2 className="text-xl font-black uppercase mt-6">
                        Listagem de Trabalhos Aceitos
                    </h2>
                </div>
            </section>

            {/* Informações do relatório */}
            <div className="bg-white border border-slate-200 rounded-[2rem] p-6 mb-6 print:border-none print:p-0 print:mb-6">
                <div className="flex flex-col md:flex-row justify-between gap-4">

                    <div>
                        <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                            Evento
                        </p>

                        <p className="font-black text-slate-800">
                            {evento.sigla} — {evento.titulo}
                        </p>
                    </div>

                    <div>
                        <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                            Edição
                        </p>

                        <p className="font-black text-slate-800">
                            {evento.edicao.ano}
                        </p>
                    </div>

                    <div>
                        <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                            Total de aceitos
                        </p>

                        <p className="font-black text-ufla-blue text-xl">
                            {evento.submissoes.length}
                        </p>
                    </div>

                </div>
            </div>

            {/* Tabela */}
            <div className="bg-white border border-slate-200 rounded-[2rem] overflow-hidden shadow-sm print:border print:rounded-none print:shadow-none">

                <table className="w-full border-collapse">

                    <thead>
                        <tr className="bg-slate-900 text-white print:bg-slate-200 print:text-black">

                            <th className="px-4 py-4 text-left text-[9px] font-black uppercase tracking-widest w-12">
                                Nº
                            </th>

                            <th className="px-4 py-4 text-left text-[9px] font-black uppercase tracking-widest">
                                Título
                            </th>

                            <th className="px-4 py-4 text-left text-[9px] font-black uppercase tracking-widest">
                                Autor(es)
                            </th>

                            <th className="px-4 py-4 text-left text-[9px] font-black uppercase tracking-widest">
                                Curso
                            </th>

                            <th className="px-4 py-4 text-left text-[9px] font-black uppercase tracking-widest">
                                Departamento
                            </th>

                            <th className="px-4 py-4 text-center text-[9px] font-black uppercase tracking-widest">
                                Status
                            </th>

                        </tr>
                    </thead>

                    <tbody>
                        {evento.submissoes.map((submissao, index) => {

                            const cursos = Array.from(
                                new Set(
                                    submissao.autores
                                        .map((autor) => autor.curso?.sigla)
                                        .filter(Boolean)
                                )
                            );

                            const departamentos = Array.from(
                                new Set(
                                    submissao.autores
                                        .map((autor) => autor.departamento?.sigla)
                                        .filter(Boolean)
                                )
                            );

                            return (
                                <tr
                                    key={submissao.id}
                                    className="border-b border-slate-200 last:border-b-0 hover:bg-slate-50 print:hover:bg-transparent"
                                >

                                    <td className="px-4 py-4 text-sm font-black text-slate-500">
                                        {index + 1}
                                    </td>

                                    <td className="px-4 py-4">
                                        <p className="font-bold text-sm text-slate-800">
                                            {submissao.titulo}
                                        </p>
                                    </td>

                                    <td className="px-4 py-4">
                                        <div className="space-y-1">
                                            {submissao.autores.map((autor) => (
                                                <p
                                                    key={autor.id}
                                                    className="text-xs font-semibold text-slate-600"
                                                >
                                                    {autor.nome}
                                                </p>
                                            ))}
                                        </div>
                                    </td>

                                    <td className="px-4 py-4">
                                        <p className="text-xs font-bold text-slate-600">
                                            {cursos.length > 0
                                                ? cursos.join(', ')
                                                : '—'}
                                        </p>
                                    </td>

                                    <td className="px-4 py-4">
                                        <p className="text-xs font-bold text-slate-600">
                                            {departamentos.length > 0
                                                ? departamentos.join(', ')
                                                : '—'}
                                        </p>
                                    </td>

                                    <td className="px-4 py-4 text-center">
                                        <span className="inline-block px-3 py-1 rounded-full bg-green-100 text-green-700 text-[9px] font-black uppercase tracking-widest print:bg-transparent print:border print:border-black print:text-black">
                                            Aceito
                                        </span>
                                    </td>

                                </tr>
                            );
                        })}

                        {evento.submissoes.length === 0 && (
                            <tr>
                                <td
                                    colSpan={6}
                                    className="px-6 py-16 text-center"
                                >
                                    <p className="text-slate-400 font-bold uppercase tracking-widest text-xs">
                                        Nenhum trabalho aceito neste evento.
                                    </p>
                                </td>
                            </tr>
                        )}
                    </tbody>

                </table>

            </div>

            {/* Rodapé */}
            <footer className="mt-6 flex justify-between items-center text-[10px] text-slate-400 font-bold uppercase tracking-widest print:mt-8 print:text-black">
                <span>
                    Submita 2.0 — Universidade Federal de Lavras
                </span>

                <span>
                    Total: {evento.submissoes.length} trabalho(s)
                </span>
            </footer>

        </div>
    );
}