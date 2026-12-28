import Link from 'next/link';
import { realizarLogin } from './actions';
import LoginForm from './loginForm';
import { ArrowLeft } from 'lucide-react';

export default function LoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4">
      <div className="bg-white p-10 rounded-[2.5rem] shadow-2xl border border-slate-200 w-full max-w-md">

        <header className="text-center mb-8">
          <Link
            href="/"
            className="group flex items-center gap-2 text-ufla-blue text-[10px] font-black uppercase tracking-[0.2em] mb-1 hover:text-black-900 transition-colors"
          >
            <ArrowLeft className="w-2 h-2 group-hover:-translate-x-1 transition-transform" />
            Voltar
          </Link>
          <h1 className="text-5xl font-black text-ufla-blue tracking-tighter italic">
            SUBMITA
          </h1>

          <p className="text-ufla-gold font-black tracking-widest text-xs uppercase mt-1">
            Sistema de Submissão de Trabalhos
          </p>
        </header>

        <LoginForm />

        <div className="mt-4 space-y-2 text-center">

          <Link
            href="/registrar"
            className="block text-sm font-bold text-ufla-blue hover:underline"
          >
            Primeiro acesso
          </Link>

          <Link
            href="/recuperar-senha"
            className="block text-sm font-bold text-slate-500 mb-1 hover:underline"
          >
            Esqueci minha senha
          </Link>
        </div>

        <footer className="mt-10 text-center">
          <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest">
            Universidade Federal de Lavras
          </p>
        </footer>

      </div>
    </div>
  );
}