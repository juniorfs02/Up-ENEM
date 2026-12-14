import { Component } from '@angular/core';
import { AlertController } from '@ionic/angular';
import { Router } from '@angular/router';

@Component({
  selector: 'app-select-materia',
  templateUrl: './select-materia.page.html',
  styleUrls: ['./select-materia.page.scss'],
})
export class SelectMateriaPage {
  constructor(private router: Router, private alertController: AlertController) {}

  async promptNumberOfQuestions(materia: string) {
    const alert = await this.alertController.create({
      header: 'Número de Questões',
      inputs: [
        {
          name: 'numQuestions',
          type: 'number',
          min: 1,
          max: 30,
          placeholder: 'Número de questões (1-30)',
        },
      ],
      buttons: [
        {
          text: 'Cancelar',
          role: 'cancel',
        },
        {
          text: 'Ok',
          handler: (data) => {
            const numQuestions = parseInt(data.numQuestions, 10);
            if (!isNaN(numQuestions) && numQuestions >= 1 && numQuestions <= 30) {
              this.selectMateria(materia, numQuestions);
            } else {
              this.alertController
                .create({
                  header: 'Erro',
                  message: 'Por favor, insira um número válido entre 1 e 30.',
                  buttons: ['Ok'],
                })
                .then((alert) => alert.present());
            }
          },
        },
      ],
    });

    await alert.present();
  }

  selectMateria(materia: string, numQuestions: number) {
    this.router.navigate(['/quiz'], {
      queryParams: {
        materia: materia,
        numQuestions: numQuestions,
      },
    });
  }
}
