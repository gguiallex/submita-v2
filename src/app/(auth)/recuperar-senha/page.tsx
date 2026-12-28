import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import RecuperarSenhaForm from './RecuperarSenha';

export default function RecuperarSenhaPage() {
    return (
        <div className="min-h-screen flex items-center justify-center bg-slate-100 px-4">
            <div className="bg-white p-10 rounded-[2.5rem] shadow-2xl border border-slate-200 w-full max-w-md">

                <Link
                    href="/login"
                    className="flex items-center gap-2 text-ufla-blue text-xs font-black uppercase tracking-widest mb-8"
                >
                    <ArrowLeft size={14} />
                    Voltar
                </Link>

                <header className="text-center mb-8">
                    <h1 className="text-4xl font-black text-ufla-blue tracking-tighter italic">
                        SUBMITA
                    </h1>

                    <p className="text-slate-500 font-bold mt-3">
                        Recuperação de Senha
                    </p>
                </header>

                <RecuperarSenhaForm />
            </div>
        </div>
    );
}