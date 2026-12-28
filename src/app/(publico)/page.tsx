import Link from 'next/link';
import {
  CalendarDays,
  FileText,
  Users,
  ClipboardCheck,
  ShieldCheck,
} from 'lucide-react';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Hero */}
      <section className="flex-1 flex items-center justify-center py-24 px-6">
        <div className="max-w-5xl text-center">

          <span className="bg-ufla-green/10 text-ufla-green px-5 py-2 rounded-full text-xs font-black uppercase tracking-widest">
            Plataforma Oficial de Eventos Científicos
          </span>

          <h2 className="mt-8 text-6xl font-black tracking-tight text-slate-900 leading-none">
            Submeta, avalie e acompanhe
            <span className="block text-ufla-blue">
              trabalhos acadêmicos
            </span>
          </h2>

          <p className="mt-8 text-xl text-slate-500 leading-relaxed max-w-3xl mx-auto">
            Sistema institucional para gerenciamento de submissões,
            avaliações e resultados dos eventos científicos da UFLA.
          </p>

          <div className="mt-10 flex flex-col md:flex-row justify-center gap-4">

            <Link
              href="/edicoes"
              className="bg-ufla-blue text-white px-10 py-5 rounded-2xl font-black hover:bg-blue-900 transition-all shadow-xl shadow-blue-100"
            >
              Ver Eventos Abertos
            </Link>

            <Link
              href="/login"
              className="bg-white border border-slate-200 text-slate-700 px-10 py-5 rounded-2xl font-black hover:bg-slate-100 transition-all"
            >
              Fazer Login
            </Link>

          </div>
        </div>
      </section>

      {/* Estatísticas */}
      <section className="max-w-6xl mx-auto px-6 pb-20">
        <div className="grid md:grid-cols-3 gap-6">

          <div className="bg-white rounded-3xl p-8 border border-slate-200">
            <CalendarDays className="w-10 h-10 text-ufla-blue mb-4" />
            <h3 className="text-4xl font-black text-slate-900">12</h3>
            <p className="text-slate-500 font-bold">
              Eventos cadastrados
            </p>
          </div>

          <div className="bg-white rounded-3xl p-8 border border-slate-200">
            <FileText className="w-10 h-10 text-ufla-green mb-4" />
            <h3 className="text-4xl font-black text-slate-900">324</h3>
            <p className="text-slate-500 font-bold">
              Trabalhos submetidos
            </p>
          </div>

          <div className="bg-white rounded-3xl p-8 border border-slate-200">
            <Users className="w-10 h-10 text-ufla-gold mb-4" />
            <h3 className="text-4xl font-black text-slate-900">89</h3>
            <p className="text-slate-500 font-bold">
              Revisores cadastrados
            </p>
          </div>

        </div>
      </section>

      {/* Como Funciona */}
      <section className="bg-white border-y border-slate-200 py-24">
        <div className="max-w-6xl mx-auto px-6">

          <div className="text-center mb-14">
            <h2 className="text-4xl font-black text-slate-900">
              Como Funciona
            </h2>

            <p className="text-slate-500 mt-4 font-medium">
              Cada perfil possui funcionalidades específicas dentro do sistema.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">

            <div className="bg-slate-50 rounded-3xl p-8">
              <FileText className="w-12 h-12 text-ufla-blue mb-5" />

              <h3 className="text-xl font-black mb-3">
                Autor
              </h3>

              <p className="text-slate-500">
                Submete trabalhos, acompanha avaliações
                e consulta resultados dos eventos.
              </p>
            </div>

            <div className="bg-slate-50 rounded-3xl p-8">
              <ClipboardCheck className="w-12 h-12 text-ufla-green mb-5" />

              <h3 className="text-xl font-black mb-3">
                Revisor
              </h3>

              <p className="text-slate-500">
                Avalia trabalhos submetidos e emite
                pareceres técnicos.
              </p>
            </div>

            <div className="bg-slate-50 rounded-3xl p-8">
              <ShieldCheck className="w-12 h-12 text-ufla-gold mb-5" />

              <h3 className="text-xl font-black mb-3">
                Administrador
              </h3>

              <p className="text-slate-500">
                Gerencia eventos, usuários,
                revisões e configurações do sistema.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Eventos */}
      <section className="py-24">
        <div className="max-w-5xl mx-auto px-6">

          <div className="text-center mb-12">
            <h2 className="text-4xl font-black text-slate-900">
              Eventos com Submissões Abertas
            </h2>
          </div>

          <div className="space-y-5">

            <div className="bg-white border border-slate-200 rounded-3xl p-8 flex justify-between items-center">
              <div>
                <h3 className="font-black text-xl">
                  CIUFLA 2026
                </h3>

                <p className="text-slate-500">
                  Submissões até 15/08/2026
                </p>
              </div>

              <Link
                href="/edicoes"
                className="bg-ufla-blue text-white px-6 py-3 rounded-2xl font-black text-xs uppercase"
              >
                Participar
              </Link>
            </div>

            <div className="bg-white border border-slate-200 rounded-3xl p-8 flex justify-between items-center">
              <div>
                <h3 className="font-black text-xl">
                  CONEX 2026
                </h3>

                <p className="text-slate-500">
                  Submissões até 20/08/2026
                </p>
              </div>

              <Link
                href="/edicoes"
                className="bg-ufla-blue text-white px-6 py-3 rounded-2xl font-black text-xs uppercase"
              >
                Participar
              </Link>
            </div>

          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 py-10 text-center">
        <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">
          SUBMITA 2.0 • Universidade Federal de Lavras • 2026
        </p>
      </footer>

    </div>
  );
}