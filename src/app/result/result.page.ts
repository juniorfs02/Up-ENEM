import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { ActivatedRoute } from '@angular/router';
import { QuestaoRespondida, QuizService } from '../quiz.service';

@Component({
  selector: 'app-result',
  templateUrl: './result.page.html',
  styleUrls: ['./result.page.scss'],
})
export class ResultPage {
  private routeParams: any = {}; // Declare um objeto para armazenar os parâmetros de rota

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private quizService: QuizService
  ) {
    this.route.queryParams.subscribe((params) => {
      this.routeParams = params;
    });
  }

  get correctAnswers(): number {
    return this.routeParams['correctAnswers'] || 0;
  }

  get incorrectAnswers(): number {
    return this.routeParams['incorrectAnswers'] || 0;
  }

  readonly letras = 'ABCDE';

  /** Questões erradas do último simulado (vazio se a página foi recarregada). */
  get erradas(): QuestaoRespondida[] {
    return (this.quizService.ultimoResultado?.questoes ?? []).filter((q) => q.selectedOption !== q.correctIndex);
  }

  get temRevisao(): boolean {
    return !!this.quizService.ultimoResultado;
  }

  get total(): number {
    return Number(this.correctAnswers) + Number(this.incorrectAnswers);
  }

  get percentual(): number {
    return this.total ? Math.round((Number(this.correctAnswers) / this.total) * 100) : 0;
  }

  restartQuiz() {
    // Redirecione para a página de seleção de matéria e inclua a matéria selecionada como um parâmetro de consulta
    this.router.navigate(['/select-materia'], {
  
    });
  }
}
