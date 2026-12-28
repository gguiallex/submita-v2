import Link from 'next/link';
import { getUsuarioLogado } from '@/lib/auth';

export default async function PublicLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const usuario = await getUsuarioLogado();

    return (
        <div className="min-h-screen bg-slate-50">

            <nav className="bg-white border-b border-slate-200">
                <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
                    <div>
                        <Link
                            href="/"
                            className="text-2xl font-black text-ufla-blue tracking-tighter italic"
                        >
                            SUBMITA
                        </Link>
                        <p className="text-[10px] uppercase tracking-[0.25em] text-slate-400 font-black">
                            Universidade Federal de Lavras
                        </p>
                    </div>

                    {!usuario ? (
                        <div className="flex items-center gap-3">

                            <Link
                                href="/login"
                                className="px-6 py-3 rounded-xl font-black text-xs uppercase tracking-widest text-slate-600 hover:text-ufla-blue transition"
                            >
                                Entrar
                            </Link>

                            <Link
                                href="/registrar"
                                className="bg-ufla-blue text-white px-6 py-3 rounded-xl font-black text-xs uppercase tracking-widest hover:bg-blue-900 transition"
                            >
                                Registrar
                            </Link>

                        </div>
                    ) : (
                        <div className="flex items-center gap-4">

                            <div className="text-right">
                                <p className="font-black text-slate-900 text-sm">
                                    {usuario.nome}
                                </p>

                                <p className="text-[10px] uppercase tracking-widest text-slate-400">
                                    Autor
                                </p>
                            </div>

                            <Link
                                href="/autor"
                                className="bg-ufla-blue text-white px-6 py-3 rounded-xl font-black text-xs uppercase tracking-widest hover:bg-blue-900 transition"
                            >
                                Meu Painel
                            </Link>

                        </div>
                    )}
                </div>
            </nav>

            {children}

        </div>
    );
}