import { exigirAdmin } from '@/lib/auth';
import prisma from '@/lib/prisma';
import Link from 'next/link';
import { Building2, Plus, Trash2, Edit } from 'lucide-react';
import { excluirCurso } from './actions';

export default async function CursosPage() {
  await exigirAdmin();
    const cursos = await prisma.curso.findMany({
        include: {
            unidadeAcademica: true,
        },
        orderBy: { sigla: 'asc' }
    });

    return (
        <div className="max-w-5xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-700">
            <header className="flex justify-between items-end mb-12">
                <div>
                    <h1 className="text-5xl font-black text-slate-900 tracking-tighter uppercase italic leading-none">
                        Cursos
                    </h1>
                    <p className="text-slate-500 font-medium mt-3 text-lg">
                        Estrutura institucional da UFLA
                    </p>
                </div>

                <Link
                    href="/admin/cursos/novo"
                    className="flex items-center gap-2 bg-ufla-blue text-white px-8 py-4 rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-blue-900 transition-all shadow-xl shadow-blue-100"
                >
                    <Plus className="w-4 h-4" strokeWidth={3} />
                    Novo Curso
                </Link>
            </header>

            <div className="bg-white border border-slate-200 rounded-[3rem] overflow-hidden shadow-sm">
                <table className="w-full text-left">
                    <thead className="bg-slate-50/50 border-b border-slate-100">
                        <tr>
                            <th className="px-8 py-6 text-[10px] font-black uppercase tracking-widest text-slate-400 w-32">Sigla</th>
                            <th className="px-8 py-6 text-[10px] font-black uppercase tracking-widest text-slate-400">Nome</th>
                            <th className="px-8 py-6 text-[10px] font-black uppercase tracking-widest text-slate-400">Unidade Acadêmica</th>
                            <th className="px-8 py-6 text-[10px] font-black uppercase tracking-widest text-slate-400 text-right">Ações</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                        {cursos.map((curso) => (
                            <tr key={curso.id} className="hover:bg-slate-50/50 transition-colors group">
                                <td className="px-8 py-6">
                                    <span className="font-black text-ufla-blue italic text-lg leading-none">
                                        {curso.sigla}
                                    </span>
                                </td>
                                <td className="px-8 py-6 text-slate-600 font-bold tracking-tight">
                                    {curso.nome}
                                </td>
                                <td className="px-8 py-6 text-slate-600 font-bold tracking-tight">
                                    {curso.unidadeAcademica.sigla}
                                </td>
                                <td className="px-8 py-6">
                                    <div className="flex items-center justify-end gap-2">
                                        {/* Link de Edição com Acessibilidade */}
                                        <Link 
                                            href={`/admin/cursos/editar/${curso.id}`}
                                            title="Editar Curso"
                                            aria-label={`Editar curso ${curso.sigla}`}
                                            className="p-3 bg-slate-100 text-slate-400 rounded-xl hover:bg-ufla-blue hover:text-white transition-all"
                                        >
                                            <Edit className="w-4 h-4" />
                                        </Link>

                                        {/* Botão de Exclusão usando Form Action (Padrão Server Components) */}
                                        <form action={async () => {
                                            'use server';
                                            await excluirCurso(curso.id);
                                        }}>
                                            <button 
                                                type="submit"
                                                title="Excluir Curso"
                                                aria-label={`Excluir curso ${curso.sigla}`}
                                                className="p-3 bg-slate-100 text-slate-400 rounded-xl hover:bg-red-500 hover:text-white transition-all"
                                            >
                                                <Trash2 className="w-4 h-4" />
                                            </button>
                                        </form>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                
                {cursos.length === 0 && (
                    <div className="py-24 text-center">
                        <Building2 className="w-12 h-12 text-slate-200 mx-auto mb-4" />
                        <p className="text-slate-400 font-black uppercase tracking-widest text-[10px]">
                            Nenhum curso cadastrado.
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
}