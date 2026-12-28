import prisma from '@/lib/prisma';
import { getUsuarioLogado } from '@/lib/auth';
import { NextResponse } from 'next/server';

export async function GET(req: Request) {
    if (!(await getUsuarioLogado())) {
        return NextResponse.json({ erro: 'Não autorizado.' }, { status: 401 });
    }

    const nome = new URL(req.url).searchParams.get('nome') ?? '';

    const usuarios = await prisma.usuario.findMany({
        where: { ehAutor: true, nome: { contains: nome } },
        select: {
            id: true,
            nome: true,
            email: true,
            departamento: { select: { sigla: true } },
            curso: { select: { sigla: true } },
        },
        take: 10,
    });

    return NextResponse.json(usuarios);
}
