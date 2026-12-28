'use client';

import { useMemo, useState } from 'react';
import {
    BarChart3,
    CheckCircle2,
    Clock3,
    FileText,
    GraduationCap,
    Star,
    Users,
    XCircle,
} from 'lucide-react';
import GraficoRelatorio from './GraficoRelatorio';

interface Indicadores {
    totalTrabalhos: number;
    trabalhosSubmetidos: number;
    trabalhosEmAvaliacao: number;
    trabalhosAceitos: number;
    trabalhosRejeitados: number;
    totalRevisores: number;
    avaliacoesConcluidas: number;
    avaliacoesPendentes: number;
    mediaAvaliacoes: number;
}

interface StatusItem {
    nome: string;
    total: number;
}

interface Revisor {
    id: number;
    nome: string;
    departamento: string;
    unidadeAcademica: string;
    totalTrabalhos: number;
    concluidas: number;
    pendentes: number;
}

interface Artigo {
    id: number;
    titulo: string;
    status: string;
    mediaFinal: number;
    autores: {
        id: number;
        nome: string;
        curso: string;
    }[];
    temas: string[];
    totalRevisores: number;
    avaliacoesConcluidas: number;
    avaliacoesPendentes: number;
}

interface Tema {
    nome: string;
    total: number;
}

interface Props {
    indicadores: Indicadores;
    status: StatusItem[];
    revisores: Revisor[];
    artigos: Artigo[];
    temas: Tema[];
}

type TipoGrafico =
    | 'STATUS'
    | 'REVISORES_UA'
    | 'REVISORES_DEPARTAMENTO'
    | 'TRABALHOS_TEMA'
    | 'TRABALHOS_REVISOR';

