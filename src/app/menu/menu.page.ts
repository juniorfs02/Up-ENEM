import { Component, OnInit } from '@angular/core';
import { AuthenticationService } from '../authentication.service';
import { Router } from '@angular/router';
import { AlertController } from '@ionic/angular';
import { DemoService } from '../demo/demo.service';


@Component({
  selector: 'app-menu',
  templateUrl: './menu.page.html',
  styleUrls: ['./menu.page.scss'],
})
export class MenuPage implements OnInit {

  constructor(public authService: AuthenticationService, public route: Router, private alertController: AlertController, public demo: DemoService) { }

  ngOnInit() {
  }

  async logout() {
    if (this.demo.ativo) {
      this.demo.sair();
      return;
    }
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
