import { Component } from '@angular/core';
import { AngularFirestore } from '@angular/fire/compat/firestore';
import { AngularFireAuth } from '@angular/fire/compat/auth';

@Component({
  selector: 'app-feedback',
  templateUrl: './feedback.page.html',
  styleUrls: ['./feedback.page.scss'],
})
export class FeedbackPage {
  feedbackMessage: string = '';

  constructor(private auth: AngularFireAuth, private firestore: AngularFirestore) {}

  async submitFeedback() {
    if (this.feedbackMessage.trim() !== '') {
      const user = await this.auth.currentUser;
      if (user) {
        // Recuperar o nome do usuário autenticado
        const displayName = user.displayName;
  
        // Registre a mensagem de feedback no Firestore junto com o nome do usuário
        this.firestore.collection('feedback').add({
          userId: user.uid,
          message: this.feedbackMessage.trim().slice(0, 2000),
          timestamp: new Date(),
          displayName: displayName, // Inclua o nome do usuário
        }).then(() => {
          // Limpe o campo de mensagem após o envio
          this.feedbackMessage = '';
          // Exibir uma mensagem de sucesso
          alert('Feedback enviado com sucesso!');
        }).catch((error) => {
          console.error('Erro ao enviar feedback:', error);
          alert('Erro ao enviar feedback. Tente novamente mais tarde.');
        });
      } else {
        alert('Usuário não autenticado. Por favor, faça login para enviar feedback.');
      }
    } else {
      alert('Por favor, digite uma mensagem de feedback antes de enviar.');
    }
  }
  
}
