import Link from 'next/link';

export default function AutorPage() {
    return (
        <div className="max-w-6xl mx-auto p-10">

            <h1 className="text-5xl font-black mb-10">
                Portal do Autor
            </h1>

            <div className="grid md:grid-cols-2 gap-6">

                <Link
                    href="/edicoes"
                    className="bg-ufla-blue text-white p-10 rounded-3xl"
                >
                    Nova Submissão
                </Link>

                <Link
                    href="/autor/submissoes"
                    className="bg-white border p-10 rounded-3xl"
                >
                    Minhas Submissões
                </Link>

            </div>

        </div>
    );
}