export default function RelatoriosClient({
    indicadores,
    status,
    revisores,
    artigos,
    temas,
}: Props) {
    const [tipo, setTipo] =
        useState<TipoGrafico>('STATUS');

    const [selecionado, setSelecionado] =
        useState<string | null>(null);

    /*
     * ============================================================
     * DADOS DO GRÁFICO
     * ============================================================
     */

    const dadosGrafico = useMemo(() => {
        switch (tipo) {
            case 'STATUS':
                return status;

            case 'REVISORES_UA': {
                const mapa: Record<string, number> = {};

                revisores.forEach((revisor) => {
                    mapa[revisor.unidadeAcademica] =
                        (mapa[revisor.unidadeAcademica] ?? 0) + 1;
                });

                return Object.entries(mapa).map(
                    ([nome, total]) => ({
                        nome,
                        total,
                    })
                );
            }

            case 'REVISORES_DEPARTAMENTO': {
                const mapa: Record<string, number> = {};

                revisores.forEach((revisor) => {
                    mapa[revisor.departamento] =
                        (mapa[revisor.departamento] ?? 0) + 1;
                });

                return Object.entries(mapa).map(
                    ([nome, total]) => ({
                        nome,
                        total,
                    })
                );
            }

            case 'TRABALHOS_TEMA':
                return temas;

            case 'TRABALHOS_REVISOR':
                return revisores.map((revisor) => ({
                    nome: revisor.nome,
                    total: revisor.totalTrabalhos,
                }));

            default:
                return [];
        }
    }, [
        tipo,
        status,
        revisores,
        temas,
    ]);

    /*
     * ============================================================
     * DADOS FILTRADOS
     * ============================================================
     */

    const dadosFiltrados = useMemo(() => {
        if (!selecionado) {
            return [];
        }

        switch (tipo) {
            case 'STATUS':
                return artigos.filter((artigo) => {
                    const mapaStatus: Record<string, string> = {
                        SUBMETIDO: 'Submetidos',
                        EM_AVALIACAO: 'Em avaliação',
                        ACEITO: 'Aceitos',
                        REJEITADO: 'Rejeitados',
                    };

                    return (
                        mapaStatus[artigo.status] ===
                        selecionado
                    );
                });

            case 'REVISORES_UA':
                return revisores.filter(
                    (revisor) =>
                        revisor.unidadeAcademica ===
                        selecionado
                );

            case 'REVISORES_DEPARTAMENTO':
                return revisores.filter(
                    (revisor) =>
                        revisor.departamento ===
                        selecionado
                );

            case 'TRABALHOS_TEMA':
                return artigos.filter((artigo) =>
                    artigo.temas.includes(selecionado)
                );

            case 'TRABALHOS_REVISOR': {
                const revisor =
                    revisores.find(
                        (r) => r.nome === selecionado
                    );

                if (!revisor) {
                    return [];
                }

                return artigos.filter((artigo) =>
                    artigo.id > 0 &&
                    artigo.totalRevisores > 0
                        ? revisores.some(
                              (r) =>
                                  r.id === revisor.id &&
                                  r.totalTrabalhos > 0
                          )
                        : false
                );
            }

            default:
                return [];
        }
    }, [
        tipo,
        selecionado,
        artigos,
        revisores,
    ]);

    /*
     * ============================================================
     * CONFIGURAÇÃO DO RELATÓRIO
     * ============================================================
     */

    const tituloGrafico = useMemo(() => {
        switch (tipo) {
            case 'STATUS':
                return 'Trabalhos por status';

            case 'REVISORES_UA':
                return 'Revisores por Unidade Acadêmica';

            case 'REVISORES_DEPARTAMENTO':
                return 'Revisores por departamento';

            case 'TRABALHOS_TEMA':
                return 'Trabalhos por tema';

            case 'TRABALHOS_REVISOR':
                return 'Trabalhos por revisor';

            default:
                return 'Relatório';
        }
    }, [tipo]);

    return (
        <div className="space-y-8">
            {/* ================================================= */}
            {/* INDICADORES */}
            {/* ================================================= */}

            <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <Indicador
                    titulo="Trabalhos"
                    valor={indicadores.totalTrabalhos}
                    descricao="Total de submissões"
                    icon={FileText}
                    classe="bg-blue-600"
                />

                <Indicador
                    titulo="Aceitos"
                    valor={indicadores.trabalhosAceitos}
                    descricao="Trabalhos aprovados"
                    icon={CheckCircle2}
                    classe="bg-emerald-600"
                />

                <Indicador
                    titulo="Em avaliação"
                    valor={indicadores.trabalhosEmAvaliacao}
                    descricao="Aguardando conclusão"
                    icon={Clock3}
                    classe="bg-orange-500"
                />

                <Indicador
                    titulo="Rejeitados"
                    valor={indicadores.trabalhosRejeitados}
                    descricao="Trabalhos recusados"
                    icon={XCircle}
                    classe="bg-red-500"
                />
            </section>

            <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <Indicador
                    titulo="Revisores"
                    valor={indicadores.totalRevisores}
                    descricao="Revisores envolvidos"
                    icon={Users}
                    classe="bg-purple-600"
                />

                <Indicador
                    titulo="Concluídas"
                    valor={indicadores.avaliacoesConcluidas}
                    descricao="Avaliações finalizadas"
                    icon={CheckCircle2}
                    classe="bg-cyan-600"
                />

                <Indicador
                    titulo="Pendentes"
                    valor={indicadores.avaliacoesPendentes}
                    descricao="Avaliações pendentes"
                    icon={Clock3}
                    classe="bg-amber-500"
                />

                <Indicador
                    titulo="Média"
                    valor={
                        indicadores.mediaAvaliacoes.toFixed(2)
                    }
                    descricao="Média das avaliações"
                    icon={Star}
                    classe="bg-indigo-600"
                />
            </section>

            {/* ================================================= */}
            {/* GRÁFICO PRINCIPAL */}
            {/* ================================================= */}

            <section className="bg-white border border-slate-200 rounded-[2rem] p-8 shadow-sm">
                <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-8">
                    <div>
                        <h2 className="text-lg font-black uppercase tracking-tight text-slate-900">
                            {tituloGrafico}
                        </h2>

                        <p className="text-sm text-slate-400 font-medium mt-1">
                            Clique em uma barra para visualizar
                            os detalhes.
                        </p>
                    </div>

                    <div>
                        <label
                            htmlFor="tipoRelatorio"
                            className="text-[10px] font-black uppercase tracking-widest text-slate-400 block mb-2"
                        >
                            Tipo de relatório
                        </label>

                        <select
                            id="tipoRelatorio"
                            aria-label="Tipo de relatório"
                            value={tipo}
                            onChange={(e) => {
                                setTipo(
                                    e.target.value as TipoGrafico
                                );
                                setSelecionado(null);
                            }}
                            className="w-full lg:w-[320px] bg-slate-100 border border-slate-200 rounded-2xl px-4 py-3 font-black text-sm text-slate-700 outline-none focus:ring-2 focus:ring-blue-200"
                        >
                            <option value="STATUS">
                                Trabalhos por status
                            </option>

                            <option value="REVISORES_UA">
                                Revisores por Unidade Acadêmica
                            </option>

                            <option value="REVISORES_DEPARTAMENTO">
                                Revisores por departamento
                            </option>

                            <option value="TRABALHOS_TEMA">
                                Trabalhos por tema
                            </option>

                            <option value="TRABALHOS_REVISOR">
                                Trabalhos por revisor
                            </option>
                        </select>
                    </div>
                </div>

                <div className="min-h-[400px]">
                    {dadosGrafico.length > 0 ? (
                        <GraficoRelatorio
                            dados={dadosGrafico}
                            selecionado={selecionado}
                            onSelecionar={
                                setSelecionado
                            }
                        />
                    ) : (
                        <div className="h-[400px] flex flex-col items-center justify-center text-center">
                            <BarChart3 className="w-12 h-12 text-slate-200 mb-4" />

                            <p className="font-black text-slate-400 uppercase tracking-widest text-xs">
                                Sem dados para exibir
                            </p>
                        </div>
                    )}
                </div>
            </section>

            {/* ================================================= */}
            {/* DETALHAMENTO */}
            {/* ================================================= */}

            {selecionado && (
                <section className="bg-white border border-slate-200 rounded-[2rem] p-8 shadow-sm">
                    <div className="flex items-center justify-between gap-4 mb-8">
                        <div>
                            <p className="text-[10px] font-black uppercase tracking-widest text-blue-500 mb-2">
                                Detalhamento
                            </p>

                            <h2 className="text-2xl font-black text-slate-900">
                                {selecionado}
                            </h2>
                        </div>

                        <button
                            type="button"
                            onClick={() =>
                                setSelecionado(null)
                            }
                            className="px-4 py-2 rounded-xl bg-slate-100 text-slate-500 text-xs font-black uppercase tracking-widest hover:bg-slate-200 transition"
                        >
                            Limpar
                        </button>
                    </div>

                    {dadosFiltrados.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {dadosFiltrados.map((item: any, index) => {
                                if (
                                    tipo ===
                                        'REVISORES_UA' ||
                                    tipo ===
                                        'REVISORES_DEPARTAMENTO'
                                ) {
                                    return (
                                        <div
                                            key={`${item.id}-${index}`}
                                            className="bg-slate-50 border border-slate-200 rounded-2xl p-5"
                                        >
                                            <p className="font-black text-slate-900">
                                                {item.nome}
                                            </p>

                                            <p className="text-xs text-slate-500 font-bold mt-2">
                                                Departamento:{' '}
                                                {
                                                    item.departamento
                                                }
                                            </p>

                                            <p className="text-xs text-slate-500 font-bold">
                                                UA:{' '}
                                                {
                                                    item.unidadeAcademica
                                                }
                                            </p>

                                            <div className="flex gap-3 mt-4">
                                                <span className="text-[10px] font-black uppercase bg-blue-100 text-blue-700 px-3 py-2 rounded-lg">
                                                    {
                                                        item.totalTrabalhos
                                                    }{' '}
                                                    trabalhos
                                                </span>

                                                <span className="text-[10px] font-black uppercase bg-emerald-100 text-emerald-700 px-3 py-2 rounded-lg">
                                                    {
                                                        item.concluidas
                                                    }{' '}
                                                    concluídas
                                                </span>
                                            </div>
                                        </div>
                                    );
                                }

                                if (
                                    tipo ===
                                    'TRABALHOS_REVISOR'
                                ) {
                                    return (
                                        <div
                                            key={`${item.id}-${index}`}
                                            className="bg-slate-50 border border-slate-200 rounded-2xl p-5"
                                        >
                                            <p className="font-black text-slate-900">
                                                {item.titulo}
                                            </p>

                                            <p className="text-xs text-slate-500 font-bold mt-2">
                                                Status:{' '}
                                                {formatarStatus(
                                                    item.status
                                                )}
                                            </p>

                                            <p className="text-xs text-slate-500 font-bold">
                                                Média:{' '}
                                                {item.mediaFinal.toFixed(
                                                    2
                                                )}
                                            </p>
                                        </div>
                                    );
                                }

                                if (
                                    tipo ===
                                    'TRABALHOS_TEMA'
                                ) {
                                    return (
                                        <div
                                            key={`${item.id}-${index}`}
                                            className="bg-slate-50 border border-slate-200 rounded-2xl p-5"
                                        >
                                            <p className="font-black text-slate-900">
                                                {item.titulo}
                                            </p>

                                            <p className="text-xs text-slate-500 font-bold mt-2">
                                                Status:{' '}
                                                {formatarStatus(
                                                    item.status
                                                )}
                                            </p>

                                            <p className="text-xs text-slate-500 font-bold">
                                                Revisores:{' '}
                                                {
                                                    item.totalRevisores
                                                }
                                            </p>
                                        </div>
                                    );
                                }

                                return (
                                    <div
                                        key={`${item.id}-${index}`}
                                        className="bg-slate-50 border border-slate-200 rounded-2xl p-5"
                                    >
                                        <p className="font-black text-slate-900">
                                            {item.titulo}
                                        </p>

                                        <p className="text-xs text-slate-500 font-bold mt-2">
                                            {formatarStatus(
                                                item.status
                                            )}
                                        </p>
                                    </div>
                                );
                            })}
                        </div>
                    ) : (
                        <div className="py-16 text-center">
                            <FileText className="w-10 h-10 text-slate-200 mx-auto mb-3" />

                            <p className="text-sm font-bold text-slate-400">
                                Nenhum registro encontrado.
                            </p>
                        </div>
                    )}
                </section>
            )}

            {/* ================================================= */}
            {/* DISTRIBUIÇÃO DOS REVISORES */}
            {/* ================================================= */}

            <section className="bg-white border border-slate-200 rounded-[2rem] p-8 shadow-sm">
                <div className="flex items-center gap-3 mb-6">
                    <div className="p-3 bg-purple-100 text-purple-600 rounded-xl">
                        <Users className="w-5 h-5" />
                    </div>

                    <div>
                        <h2 className="text-lg font-black uppercase tracking-tight text-slate-900">
                            Distribuição dos revisores
                        </h2>

                        <p className="text-sm text-slate-400">
                            Acompanhamento das avaliações atribuídas.
                        </p>
                    </div>
                </div>

                {revisores.length > 0 ? (
                    <div className="space-y-3">
                        {revisores.map((revisor) => (
                            <div
                                key={revisor.id}
                                className="border border-slate-200 rounded-2xl p-5 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4"
                            >
                                <div>
                                    <p className="font-black text-slate-900">
                                        {revisor.nome}
                                    </p>

                                    <p className="text-xs font-bold text-slate-400 mt-1">
                                        {revisor.departamento} ·{' '}
                                        {revisor.unidadeAcademica}
                                    </p>
                                </div>

                                <div className="flex flex-wrap gap-2">
                                    <Badge>
                                        {revisor.totalTrabalhos}{' '}
                                        trabalhos
                                    </Badge>

                                    <Badge verde>
                                        {revisor.concluidas}{' '}
                                        concluídas
                                    </Badge>

                                    <Badge amarelo>
                                        {revisor.pendentes}{' '}
                                        pendentes
                                    </Badge>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <p className="text-center py-10 text-sm font-bold text-slate-400">
                        Nenhum revisor possui atribuições neste
                        evento.
                    </p>
                )}
            </section>

            {/* ================================================= */}
            {/* TRABALHOS */}
            {/* ================================================= */}

            <section className="bg-white border border-slate-200 rounded-[2rem] p-8 shadow-sm">
                <div className="flex items-center gap-3 mb-6">
                    <div className="p-3 bg-blue-100 text-blue-600 rounded-xl">
                        <GraduationCap className="w-5 h-5" />
                    </div>

                    <div>
                        <h2 className="text-lg font-black uppercase tracking-tight text-slate-900">
                            Trabalhos do evento
                        </h2>

                        <p className="text-sm text-slate-400">
                            Resumo das submissões registradas.
                        </p>
                    </div>
                </div>

                {artigos.length > 0 ? (
                    <div className="space-y-3">
                        {artigos.map((artigo) => (
                            <div
                                key={artigo.id}
                                className="border border-slate-200 rounded-2xl p-5"
                            >
                                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                                    <div className="min-w-0">
                                        <h3 className="font-black text-slate-900">
                                            {artigo.titulo}
                                        </h3>

                                        <p className="text-xs font-bold text-slate-400 mt-2">
                                            {artigo.autores
                                                .map(
                                                    (autor) =>
                                                        autor.nome
                                                )
                                                .join(', ')}
                                        </p>
                                    </div>

                                    <div className="flex flex-wrap gap-2">
                                        <Badge>
                                            {formatarStatus(
                                                artigo.status
                                            )}
                                        </Badge>

                                        <Badge>
                                            {artigo.totalRevisores}{' '}
                                            revisores
                                        </Badge>

                                        <Badge verde>
                                            {
                                                artigo.avaliacoesConcluidas
                                            }{' '}
                                            concluídas
                                        </Badge>

                                        <Badge amarelo>
                                            {
                                                artigo.avaliacoesPendentes
                                            }{' '}
                                            pendentes
                                        </Badge>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <p className="text-center py-10 text-sm font-bold text-slate-400">
                        Nenhum trabalho submetido neste evento.
                    </p>
                )}
            </section>
        </div>
    );
}

/*
 * ================================================================
 * COMPONENTES AUXILIARES
 * ================================================================
 */

function Indicador({
    titulo,
    valor,
    descricao,
    icon: Icon,
    classe,
}: {
    titulo: string;
    valor: number | string;
    descricao: string;
    icon: React.ElementType;
    classe: string;
}) {
    return (
        <div className="bg-white border border-slate-200 rounded-[2rem] p-5 shadow-sm">
            <div className="flex items-start justify-between gap-3">
                <div>
                    <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                        {titulo}
                    </p>

                    <p className="text-3xl font-black text-slate-900 mt-2">
                        {valor}
                    </p>

                    <p className="text-xs font-medium text-slate-400 mt-1">
                        {descricao}
                    </p>
                </div>

                <div
                    className={`p-3 ${classe} text-white rounded-xl`}
                >
                    <Icon className="w-5 h-5" />
                </div>
            </div>
        </div>
    );
}

function Badge({
    children,
    verde = false,
    amarelo = false,
}: {
    children: React.ReactNode;
    verde?: boolean;
    amarelo?: boolean;
}) {
    let classe =
        'bg-blue-100 text-blue-700';

    if (verde) {
        classe =
            'bg-emerald-100 text-emerald-700';
    }

    if (amarelo) {
        classe =
            'bg-amber-100 text-amber-700';
    }

    return (
        <span
            className={`text-[10px] font-black uppercase px-3 py-2 rounded-lg ${classe}`}
        >
            {children}
        </span>
    );
}

function formatarStatus(status: string) {
    switch (status) {
        case 'SUBMETIDO':
            return 'Submetido';

        case 'EM_AVALIACAO':
            return 'Em avaliação';

        case 'ACEITO':
            return 'Aceito';

        case 'REJEITADO':
            return 'Rejeitado';

        default:
            return status;
    }
}