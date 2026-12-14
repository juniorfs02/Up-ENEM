import { Router } from '@angular/router';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { LoadingController } from '@ionic/angular';
import { AlertController } from '@ionic/angular';
import { AuthenticationService } from '../authentication.service';

@Component({
  selector: 'app-signup',
  templateUrl: './signup.page.html',
  styleUrls: ['./signup.page.scss'],
})
export class SignupPage implements OnInit {
  regForm: FormGroup | undefined;

  constructor(public formBuilder: FormBuilder, public loadingCtrl: LoadingController, public authService: AuthenticationService, public router: Router, private alertController: AlertController) { }

  ngOnInit() {
    this.regForm = this.formBuilder.group({
      nomecompleto: ['', [Validators.required]],
      email: ['', [
        Validators.required,
        Validators.email,
        Validators.pattern("[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,}$"),
      ]],
      senha: [
        '',
        [
          Validators.required,
          Validators.pattern("(?=.*[a-z])(?=.*[A-Z])(?=.*[0-8])(?=.*[$@$!#%*?&])[A-Za-z\\d$@$!%#*?&].{7,}")
        ]
      ]
    });
  }

  get errorControl() {
    return this.regForm?.controls;
  }

  async signUp() {
    const loading = await this.loadingCtrl.create();
    await loading.present();

    if (this.regForm?.valid) {
      try {
        await this.authService.criarConta(
          this.regForm.value.email,
          this.regForm.value.senha,
          this.regForm.value.nomecompleto
        );

        loading.dismiss();
        this.router.navigate(['/login']);
      } catch (error) {
        console.error(error);
        loading.dismiss();

        // Exibir mensagem de erro
        const errorMessage = this.getErrorMessage(error.code);
        this.presentErrorMessage(errorMessage);
      }
    } else {
      const errorMessage = 'Preencha todos os campos corretamente.';
      this.presentErrorMessage(errorMessage);
      loading.dismiss();
    }
  }
  

async presentErrorMessage(message: string) {
    const alert = await this.alertController.create({
        header: 'Erro',
        message: message,
        buttons: ['OK']
    });

    await alert.present();
}

getErrorMessage(errorCode: string): string {
    switch (errorCode) {
        case 'auth/email-already-in-use':
            return 'Este endereço de email já está em uso. Por favor, utilize outro endereço de email.';
        case 'auth/weak-password':
            return 'A senha é muito fraca. Escolha uma senha mais forte.';
        default:
            return 'Ocorreu um erro ao criar a conta. Tente novamente mais tarde.';
    }
}

}

