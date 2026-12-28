'use server';

import prisma from '@/lib/prisma';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import bcrypt from 'bcryptjs';
import { COOKIE_SESSAO, DURACAO_SESSAO, criarToken } from '@/lib/session';

export async function realizarLogin(
    prevState: any,
    formData: FormData
) {
    const email = String(formData.get('email') ?? '').trim().toLowerCase();
    const senha = formData.get('senha') as string;
    const perfil = formData.get('perfil') as string;

    const usuario = await prisma.usuario.findUnique({
        where: { email },
        omit: { senha: false },
    });

    if (!usuario?.senha || !(await bcrypt.compare(senha, usuario.senha))) {
        return {
            erro: 'E-mail ou senha incorretos.',
        };
    }

    if (perfil === 'AUTOR' && !usuario.ehAutor) {
        return {
            erro: 'Você não possui cadastro como autor.',
        };
    }

    if (perfil === 'REVISOR' && !usuario.ehRevisor) {
        return {
            erro: 'Você não possui cadastro como revisor.',
        };
    }

    if (perfil === 'ADMIN' && !usuario.ehAdmin) {
        return {
            erro: 'Você não possui permissão de administrador.',
        };
    }

    const cookieStore = await cookies();

    cookieStore.set(COOKIE_SESSAO, criarToken(usuario.id), {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        maxAge: DURACAO_SESSAO,
        path: '/',
    });

    switch (perfil) {
        case 'AUTOR':
            redirect('/autor');

        case 'REVISOR':
            redirect('/revisor');

        case 'ADMIN':
            redirect('/admin/edicoes');
    }

    return null;
}