import { Component, OnInit } from '@angular/core';
import { DEMO_REDACAO } from '../demo/demo-dados';
import { DemoService } from '../demo/demo.service';
import { CorrecaoRedacao, LimiteUsoError, MAX_CARACTERES, RedacaoIaService } from '../redacao-ia.service';

@Component({
  selector: 'app-chat-bot',
  templateUrl: './chat-bot.page.html',
  styleUrls: ['./chat-bot.page.scss'],
})
export class ChatBotPage implements OnInit {
  messages: { text: string; isBot: boolean }[] = [];
  userMessage = '';
  chatEnded = false;
  correcao: CorrecaoRedacao | null = null;
  isProcessing = false;
  showInput = true;
  readonly maxCaracteres = MAX_CARACTERES;

  constructor(private redacaoIa: RedacaoIaService, public demo: DemoService) {}

  /** Última mensagem de aviso (validação ou erro) para mostrar acima do botão. */
  get aviso(): string | null {
    const ultima = this.messages[this.messages.length - 1];
    if (this.messages.length <= 1 || !ultima?.isBot || this.correcao || ultima.text === 'Processando resposta...') {
      return null;
    }
    return ultima.text;
  }

  ngOnInit() {
    if (this.demo.ativo) {
      this.userMessage = DEMO_REDACAO;
    }
    this.messages.push({ text: 'Olá aluno! Digite sua redação ENEM completa que irei avaliar', isBot: true });
  }

  async sendMessage() {
    if (!this.userMessage || this.chatEnded || this.isProcessing) {
      return;
    }
    const erroValidacao = this.redacaoIa.validar(this.userMessage);
    if (erroValidacao) {
      this.messages.push({ text: erroValidacao, isBot: true });
      return;
    }

    this.isProcessing = true;
    this.showInput = false;
    this.messages.push({ text: this.userMessage, isBot: false });
    this.messages.push({ text: 'Processando resposta...', isBot: true });

    try {
      this.correcao = await this.redacaoIa.corrigir(this.userMessage);
      this.messages.push({ text: `Correção concluída! Nota final: ${this.correcao.notaFinal}/1000`, isBot: true });
      this.chatEnded = true;
      this.userMessage = '';
    } catch (erro) {
      console.error('Erro ao corrigir redação:', (erro as Error)?.message);
      this.messages.push({ text: this.mensagemDeErro(erro), isBot: true });
      this.showInput = true; // mantém o texto para o aluno tentar de novo
    } finally {
      this.isProcessing = false;
    }
  }

  novaCorrecao() {
    this.correcao = null;
    this.chatEnded = false;
    this.showInput = true;
    this.messages = this.messages.slice(0, 1);
  }

  private mensagemDeErro(erro: unknown): string {
    if (erro instanceof LimiteUsoError) {
      return erro.message;
    }
    const msg = String((erro as Error)?.message ?? '');
    if (/429|quota|resource.exhausted/i.test(msg)) {
      return 'O corretor está com muitos pedidos agora. Tente novamente em alguns minutos.';
    }
    if (/app.?check|403|permission/i.test(msg)) {
      return 'Não foi possível verificar o app. Recarregue a página e tente de novo.';
    }
    if (/login/i.test(msg)) {
      return msg;
    }
    return 'Não foi possível corrigir sua redação agora. Tente novamente mais tarde.';
  }
}
