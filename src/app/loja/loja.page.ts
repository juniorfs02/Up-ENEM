import { Component, OnInit } from '@angular/core';
import { AngularFirestore } from '@angular/fire/compat/firestore';
import { AuthenticationService } from '../authentication.service';
import { AlertController } from '@ionic/angular';
import { DemoService } from '../demo/demo.service';

interface FirebaseDocument {
  amount?: number;
  userId?: string;
  materia?: string;
  timestamp?: Date;
}

@Component({
  selector: 'app-loja',
  templateUrl: './loja.page.html',
  styleUrls: ['./loja.page.scss'],
})
export class LojaPage implements OnInit {
  userId: string;
  upcoinBalance: number = 0;
  jaTemAcesso = false;

  constructor(private firestore: AngularFirestore, private authService: AuthenticationService, private alertController: AlertController, private demo: DemoService) {}

  ngOnInit() {
    if (this.demo.ativo) {
      this.upcoinBalance = this.demo.saldo;
      this.jaTemAcesso = true;
      return;
    }
    this.loadUpcoinBalance();
  }

  loadUpcoinBalance() {
    this.authService.sessaoUsuario().then((user) => {
      if (user) {
        this.userId = user.uid;
        this.authService.hasAccessToRedacao(user.uid).then((acesso) => (this.jaTemAcesso = acesso));

        this.firestore
          .collection('recompensas', (ref) => ref.where('userId', '==', this.userId))
          .get()
          .subscribe((recompensas) => {
            recompensas.forEach((recompensa: any) => {
              const data = recompensa.data() as FirebaseDocument; 
              this.upcoinBalance += Number(data.amount) || 0;
            });
          });
      }
    });
  }

  async comprarAcessoRedacao() {
    if (this.jaTemAcesso) {
      this.authService.navigateToRedacao();
      return;
    }
    if (this.upcoinBalance >= 20) {
      const docId = `${this.userId}_redacao`;

      const recompensaDoc = await this.firestore.collection('recompensas').doc(docId).get().toPromise();

      // Se o acesso já foi comprado, não cobra de novo.
      if (!recompensaDoc.exists) {
        await this.firestore.collection('recompensas').doc(docId).set({ userId: this.userId, materia: 'redacao', amount: -20, timestamp: new Date() });
        this.upcoinBalance -= 20;
      }
      this.authService.navigateToRedacao();
    }
  }

  async exibirAlerta() {
    const alert = await this.alertController.create({
      header: 'SALDO INSUFICIENTE',
      message: 'Você não tem UPCoins suficientes para a compra, entre na tela MISSÕES e conclua as missões para receber UPCoins.',
      buttons: ['OK']
    });
  
    await alert.present();
  }
}
