import { Injectable } from '@angular/core';
import { CorrecaoRedacao, RedacaoSalva } from '../redacao-ia.service';
import {
  DEMO_CORRECAO, DEMO_NOME, DEMO_RANKING, DemoSimulado, redacoesIniciais, simuladosIniciais,
} from './demo-dados';

const CHAVE = 'upenem-demo';

/**
 * Modo demonstração: deixa navegar pelo app sem conta, só com dados fictícios em memória.
 * Enquanto está ativo, as telas usam este serviço no lugar do Firebase e da IA.
 *
 * Isto não é uma barreira de segurança: o banco continua protegido pelas regras do Firestore,
 * que exigem login de verdade.
 */
@Injectable({ providedIn: 'root' })
export class DemoService {
  readonly nome = DEMO_NOME;
  saldo = 15;

  private _ativo = lerMarca();
  private simulados = simuladosIniciais();
  private redacoes = redacoesIniciais();
  private resgatadas = new Set<string>(['Filosofia']);

  get ativo(): boolean {
    return this._ativo;
  }

  /** Entra na demonstração. Recarrega o app para não misturar telas em cache com as de uma conta real. */
  entrar() {
    gravarMarca(true);
    window.location.assign('/home');
  }

  /** Sai da demonstração e descarta tudo o que foi feito nela. */
  sair(destino: '/landing' | '/signup' = '/landing') {
    this.desativar();
    window.location.assign(destino);
  }

  desativar() {
    this._ativo = false;
    gravarMarca(false);
  }

  listarSimulados(): DemoSimulado[] {
    return [...this.simulados].sort((a, b) => b.data.getTime() - a.data.getTime());
  }

  registrarSimulado(materia: string, correctAnswers: number, incorrectAnswers: number) {
    this.simulados.push({ materia, correctAnswers, incorrectAnswers, data: new Date() });
  }

  totais(materia: string): { acertos: number; erros: number } {
    return this.simulados
      .filter((s) => s.materia === materia)
      .reduce((t, s) => ({ acertos: t.acertos + s.correctAnswers, erros: t.erros + s.incorrectAnswers }), { acertos: 0, erros: 0 });
  }

  ranking(): { name: string; totalCorrectAnswers: number }[] {
    const meus = this.simulados.reduce((soma, s) => soma + s.correctAnswers, 0);
    return [...DEMO_RANKING, { name: `${this.nome} (você)`, totalCorrectAnswers: meus }].sort(
      (a, b) => b.totalCorrectAnswers - a.totalCorrectAnswers
    );
  }

  foiResgatada(materia: string): boolean {
    return this.resgatadas.has(materia);
  }

  resgatar(materia: string, valor: number) {
    if (!this.resgatadas.has(materia)) {
      this.resgatadas.add(materia);
      this.saldo += valor;
    }
  }

  listarRedacoes(): RedacaoSalva[] {
    return [...this.redacoes];
  }

  excluirRedacao(id: string) {
    this.redacoes = this.redacoes.filter((r) => r.id !== id);
  }

  /** Devolve sempre a mesma correção de exemplo, sem enviar o texto a lugar nenhum. */
  async corrigir(texto: string): Promise<CorrecaoRedacao> {
    await new Promise((ok) => setTimeout(ok, 900));
    this.redacoes.unshift({
      id: `demo-${Date.now()}`,
      texto,
      notas: DEMO_CORRECAO.competencias.map((c) => c.nota),
      notaFinal: DEMO_CORRECAO.notaFinal,
      resumo: DEMO_CORRECAO.resumo,
      criadoEm: new Date(),
    });
    return DEMO_CORRECAO;
  }
}

// sessionStorage: a demonstração vale só para esta aba. Se ele estiver bloqueado, ela fica indisponível.
function lerMarca(): boolean {
  try {
    return sessionStorage.getItem(CHAVE) === '1';
  } catch {
    return false;
  }
}

function gravarMarca(ativo: boolean) {
  try {
    ativo ? sessionStorage.setItem(CHAVE, '1') : sessionStorage.removeItem(CHAVE);
  } catch {
    // Sem acesso ao sessionStorage.
  }
}
