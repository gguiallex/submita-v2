import { createHmac, timingSafeEqual } from 'node:crypto';

export const COOKIE_SESSAO = 'submita_session';
export const DURACAO_SESSAO = 60 * 60 * 24; // 24 horas

function assinar(dados: string) {
    const segredo = process.env.SESSION_SECRET;

    if (!segredo || segredo.length < 32) {
        throw new Error('Defina SESSION_SECRET no .env com pelo menos 32 caracteres.');
    }

    return createHmac('sha256', segredo).update(dados).digest('base64url');
}

export function criarToken(usuarioId: number) {
    const expira = Math.floor(Date.now() / 1000) + DURACAO_SESSAO;
    const dados = `${usuarioId}.${expira}`;
    return `${dados}.${assinar(dados)}`;
}

export function lerToken(token: string): number | null {
    const [id, expira, assinatura, ...resto] = token.split('.');
    if (!id || !expira || !assinatura || resto.length) return null;

    const esperada = Buffer.from(assinar(`${id}.${expira}`));
    const recebida = Buffer.from(assinatura);

    if (esperada.length !== recebida.length || !timingSafeEqual(esperada, recebida)) return null;
    if (Number(expira) < Date.now() / 1000) return null;

    return Number(id);
}
