import { Router } from '@angular/router';
import { AuthenticationService } from './../authentication.service';
import { Component, OnInit } from '@angular/core';
import { AlertController } from '@ionic/angular';
import { LoadingController } from '@ionic/angular';

@Component({
  selector: 'app-reset-senha',
  templateUrl: './reset-senha.page.html',
  styleUrls: ['./reset-senha.page.scss'],
})
export class ResetSenhaPage implements OnInit {
  email:any
  constructor(public route:Router, public authService:AuthenticationService, private alertController: AlertController, public loadingCtrl: LoadingController) { }

  ngOnInit() {
  }

  async resetSenha() {
    const loading = await this.loadingCtrl.create();
    await loading.present();
  
    try {
      await this.authService.resetSenha(this.email);
      this.presentSuccessMessage('Link de reset enviado com sucesso');
      this.route.navigate(['/login']);
    } catch (error) {
      console.error(error);
      const errorMessage = this.getErrorMessage(error.message);
      this.presentErrorMessage(errorMessage);
    } finally {
      loading.dismiss();
    }
  }
  
  getErrorMessage(errorMessage: string): string {
    if (errorMessage === 'Email não cadastrado') {
      return 'Email não encontrado. Verifique o email informado.';
    } else {
      return 'Ocorreu um erro ao enviar o link de reset. Tente novamente mais tarde.';
    }
  }
  
  async presentErrorMessage(message: string) {
    const alert = await this.alertController.create({
      header: 'Erro ao redefinir a senha',
      message: message,
      buttons: ['OK']
    });
  
    await alert.present();
  }
  
  async presentSuccessMessage(message: string) {
    const alert = await this.alertController.create({
      header: 'Sucesso',
      message: message,
      buttons: ['OK']
    });
  
    await alert.present();
  }
  
  

}
