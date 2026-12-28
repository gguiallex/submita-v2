import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import prisma from './prisma';
import { COOKIE_SESSAO, lerToken } from './session';

export async function getUsuarioLogado() {
    const token = (await cookies()).get(COOKIE_SESSAO)?.value;
    const id = token ? lerToken(token) : null;

    if (!id) return null;

    return prisma.usuario.findUnique({ where: { id } });
}

export async function exigirUsuario() {
    const usuario = await getUsuarioLogado();
    if (!usuario) redirect('/login');
    return usuario;
}

export async function exigirAdmin() {
    const usuario = await exigirUsuario();
    if (!usuario.ehAdmin) redirect('/login');
    return usuario;
}

export async function exigirRevisor() {
    const usuario = await exigirUsuario();
    if (!usuario.ehRevisor) redirect('/login');
    return usuario;
}

export async function exigirAutor() {
    const usuario = await exigirUsuario();
    if (!usuario.ehAutor) redirect('/login');
    return usuario;
}
