import { Component } from '@angular/core';
import { AngularFirestore } from '@angular/fire/compat/firestore';
import { AngularFireAuth } from '@angular/fire/compat/auth';
import { AlertController } from '@ionic/angular';
import { DemoService } from '../demo/demo.service';

@Component({
  selector: 'app-feedback',
  templateUrl: './feedback.page.html',
  styleUrls: ['./feedback.page.scss'],
})
export class FeedbackPage {
  feedbackMessage: string = '';

  constructor(private auth: AngularFireAuth, private firestore: AngularFirestore, private alertController: AlertController, private demo: DemoService) {}

  private async avisar(header: string, message: string) {
    const alerta = await this.alertController.create({ header, message, buttons: ['OK'] });
    await alerta.present();
  }

  async submitFeedback() {
    if (this.demo.ativo) {
      this.avisar('Modo demonstração', 'Crie uma conta para enviar feedback.');
      return;
    }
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
          this.avisar('Obrigado!', 'Seu feedback foi enviado.');
        }).catch((error) => {
          console.error('Erro ao enviar feedback:', error);
          this.avisar('Não foi possível enviar', 'Tente novamente mais tarde.');
        });
      } else {
        this.avisar('Faça login', 'Entre na sua conta para enviar feedback.');
      }
    } else {
      this.avisar('Mensagem vazia', 'Escreva seu feedback antes de enviar.');
    }
  }
  
}
