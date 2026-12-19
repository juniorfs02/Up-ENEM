import { Component, OnInit } from '@angular/core';
import { AngularFirestore } from '@angular/fire/compat/firestore';
import { AuthenticationService } from '../authentication.service';
import { DemoService } from '../demo/demo.service';

@Component({
  selector: 'app-missoes',
  templateUrl: './missoes.page.html',
  styleUrls: ['./missoes.page.scss'],
})
export class MissoesPage implements OnInit {
  missions: any[] = [
    { materia: 'Filosofia', target: 5, reward: 5 },
    { materia: 'Geografia', target: 5, reward: 5 },
    { materia: 'Matemática', target: 10, reward: 10 },
    { materia: 'Português', target: 10, reward: 10 },
    { materia: 'Física', target: 10, reward: 10 },
    { materia: 'Inglês', target: 10, reward: 10 },
  ];
  userId: string;
  upcoinBalance: number = 0;

  constructor(private firestore: AngularFirestore, private authService: AuthenticationService, private demo: DemoService) {}

  ngOnInit() {
    if (this.demo.ativo) {
      this.missions.forEach((mission) => {
        mission.progress = this.demo.totais(mission.materia).acertos;
        mission.resgatada = this.demo.foiResgatada(mission.materia);
      });
      this.upcoinBalance = this.demo.saldo;
      return;
    }
    this.loadMissionProgress();
    this.loadUpcoinBalance();
  }

  loadMissionProgress() {
    this.authService.sessaoUsuario().then((user) => {
      if (user) {
        this.userId = user.uid;

        this.missions.forEach((mission) => {
          this.firestore
            .collection('results', (ref) =>
              ref.where('userId', '==', this.userId).where('materia', '==', mission.materia)
            )
            .valueChanges()
            .subscribe((results: any[]) => {
              let correctAnswers = 0;

              results.forEach((result) => {
                correctAnswers += result.correctAnswers || 0;
              });

              mission.progress = correctAnswers;
            });

          // Verifique se a missão já foi resgatada
          this.firestore
            .collection('recompensas', (ref) =>
              ref.where('userId', '==', this.userId).where('materia', '==', mission.materia)
            )
            .get()
            .subscribe((recompensas) => {
              if (recompensas.size > 0) {
                mission.resgatada = true;
              }
            });
        });
      }
    });
  }

  loadUpcoinBalance() {
    this.authService.sessaoUsuario().then((user) => {
      if (user) {
        this.userId = user.uid;

        this.firestore
          .collection('recompensas', (ref) => ref.where('userId', '==', this.userId))
          .get()
          .subscribe((recompensas) => {
            recompensas.forEach((recompensa: any) => {
              this.upcoinBalance += Number(recompensa.data().amount) || 0;
            });
          });
      }
    });
  }

  resgatarRecompensa(mission: any) {
    if (mission.progress >= mission.target && !mission.resgatada) {
      if (this.demo.ativo) {
        this.demo.resgatar(mission.materia, mission.reward);
        mission.resgatada = true;
        this.upcoinBalance = this.demo.saldo;
        return;
      }
      this.firestore
        .collection('recompensas', (ref) => ref.where('userId', '==', this.userId).where('materia', '==', mission.materia))
        .get()
        .subscribe((recompensas) => {
          if (recompensas.size === 0) {
            // ID fixo por missão: as regras do Firestore impedem resgatar duas vezes.
            this.firestore.collection('recompensas').doc(`${this.userId}_${mission.materia}`).set({
              userId: this.userId,
              materia: mission.materia,
              amount: mission.reward,
              timestamp: new Date(),
            });

            // Atualize o saldo de Upcoins
            this.upcoinBalance += mission.reward;

            // Marque a missão como resgatada
            mission.resgatada = true;
          }
        });
    }
  }
}
