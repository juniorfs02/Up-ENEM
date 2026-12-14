import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { citationsData } from './citations';

@Component({
  selector: 'app-citacoes',
  templateUrl: './citacoes.page.html',
  styleUrls: ['./citacoes.page.scss'],
})
export class CitacoesPage {
  theme: string;
  citations = [];

  constructor(private route: ActivatedRoute) {}

  ionViewWillEnter() {
    this.theme = this.route.snapshot.paramMap.get('theme');
    const themeData = citationsData.find((data) => data.theme === this.theme);
    if (themeData) {
      this.citations = themeData.quotes;
    }
  }
}
