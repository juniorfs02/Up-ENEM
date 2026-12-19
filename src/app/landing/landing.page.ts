import { Component } from '@angular/core';
import { DemoService } from '../demo/demo.service';

@Component({
  selector: 'app-landing',
  templateUrl: './landing.page.html',
  styleUrls: ['./landing.page.scss'],
})
export class LandingPage {
  constructor(public demo: DemoService) {}

  /** Voltar à tela inicial encerra a demonstração. */
  ionViewWillEnter() {
    if (this.demo.ativo) {
      this.demo.sair();
    }
  }
}
