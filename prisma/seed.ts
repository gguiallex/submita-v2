import { PrismaClient, StatusSubmissao } from '@prisma/client';

import bcrypt from 'bcryptjs';

const db = new PrismaClient();

async function main() {
  if (process.env.NODE_ENV === 'production') {
    throw new Error('O seed apaga os dados e não pode rodar em produção.');
  }

  console.log('🌱 Iniciando Seed...');

  // Senha apenas para desenvolvimento local
  const senhaPadrao = await bcrypt.hash('admin123', 12);

  // ==========================
  // LIMPEZA
  // ==========================

  await db.atribuicao.deleteMany();
  await db.resposta.deleteMany();
  await db.pergunta.deleteMany();
  await db.submissao.deleteMany();
  await db.revisorEvento.deleteMany();
  await db.tema.deleteMany();
  await db.evento.deleteMany();
  await db.usuario.deleteMany();
  await db.curso.deleteMany();
  await db.departamento.deleteMany();
  await db.unidadeAcademica.deleteMany();
  await db.edicao.deleteMany();

  // ==========================
  // UNIDADE ACADÊMICA
  // ==========================

  const icet = await db.unidadeAcademica.create({
    data: {
      sigla: 'ICET',
      nome: 'Instituto de Ciências Exatas e Tecnológicas',
    },
  });

  // ==========================
  // DEPARTAMENTOS
  // ==========================

  const dcc = await db.departamento.create({
    data: {
      sigla: 'DCC',
      nome: 'Departamento de Ciência da Computação',
      UnidadeAcademicaId: icet.id,
    },
  });

  const dae = await db.departamento.create({
    data: {
      sigla: 'DAE',
      nome: 'Departamento de Administração e Economia',
      UnidadeAcademicaId: icet.id,
    },
  });

  const dbi = await db.departamento.create({
    data: {
      sigla: 'DBI',
      nome: 'Departamento de Biologia',
      UnidadeAcademicaId: icet.id,
    },
  });

  // ==========================
  // CURSOS
  // ==========================

  const bsi = await db.curso.create({
    data: {
      sigla: 'BSI',
      nome: 'Sistemas de Informação',
      unidadeAcademicaId: icet.id,
    },
  });

  // ==========================
  // USUÁRIOS
  // ==========================

  const admin = await db.usuario.create({
    data: {
      nome: 'Heitor Orientador',
      email: 'heitor@ufla.br',
      senha: senhaPadrao,
      role: 'ADMIN',
      ehAdmin: true,
    },
  });

  const rev1 = await db.usuario.create({
    data: {
      nome: 'Dra. Ana Paula',
      email: 'ana@ufla.br',
      senha: senhaPadrao,
      role: 'REVISOR',
      ehRevisor: true,
      departamentoId: dbi.id,
    },
  });

  const rev2 = await db.usuario.create({
    data: {
      nome: 'Dr. Carlos Mendes',
      email: 'carlos@ufla.br',
      senha: senhaPadrao,
      role: 'REVISOR',
      ehRevisor: true,
      departamentoId: dae.id,
    },
  });

  const rev3 = await db.usuario.create({
    data: {
      nome: 'Dra. Fernanda Lima',
      email: 'fernanda@ufla.br',
      senha: senhaPadrao,
      role: 'REVISOR',
      ehRevisor: true,
      departamentoId: dcc.id,
    },
  });

  const autor1 = await db.usuario.create({
    data: {
      nome: 'João Silva',
      email: 'joao@ufla.br',
      senha: senhaPadrao,
      role: 'AUTOR',
      ehAutor: true,
      cursoId: bsi.id,
    },
  });

  const autor2 = await db.usuario.create({
    data: {
      nome: 'Maria Oliveira',
      email: 'maria@ufla.br',
      senha: senhaPadrao,
      role: 'AUTOR',
      ehAutor: true,
      cursoId: bsi.id,
    },
  });

  const autor3 = await db.usuario.create({
    data: {
      nome: 'Pedro Souza',
      email: 'pedro@ufla.br',
      senha: senhaPadrao,
      role: 'AUTOR',
      ehAutor: true,
      cursoId: bsi.id,
    },
  });

  const guilherme = await db.usuario.create({
    data: {
      nome: 'Guilherme Silva',
      email: 'guilherme@ufla.br',
      senha: senhaPadrao,
      role: 'AUTOR',
      ehAutor: true,
      ehRevisor: true,
      cursoId: bsi.id,
      departamentoId: dcc.id,
    },
  });

  // ==========================
  // EDIÇÃO
  // ==========================

  const edicao = await db.edicao.create({
    data: {
      ano: 2026,
    },
  });

  // ==========================
  // EVENTOS
  // ==========================

  const ciufla = await db.evento.create({
    data: {
      titulo: 'Congresso de Iniciação Científica da UFLA',
      sigla: 'CIUFLA',
      adminId: admin.id,
      edicaoId: edicao.id,
    },
  });

  const conex = await db.evento.create({
    data: {
      titulo: 'Congresso de Extensão da UFLA',
      sigla: 'CONEX',
      adminId: admin.id,
      edicaoId: edicao.id,
    },
  });

  // ==========================
  // TEMAS
  // ==========================

  const ia = await db.tema.create({
    data: {
      nome: 'Inteligência Artificial',
      evento: {
        connect: [{ id: ciufla.id }, { id: conex.id }],
      },
    },
  });

  const si = await db.tema.create({
    data: {
      nome: 'Sistemas de Informação',
      evento: {
        connect: [{ id: ciufla.id }],
      },
    },
  });

  const cafe = await db.tema.create({
    data: {
      nome: 'Cafeicultura',
      evento: {
        connect: [{ id: conex.id }],
      },
    },
  });

  // ==========================
  // ESPECIALIDADES
  // ==========================

  await db.usuario.update({
    where: {
      id: rev1.id,
    },
    data: {
      especialidades: {
        connect: [{ id: ia.id }],
      },
    },
  });

  await db.usuario.update({
    where: {
      id: rev2.id,
    },
    data: {
      especialidades: {
        connect: [{ id: si.id }],
      },
    },
  });

  await db.usuario.update({
    where: {
      id: rev3.id,
    },
    data: {
      especialidades: {
        connect: [{ id: cafe.id }],
      },
    },
  });

  // ==========================
  // REVISORES DO EVENTO
  // ==========================

  await db.revisorEvento.createMany({
    data: [
      {
        usuarioId: rev1.id,
        eventoId: ciufla.id,
      },
      {
        usuarioId: rev2.id,
        eventoId: ciufla.id,
      },
      {
        usuarioId: rev3.id,
        eventoId: ciufla.id,
      },
      {
        usuarioId: guilherme.id,
        eventoId: ciufla.id,
      },
    ],
  });

  // ==========================
  // BAREMA
  // ==========================

  await db.pergunta.createMany({
    data: [
      {
        texto: 'Originalidade',
        tipo: 'ESCALA',
        ordem: 1,
        eventoId: ciufla.id,
      },
      {
        texto: 'Metodologia',
        tipo: 'ESCALA',
        ordem: 2,
        eventoId: ciufla.id,
      },
      {
        texto: 'Parecer',
        tipo: 'TEXTO',
        ordem: 3,
        eventoId: ciufla.id,
      },
    ],
  });

  // ==========================
  // SUBMISSÕES
  // ==========================

  const trabalho1 = await db.submissao.create({
    data: {
      titulo: 'Aplicação de IA na Agricultura',
      resumo: 'Resumo de exemplo...',
      palavrasChave: 'IA, Agricultura',
      arquivoUrl: 'artigo1.pdf',
      status: StatusSubmissao.ACEITO,
      mediaFinal: 8.75,

      evento: {
        connect: {
          id: ciufla.id,
        },
      },

      autores: {
        connect: [
          { id: autor1.id },
          { id: autor2.id },
        ],
      },

      temas: {
        connect: [
          { id: ia.id },
        ],
      },
    },
  });

  const trabalho2 = await db.submissao.create({
    data: {
      titulo: 'Sistema Web para Gestão Universitária',
      resumo: 'Resumo do segundo trabalho...',
      palavrasChave: 'Web, Sistemas',
      arquivoUrl: 'artigo2.pdf',
      status: StatusSubmissao.EM_AVALIACAO,
      mediaFinal: 0,

      evento: {
        connect: {
          id: ciufla.id,
        },
      },

      autores: {
        connect: [
          { id: autor3.id },
          { id: guilherme.id },
        ],
      },

      temas: {
        connect: [
          { id: si.id },
        ],
      },
    },
  });

  // ==========================
  // ATRIBUIÇÕES
  // ==========================

  // Trabalho 1:
  // - Ana Paula → avaliação concluída
  // - Carlos Mendes → avaliação concluída

  await db.atribuicao.create({
    data: {
      submissaoId: trabalho1.id,
      revisorId: rev1.id,
      eventoId: ciufla.id,
      status: 'CONCLUIDO',
      notaFinal: 9.0,
      feedback: 'Trabalho muito relevante e bem estruturado.',
    },
  });

  await db.atribuicao.create({
    data: {
      submissaoId: trabalho1.id,
      revisorId: rev2.id,
      eventoId: ciufla.id,
      status: 'CONCLUIDO',
      notaFinal: 8.5,
      feedback: 'Boa proposta e metodologia adequada.',
    },
  });

  // Trabalho 2:
  // - Fernanda → avaliação pendente
  // - Guilherme → avaliação pendente

  await db.atribuicao.create({
    data: {
      submissaoId: trabalho2.id,
      revisorId: rev3.id,
      eventoId: ciufla.id,
      status: 'PENDENTE',
      notaFinal: null,
      feedback: null,
    },
  });

  await db.atribuicao.create({
    data: {
      submissaoId: trabalho2.id,
      revisorId: guilherme.id,
      eventoId: ciufla.id,
      status: 'PENDENTE',
      notaFinal: null,
      feedback: null,
    },
  });

  // ==========================
  // RESPOSTAS DO BAREMA
  // ==========================

  const perguntas = await db.pergunta.findMany({
    where: {
      eventoId: ciufla.id,
    },
    orderBy: {
      ordem: 'asc',
    },
  });

  const perguntaOriginalidade = perguntas.find(
    (p) => p.texto === 'Originalidade'
  );

  const perguntaMetodologia = perguntas.find(
    (p) => p.texto === 'Metodologia'
  );

  const perguntaParecer = perguntas.find(
    (p) => p.texto === 'Parecer'
  );

  if (
    perguntaOriginalidade &&
    perguntaMetodologia &&
    perguntaParecer
  ) {
    await db.resposta.createMany({
      data: [
        {
          valor: '9',
          perguntaId: perguntaOriginalidade.id,
          submissaoId: trabalho1.id,
          revisorId: rev1.id,
        },
        {
          valor: '9',
          perguntaId: perguntaMetodologia.id,
          submissaoId: trabalho1.id,
          revisorId: rev1.id,
        },
        {
          valor: 'Excelente proposta de aplicação de inteligência artificial.',
          perguntaId: perguntaParecer.id,
          submissaoId: trabalho1.id,
          revisorId: rev1.id,
        },

        {
          valor: '8',
          perguntaId: perguntaOriginalidade.id,
          submissaoId: trabalho1.id,
          revisorId: rev2.id,
        },
        {
          valor: '9',
          perguntaId: perguntaMetodologia.id,
          submissaoId: trabalho1.id,
          revisorId: rev2.id,
        },
        {
          valor: 'Metodologia adequada e trabalho bem apresentado.',
          perguntaId: perguntaParecer.id,
          submissaoId: trabalho1.id,
          revisorId: rev2.id,
        },
      ],
    });
  }

  console.log('✅ Seed concluída.');
  console.log('');
  console.log('📊 Dados criados para testes de relatórios:');
  console.log('');
  console.log('   Trabalho 1: Aplicação de IA na Agricultura');
  console.log('   Status: ACEITO');
  console.log('   Revisores: Ana Paula e Carlos Mendes');
  console.log('   Avaliações: 2 concluídas');
  console.log('   Média: 8.75');
  console.log('');
  console.log('   Trabalho 2: Sistema Web para Gestão Universitária');
  console.log('   Status: EM_AVALIACAO');
  console.log('   Revisores: Fernanda Lima e Guilherme Silva');
  console.log('   Avaliações: 2 pendentes');
  console.log('');
  console.log('👤 Revisores cadastrados no CIUFLA: 4');
  console.log('🏛️ Unidade acadêmica: ICET');
  console.log('🏢 Departamentos: DCC, DAE e DBI');
}

main()
  .catch((error) => {
    console.error('❌ Erro durante o Seed:', error);
    process.exit(1);
  })
  .finally(async () => {
    await db.$disconnect();
  });