import { Component } from '@angular/core';
import { AlertController } from '@ionic/angular';
import { RedacaoIaService, RedacaoSalva } from '../redacao-ia.service';

const COMPETENCIAS = ['Norma culta', 'Tema e repertório', 'Argumentação', 'Coesão', 'Intervenção'];

/** Histórico das redações corrigidas, com a evolução da nota e a média por competência. */
@Component({
  selector: 'app-redacoes',
  templateUrl: './redacoes.page.html',
  styleUrls: ['./redacoes.page.scss'],
})
export class RedacoesPage {
  redacoes: RedacaoSalva[] = [];
  carregando = true;
  erro = false;
  abertaId: string | null = null;
  readonly competencias = COMPETENCIAS;

  // Dimensões do gráfico (unidades do viewBox do SVG).
  readonly larguraGrafico = 320;
  readonly alturaGrafico = 140;

  constructor(private redacaoIa: RedacaoIaService, private alertController: AlertController) {}

  async ionViewWillEnter() {
    this.carregando = true;
    this.erro = false;
    try {
      this.redacoes = await this.redacaoIa.listarHistorico();
    } catch (e) {
      console.error('Erro ao carregar redações:', (e as Error)?.message);
      this.erro = true;
    } finally {
      this.carregando = false;
    }
  }

  /** Até as 10 últimas notas, da mais antiga para a mais recente. */
  get pontos(): { x: number; y: number; nota: number }[] {
    const ultimas = this.redacoes.slice(0, 10).reverse();
    const n = ultimas.length;
    const margem = 16;
    const largura = this.larguraGrafico - margem * 2;
    const altura = this.alturaGrafico - margem * 2;
    return ultimas.map((r, i) => ({
      x: margem + (n === 1 ? largura / 2 : (largura * i) / (n - 1)),
      y: margem + altura - (r.notaFinal / 1000) * altura,
      nota: r.notaFinal,
    }));
  }

  get linha(): string {
    return this.pontos.map((p) => `${p.x},${p.y}`).join(' ');
  }

  /** Média de cada competência em todas as redações. */
  get medias(): number[] {
    if (!this.redacoes.length) {
      return [0, 0, 0, 0, 0];
    }
    return [0, 1, 2, 3, 4].map((i) =>
      Math.round(this.redacoes.reduce((soma, r) => soma + (r.notas?.[i] ?? 0), 0) / this.redacoes.length)
    );
  }

  get melhorNota(): number {
    return Math.max(0, ...this.redacoes.map((r) => r.notaFinal));
  }

  get mediaGeral(): number {
    return this.redacoes.length
      ? Math.round(this.redacoes.reduce((soma, r) => soma + r.notaFinal, 0) / this.redacoes.length)
      : 0;
  }

  /** Índice da competência com menor média: onde vale focar os estudos. */
  get pontoFraco(): number {
    const m = this.medias;
    return m.indexOf(Math.min(...m));
  }

  alternar(id: string) {
    this.abertaId = this.abertaId === id ? null : id;
  }

  async excluir(r: RedacaoSalva) {
    const alerta = await this.alertController.create({
      header: 'Excluir redação?',
      message: 'Ela sai do seu histórico e não pode ser recuperada.',
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        {
          text: 'Excluir',
          role: 'destructive',
          handler: async () => {
            await this.redacaoIa.excluirDoHistorico(r.id);
            this.redacoes = this.redacoes.filter((x) => x.id !== r.id);
          },
        },
      ],
    });
    await alerta.present();
  }
}
