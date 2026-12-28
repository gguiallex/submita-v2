import prisma from '@/lib/prisma';
import { getUsuarioLogado } from '@/lib/auth';
import { notFound } from 'next/navigation';
import Link from 'next/link';

export default async function EventoPage({
    params
}: {
    params: Promise<{
        id: string;
        eventoId: string;
    }>
}) {
    const { id, eventoId } = await params;

    const usuario = await getUsuarioLogado();

    const evento = await prisma.evento.findUnique({
        where: {
            id: Number(eventoId)
        },
        include: {
            edicao: true,
            temas: true,
            _count: {
                select: {
                    submissoes: true
                }
            }
        }
    });

    if (!evento) {
        notFound();
    }

    return (
        <div className="min-h-screen bg-slate-50 py-16 px-6">
            <div className="max-w-5xl mx-auto">

                {/* Navegação */}
                <Link
                    href={`/edicoes/${id}`}
                    className="text-ufla-blue font-black text-[10px] uppercase tracking-widest hover:underline"
                >
                    ← Voltar para Eventos
                </Link>

                {/* Header */}
                <header className="mt-6 mb-10">

                    <span className="bg-ufla-green text-green-700 px-4 py-2 rounded-full text-[10px] font-black uppercase tracking-widest">
                        Inscrições Abertas
                    </span>

                    <h1 className="text-5xl font-black text-slate-900 tracking-tighter uppercase italic mt-6">
                        {evento.sigla}
                    </h1>

                    <p className="text-xl text-slate-600 font-medium mt-2">
                        {evento.titulo}
                    </p>

                    <p className="text-slate-400 font-bold mt-2">
                        Edição {evento.edicao.ano}
                    </p>
                </header>

                {/* Card Principal */}
                <div className="bg-white rounded-[2.5rem] border border-slate-200 shadow-sm p-10">

                    {/* Informações */}
                    <section>
                        <h2 className="text-2xl font-black text-slate-900 mb-8">
                            Informações do Evento
                        </h2>

                        <div className="grid md:grid-cols-2 gap-5 mb-8">

                            <div>
                                <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                                    Trabalhos Submetidos
                                </p>

                                <p className="mt-2 text-lg font-bold text-slate-800">
                                    {evento._count.submissoes}
                                </p>
                            </div>

                            <div>
                                <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                                    Resumo Obrigatório
                                </p>

                                <p className="mt-2 text-lg font-bold text-slate-800">
                                    {evento.exigirResumo ? 'Sim' : 'Não'}
                                </p>
                            </div>

                            <div>
                                <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                                    PDF Obrigatório
                                </p>

                                <p className="mt-2 text-lg font-bold text-slate-800">
                                    {evento.exigirPdf ? 'Sim' : 'Não'}
                                </p>
                            </div>

                            <div>
                                <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                                    Submissão Anônima
                                </p>

                                <p className="mt-2 text-lg font-bold text-slate-800">
                                    {evento.submissaoAnonima ? 'Sim' : 'Não'}
                                </p>
                            </div>

                            <div>
                                <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                                    Máximo de Revisores
                                </p>

                                <p className="mt-2 text-lg font-bold text-slate-800">
                                    {evento.maxRevisoresPorTrabalho}
                                </p>
                            </div>

                            <div>
                                <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                                    Máximo de Trabalhos por Revisor
                                </p>

                                <p className="mt-2 text-lg font-bold text-slate-800">
                                    {evento.maxTrabalhosPorRevisor}
                                </p>
                            </div>

                        </div>
                    </section>

                    {/* Temas */}
                    <section className="mt-12 pt-10 border-t border-slate-200 mb-8">

                        <h2 className="text-2xl font-black text-slate-900 mb-6">
                            Temas do Evento
                        </h2>

                        <div className="flex flex-wrap gap-3">

                            {evento.temas.map((tema) => (
                                <span
                                    key={tema.id}
                                    className="bg-blue-50 text-ufla-blue px-4 py-2 rounded-full font-bold"
                                >
                                    {tema.nome}
                                </span>
                            ))}

                            {evento.temas.length === 0 && (
                                <p className="text-slate-400 italic">
                                    Nenhum tema cadastrado.
                                </p>
                            )}

                        </div>
                    </section>

                    {/* Área de ação */}
                    <section className="mt-12 pt-10 border-t border-slate-200">

                        <div className="bg-slate-50 rounded-[2rem] p-10 text-center border border-slate-200">

                            <h3 className="text-2xl font-black text-slate-900 mb-3">
                                Submissão de Trabalhos
                            </h3>

                            <p className="text-slate-500 max-w-xl mx-auto mb-8">
                                Certifique-se de que seu trabalho está de acordo
                                com as normas da UFLA antes de realizar a submissão.
                            </p>
                            {usuario ? (
                                <Link
                                    href={`/edicoes/${id}/eventos/${evento.id}/submeter`}
                                    className="inline-flex items-center justify-center bg-ufla-blue text-white px-10 py-5 rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-blue-900 transition-all shadow-lg shadow-blue-100"
                                >
                                   Submeter Trabalho
                                </Link>
                            ) : (
                                <div className="space-y-4">

                                    <p className="text-red-600 font-bold">
                                        Você precisa estar logado para submeter um trabalho.
                                    </p>

                                    <Link
                                        href="/login"
                                        className="inline-flex items-center justify-center bg-ufla-gold text-white px-10 py-5 rounded-2xl font-black uppercase tracking-widest text-xs hover:opacity-90 transition-all"
                                    >
                                        Fazer Login
                                    </Link>

                                </div>
                            )}

                        </div>

                    </section>

                </div>
            </div>
        </div>
    );
}