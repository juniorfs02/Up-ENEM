import { CorrecaoRedacao, RedacaoSalva } from '../redacao-ia.service';

/** Dados fictícios do modo demonstração. Nada aqui vem do Firebase nem é enviado para ele. */

export const DEMO_NOME = 'Visitante';

export interface DemoSimulado {
  materia: string;
  correctAnswers: number;
  incorrectAnswers: number;
  data: Date;
}

function diasAtras(dias: number, hora = 19): Date {
  const d = new Date();
  d.setDate(d.getDate() - dias);
  d.setHours(hora, 30, 0, 0);
  return d;
}

export function simuladosIniciais(): DemoSimulado[] {
  return [
    { materia: 'Português', correctAnswers: 8, incorrectAnswers: 2, data: diasAtras(1) },
    { materia: 'Matemática', correctAnswers: 7, incorrectAnswers: 3, data: diasAtras(2, 20) },
    { materia: 'Geografia', correctAnswers: 6, incorrectAnswers: 4, data: diasAtras(4) },
    { materia: 'Filosofia', correctAnswers: 5, incorrectAnswers: 0, data: diasAtras(6, 18) },
    { materia: 'Português', correctAnswers: 4, incorrectAnswers: 1, data: diasAtras(8) },
    { materia: 'História', correctAnswers: 7, incorrectAnswers: 3, data: diasAtras(10, 21) },
    { materia: 'Inglês', correctAnswers: 4, incorrectAnswers: 1, data: diasAtras(13) },
    { materia: 'Física', correctAnswers: 3, incorrectAnswers: 7, data: diasAtras(15, 20) },
  ];
}

export const DEMO_RANKING: { name: string; totalCorrectAnswers: number }[] = [
  { name: 'Estudante Aurora', totalCorrectAnswers: 128 },
  { name: 'Estudante Cometa', totalCorrectAnswers: 113 },
  { name: 'Estudante Ipê', totalCorrectAnswers: 97 },
  { name: 'Estudante Jade', totalCorrectAnswers: 82 },
  { name: 'Estudante Farol', totalCorrectAnswers: 61 },
  { name: 'Estudante Brisa', totalCorrectAnswers: 39 },
  { name: 'Estudante Coral', totalCorrectAnswers: 31 },
  { name: 'Estudante Lume', totalCorrectAnswers: 24 },
  { name: 'Estudante Orvalho', totalCorrectAnswers: 12 },
];

export const DEMO_REDACAO = `O acesso à leitura é um direito essencial para a formação do cidadão. No Brasil, porém, muitos estudantes ainda convivem com escolas sem biblioteca e com livros caros, o que amplia a distância entre quem pode e quem não pode ler. Esse cenário se mantém tanto pela falta de investimento público quanto pelo pouco incentivo à leitura no cotidiano.

Em primeiro lugar, a ausência de bibliotecas nas escolas limita o contato dos jovens com os livros. Paulo Freire defendia que a leitura do mundo precede a leitura da palavra, e as duas dependem de oportunidade. Sem acervo e sem um espaço adequado, o aluno perde a chance de desenvolver o pensamento crítico.

Além disso, a leitura costuma ser apresentada apenas como obrigação. Quando o livro aparece somente na véspera da prova, o hábito não se forma, e o estudante deixa de ver sentido em ler por conta própria.

Portanto, cabe ao Ministério da Educação ampliar o acervo das escolas públicas, por meio de repasses destinados à compra de livros, a fim de garantir o acesso de todos. As escolas também devem criar clubes de leitura, para que o hábito nasça do interesse dos alunos.`;

export const DEMO_CORRECAO: CorrecaoRedacao = {
  competencias: [
    {
      numero: 1,
      titulo: 'Domínio da norma culta da língua escrita',
      nota: 160,
      comentario: 'Texto claro, com boa pontuação e poucos desvios. Varie mais a construção das frases para chegar à nota máxima.',
    },
    {
      numero: 2,
      titulo: 'Compreensão da proposta e aplicação de conceitos de várias áreas',
      nota: 160,
      comentario: 'O tema foi bem compreendido, e a citação de Paulo Freire é pertinente. Falta ligá-la melhor ao problema das bibliotecas.',
    },
    {
      numero: 3,
      titulo: 'Seleção e organização de informações e argumentos',
      nota: 120,
      comentario: 'Os dois argumentos aparecem em ordem lógica, mas o segundo ficou curto e sem um exemplo concreto.',
    },
    {
      numero: 4,
      titulo: 'Conhecimento dos mecanismos linguísticos de argumentação (coesão)',
      nota: 160,
      comentario: 'Bom uso de "Em primeiro lugar", "Além disso" e "Portanto" para ligar os parágrafos.',
    },
    {
      numero: 5,
      titulo: 'Proposta de intervenção que respeite os direitos humanos',
      nota: 160,
      comentario: 'A proposta traz agente, ação, meio e finalidade. Detalhe um desses elementos para completá-la.',
    },
  ],
  notaFinal: 760,
  resumo: 'Redação bem estruturada, com tese clara e proposta de intervenção coerente. O principal ponto a evoluir é o aprofundamento dos argumentos.',
  pontosFortes: ['Tese apresentada logo na introdução', 'Conectivos bem usados entre os parágrafos', 'Proposta de intervenção ligada ao problema'],
  sugestoes: [
    'Inclua um dado ou exemplo concreto no segundo argumento',
    'Explique como a ideia de Paulo Freire se aplica às escolas sem biblioteca',
    'Detalhe como os clubes de leitura funcionariam',
  ],
};

export function redacoesIniciais(): RedacaoSalva[] {
  const itens: { texto: string; notas: number[]; resumo: string; dias: number }[] = [
    {
      texto: 'A mobilidade urbana é um desafio diário nas grandes cidades brasileiras, onde o transporte coletivo não acompanha o crescimento da população.',
      notas: [160, 160, 120, 120, 120],
      resumo: 'Boa contextualização do tema. A proposta de intervenção precisa indicar o meio de execução.',
      dias: 5,
    },
    {
      texto: 'O desperdício de alimentos convive com a fome no Brasil, uma contradição que exige mudanças na produção e no consumo.',
      notas: [120, 160, 120, 120, 80],
      resumo: 'Tese clara, mas os argumentos se repetem. Detalhe melhor a proposta de intervenção.',
      dias: 16,
    },
    {
      texto: 'A inclusão digital dos idosos ainda é limitada, embora serviços básicos dependam cada vez mais da internet.',
      notas: [120, 120, 80, 120, 80],
      resumo: 'O texto atende ao tema, mas faltam repertório e exemplos que sustentem os argumentos.',
      dias: 29,
    },
  ];
  return itens.map((r, i) => ({
    id: `demo-${i}`,
    texto: r.texto,
    notas: r.notas,
    notaFinal: r.notas.reduce((a, b) => a + b, 0),
    resumo: r.resumo,
    criadoEm: diasAtras(r.dias),
  }));
}
