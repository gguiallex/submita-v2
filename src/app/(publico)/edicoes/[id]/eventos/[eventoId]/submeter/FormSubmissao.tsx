"use client";

import { useState } from 'react';
import { submeterTrabalho } from '../actions';
import Link from 'next/link';
import { Users, FileText, Tag, UploadCloud, ChevronLeft, Check, Hash } from 'lucide-react';

interface Tema {
    id: number;
    nome: string;
}

interface Autor {
    id: number;
    nome: string;
    email: string;
    departamento?: {
        sigla: string;
    } | null;
    curso?: {
        sigla: string;
    } | null;
}

interface Props {
    edicaoId: string;
    eventoId: string;
    eventoSigla: string;
    temas: Tema[];
    autores: Autor[];
    exigirResumo: boolean;
    exigirPdf: boolean;
    submissaoAnonima: boolean;
}

export default function FormSubmissao({
    edicaoId,
    eventoId,
    eventoSigla,
    temas,
    autores,
    exigirResumo,
    exigirPdf,
    submissaoAnonima
}: Props) {
    const [buscaAutor, setBuscaAutor] = useState('');
    const [autoresSelecionados, setAutoresSelecionados] = useState<number[]>([]);
    const [temasSelecionados, setTemasSelecionados] = useState<number[]>([]);

    const toggleTema = (id: number) => {
        setTemasSelecionados(prev =>
            prev.includes(id) ? prev.filter(t => t !== id) : [...prev, id]
        );
    };

    const autoresFiltrados = autores.filter(
        autor =>
            autor.nome.toLowerCase().includes(buscaAutor.toLowerCase()) &&
            !autoresSelecionados.includes(autor.id)
    );

    return (
        <form action={submeterTrabalho} className="bg-white p-8 md:p-12 rounded-3xl shadow-xl border border-slate-200 space-y-8 animate-in fade-in duration-500">
            {/* Header Contextual */}
            <div className="border-b border-slate-100 pb-6">
                <h2 className="text-[10px] font-black text-ufla-blue uppercase tracking-[0.3em] mb-1">Portal de Submissão</h2>
                <p className="text-3xl font-black text-slate-900 tracking-tighter uppercase italic leading-none">
                    {eventoSigla}
                </p>
            </div>

            {/* Campos Ocultos */}
            <input type="hidden" name="eventoId" value={eventoId} />
            <input type="hidden" name="temasData" value={JSON.stringify(temasSelecionados)} />
            <input type="hidden" name="autoresData" value={JSON.stringify(autoresSelecionados)} />

            {/* Título e Resumo */}
            <div className="space-y-6">
                <div>
                    <label htmlFor="titulo" className="block text-sm font-bold text-slate-700 mb-2">Título do Trabalho</label>
                    <input
                        id="titulo"
                        name="titulo"
                        type="text"
                        placeholder="Digite o título completo..."
                        className="w-full p-4 border border-slate-300 rounded-2xl outline-none focus:ring-2 focus:ring-ufla-blue text-slate-800 transition-all font-medium"
                        required
                    />
                </div>
                {exigirResumo && (
                    <div>
                        <label htmlFor="resumo" className="block text-sm font-bold text-slate-700 mb-2">
                            Resumo Acadêmico
                        </label>
                        <textarea
                            id="resumo"
                            name="resumo"
                            rows={6}
                            placeholder="Escreva o resumo acadêmico..."
                            className="w-full p-4 border border-slate-300 rounded-2xl outline-none focus:ring-2 focus:ring-ufla-blue resize-none text-slate-800 transition-all"
                            required
                        />
                    </div>
                )}
            </div>

            {/* SEÇÃO DE AUTORES (Design Original) */}
            {/*<div className="space-y-4 pt-6 border-t border-slate-100">
                <div className="flex justify-between items-center">
                    <h3 className="text-lg font-black text-slate-800 uppercase italic tracking-tighter flex items-center gap-2">
                        <Users className="w-5 h-5 text-ufla-blue" /> Equipe de Autores
                    </h3>
                    <button
                        type="button"
                        onClick={adicionarAutor}
                        className="text-[10px] bg-emerald-50 text-emerald-600 px-4 py-2 rounded-full font-black border border-emerald-200 hover:bg-emerald-600 hover:text-white transition-all uppercase tracking-widest"
                    >
                        + Adicionar Autor
                    </button>
                </div>

                {autores.map((autor, index) => (
                    <div key={index} className="p-5 bg-slate-50 rounded-2xl border border-slate-200 grid md:grid-cols-3 gap-4 relative animate-in fade-in slide-in-from-top-2">
                        <input
                            type="text"
                            placeholder="Nome Completo"
                            title={`Nome do autor ${index + 1}`}
                            value={autor.nome}
                            onChange={e => atualizarAutor(index, 'nome', e.target.value)}
                            className="p-3 border border-slate-200 rounded-xl text-sm font-medium outline-none focus:ring-2 focus:ring-ufla-blue bg-white text-slate-800"
                            required
                        />
                        <input
                            type="email"
                            placeholder="Email Institucional"
                            title={`Email do autor ${index + 1}`}
                            value={autor.email}
                            onChange={e => atualizarAutor(index, 'email', e.target.value)}
                            className="p-3 border border-slate-200 rounded-xl text-sm font-medium outline-none focus:ring-2 focus:ring-ufla-blue bg-white text-slate-800"
                            required
                        />
                        <div className="flex gap-2">
                            <select
                                title={`Departamento do autor ${index + 1}`}
                                value={autor.departamento}
                                onChange={e => atualizarAutor(index, 'departamento', e.target.value)}
                                className="flex-1 p-3 border border-slate-200 rounded-xl text-sm font-bold bg-white outline-none focus:ring-2 focus:ring-ufla-blue text-slate-700"
                            >
                                {departamentos.map(d => <option key={d.id} value={d.sigla}>{d.sigla}</option>)}
                                {departamentos.length === 0 && <option value="Geral">Geral</option>}
                            </select>
                            {autores.length > 1 && (
                                <button
                                    type="button"
                                    title="Remover autor"
                                    onClick={() => removerAutor(index)}
                                    className="text-red-500 hover:bg-red-50 p-2 rounded-lg transition-colors"
                                >✕</button>
                            )}
                        </div>
                    </div>
                ))}
            </div>*/}

            <section className="space-y-5 pt-6 border-t border-slate-100">

                <h3 className="text-lg font-black uppercase italic tracking-tight flex items-center gap-2">
                    <Users className="w-5 h-5 text-ufla-blue" />
                    Equipe de Autores
                </h3>

                {/* Autor Principal */}
                <div className="bg-gradient-to-r from-ufla-blue to-blue-700 text-white p-5 rounded-3xl shadow-lg">
                    <p className="text-[10px] uppercase tracking-[0.2em] font-black opacity-80">
                        Autor Principal
                    </p>

                    <h4 className="text-xl font-black mt-1">
                        Você
                    </h4>

                    <p className="text-sm opacity-90">
                        Responsável pela submissão e acompanhamento do trabalho.
                    </p>
                </div>

                {/* Busca */}
                <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">
                        Adicionar Coautores
                    </label>

                    <input
                        type="text"
                        value={buscaAutor}
                        onChange={(e) => setBuscaAutor(e.target.value)}
                        placeholder="Digite o nome do autor..."
                        className="w-full p-4 border border-slate-300 rounded-2xl outline-none focus:ring-2 focus:ring-ufla-blue"
                    />
                </div>

                {/* Resultados */}
                {buscaAutor.length > 1 && autoresFiltrados.length > 0 && (
                    <div className="border border-slate-200 rounded-2xl overflow-hidden bg-white shadow-sm max-h-72 overflow-y-auto">

                        {autoresFiltrados.slice(0, 10).map((autor) => (
                            <button
                                key={autor.id}
                                type="button"
                                onClick={() => {
                                    setAutoresSelecionados([
                                        ...autoresSelecionados,
                                        autor.id,
                                    ]);
                                    setBuscaAutor('');
                                }}
                                className="w-full text-left px-5 py-4 hover:bg-blue-50 transition-all border-b border-slate-100 last:border-b-0"
                            >
                                <div className="text-sm flex flex-wrap gap-5">

                                    <span className="font-black text-slate-800">
                                        {autor.nome}
                                    </span>

                                    <span className="mx-2 text-slate-300">
                                        
                                    </span>

                                    <span className="text-slate-500">
                                        {autor.email}
                                    </span>

                                    <span className="mx-2 text-slate-300">
                                        
                                    </span>

                                    <span className="font-black text-ufla-blue">
                                        {autor.departamento?.sigla || autor.curso?.sigla}
                                    </span>

                                </div>
                            </button>
                        ))}

                    </div>
                )}

                {/* Selecionados */}
                {autoresSelecionados.length > 0 && (
                    <div>
                        <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-3">
                            Coautores Selecionados
                        </p>

                        <div className="flex flex-wrap gap-3">

                            {autoresSelecionados.map((id) => {
                                const autor = autores.find(a => a.id === id);

                                if (!autor) return null;

                                return (
                                    <div
                                        key={autor.id}
                                        className="bg-blue-50 border border-blue-200 rounded-2xl px-4 py-3 flex items-center gap-4"
                                    >
                                        <div>
                                            <p className="font-black text-sm text-slate-800">
                                                {autor.nome} 
                                            </p>

                                            <p className="text-xs text-slate-500">
                                                {autor.email} 
                                            </p>

                                            <p className="text-[10px] font-black uppercase tracking-widest text-ufla-blue mt-1">
                                                {autor.curso?.sigla || autor.departamento?.sigla}
                                            </p>
                                        </div>

                                        <button
                                            type="button"
                                            onClick={() =>
                                                setAutoresSelecionados(
                                                    autoresSelecionados.filter(
                                                        a => a !== autor.id
                                                    )
                                                )
                                            }
                                            className="text-red-500 hover:text-red-700 font-black text-lg"
                                        >
                                            ×
                                        </button>
                                    </div>
                                );
                            })}

                        </div>
                    </div>
                )}

            </section>

            {/*autoresSelecionados.length > 0 && (
                <div className="space-y-3">
                    {autoresSelecionados.map((id) => {
                        const autor = autores.find(a => a.id === id);

                        if (!autor) return null;

                        return (
                            <div
                                key={autor.id}
                                className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border"
                            >
                                <div>
                                    <p className="font-bold text-slate-800">
                                        {autor.nome}
                                    </p>

                                    <p className="text-sm text-slate-500">
                                        {autor.email}
                                    </p>

                                    <p className="text-xs text-ufla-blue font-bold">
                                        {autor.departamento?.sigla || 'SEM DEPTO'}
                                        {' • '}
                                        {autor.curso?.sigla || 'SEM CURSO'}
                                    </p>
                                </div>

                                <button
                                    type="button"
                                    onClick={() =>
                                        setAutoresSelecionados(
                                            autoresSelecionados.filter(
                                                a => a !== autor.id
                                            )
                                        )
                                    }
                                    className="text-red-500 font-bold"
                                >
                                    Remover
                                </button>
                            </div>
                        );
                    })}
                </div>
            )*/}

            {/*<div className="space-y-4 pt-6 border-t border-slate-100">

                <h3 className="text-lg font-black text-slate-800 uppercase italic tracking-tighter flex items-center gap-2">
                    <Users className="w-5 h-5 text-ufla-blue" />
                    Equipe de Autores
                </h3>

                <p className="text-sm text-slate-500">
                    Selecione os autores cadastrados no sistema.
                </p>

                <div className="space-y-3">

                    {autores.map((autor) => {

                        const selecionado =
                            autoresSelecionados.includes(autor.id);

                        return (
                            <button
                                key={autor.id}
                                type="button"
                                onClick={() => {
                                    setAutoresSelecionados(prev =>
                                        prev.includes(autor.id)
                                            ? prev.filter(id => id !== autor.id)
                                            : [...prev, autor.id]
                                    );
                                }}
                                className={`w-full p-4 rounded-2xl border text-left transition-all ${selecionado
                                    ? 'border-ufla-blue bg-blue-50'
                                    : 'border-slate-200 bg-white'
                                    }`}
                            >
                                <div className="flex justify-between items-center">

                                    <div>
                                        <p className="font-black text-slate-800">
                                            {autor.nome}
                                        </p>

                                        <p className="text-sm text-slate-500">
                                            {autor.email}
                                        </p>

                                        <p className="text-xs text-slate-400 uppercase tracking-widest mt-1">
                                            {autor.departamento?.sigla || '-'}
                                            {' • '}
                                            {autor.curso?.sigla || '-'}
                                        </p>
                                    </div>

                                    {selecionado && (
                                        <Check className="w-5 h-5 text-ufla-blue" />
                                    )}

                                </div>
                            </button>
                        );
                    })}

                </div>

            </div>*/}

            {/* PDF UPLOAD (Recuperado) */}
            {exigirPdf && (
                <div className="p-8 bg-slate-50 rounded-3xl border-2 border-dashed border-slate-200 hover:border-ufla-blue transition-all group text-center relative">
                    <label htmlFor="arquivo" className="block text-sm font-black text-slate-700 mb-3 uppercase tracking-widest cursor-pointer">
                        <UploadCloud className="w-5 h-5 inline-block mr-2 mb-1" />
                        Documento do Trabalho (PDF)
                    </label>
                    <input
                        id="arquivo"
                        name="arquivo"
                        type="file"
                        accept=".pdf"
                        title="Selecione o arquivo PDF do seu trabalho"
                        className="w-full max-w-xs mx-auto text-sm text-slate-500 file:mr-4 file:py-2 file:px-6 file:rounded-full file:border-0 file:text-xs file:font-black file:bg-ufla-blue file:text-white hover:file:bg-blue-900 cursor-pointer transition-all"
                        required
                    />
                    <p className="mt-3 text-[10px] text-slate-400 font-bold uppercase tracking-tighter">
                        Apenas PDF • Máx 10MB
                    </p>
                </div>
            )}

            {/* PALAVRAS-CHAVE E TEMAS (Design Antigo Restaurado) */}
            <div className="grid md:grid-cols-2 gap-8 pt-4">
                <div>
                    <label htmlFor="palavrasChave" className="block text-sm font-bold text-slate-700 mb-2 flex items-center gap-2">
                        <Hash className="w-4 h-4" /> Palavras-chave
                    </label>
                    <input
                        id="palavrasChave"
                        name="palavrasChave"
                        type="text"
                        placeholder="Ex: IA, Cafeicultura, UFLA"
                        className="w-full p-4 border border-slate-300 rounded-2xl outline-none focus:ring-2 focus:ring-ufla-blue text-slate-800 transition-all"
                        required
                    />
                    <p className="text-[14px] text-slate-400 mt-2 font-medium italic">Separe os termos por vírgula.</p>
                </div>

                <div>
                    <label className="block text-sm font-bold text-slate-700 mb-3 flex items-center gap-2">
                        <Tag className="w-4 h-4" /> Áreas Temáticas (Selecione um ou mais)
                    </label>
                    <div className="flex flex-wrap gap-2 p-4 bg-slate-50 rounded-2xl border border-slate-200">
                        {temas.map(t => {
                            const ativo = temasSelecionados.includes(t.id);
                            return (
                                <button
                                    key={t.id}
                                    type="button"
                                    onClick={() => toggleTema(t.id)}
                                    className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all border flex items-center gap-1 ${ativo
                                        ? 'bg-ufla-blue text-white border-ufla-blue shadow-md'
                                        : 'bg-white text-slate-500 border-slate-200 hover:border-ufla-blue'
                                        }`}
                                >
                                    {ativo && <Check className="w-3 h-3" />}
                                    {t.nome}
                                </button>
                            );
                        })}
                        {temas.length === 0 && <span className="text-xs text-slate-400 italic">Nenhuma área disponível</span>}
                    </div>
                </div>
            </div>

            {/* Rodapé e Botões */}
            <div className="pt-8 border-t border-slate-100">
                <button
                    type="submit"
                    className="w-full bg-ufla-blue text-white py-5 rounded-2xl font-black text-xl hover:bg-blue-900 transition-all shadow-xl shadow-blue-100 active:scale-[0.98]"
                >
                    ENVIAR TRABALHO PARA AVALIAÇÃO
                </button>
                <div className='text-center mt-4'>
                    <Link href={`/edicoes/${edicaoId}`} className="text-ufla-blue font-black text-[10px] uppercase tracking-widest hover:underline flex items-center justify-center gap-1">
                        <ChevronLeft className="w-3 h-3" /> Cancelar submissão
                    </Link>
                </div>
                <p className="text-center mt-6 text-[10px] text-slate-400 font-bold uppercase tracking-[0.2em]">
                    Universidade Federal de Lavras • Sistema Submita
                </p>
            </div>
        </form>
    );
}