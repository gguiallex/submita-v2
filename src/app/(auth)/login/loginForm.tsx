'use client';

import { useActionState } from 'react';
import { realizarLogin } from './actions';

export default function LoginForm() {
    const [state, formAction, pending] = useActionState(
        realizarLogin,
        null
    );

    return (
        <form action={formAction} className="space-y-2">

            <div>
                <label
                    htmlFor="email"
                    className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2"
                >
                    E-mail
                </label>

                <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    placeholder="usuario@ufla.br"
                    className="w-full bg-slate-50 rounded-2xl px-5 py-3 font-bold outline-none border-none focus:ring-2 focus:ring-ufla-blue text-slate-500"
                />
            </div>

            <div>
                <label
                    htmlFor="senha"
                    className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2"
                >
                    Senha
                </label>

                <input
                    id="senha"
                    name="senha"
                    type="password"
                    required
                    placeholder="••••••••"
                    className="w-full bg-slate-50 rounded-2xl px-5 py-3 font-bold outline-none border-none focus:ring-2 focus:ring-ufla-blue text-slate-500"
                />
            </div>

            {state?.erro && (
                <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-2 rounded-2xl text-sm font-bold">
                    {state.erro}
                </div>
            )}

            <div className="pt-2 space-y-3">

                <button
                    type="submit"
                    name="perfil"
                    value="AUTOR"
                    disabled={pending}
                    className="w-full bg-ufla-blue text-white py-3 rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-blue-900 transition-all disabled:opacity-50"
                >
                    {pending ? 'Entrando...' : 'Entrar como Autor(a)'}
                </button>

                <button
                    type="submit"
                    name="perfil"
                    value="REVISOR"
                    disabled={pending}
                    className="w-full bg-slate-700 text-white py-3 rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-slate-800 transition-all disabled:opacity-50"
                >
                    {pending ? 'Entrando...' : 'Entrar como Revisor(a)'}
                </button>

                <button
                    type="submit"
                    name="perfil"
                    value="ADMIN"
                    disabled={pending}
                    className="w-full bg-ufla-gold text-white py-3 rounded-2xl font-black uppercase tracking-widest text-xs hover:opacity-90 transition-all disabled:opacity-50"
                >
                    {pending ? 'Entrando...' : 'Entrar como Administrador(a)'}
                </button>

            </div>

        </form>
    );
}