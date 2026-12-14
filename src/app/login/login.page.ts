import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { LoadingController } from '@ionic/angular';
import { AuthenticationService } from '../authentication.service';
import { AlertController } from '@ionic/angular';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
})
export class LoginPage implements OnInit {
  loginForm: FormGroup
  
  constructor(public formBuilder:FormBuilder, public loadingCtrl: LoadingController, public authService:AuthenticationService, public route : Router, private alertController: AlertController) { }

  ngOnInit() {
    this.loginForm = this.formBuilder.group({
      email :['', [
        Validators.required,
        Validators.email,
        Validators.pattern("[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$"),
      ]],
      senha:['',[
      Validators.required,
      Validators.pattern("(?=.*[a-z])(?=.*[A-Z])(?=.*[0-8])(?=.*[$@$!#%*?&])[A-Za-z\d$@$!%#*?&].{7,}")
    ]]

  })
  }

  get errorControl(){
    return this.loginForm?.controls;
  }

  async login() {
    const loading = await this.loadingCtrl.create();
    await loading.present();

    if (this.loginForm?.valid) {
        try {
            const user = await this.authService.logarConta(this.loginForm.value.email, this.loginForm.value.senha);
            
            if (user) {
                loading.dismiss();
                this.route.navigate(['/home']);
            }
        } catch (error) {
            console.error(error);
            const errorMessage = this.getErrorMessage(error.code);
            this.presentErrorMessage(errorMessage);
        } finally {
            loading.dismiss();
        }
    } else {
        const errorMessage = 'Preencha todos os campos corretamente.';
        this.presentErrorMessage(errorMessage);
        loading.dismiss();
    }
}

getErrorMessage(errorCode: string): string {
    switch (errorCode) {
        case 'auth/user-not-found':
            return 'Usuário não encontrado. Verifique suas credenciais.';
        case 'auth/wrong-password':
            return 'Senha incorreta. Verifique suas credenciais.';
        default:
            return 'Ocorreu um erro ao fazer login. Tente novamente mais tarde.';
    }
}

async presentErrorMessage(message: string) {
    const alert = await this.alertController.create({
        header: 'Erro de Autenticação',
        message: message,
        buttons: ['OK']
    });

    await alert.present();
}

}
