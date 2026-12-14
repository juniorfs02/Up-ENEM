# UpENEM

App de estudos para o ENEM: simulados com questões reais por matéria, correção de redação com IA pelas 5 competências, missões que valem moedas e ranking entre os alunos.

Nasceu como TCC e foi revisado para rodar **100% no plano gratuito do Firebase**, sem servidor próprio.

🔗 **Acesse:** [upenem-769de.web.app](https://upenem-769de.web.app/)

<p>
  <img src="docs/screenshots/inicio.jpg" width="200" alt="Tela inicial" />
  <img src="docs/screenshots/home.jpg" width="200" alt="Home" />
  <img src="docs/screenshots/simulado.jpg" width="200" alt="Simulado" />
  <img src="docs/screenshots/resultado.jpg" width="200" alt="Resultado com revisão" />
  <img src="docs/screenshots/redacoes.jpg" width="200" alt="Evolução das redações" />
</p>

## Funcionalidades

- **Simulados** com 348 questões de provas anteriores do ENEM, separadas em 11 matérias. A alternativa certa aparece assim que o aluno responde.
- **Revisão do simulado:** no resultado, cada questão errada mostra a resposta do aluno e a correta.
- **Correção de redação com IA** (Gemini), com nota de 0 a 200 em cada competência e comentários.
- **Histórico de redações:** gráfico da evolução da nota, média por competência e a competência que mais precisa de atenção.
- **Gamificação:** missões que rendem UPCoins, loja para liberar a correção de redação e ranking geral.
- **Conteúdos de apoio:** citações por tema para repertório, videoaulas, cronograma e dúvidas frequentes.

## Stack

| Camada | Tecnologia |
| --- | --- |
| Interface | Angular 17 + Ionic 7, com design system próprio em SCSS |
| Autenticação | Firebase Authentication (e-mail e senha) |
| Banco | Cloud Firestore |
| IA | Firebase AI Logic + Gemini, com resposta em JSON estruturado |
| Proteção | Firebase App Check com reCAPTCHA Enterprise |
| Hospedagem e CI | Firebase Hosting + GitHub Actions |

## Decisões técnicas

**Sem chave de API no front-end.** A primeira versão chamava a OpenAI direto do navegador, com a chave exposta. Hoje a IA é chamada pelo Firebase AI Logic, que só aceita requisições de usuários logados e com token válido do App Check. Assim, ninguém consegue usar a cota do projeto fora do app.

**Limite de uso validado no banco.** Cada usuário pode corrigir até 5 redações por dia, com 1 minuto de intervalo. O app registra cada uso numa transação no Firestore, e as regras do banco recusam a gravação se o limite for passado, mesmo que alguém altere o código no navegador.

**Regras do Firestore como camada de segurança.** Cada coleção valida dono, campos permitidos e faixas de valores (por exemplo, a nota de cada competência precisa ser múltiplo de 40, entre 0 e 200). Tudo que não está previsto é negado. As regras estão em [`firestore.rules`](firestore.rules).

**Questões carregadas sob demanda.** As questões ficam em um JSON por matéria em [`src/assets/questoes`](src/assets/questoes). O app baixa só a matéria escolhida (~30 KB) em vez de embutir as 348 questões no JavaScript inicial. Corrigir ou incluir uma questão é só editar o JSON.

**Limitação conhecida.** Sem servidor, resultados de simulado e moedas são gravados pelo próprio navegador. As regras limitam os valores aceitos, mas não dá para garantir que um usuário mal-intencionado não manipule a própria pontuação. Para um app de estudos no plano gratuito, foi uma troca consciente.

## Como rodar

Pré-requisitos: Node.js 20 e um projeto no Firebase com Authentication, Firestore, AI Logic e App Check ativados.

```bash
npm install
npm start
```

O app abre em `http://localhost:4200`. A configuração do Firebase fica em [`src/environments/environment.common.ts`](src/environments/environment.common.ts). Ela é pública por natureza: a segurança vem das regras e do App Check, não do segredo da chave.

Em desenvolvimento, o App Check usa um token de debug. Na primeira execução, copie o token que aparece no console do navegador e cadastre em **Firebase Console → App Check → Apps → Gerenciar tokens de debug**.

### Build de produção

```bash
npx ng build --configuration production
```

### Publicar as regras do Firestore

```bash
npx firebase-tools deploy --only firestore:rules
```

## Deploy automático

O workflow [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) roda a cada push e pull request:

- **Pull request:** faz o build e publica uma prévia temporária, com o link comentado no PR.
- **Push na `master`:** faz o build e publica no Firebase Hosting.

Para ativar, rode `npx firebase-tools init hosting:github` uma vez. O comando cria o secret `FIREBASE_SERVICE_ACCOUNT_UPENEM_769DE` no repositório.

## Estrutura

```
src/app/
  shared/              componentes reutilizados (cabeçalho, sanfona)
  quiz.service.ts      carregamento e sorteio das questões
  redacao-ia.service.ts  correção com IA, limite de uso e histórico
  quiz/ result/        simulado e resultado com revisão
  redacao/ redacoes/   correção de redação e histórico
src/assets/questoes/   questões em JSON, uma matéria por arquivo
src/global.scss        design system (cores, cartões, listas, botões)
firestore.rules        regras de segurança do banco
```

## Autor

Desenvolvido por [juniorfs02](https://github.com/juniorfs02) como Trabalho de Conclusão de Curso.
