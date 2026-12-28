import Link from 'next/link';
import prisma from '@/lib/prisma';
import RegistroForm from './registroForm';

export default async function PrimeiroAcessoPage() {
    const cursos = await prisma.curso.findMany({
        orderBy: { nome: 'asc' },
    });

    const departamentos = await prisma.departamento.findMany({
        orderBy: { nome: 'asc' },
    });

    return (
        <div className="min-h-screen flex items-center justify-center bg-slate-100 px-4 py-10">
            <div className="bg-white p-10 rounded-[2.5rem] shadow-2xl border border-slate-200 w-full max-w-2xl">

                <header className="text-center mb-10">
                    <h1 className="text-5xl font-black text-ufla-blue tracking-tighter italic">
                        SUBMITA
                    </h1>

                    <p className="text-ufla-gold font-black tracking-widest text-xs uppercase mt-1">
                        Primeiro Acesso
                    </p>
                </header>

                <RegistroForm
                    cursos={cursos}
                    departamentos={departamentos}
                />

                <div className="mt-8 text-center">
                    <Link
                        href="/login"
                        className="text-sm font-bold text-ufla-blue hover:underline"
                    >
                        Já possui conta? Entrar
                    </Link>
                </div>
            </div>
        </div>
    );
}