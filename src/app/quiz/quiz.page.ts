import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AngularFirestore } from '@angular/fire/compat/firestore';
import { QuestaoRespondida, QuizService } from '../quiz.service';
import { AuthenticationService } from '../authentication.service';
import { DemoService } from '../demo/demo.service';

@Component({
  selector: 'app-quiz',
  templateUrl: './quiz.page.html',
  styleUrls: ['./quiz.page.scss'],
})
export class QuizPage {
  questions: QuestaoRespondida[] = [];
  materiaSelecionada: string;
  currentQuestionIndex = 0;
  currentQuestion: QuestaoRespondida | null = null;
  carregando = true;
  erroCarregamento = false;
  private avancando = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private firestore: AngularFirestore,
    private quizService: QuizService,
    private authService: AuthenticationService,
    private demo: DemoService
  ) {}

  ionViewWillEnter() {
    const params = this.route.snapshot.queryParamMap;
    this.materiaSelecionada = params.get('materia');
    const quantidade = Math.min(Math.max(parseInt(params.get('numQuestions'), 10) || 1, 1), 30);
    this.carregar(quantidade);
  }

  async carregar(quantidade: number) {
    this.carregando = true;
    this.erroCarregamento = false;
    this.currentQuestionIndex = 0;
    this.currentQuestion = null;
    try {
      this.questions = await this.quizService.sortear(this.materiaSelecionada, quantidade);
      this.currentQuestion = this.questions[0] ?? null;
    } catch {
      this.erroCarregamento = true;
    } finally {
      this.carregando = false;
    }
  }

  get respondida(): boolean {
    return this.currentQuestion?.selectedOption !== null && this.currentQuestion?.selectedOption !== undefined;
  }

  responder(indice: number) {
    if (this.currentQuestion && !this.respondida) {
      this.currentQuestion.selectedOption = indice;
    }
  }

  submitAnswer() {
    // O acerto/erro já aparece nas alternativas; aqui só avança.
    if (!this.respondida || this.avancando) {
      return;
    }
    if (this.currentQuestionIndex < this.questions.length - 1) {
      this.currentQuestionIndex++;
      this.currentQuestion = this.questions[this.currentQuestionIndex];
    } else {
      this.avancando = true;
      this.submitQuiz();
    }
  }

  submitQuiz() {
    const correctAnswers = this.questions.filter((q) => q.selectedOption === q.correctIndex).length;
    const incorrectAnswers = this.questions.length - correctAnswers;

    this.quizService.ultimoResultado = { materia: this.materiaSelecionada, questoes: this.questions };
    this.recordStatistics(correctAnswers, incorrectAnswers);

    this.router
      .navigate(['/result'], { queryParams: { correctAnswers, incorrectAnswers } })
      .finally(() => (this.avancando = false));
  }

  async recordStatistics(correctAnswers: number, incorrectAnswers: number) {
    if (this.demo.ativo) {
      this.demo.registrarSimulado(this.materiaSelecionada, correctAnswers, incorrectAnswers);
      return;
    }
    const user = await this.authService.sessaoUsuario();
    if (!user) {
      return;
    }
    try {
      await this.firestore.collection('results').add({
        userId: user.uid,
        materia: this.materiaSelecionada,
        correctAnswers,
        incorrectAnswers,
        timestamp: new Date(),
        displayName: user.displayName,
      });
    } catch (e) {
      console.error('Erro ao salvar resultado:', (e as Error)?.message);
    }
  }
}
