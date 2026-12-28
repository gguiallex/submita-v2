'use server';

import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

export async function logout() {
    const cookieStore = await cookies();

    cookieStore.delete('submita_session');
    cookieStore.delete('submita_role');

    redirect('/');
}