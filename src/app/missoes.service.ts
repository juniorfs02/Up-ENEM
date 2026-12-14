// missoes.service.ts
import { Injectable } from '@angular/core';
import { AngularFirestore } from '@angular/fire/compat/firestore';
import { map } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class MissoesService {
  constructor(private firestore: AngularFirestore) { }

  getMissao(materia: string) {
    return this.firestore.collection('missoes').doc(materia).valueChanges();
  }

  // Adicione uma função para verificar se o usuário atingiu os objetivos da missão
  verificarProgresso(userId: string, materia: string) {
    return this.firestore.collection('results', (ref) =>
      ref.where('userId', '==', userId).where('materia', '==', materia)
    )
    .valueChanges()
    .pipe(
      map((results: any[]) => {
        const correctAnswers = results.reduce((total, result) => {
          return total + (result.correctAnswers || 0);
        }, 0);

        return correctAnswers;
      })
    );
  }
}
