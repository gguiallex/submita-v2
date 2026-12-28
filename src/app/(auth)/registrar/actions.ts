'use server';

import prisma from '@/lib/prisma';
import bcrypt from 'bcryptjs';
import { redirect } from 'next/navigation';

export async function registrarUsuario(
    prevState: any,
    formData: FormData
) {
    const nome = String(formData.get('nome') ?? '').trim();
    const email = String(formData.get('email') ?? '').trim().toLowerCase();

    const senha = formData.get('senha') as string;
    const confirmarSenha =
        formData.get('confirmarSenha') as string;

    const ehAutor = formData.get('ehAutor') === 'on';
    const ehRevisor = formData.get('ehRevisor') === 'on';

    if (!ehAutor && !ehRevisor) {
        return {
            erro: 'Selecione pelo menos um perfil.',
        };
    }

    if (!nome || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return {
            erro: 'Informe um nome e um e-mail válidos.',
        };
    }

    // bcrypt considera no máximo 72 bytes
    if (!senha || senha.length < 8 || Buffer.byteLength(senha) > 72) {
        return {
            erro: 'A senha deve ter entre 8 e 72 caracteres.',
        };
    }

    if (senha !== confirmarSenha) {
        return {
            erro: 'As senhas não coincidem.',
        };
    }

    const usuarioExistente =
        await prisma.usuario.findUnique({
            where: { email },
        });

    if (usuarioExistente) {
        return {
            erro: 'Já existe um usuário com este e-mail.',
        };
    }

    await prisma.usuario.create({
        data: {
            nome,
            email,
            senha: await bcrypt.hash(senha, 12),

            ehAutor,
            ehRevisor,

            cursoId: ehAutor
                ? Number(formData.get('cursoId'))
                : null,

            departamentoId: ehRevisor
                ? Number(formData.get('departamentoId'))
                : null,
        },
    });

    redirect('/login');
}