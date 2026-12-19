import { ActivatedRoute } from '@angular/router';
import { Component, OnInit } from '@angular/core';
import { AngularFirestore } from '@angular/fire/compat/firestore';
import { AuthenticationService } from '../authentication.service';
import { DemoService } from '../demo/demo.service';

@Component({
  selector: 'app-stats',
  templateUrl: './stats.page.html',
  styleUrls: ['./stats.page.scss'],
})
export class StatsPage implements OnInit {
  statistics: any[] = [];
  materias: string[] = ['Matemática', 'Português', 'Biologia', 'Química', 'Física', 'História', 'Geografia', 'Filosofia', 'Sociologia', 'Inglês', 'Espanhol'];
  loaded: boolean = false;

  constructor(private firestore: AngularFirestore, private authService: AuthenticationService, private demo: DemoService) {}

  ngOnInit() {
    
  }

  ionViewWillEnter() {
    if (!this.loaded) {
      // Recarrega as estatísticas ao acessar a página
      this.loadStatistics();
      this.loaded = true;
    }
  }

  loadStatistics() {
    if (this.demo.ativo) {
      this.statistics = this.materias.map((materia) => {
        const { acertos, erros } = this.demo.totais(materia);
        return { materia, correctAnswers: acertos, incorrectAnswers: erros };
      });
      return;
    }
    this.statistics = [];
    this.authService.sessaoUsuario().then((user) => {
      if (user) {
        const userId = user.uid;

        const loadStatsPromises = this.materias.map((materia) =>
          new Promise<void>((resolve) => {
            this.firestore
              .collection('results', (ref) =>
                ref.where('userId', '==', userId).where('materia', '==', materia)
              )
              .valueChanges()
              .subscribe((results: any[]) => {
                let correctAnswers = 0;
                let incorrectAnswers = 0;

                results.forEach((result) => {
                  if (result.correctAnswers) {
                    correctAnswers += result.correctAnswers;
                  }

                  if (result.incorrectAnswers) {
                    incorrectAnswers += result.incorrectAnswers;
                  }
                });

                const percentage = ((correctAnswers / (correctAnswers + incorrectAnswers)) * 100).toFixed(2);

                const stat = {
                  materia: materia,
                  correctAnswers: correctAnswers,
                  incorrectAnswers: incorrectAnswers,
                  percentage: percentage,
                };

                this.statistics.push(stat);
                resolve();
              });
          })
        );

        Promise.all(loadStatsPromises).then(() => {
          // Neste ponto, todas as estatísticas para todas as matérias foram carregadas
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
    }
  }

  getPercentage(stat: any): number {
    const total = stat.correctAnswers + stat.incorrectAnswers;
    return (stat.correctAnswers / total) * 100;
  }

  getGreenBarWidth(stat: any): string {
    const percentage = this.getPercentage(stat);
    return percentage + '%';
  }

  getRedBarWidth(stat: any): string {
    const percentage = 100 - this.getPercentage(stat);
    return percentage + '%';
  }
}
