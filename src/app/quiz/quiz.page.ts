import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AngularFirestore } from '@angular/fire/compat/firestore';
import { AlertController } from '@ionic/angular';
import { QuizService } from '../quiz.service';
import { AuthenticationService } from '../authentication.service';

@Component({
  selector: 'app-quiz',
  templateUrl: './quiz.page.html',
  styleUrls: ['./quiz.page.scss'],
})
export class QuizPage {
  questions: any[] = [];
  materiaSelecionada: string;
  currentQuestionIndex: number = 0;
  currentQuestion: any;
  userHasSelectedOption: boolean = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private firestore: AngularFirestore,
    private alertController: AlertController,
    private quizService: QuizService,
    private authService: AuthenticationService
  ) {
    this.questions = this.quizService.getQuestions();
    this.shuffleArray(this.questions);
    this.currentQuestion = this.questions[this.currentQuestionIndex];
  }

  ionViewWillEnter() {
    // Quando a página for carregada, inicie um novo quiz
    this.startNewQuiz();
    this.route.queryParams.subscribe((params) => {
      this.materiaSelecionada = params['materia'];
      const numQuestions = parseInt(params['numQuestions'], 10) || 1; // Valor padrão de 1 questão se não for especificado
      // Carregue as questões da matéria selecionada e limite a 'numQuestions'
      this.loadQuestionsByMateria(this.materiaSelecionada, numQuestions);
    });
  }
  
  loadQuestionsByMateria(materia: string, numQuestions: number) {
    // Carregue as questões da matéria selecionada e limite a 'numQuestions'
    this.questions = this.quizService.getQuestionsByMateria(materia).slice(0, numQuestions);
    this.shuffleArray(this.questions);
    this.currentQuestionIndex = 0; // Reinicialize o índice da questão para a primeira
    this.currentQuestion = this.questions[this.currentQuestionIndex];
  }
  
  shuffleArray(array: any[]) {
    let currentIndex = array.length;
    let randomIndex, temporaryValue;
  
    while (currentIndex !== 0) {
      randomIndex = Math.floor(Math.random() * currentIndex);
      currentIndex--;
  
      temporaryValue = array[currentIndex];
      array[currentIndex] = array[randomIndex];
      array[randomIndex] = temporaryValue;
    }
  }

  submitAnswer() {
    if (!this.userHasSelectedOption) {
      const currentQuestion = this.questions[this.currentQuestionIndex];
      currentQuestion.selectedOption = this.currentQuestion.selectedOption;

      let alertMessage = '';

      if (currentQuestion.selectedOption === currentQuestion.correctIndex) {
        alertMessage = 'Resposta CORRETA!';
      } else {
        alertMessage = 'Resposta ERRADA!';
      }

      this.presentAlert(alertMessage);

      setTimeout(() => {
        this.dismissAlert();
        if (this.currentQuestionIndex < this.questions.length - 1) {
          this.currentQuestionIndex++;
          this.currentQuestion = this.questions[this.currentQuestionIndex];
          this.userHasSelectedOption = false;
        } else {
          this.submitQuiz();
        }
      }, 2000);

      this.userHasSelectedOption = true;
    }
  }

  async presentAlert(message: string) {
    const alert = await this.alertController.create({
      message: message,
    });

    await alert.present();
  }

  async dismissAlert() {
    await this.alertController.dismiss();
  }

  submitQuiz() {
    const correctAnswers = this.questions.filter(
      (q) => q.selectedOption === q.correctIndex
    ).length;
    const incorrectAnswers = this.questions.length - correctAnswers;
  
    // Registre as estatísticas no Firestore
    this.recordStatistics(correctAnswers, incorrectAnswers);
  
    this.router.navigate(['/result'], {
      queryParams: {
        correctAnswers: correctAnswers,
        incorrectAnswers: incorrectAnswers,
      },
    });
  }

  async recordStatistics(correctAnswers: number, incorrectAnswers: number) {
    const user = await this.authService.sessaoUsuario(); // Obtenha o usuário atual usando o serviço de autenticação
  
    if (user) {
      const materia = this.materiaSelecionada;
      const displayName = user.displayName; // Obtenha o nome do usuário
  
      // Registre as estatísticas no Firestore
      await this.firestore.collection('results').add({
        userId: user.uid, // Use o ID do usuário obtido do serviço de autenticação
        materia: materia,
        correctAnswers: correctAnswers,
        incorrectAnswers: incorrectAnswers,
        timestamp: new Date(),
        displayName: displayName, // Inclua o nome do usuário
      });
    }
  }

  startNewQuiz() {
    this.currentQuestionIndex = 0;
    this.userHasSelectedOption = false;
    this.shuffleArray(this.questions);
    this.currentQuestion = this.questions[this.currentQuestionIndex];
    this.questions.forEach((question) => {
      question.selectedOption = null;
    });
  }
}
