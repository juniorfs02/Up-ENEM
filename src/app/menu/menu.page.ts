import { Component, OnInit } from '@angular/core';
import { AuthenticationService } from '../authentication.service';
import { Router } from '@angular/router';
import { AlertController } from '@ionic/angular';


@Component({
  selector: 'app-menu',
  templateUrl: './menu.page.html',
  styleUrls: ['./menu.page.scss'],
})
export class MenuPage implements OnInit {

  constructor(public authService: AuthenticationService, public route: Router, private alertController: AlertController) { }

  ngOnInit() {
  }

  async logout() {
    this.authService.sairConta().then(() => {
      this.route.navigate(['/landing']);
    }).catch((error) => {
      console.log(error);
    });
  }

  async exibirAlerta() {
    const alert = await this.alertController.create({
      header: 'UPENEM PREMIUM',
      message: 'A versão Premium está em desenvolvimento e será disponibilizada em breve!',
      buttons: ['OK']
    });
  
    await alert.present();
  }
}
