import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { citationsData } from '../citacoes/citations';

@Component({
  selector: 'app-temas-citacoes',
  templateUrl: './temas-citacoes.page.html',
  styleUrls: ['./temas-citacoes.page.scss'],
})
export class TemasCitacoesPage {
  themes = citationsData;

  constructor(private router: Router) {}

  showQuotes(theme: string) {
    this.router.navigate(['citacoes', theme]);
  }
}
