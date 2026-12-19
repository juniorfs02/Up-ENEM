import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';
import { redirectLoggedInTo, canActivate, } from '@angular/fire/auth-guard' ;
import { RedacaoGuard } from './redacao.guard';
import { loginOuDemo } from './demo/login-ou-demo.guard';

const redirectLoggedInToHome = () => redirectLoggedInTo (['home']);

const routes: Routes = [
  {
    path: 'home',
    loadChildren: () => import('./home/home.module').then( m => m.HomePageModule),
    canActivate: [loginOuDemo]
  },
  {
    path: 'login',
    loadChildren: () => import('./login/login.module').then( m => m.LoginPageModule),
    ...canActivate(redirectLoggedInToHome)
  },
  {
    path: '',
    redirectTo: '/home',
    pathMatch: 'full'
  },
  {
    path: 'quiz',
    loadChildren: () => import('./quiz/quiz.module').then( m => m.QuizPageModule),
    canActivate: [loginOuDemo]
  },
  {
    path: 'result',
    loadChildren: () => import('./result/result.module').then( m => m.ResultPageModule),
    canActivate: [loginOuDemo]
  },
  {
    path: 'signup',
    loadChildren: () => import('./signup/signup.module').then( m => m.SignupPageModule)

  },
  {
    path: 'landing',
    loadChildren: () => import('./landing/landing.module').then( m => m.LandingPageModule)

  },
  {
    path: 'reset-senha',
    loadChildren: () => import('./reset-senha/reset-senha.module').then( m => m.ResetSenhaPageModule)
  },
  {
    path: 'material',
    loadChildren: () => import('./material/material.module').then( m => m.MaterialPageModule),
    canActivate: [loginOuDemo]
  },
  {
    path: 'select-materia',
    loadChildren: () => import('./select-materia/select-materia.module').then( m => m.SelectMateriaPageModule),
    canActivate: [loginOuDemo]
  },
  {
    path: 'redacao',
    loadChildren: () => import('./redacao/redacao.module').then( m => m.RedacaoPageModule),
    canActivate: [RedacaoGuard],
  },
  {
    path: 'stats',
    loadChildren: () => import('./stats/stats.module').then( m => m.StatsPageModule),
    canActivate: [loginOuDemo]
  },
  {
    path: 'historico',
    loadChildren: () => import('./historico/historico.module').then( m => m.HistoricoPageModule),
    canActivate: [loginOuDemo]
  },
  {
    path: 'missoes',
    loadChildren: () => import('./missoes/missoes.module').then( m => m.MissoesPageModule),
    canActivate: [loginOuDemo]

  },
  {
    path: 'datas-info',
    loadChildren: () => import('./datas-info/datas-info.module').then( m => m.DatasInfoPageModule),
    canActivate: [loginOuDemo]
  },
  {
    path: 'citacoes/:theme',
    loadChildren: () => import('./citacoes/citacoes.module').then( m => m.CitacoesPageModule),
    canActivate: [loginOuDemo]
  },
  {
    path: 'temas-citacoes',
    loadChildren: () => import('./temas-citacoes/temas-citacoes.module').then( m => m.TemasCitacoesPageModule),
    canActivate: [loginOuDemo]
  },
  {
    path: 'chat-bot',
    loadChildren: () => import('./chat-bot/chat-bot.module').then( m => m.ChatBotPageModule),
    canActivate: [loginOuDemo]
  },
  {
    path: 'faq',
    loadChildren: () => import('./faq/faq.module').then( m => m.FaqPageModule),
    canActivate: [loginOuDemo]
  },
  {
    path: 'rankings',
    loadChildren: () => import('./rankings/rankings.module').then( m => m.RankingsPageModule),
    canActivate: [loginOuDemo]
  },
  {
    path: 'menu',
    loadChildren: () => import('./menu/menu.module').then( m => m.MenuPageModule),
    canActivate: [loginOuDemo]
  },
  {
    path: 'feedback',
    loadChildren: () => import('./feedback/feedback.module').then( m => m.FeedbackPageModule),
    canActivate: [loginOuDemo]
  },
  {
    path: 'loja',
    loadChildren: () => import('./loja/loja.module').then( m => m.LojaPageModule),
    canActivate: [loginOuDemo]
  },
  {
    path: 'creditos',
    loadChildren: () => import('./creditos/creditos.module').then( m => m.CreditosPageModule),
    canActivate: [loginOuDemo]
  },
  {
    path: 'ajuda-redacao',
    loadChildren: () => import('./ajuda-redacao/ajuda-redacao.module').then( m => m.AjudaRedacaoPageModule),
    canActivate: [loginOuDemo]
  },
  {
    path: 'redacoes',
    loadChildren: () => import('./redacoes/redacoes.module').then( m => m.RedacoesPageModule),
    canActivate: [loginOuDemo]
  },
  {
    path: '**',
    redirectTo: '/home'
  }
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules })
  ],
  exports: [RouterModule]
})
export class AppRoutingModule { }
