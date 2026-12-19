import { Component, OnInit } from '@angular/core';
import { AuthenticationService } from '../authentication.service';
import { Router } from '@angular/router';
import { DemoService } from '../demo/demo.service';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
})
export class HomePage implements OnInit {
  user: any;
  username: string | null;
  dailyQuote: {
    quote: string,
    author: string
  };

  constructor(public authService: AuthenticationService, public route: Router, private demo: DemoService) {
    this.user = authService.sessaoUsuario();
    this.dailyQuote = this.getRandomQuote();
  }

  async ngOnInit() {
    if (this.demo.ativo) {
      this.username = this.demo.nome;
      return;
    }
    this.authService.getUserInfo().then((user) => {
      this.username = user ? user.displayName : null;
    });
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

  getRandomQuote(): {
    quote: string,
    author: string
  } {
    const quotes = [{
        quote: "A vida é o que acontece quando você está ocupado fazendo outros planos.",
        author: "John Lennon"
      },
      {
        quote: "O sucesso é a soma de pequenos esforços repetidos dia após dia.",
        author: "Robert Collier"
      },
      {
        quote: "A única maneira de fazer um grande trabalho é amar o que você faz.",
        author: "Steve Jobs"
      },
      {
        quote: "A única limitação que você tem é aquela que você impõe a si mesmo.",
        author: "Dr. Denis Waitley"
      },
      {
        quote: "Acredite que você pode e você está no meio do caminho.",
        author: "Theodore Roosevelt"
      },
      {
        quote: "Nossa maior fraqueza está em desistir. O caminho mais certo de vencer é tentar mais uma vez.",
        author: "Thomas Edison"
      },
      {
        quote: "A vida é 10% do que acontece conosco e 90% como reagimos a isso.",
        author: "Charles R. Swindoll"
      },
      {
        quote: "Se você não pode fazer grandes coisas, faça pequenas coisas de uma maneira grandiosa.",
        author: "Napoleon Hill"
      },
      {
        quote: "A coragem não é a ausência do medo, mas o triunfo sobre ele. O homem corajoso não é aquele que não sente medo, mas aquele que conquista por cima do medo.",
        author: "Nelson Mandela"
      },
      {
        quote: "O futuro pertence àqueles que acreditam na beleza de seus sonhos.",
        author: "Eleanor Roosevelt"
      },

    ];

    const today = new Date();
    const dayOfYear = this.getDayOfYear(today);


    const randomIndex = dayOfYear % quotes.length;

    return quotes[randomIndex];
  }


  getDayOfYear(date: Date): number {
    const start = new Date(date.getFullYear(), 0, 0);
    const diff = date.getTime() - start.getTime();
    const oneDay = 1000 * 60 * 60 * 24;
    return Math.floor(diff / oneDay);
  }

}