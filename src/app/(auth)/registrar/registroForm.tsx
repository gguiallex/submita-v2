'use client';

import { useActionState, useState } from 'react';
import { registrarUsuario } from './actions';

type Props = {
    cursos: {
        id: number;
        nome: string;
    }[];
    departamentos: {
        id: number;
        nome: string;
    }[];
};

export default function RegistroForm({
    cursos,
    departamentos,
}: Props) {
    const [state, formAction, pending] =
        useActionState(registrarUsuario, null);

    const [ehAutor, setEhAutor] = useState(true);
    const [ehRevisor, setEhRevisor] = useState(false);

    return (
        <form action={formAction} className="space-y-5">

            <div>
                <label htmlFor="nome" className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2">
                    Nome
                </label>

                <input
                    id="nome"
                    name="nome"
                    required
                    className="w-full bg-slate-50 rounded-2xl px-5 py-4 font-bold text-slate-500"
                />
            </div>

            <div>
                <label htmlFor="email" className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2">
                    E-mail
                </label>

                <input
                    id="email"
                    type="email"
                    name="email"
                    required
                    className="w-full bg-slate-50 rounded-2xl px-5 py-4 font-bold text-slate-500"
                />
            </div>

            <div>
                <label htmlFor="senha" className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2">
                    Senha
                </label>

                <input
                    id="senha"
                    type="password"
                    name="senha"
                    required
                    className="w-full bg-slate-50 rounded-2xl px-5 py-4 font-bold text-slate-500"
                />
            </div>

            <div>
                <label  htmlFor="confirmarSenha" className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2">
                    Confirmar Senha
                </label>

                <input
                    id="confirmarSenha"
                    type="password"
                    name="confirmarSenha"
                    required
                    className="w-full bg-slate-50 rounded-2xl px-5 py-4 font-bold text-slate-500"
                />
            </div>

            <div className="bg-slate-50 rounded-2xl p-5">
                <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-4">
                    Perfis
                </p>

                <div className="space-y-3">

                    <label className="flex items-center gap-3 font-bold text-slate-600">
                        <input
                            type="checkbox"
                            name="ehAutor"
                            checked={ehAutor}
                            onChange={(e) =>
                                setEhAutor(e.target.checked)
                            }
                        />
                        Autor
                    </label>

                    <label className="flex items-center gap-3 font-bold text-slate-600">
                        <input
                            type="checkbox"
                            name="ehRevisor"
                            checked={ehRevisor}
                            onChange={(e) =>
                                setEhRevisor(e.target.checked)
                            }
                        />
                        Revisor
                    </label>

                </div>
            </div>

            {ehAutor && (
                <div>
                    <label htmlFor="curso" className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2">
                        Curso
                    </label>

                    <select
                        id="curso"
                        name="cursoId"
                        required
                        className="w-full bg-slate-50 rounded-2xl px-5 py-4 font-bold text-slate-600"
                    >
                        <option value="">
                            Selecione um curso
                        </option>

                        {cursos.map((curso) => (
                            <option
                                key={curso.id}
                                value={curso.id}
                            >
                                {curso.nome}
                            </option>
                        ))}
                    </select>
                </div>
            )}

            {ehRevisor && (
                <div>
                    <label htmlFor="depto" className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2">
                        Departamento
                    </label>

                    <select
                        id="depto"
                        name="departamentoId"
                        required
                        className="w-full bg-slate-50 rounded-2xl px-5 py-4 font-bold text-slate-600"
                    >
                        <option value="">
                            Selecione um departamento
                        </option>

                        {departamentos.map((dep) => (
                            <option
                                key={dep.id}
                                value={dep.id}
                            >
                                {dep.nome}
                            </option>
                        ))}
                    </select>
                </div>
            )}

            {state?.erro && (
                <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-2xl font-bold text-sm">
                    {state.erro}
                </div>
            )}

            <button
                type="submit"
                disabled={pending}
                className="w-full bg-ufla-blue text-white py-4 rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-blue-900 transition-all"
            >
                {pending
                    ? 'Criando conta...'
                    : 'Criar Conta'}
            </button>

        </form>
    );
}