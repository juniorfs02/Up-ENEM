import { Component } from '@angular/core';
import { AngularFirestore } from '@angular/fire/compat/firestore';
import { AuthenticationService } from '../authentication.service';
import { DemoService } from '../demo/demo.service';

@Component({
  selector: 'app-historico',
  templateUrl: './historico.page.html',
  styleUrls: ['./historico.page.scss'],
})
export class HistoricoPage {
  quizHistory: any[] = [];

  constructor(private firestore: AngularFirestore, private authService: AuthenticationService, private demo: DemoService) {
    this.loadQuizHistory();
  }

  loadQuizHistory() {
    if (this.demo.ativo) {
      // Mesmo formato do Firestore, em que a data vem como Timestamp.
      this.quizHistory = this.demo.listarSimulados().map((s) => ({ ...s, timestamp: { toDate: () => s.data } }));
      return;
    }
    this.authService.sessaoUsuario().then((user) => {
      if (user) {
        const userId = user.uid;
  
        this.firestore
          .collection('results', (ref) => ref.where('userId', '==', userId))
          .valueChanges()
          .subscribe((results: any[]) => {
            // Ordenar os resultados em ordem decrescente com base no campo "timestamp"
            this.quizHistory = results.sort((a, b) => {
              return b.timestamp.toMillis() - a.timestamp.toMillis();
            });
          });
      }
    });
  }
  

  getMateriaImage(materia: string): string {
    switch (materia) {
      case 'Matemática':
        return 'assets/icon/matematica.svg';
      case 'Português':
        return 'assets/icon/portugues.svg';
      case 'Biologia':
        return 'assets/icon/biologia.svg';
      case 'Química':
        return 'assets/icon/quimica.svg';
      case 'Física':
        return 'assets/icon/fisica.svg';
      case 'História':
        return 'assets/icon/historia.svg';
      case 'Geografia':
        return 'assets/icon/geografia.svg';
      case 'Filosofia':
        return 'assets/icon/filosofia.svg';
      case 'Sociologia':
        return 'assets/icon/sociologia.svg';
      case 'Inglês':
        return 'assets/icon/ingles.svg';
      case 'Espanhol':
        return 'assets/icon/espanhol.svg';
      default:
        return '';
    }
  }
}
