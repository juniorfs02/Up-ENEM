import { Component, OnInit } from '@angular/core';
import { AngularFirestore } from '@angular/fire/compat/firestore';
import { DemoService } from '../demo/demo.service';

@Component({
  selector: 'app-rankings',
  templateUrl: './rankings.page.html',
  styleUrls: ['./rankings.page.scss'],
})
export class RankingsPage implements OnInit {
  usersData: any[] = [];

  constructor(private firestore: AngularFirestore, private demo: DemoService) {}

  ngOnInit() {
    if (this.demo.ativo) {
      this.usersData = this.demo.ranking();
      return;
    }
    this.firestore
      .collection('results')
      .get()
      .toPromise()
      .then((querySnapshot) => {
        const usersMap = new Map<string, { name: string, totalCorrectAnswers: number }>();

        querySnapshot.forEach((doc) => {
          const data = doc.data() as {
            userId: string;
            correctAnswers: number;
            displayName: string;
          };

          const userId = data.userId;
          const correctAnswers = data.correctAnswers;
          const displayName = data.displayName;

          if (usersMap.has(displayName)) {
            const userData = usersMap.get(displayName);
            userData.totalCorrectAnswers += correctAnswers;
          } else {
            usersMap.set(displayName, { name: displayName, totalCorrectAnswers: correctAnswers });
          }
        });

        // Transforme o mapa em um array para classificar
        const usersArray = Array.from(usersMap, ([name, userData]) => ({
          name: name,
          totalCorrectAnswers: userData.totalCorrectAnswers,
        }));

        // Classifique o array pelos totais de respostas corretas em ordem decrescente
        usersArray.sort((a, b) => b.totalCorrectAnswers - a.totalCorrectAnswers);

        // Exiba apenas os 10 melhores usuários
        this.usersData = usersArray.slice(0, 10);
      });
  }
}
