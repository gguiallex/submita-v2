'use client';

import { Printer } from 'lucide-react';

export default function BotaoImprimir() {
    return (
        <button
            type="button"
            onClick={() => window.print()}
            className="print:hidden flex items-center justify-center gap-3 bg-slate-900 text-white px-6 py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-ufla-blue transition-all shadow-lg active:scale-95"
        >
            <Printer className="w-4 h-4" />
            Imprimir / Salvar PDF
        </button>
    );
}