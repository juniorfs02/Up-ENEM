import { Injectable } from '@angular/core';

/** Questão como está nos arquivos src/assets/questoes/<materia>.json. */
export interface Questao {
  question: string;
  options: string[];
  correctIndex: number;
}

/** Questão durante o simulado, com a alternativa escolhida pelo aluno. */
export interface QuestaoRespondida extends Questao {
  selectedOption: number | null;
}

export interface ResultadoSimulado {
  materia: string;
  questoes: QuestaoRespondida[];
}

/** Matérias do simulado e o arquivo JSON de cada uma. */
export const MATERIAS: { nome: string; arquivo: string }[] = [
  { nome: 'Matemática', arquivo: 'matematica' },
  { nome: 'Português', arquivo: 'portugues' },
  { nome: 'Biologia', arquivo: 'biologia' },
  { nome: 'Química', arquivo: 'quimica' },
  { nome: 'Física', arquivo: 'fisica' },
  { nome: 'História', arquivo: 'historia' },
  { nome: 'Geografia', arquivo: 'geografia' },
  { nome: 'Filosofia', arquivo: 'filosofia' },
  { nome: 'Sociologia', arquivo: 'sociologia' },
  { nome: 'Inglês', arquivo: 'ingles' },
  { nome: 'Espanhol', arquivo: 'espanhol' },
];

/**
 * Carrega as questões sob demanda: só o JSON da matéria escolhida é baixado,
 * e fica em memória para os próximos simulados.
 */
@Injectable({ providedIn: 'root' })
export class QuizService {
  private cache = new Map<string, Promise<Questao[]>>();

  /** Último simulado concluído, usado na tela de resultado para a revisão. */
  ultimoResultado: ResultadoSimulado | null = null;

  getQuestoes(materia: string): Promise<Questao[]> {
    const info = MATERIAS.find((m) => m.nome === materia);
    if (!info) {
      return Promise.resolve([]);
    }
    if (!this.cache.has(info.arquivo)) {
      const req = fetch(`assets/questoes/${info.arquivo}.json`)
        .then((r) => {
          if (!r.ok) {
            throw new Error(`Falha ao carregar questões (${r.status})`);
          }
          return r.json() as Promise<Questao[]>;
        })
        .catch((e) => {
          this.cache.delete(info.arquivo); // permite tentar de novo
          throw e;
        });
      this.cache.set(info.arquivo, req);
    }
    return this.cache.get(info.arquivo);
  }

  /** Sorteia `quantidade` questões da matéria, já prontas para responder. */
  async sortear(materia: string, quantidade: number): Promise<QuestaoRespondida[]> {
    const todas = await this.getQuestoes(materia);
    return embaralhar([...todas])
      .slice(0, quantidade)
      .map((q) => ({ ...q, selectedOption: null }));
  }
}

function embaralhar<T>(lista: T[]): T[] {
  for (let i = lista.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [lista[i], lista[j]] = [lista[j], lista[i]];
  }
  return lista;
}
