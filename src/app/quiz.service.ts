import {
  Injectable
} from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class QuizService {
  private results: any[] = [];
  private questions = [

    /* Mátematica */

    {
      "question": "(Enem Digital 2020) Os tempos gastos por três alunos para resolver um mesmo exercício de matemática foram: 3,25 minutos; 3,4 minutos e 191 segundos. O tempo gasto a mais, em segundo, pelo aluno que concluiu por último a resolução do exercício, em relação ao primeiro que o finalizou, foi igual a",
      "options": ["13.", "14.", "15.", "21.", "29."],
      "correctIndex": 0,
      "selectedOption": null,
      "answered": false,
      "materia": "Matemática"
    },
    {
      "question": "(Enem 2014) Durante a Segunda Guerra Mundial, para decifrarem as mensagens secretas, foi utilizada a técnica de decomposição em fatores primos. Um número N é dado pela expressão 2x.5y.7z, na qual x, y e z são números inteiros não negativos. Sabe-se que N é múltiplo de 10 e não é múltiplo de 7. O número de divisores de N, diferentes de N, é",
      "options": ["X . y . z", "(X+ 1 ) . (y + 1 )", "X . y . z - 1", "(X + 1 ) • ( y + 1 ) • z", "( x + 1 ) ( y + 1 ) • ( z + 1 ) - 1"],
      "correctIndex": 4,
      "selectedOption": null,
      "answered": false,
      "materia": "Matemática"
    },
    {
      "question": "(Enem PPL 2020) Provedores de conteúdos postam anúncios de empresas em seus websites. O provedor A cobra R$ 0,10 por clique feito no anúncio, além do pagamento de uma taxa de contratação de R$ 50,00. O provedor B cobra uma taxa de contratação por anúncio mais atrativa, no valor de R$ 20,00, mais um valor por clique feito no anúncio. Para um anúncio que receberá 100 cliques, o provedor B fixará uma proposta com um valor a ser cobrado por clique, de modo que venha a receber, pelo menos, o mesmo total que receberia o provedor A. O gerente do provedor B deve avaliar os valores por clique a serem fixados. O valor mínimo que o gerente do provedor B deverá escolher é",
      "options": ["R$ 0,11", "R$ 0,14", "R$ 0,30", "R$ 0,40", "R$ 0,41"],
      "correctIndex": 3,
      "selectedOption": null,
      "answered": false,
      "materia": "Matemática"
    },
    {
      "question": "(Enem 2016) Nas construções prediais são utilizados tubos de diferentes medidas para a instalação da rede de água. Essas medidas são conhecidas pelo seu diâmetro, muitas vezes medido em polegada. Alguns desses tubos, com medidas em polegada, são os tubos de 1/2, 3/8 e 5/4. Colocando os valores dessas medidas em ordem crescente, encontramos",
      "options": ["1/2, 3/8, 5/4", "1/2, 5/4, 3/8", "3/8, 1/2, 5/4", "3/8, 5/4, 1/2", "5/4, 1/2, 3/8"],
      "correctIndex": 2,
      "selectedOption": null,
      "answered": false,
      "materia": "Matemática"
    },
    {
      "question": "(Enem 2015) Um casal realiza um financiamento imobiliário de R$ 180 000,00, a ser pago em 360 prestações mensais, com taxa de juros efetiva de 1% ao mês. A primeira prestação é paga um mês após a liberação dos recursos e o valor da prestação mensal é de R$ 500,00 mais juro de 1% sobre o saldo devedor (valor devido antes do pagamento). Observe que, a cada pagamento, o saldo devedor se reduz em R$ 500,00 e considere que não há prestação em atraso. Efetuando o pagamento dessa forma, o valor, em reais, a ser pago ao banco na décima prestação é de",
      "options": ["2 075,00.", "2 093,00.", "2 138,00.", "2 255,00.", "2 300,00."],
      "correctIndex": 3,
      "selectedOption": null,
      "answered": false,
      "materia": "Matemática"
    },
    {
      "question": "(Enem 2012) Jogar baralho é uma atividade que estimula o raciocínio. Um jogo tradicional é a Paciência, que utiliza 52 cartas. Inicialmente são formadas sete colunas com as cartas. A primeira coluna tem uma carta, a segunda tem duas cartas, a terceira tem três cartas, a quarta tem quatro cartas, e assim sucessivamente até a sétima coluna, a qual tem sete cartas, e o que sobra forma o monte, que são as cartas não utilizadas nas colunas. A quantidade de cartas que forma o monte é",
      "options": ["21.", "24.", "26.", "28.", "31."],
      "correctIndex": 1,
      "selectedOption": null,
      "answered": false,
      "materia": "Matemática"
    },
    {
      "question": "(Enem 2016) Uma pessoa comercializa picolés. No segundo dia de certo evento ela comprou 4 caixas de picolés, pagando R$ 16,00 a caixa com 20 picolés para revendê-los no evento. No dia anterior, ela havia comprado a mesma quantidade de picolés, pagando a mesma quantia, e obtendo um lucro de R$ 40,00 (obtido exclusivamente pela diferença entre o valor de venda e o de compra dos picolés) com a venda de todos os picolés que possuía. Pesquisando o perfil do público que estará presente no evento, a pessoa avalia que será possível obter um lucro 20% maior do que o obtido com a venda no primeiro dia do evento. Para atingir seu objetivo, e supondo que todos os picolés disponíveis foram vendidos no segundo dia, o valor de venda de cada picolé, no segundo dia, deve ser",
      "options": ["R$ 0,96.", "R$ 1,00.", "R$ 1,40.", "R$ 1,50.", "R$ 1,56."],
      "correctIndex": 2,
      "selectedOption": null,
      "answered": false,
      "materia": "Matemática"
    },
    {
      "question": "(Enem 2012) Há, em virtude da demanda crescente de economia de água, equipamentos e utensílios como, por exemplo, as bacias sanitárias ecológicas, que utilizam 6 litros de água por descarga em vez dos 15 litros utilizados por bacias sanitárias não ecológicas, conforme dados da Associação Brasileira de Normas Técnicas (ABNT). Qual será a economia diária de água obtida por meio da substituição de uma bacia sanitária não ecológica, que gasta cerca de 60 litros por dia com a descarga, por uma bacia sanitária ecológica?",
      "options": ["24 litros", "36 litros", "40 litros", "42 litros", "50 litros"],
      "correctIndex": 1,
      "selectedOption": null,
      "answered": false,
      "materia": "Matemática"
    },
    {
      "question": "(Enem 2020) O técnico de um time de basquete pretende aumentar a estatura média de sua equipe de 1,93 m para, no mínimo, 1,99 m. Para tanto, dentre os 15 jogadores que fazem parte de sua equipe, irá substituir os quatro mais baixos, de estaturas: 1,78 m, 1,82 m, 1,84 m e 1,86 m. Para isso, o técnico contratou um novo jogador de 2,02 m. Os outros três jogadores que ele ainda precisa contratar devem satisfazer à sua necessidade de aumentar a média das estaturas da equipe. Ele fixará a média das estaturas para os três jogadores que ainda precisa contratar dentro do critério inicialmente estabelecido. Qual deverá ser a média mínima das estaturas, em metro, que ele deverá fixar para o grupo de três novos jogadores que ainda irá contratar?",
      "options": ["1,96", "1,98", "2,05", "2,06", "2,08"],
      "correctIndex": 3,
      "selectedOption": null,
      "answered": false,
      "materia": "Matemática"
    },
    {
      "question": "(Enem PPL 2020) Um laboratório realizou um teste para calcular a velocidade de reprodução de um tipo de bactéria. Para tanto, realizou um experimento para observar a reprodução de uma quantidade x dessas bactérias por um período de duas horas. Após esse período, constava no habitáculo do experimento uma população de 189 440 da citada bactéria. Constatou-se, assim, que a população de bactérias dobrava a cada 0,25 hora. A quantidade inicial de bactérias era de",
      "options": ["370.", "740.", "1 480.", "11 840.", "23 680."],
      "correctIndex": 1,
      "selectedOption": null,
      "answered": false,
      "materia": "Matemática"
    },
    {
      "question": "(Enem 2019) Em um determinado ano, os computadores da receita federal de um país identificaram como inconsistentes 20% das declarações de imposto de renda que lhe foram encaminhadas. Uma declaração é classificada como inconsistente quando apresenta algum tipo de erro ou conflito nas informações prestadas. Essas declarações consideradas inconsistentes foram analisadas pelos auditores, que constataram que 25% delas eram fraudulentas. Constatou-se ainda que, dentre as declarações que não apresentaram inconsistências, 6,25% eram fraudulentas. Qual é a probabilidade de, nesse ano, a declaração de um contribuinte ser considerada inconsistente, dado que ela era fraudulenta?",
      "options": ["0,0500", "0,1000", "0,1125", "0,3125", "0,5000"],
      "correctIndex": 4,
      "selectedOption": null,
      "answered": false,
      "materia": "Matemática"
    },
    {
      "question": "(Enem 2015) Um granjeiro detectou uma infecção bacteriológica em sua criação de 100 coelhos. A massa de cada coelho era de, aproximadamente, 4 kg. Um veterinário prescreveu a aplicação de um antibiótico, vendido em frascos contendo 16 mL, 25 mL, 100 mL, 400 mL ou 1 600 mL. A bula do antibiótico recomenda que, em aves e coelhos, seja administrada uma dose única de 0,25 mL para cada quilograma de massa do animal. Para que todos os coelhos recebessem a dosagem do antibiótico recomendada pela bula, de tal maneira que não sobrasse produto na embalagem, o criador deveria comprar um único frasco com a quantidade, em mililitros, igual a",
      "options": ["16.", "25.", "100.", "400.", "1 600"],
      "correctIndex": 2,
      "selectedOption": null,
      "answered": false,
      "materia": "Matemática"
    },
    {
      "question": "(Enem PPL 2010) Nosso calendário atual é embasado no antigo calendário romano, que, por sua vez, tinha como base as fases da lua. Os meses de janeiro, março, maio, julho, agosto, outubro e dezembro possuem 31 dias, e os demais, com exceção de fevereiro, possuem 30 dias. O dia 31 de março de certo ano ocorreu em uma terça-feira. Nesse mesmo ano, qual dia da semana será o dia 12 de outubro?",
      "options": ["Domingo.", "Segunda-feira.", "Terça-feira.", "Quinta-feira.", "Sexta-feira."],
      "correctIndex": 1,
      "selectedOption": null,
      "answered": false,
      "materia": "Matemática"
    },
    {
      "question": "(Enem 2015) Um arquiteto está reformando uma casa. De modo a contribuir com o meio ambiente, decide reaproveitar tábuas de madeira retiradas da casa. Ele dispõe de 40 tábuas de 540 cm, 30 de 810 cm e 10 de 1 080 cm, todas de mesma largura e espessura. Ele pediu a um carpinteiro que cortasse as tábuas em pedaços de mesmo comprimento, sem deixar sobras, e de modo que as novas peças ficassem com o maior tamanho possível, mas de comprimento menor que 2 m. Atendendo o pedido do arquiteto, o carpinteiro deverá produzir",
      "options": ["105 peças.", "120 peças.", "210 peças.", "243 peças.", "420 peças."],
      "correctIndex": 4,
      "selectedOption": null,
      "answered": false,
      "materia": "Matemática"
    },
    {
      "question": "(Enem 2020) Um hotel de 3 andares está sendo construído. Cada andar terá 100 quartos. Os quartos serão numerados de 100 a 399 e cada um terá seu número afixado à porta. Cada número será composto por peças individuais, cada uma simbolizando um único algarismo. Qual a quantidade mínima de peças, simbolizando o algarismo 2, necessárias para identificar o número de todos os quartos?",
      "options": ["160", "157", "130", "120", "60"],
      "correctIndex": 0,
      "selectedOption": null,
      "answered": false,
      "materia": "Matemática"
    },
    {
      "question": "(Enem PPL 2020) Um determinado campeonato de futebol, composto por 20 times, é disputado no sistema de pontos corridos. Nesse sistema, cada time joga contra todos os demais times em dois turnos, isto é, cada time joga duas partidas com cada um dos outros times, sendo que cada jogo pode terminar empatado ou haver um vencedor. Sabendo-se que, nesse campeonato, ocorreram 126 empates, o número de jogos em que houve ganhador é igual a",
      "options": ["64.", "74.", "254.", "274.", "634."],
      "correctIndex": 2,
      "selectedOption": null,
      "answered": false,
      "materia": "Matemática"
    },
    {
      "question": "(Enem 2018) O gerente do setor de recursos humanos de uma empresa está organizando uma avaliação em que uma das etapas é um jogo de perguntas e respostas. Para essa etapa, ele classificou as perguntas, pelo nível de dificuldade, em fácil, médio e difícil, e escreveu cada pergunta em cartões para colocação em uma urna. Contudo, após depositar vinte perguntas de diferentes níveis na urna, ele observou que 25% delas eram de nível fácil. Querendo que as perguntas de nível fácil sejam a maioria, o gerente decidiu acrescentar mais perguntas de nível fácil à urna, de modo que a probabilidade de o primeiro participante retirar, aleatoriamente, uma pergunta de nível fácil seja de 75%. Com essas informações, a quantidade de perguntas de nível fácil que o gerente deve acrescentar à urna é igual a:",
      "options": ["10.", "15.", "35.", "40.", "45."],
      "correctIndex": 3,
      "selectedOption": null,
      "answered": false,
      "materia": "Matemática"
    },
    {
      "question": "(Enem 2014) Uma ponte precisa ser dimensionada de forma que possa ter três pontos de sustentação. Sabe-se que a carga máxima suportada pela ponte será de 12 t. O ponto de sustentação central receberá 60% da carga da ponte, e o restante da carga será distribuído igualmente entre os outros dois pontos de sustentação. No caso de carga máxima, as cargas recebidas pelos três pontos de sustentação serão, respectivamente,",
      "options": ["1,8 t; 8,4 t; 1,8 t.", "3,0 t; 6,0 t; 3,0 t.", "2,4 t; 7,2 t; 2,4 t.", "3,6 t; 4,8 t; 3,6 t.", "4,2 t; 3,6 t; 4,2 t."],
      "correctIndex": 2,
      "selectedOption": null,
      "answered": false,
      "materia": "Matemática"
    },
    {
      "question": "(Enem 2017) Às 17 h 15 min começa uma forte chuva, que cai com intensidade constante. Uma piscina em forma de um paralelepípedo retângulo, que se encontrava inicialmente vazia, começa a acumular a água da chuva e, às 18 horas, o nível da água em seu interior alcança 20 cm de altura. Nesse instante, é aberto o registro que libera o escoamento da água por um ralo localizado no fundo dessa piscina, cuja vazão é constante. Às 18 h 40 min a chuva cessa e, nesse exato instante, o nível da água na piscina baixou para 15 cm. O instante em que a água dessa piscina terminar de escoar completamente está compreendido entre",
      "options": ["19 h 30 min e 20 h 10 min.", "19 h 20 min e 19 h 30 min.", "19 h 10 min e 19 h 20 min.", "19 h e 19 h 10 min.", "18 h 40 min e 19 h."],
      "correctIndex": 3,
      "selectedOption": null,
      "answered": false,
      "materia": "Matemática"
    },
    {
      "question": "(Enem 2013) Uma indústria tem um reservatório de água com capacidade para 900 m³. Quando há necessidade de limpeza do reservatório, toda a água precisa ser escoada. O escoamento da água é feito por seis ralos, e dura 6 horas quando o reservatório está cheio. Esta indústria construirá um novo reservatório, com capacidade de 500 m³, cujo escoamento da água deverá ser realizado em 4 horas, quando o reservatório estiver cheio. Os ralos utilizados no novo reservatório deverão ser idênticos aos do já existente. A quantidade de ralos do novo reservatório deverá ser igual a",
      "options": ["2.", "4.", "5.", "8.", "9."],
      "correctIndex": 2,
      "selectedOption": null,
      "answered": false,
      "materia": "Matemática"
    },
    {
      "question": "(Enem 2012) Nos shopping centers costumam existir parques com vários brinquedos e jogos. Os usuários colocam créditos em um cartão, que são descontados por cada período de tempo de uso dos jogos. Dependendo da pontuação da criança no jogo, ela recebe um certo número de tíquetes para trocar por produtos nas lojas dos parques. Suponha que o período de uso de um brinquedo em certo shopping custa R$ 3,00 e que uma bicicleta custa 9 200 tíquetes. Para uma criança que recebe 20 tíquetes por período de tempo que joga, o valor, em reais, gasto com créditos para obter a quantidade de tíquetes para trocar pela bicicleta é",
      "options": ["153.", "460.", "1 218.", "1 380.", "3 066."],
      "correctIndex": 3,
      "selectedOption": null,
      "answered": false,
      "materia": "Matemática"
    },
    {
      "question": "(ENEM 2016) Para comemorar o aniversário de uma cidade, a prefeitura organiza quatro dias consecutivos de atrações culturais. A experiência de anos anteriores mostra que, de um dia para o outro, o número de visitantes no evento é triplicado. É esperada a presença de 345 visitantes para o primeiro dia do evento. Uma representação possível do número esperado de participantes para o último dia é",
      "options": ["3 x 345", "(3 + 3 + 3) x 345", "33 x 345", "3 x 4 x 345", "34 x 345"],
      "correctIndex": 0,
      "selectedOption": null,
      "answered": false,
      "materia": "Matemática"
    },
    {
      "question": "(Enem PPL 2015) Um granjeiro detectou uma infecção bacteriológica em sua criação de 100 coelhos. A massa de cada coelho era de, aproximadamente, 4 kg. Um veterinário prescreveu a aplicação de um antibiótico, vendido em frascos contendo 16 mL, 25 mL, 100 mL, 400 mL ou 1 600 mL. A bula do antibiótico recomenda que, em aves e coelhos, seja administrada uma dose única de 0,25 mL para cada quilograma de massa do animal. Para que todos os coelhos recebessem a dosagem do antibiótico recomendada pela bula, de tal maneira que não sobrasse produto na embalagem, o criador deveria comprar um único frasco com a quantidade, em mililitros, igual a",
      "options": ["16.", "25.", "100.", "400.", "1 600."],
      "correctIndex": 0,
      "selectedOption": null,
      "answered": false,
      "materia": "Matemática"
    },
    {
      "question": "(ENEM 2015) Deseja-se comprar lentes para óculos. As lentes devem ter espessuras mais próximas possíveis da medida 3 mm. No estoque de uma loja, há lentes de espessuras: 3,10 mm; 3,021 mm; 2,96 mm; 2,099 mm e 3,07 mm. Se as lentes forem adquiridas nessa loja, a espessura escolhida será, em milímetros, de",
      "options": ["2,099.", "2,96.", "3,021.", "3,07.", "3,10."],
      "correctIndex": 2,
      "selectedOption": null,
      "answered": false,
      "materia": "Matemática"
    },
    {
      "question": "(Enem Digital 2020) Uma associação desportiva contratou uma empresa especializada para construir um campo de futebol, em formato retangular, com 250 metros de perímetro. Foi elaborada uma planta para esse campo na escala 1 : 2 000. Na planta, a medida do perímetro do campo de futebol, em metro, é",
      "options": ["0,0005.", "0,125.", "8.", "250.", "500 000."],
      "correctIndex": 1,
      "selectedOption": null,
      "answered": false,
      "materia": "Matemática"
    },
    {
      "question": "(Enem 2018) A prefeitura de um pequeno município do interior decide colocar postes para iluminação ao longo de uma estrada retilínea, que inicia em uma praça central e termina numa fazenda na zona rural. Como a praça já possui iluminação, o primeiro poste será colocado a 80 metros da praça, o segundo, a 100 metros, o terceiro, a 120 metros, e a assim sucessivamente, mantendo-se sempre uma distância de vinte metros entre os postes, até que o último poste seja colocado a uma distância de 1 380 metros da praça. Se a prefeitura pode pagar, no máximo, R$ 8 000,00 por poste colocado, o maior valor que poderá gastar com a colocação desses postes é",
      "options": ["R$ 512 000,00", "R$ 520 000,00", "R$ 528 000,00", "R$ 552 000,00", "R$ 584 000,00"],
      "correctIndex": 2,
      "selectedOption": null,
      "answered": false,
      "materia": "Matemática"
    },
    {
      "question": "(Enem 2012) Um maquinista de trem ganha R$ 100,00 por viagem e só pode viajar a cada 4 dias. Ele ganha somente se fizer a viagem e sabe que estará de férias de 1º a 10 de junho, quando não poderá viajar. Sua primeira viagem ocorreu no dia primeiro de janeiro. Considere que o ano tem 365 dias. Se o maquinista quiser ganhar o máximo possível, quantas viagens precisará fazer?",
      "options": ["37", "51", "88", "89", "91"],
      "correctIndex": 2,
      "selectedOption": null,
      "answered": false,
      "materia": "Matemática"
    },
    {
      "question": "(Enem 2017) Um morador de uma região metropolitana tem 50% de probabilidade de atrasar-se para o trabalho quando chove na região; caso não chova, sua probabilidade de atraso é de 25%. Para um determinado dia, o serviço de meteorologia estima em 30% a probabilidade da ocorrência de chuva nessa região. Qual é a probabilidade de esse morador se atrasar para o serviço no dia para o qual foi dada a estimativa de chuva?",
      "options": ["0,075", "0,150", "0,325", "0,600", "0,800"],
      "correctIndex": 2,
      "selectedOption": null,
      "answered": false,
      "materia": "Matemática"
    },
    {
      "question": "(Enem 2014) O psicólogo de uma empresa aplica um teste para analisar a aptidão de um candidato a determinado cargo. O teste consiste em uma série de perguntas cujas respostas devem ser verdadeiro ou falso e termina quando o psicólogo fizer a décima pergunta ou quando o candidato der a segunda resposta errada. Com base em testes anteriores, o psicólogo sabe que a probabilidade de o candidato errar uma resposta é 0,20. A probabilidade de o teste terminar na quinta pergunta é",
      "options": ["0,02048.", "0,08192.", "0,24000.", "0,40960.", "0,49152."],
      "correctIndex": 1,
      "selectedOption": null,
      "answered": false,
      "materia": "Matemática"
    },
    {
      "question": "(Enem 2019) Uma pessoa, que perdeu um objeto pessoal quando visitou uma cidade, pretende divulgar nos meios de comunicação informações a respeito da perda desse objeto e de seu contato para eventual devolução. No entanto, ela lembra que, de acordo com o Art. 1 234 do Código Civil, poderá ter que pagar pelas despesas do transporte desse objeto até sua cidade e poderá ter que recompensar a pessoa que lhe restituir o objeto em, pelo menos, 5% do valor do objeto. Ela sabe que o custo com transporte será de um quinto do valor atual do objeto e, como ela tem muito interesse em reavê-lo, pretende ofertar o maior percentual possível de recompensa, desde que o gasto total com as despesas não ultrapasse o valor atual do objeto. Nessas condições, o percentual sobre o valor do objeto, dado como recompensa, que ela deverá ofertar é igual a",
      "options": ["20%", "25%", "40%", "60%", "80%"],
      "correctIndex": 4,
      "selectedOption": null,
      "answered": false,
      "materia": "Matemática"
    },

    /* Filosofia */

    {
      "question": "(Enem PPL 2021) Os verdadeiros filósofos, tornados senhores da cidade, sejam eles muitos ou um só, desprezam as honras como as de hoje, por julgá-las indignas de um homem livre e sem valor algum, mas, ao contrário, têm em alta conta a retidão e as honras que dela decorrem e, julgando a justiça como algo muito importante e necessário, pondo-se a serviço dela e fazendo-a crescer, administram sua cidade.\n\nNo contexto da filosofia platônica, o texto expressa uma perspectiva aristocrática acerca do exercício do poder, uma vez que este é legitimado pelo(a)",
      "options": ["Prática da virtude.", "Consenso da elite.", "Decisão da maioria.", "Riqueza do indivíduo.", "Pertencimento de sangue."],
      "correctIndex": 0,
      "selectedOption": null,
      "answered": false,
      "materia": "Filosofia"
    },
    {
      "question": "(Enem PPL 2021) Polemizando contra a tradicional tese aristotélica, que via na sociedade o resultado de um instinto primordial, Hobbes sustenta que no gênero humano, diferentemente do animal, não existe sociabilidade instintiva. Entre os indivíduos não existe um amor natural, mas somente uma explosiva mistura de temor e necessidade recíprocos que, se não fosse disciplinada pelo Estado, originaria uma incontrolável sucessão de violências e excessos. Referente à constituição da sociedade civil, considere, respectivamente, o correto posicionamento de Aristóteles e Hobbes:",
      "options": [
        "Instrumento artificial para a realização da justiça e forma de legitimação do exercício da coerção e da violência.",
        "Realização das disposições naturais do homem e artifício necessário para frear a natureza humana.",
        "Resultado involuntário da ação de cada indivíduo e anulação dos impulsos originários presentes na natureza humana.",
        "Objetivação dos desejos da maioria e representação construída para possibilitar as relações interpessoais.",
        "Realização da razão e expressão da vontade dos governados."
      ],
      "correctIndex": 1,
      "selectedOption": null,
      "answered": false,
      "materia": "Filosofia"
    },
    {
      "question": "(Enem 2020) A principal característica da situação social dos anglo-americanos é seu caráter eminentemente democrático. Afirmei anteriormente que reinava uma igualdade muito grande entre os emigrantes que foram se estabelecer na Nova Inglaterra. Para isso contribuiu a influência das leis de sucessão. Estabelecidas de uma maneira, as leis de sucessão reúnem, concentram e agrupam em um só a propriedade e o poder. Estabelecidas por outros princípios, produzem o oposto: dividem, partilham e disseminam os bens e o poder. O texto tematiza o papel desempenhado por uma norma na criação de um ambiente propício ao(a)",
      "options": [
        "Emprego do trabalho escravo.",
        "Consolidação dos valores burgueses.",
        "Banimento das dissidências religiosas.",
        "Contenção da identificação nacionalista.",
        "Hierarquização dos agentes econômicos."
      ],
      "correctIndex": 1,
      "selectedOption": null,
      "answered": false,
      "materia": "Filosofia"
    },
    {
      "question": "(Enem 2020) A sociedade como um sistema justo de cooperação social consiste em uma das ideias familiares fundamentais, que dá estrutura e organização à justiça como equidade. A cooperação social guia-se por regras e procedimentos publicamente reconhecidos e aceitos por aqueles que cooperam como sendo apropriados para regular a sua conduta. Diz-se que a cooperação é justa porque seus termos são tais que todos os participantes podem razoavelmente aceitar, desde que todos os demais também o aceitem. No contexto do pensamento político, a ideia apresentada mostra-se consoante o(a)",
      "options": [
        "Ideal republicano de governo.",
        "Corrente tripartite dos poderes.",
        "Posicionamento crítico do socialismo.",
        "Legitimidade do absolutismo monárquico.",
        "Entendimento do contratualismo moderno."
      ],
      "correctIndex": 4,
      "selectedOption": null,
      "answered": false,
      "materia": "Filosofia"
    },
    {
      "question": "(Enem 2020) Na Grécia, o conceito de povo abrange tão somente aqueles indivíduos considerados cidadãos. Assim é possível perceber que o conceito de povo era muito restritivo. Mesmo tendo isso em conta, a forma democrática vivenciada e experimentada pelos gregos atenienses nos séculos IV e V a.C. pode ser caracterizada, fundamentalmente, como direta. Naquele contexto, a emergência do sistema de governo mencionado no excerto promoveu o(a)",
      "options": [
        "Competição para a escolha de representantes.",
        "Campanha pela revitalização das oligarquias.",
        "Estabelecimento de mandatos temporários.",
        "Declínio da sociedade civil organizada.",
        "Participação no exercício do poder."
      ],
      "correctIndex": 4,
      "selectedOption": null,
      "answered": false,
      "materia": "Filosofia"
    },
    {
      "question": "(Enem 2020) Vemos que toda cidade é uma espécie de comunidade, e toda comunidade se forma com vistas a algum bem, pois todas as ações de todos os homens são praticadas com vistas ao que lhe parece um bem; se todas as comunidades visam algum bem, é evidente que a mais importante de todas elas e que inclui todas as outras tem mais que todas este objetivo e visa ao mais importante de todos os bens.",
      "options": [
        "Ética e política, pois conduzem à eudaimonia.",
        "Retórica e linguagem, pois cuidam dos discursos na ágora.",
        "Metafisica e ontologia, pois tratam da filosofia primeira.",
        "Democracia e sociedade, pois se referem a relações sociais.",
        "Geração e corrupção, pois abarcam o campo da physis."
      ],
      "correctIndex": 0,
      "selectedOption": null,
      "answered": false,
      "materia": "Filosofia"
    },
    {
      "question": "(Enem 2020) Declaração de Salamanca — 1994\n\nAcreditamos e proclamamos que: toda criança tem direito fundamental à educação e deve ser dada a oportunidade de atingir e manter o nível adequado de aprendizagem: toda criança possui características, interesses, habilidades e necessidades de aprendizagem que são únicas; sistemas educacionais deveriam ser designados e programas educacionais deveriam ser implementados no sentido de se levar em conta a vasta diversidade de tais características e necessidades.\n\nComo signatário da Declaração citada, o Brasil comprometeu-se com a elaboração de políticas públicas educacionais que contemplem a",
      "options": [
        "Criação de privilégios.",
        "Contenção dos gastos.",
        "Pluralidade dos sujeitos.",
        "Padronização do currículo.",
        "Valorização da meritocracia."
      ],
      "correctIndex": 2,
      "selectedOption": null,
      "answered": false,
      "materia": "Filosofia"
    },
    {
      "question": "(Enem 2019) Para Maquiavel, quando um homem decide dizer a verdade pondo em risco a própria integridade física, tal resolução diz respeito apenas a sua pessoa. Mas se esse mesmo homem é um chefe de Estado, os critérios pessoais não são mais adequados para decidir sobre ações cujas consequências se tornam tão amplas, já que o prejuízo não será apenas individual, mas coletivo. Nesse caso, conforme as circunstâncias e os fins a serem atingidos, pode-se decidir que o melhor para o bem comum seja mentir.\n\nO texto aponta uma inovação na teoria política na época moderna expressa na distinção entre",
      "options": [
        "Idealidade e efetividade da moral.",
        "Nulidade e preservabilidade da liberdade.",
        "Ilegalidade e legitimidade do governante.",
        "Verificabilidade e possibilidade da verdade.",
        "Objetividade e subjetividade do conhecimento."
      ],
      "correctIndex": 2,
      "selectedOption": null,
      "answered": false,
      "materia": "Filosofia"
    },
    {
      "question": "(Enem PPL 2019) Vimos que o homem sem lei é injusto e o respeitador da lei é justo; evidentemente todos os atos legítimos são, em certo sentido, atos justos, porque os atos prescritos pela arte do legislador são legítimos e cada um deles é justo. Ora, nas disposições que tomam sobre todos os assuntos, as leis têm em mira a vantagem comum, quer de todos, quer dos melhores ou daqueles que detêm o poder ou algo desse gênero; de modo que, em certo sentido, chamamos justos aqueles atos que tendem a produzir e a preservar, para a sociedade política, a felicidade e os elementos que a compõem.\n\nDe acordo com o texto de Aristóteles, o legislador deve agir conforme a",
      "options": [
        "Moral e a vida privada.",
        "Virtude e os interesses públicos.",
        "Utilidade e os critérios pragmáticos.",
        "Lógica e os princípios metafísicos.",
        "Razão e as verdades transcendentes."
      ],
      "correctIndex": 1,
      "selectedOption": null,
      "answered": false,
      "materia": "Filosofia"
    },
    {
      "question": "(Enem PPL 2018) O justo e o bem são complementares no sentido de que uma concepção política deve apoiar-se em diferentes ideias do bem. Na teoria da justiça como equidade, essa condição se expressa pela prioridade do justo. Sob sua forma geral, esta quer dizer que as ideias aceitáveis do bem devem respeitar os limites da concepção política de justiça e nela desempenhar um certo papel.\n\nSegundo Rawls, a concepção de justiça legisla sobre ideias do bem, de forma que",
      "options": [
        "As ações individuais são definidas como efeitos determinados por fatores naturais ou constrangimentos sociais.",
        "O estudo da origem e da história dos valores morais concluem a inexistência de noções absolutas de bem e mal.",
        "O próprio estatuto do homem como centro do mundo é abalado, marcando o relativismo da época contemporânea.",
        "As intenções e bens particulares que cada indivíduo almeja alcançar são regulados na sociedade por princípios equilibrados.",
        "O homem é compreendido como determinado e livre ao mesmo tempo, já que a liberdade limita-se a um conjunto de condições objetivas."
      ],
      "correctIndex": 3,
      "selectedOption": null,
      "answered": false,
      "materia": "Filosofia"
    },
    {
      "question": "(Enem 2017) O conceito de democracia, no pensamento de Habermas, é construído a partir de uma dimensão procedimental, calcada no discurso e na deliberação. A legitimidade democrática exige que o processo de tomada de decisões políticas ocorra a partir de uma ampla discussão pública, para somente então decidir. Assim, o caráter deliberativo corresponde a um processo coletivo de ponderação e análise, permeado pelo discurso, que antecede a decisão.\n\nO conceito de democracia proposto por Jürgen Habermas pode favorecer processos de inclusão social. De acordo com o texto, é uma condição para que isso aconteça o(a)",
      "options": [
        "Participação direta periódica do cidadão.",
        "Debate livre e racional entre cidadãos e Estado.",
        "Interlocução entre os poderes governamentais.",
        "Eleição de lideranças políticas com mandatos temporários.",
        "Controle do poder político por cidadãos mais esclarecidos."
      ],
      "correctIndex": 1,
      "selectedOption": null,
      "answered": false,
      "materia": "Filosofia"
    },
    {
      "question": "(Enem 3° aplicação 2016) A importância do argumento de Hobbes está em parte no fato de que ele se ampara em suposições bastante plausíveis sobre as condições normais da vida humana. Para exemplificar: o argumento não supõe que todos sejam de fato movidos por orgulho e vaidade para buscar o domínio sobre os outros; essa seria uma suposição discutível que possibilitaria a conclusão pretendida por Hobbes, mas de modo fácil demais. O que torna o argumento assustador e lhe atribui importância e força dramática é que ele acredita que pessoas normais, até mesmo as mais agradáveis, podem ser inadvertidamente lançadas nesse tipo de situação, que resvalará, então, em um estado de guerra.\n\nO texto apresenta uma concepção de filosofia política conhecida como",
      "options": [
        "A alienação ideológica.",
        "A microfísica do poder.",
        "O estado de natureza.",
        "O contrato social.",
        "A vontade geral."
      ],
      "correctIndex": 2,
      "selectedOption": null,
      "answered": false,
      "materia": "Filosofia"
    },
    {
      "question": "(Enem 2016) Quando refletimos sobre a questão da justiça, algumas associações são feitas quase intuitivamente, tais como a de equilíbrio entre as partes, princípio de igualdade, distribuição equitativa, mas logo as dificuldades se mostram. Isso porque a nossa sociedade, sendo bastante diversificada, apresenta uma heterogeneidade tanto em termos das diversas culturas que coexistem em um mundo interligado como em relação aos modos de vida e aos valores que surgem no interior de uma mesma sociedade.\n\nA relação entre justiça e pluralidade, apresentada pela autora, está indicada em:",
      "options": [
        "A complexidade da sociedade limita o exercício da justiça e a impede de atuar a favor da diversidade cultural.",
        "A diversidade cultural e de valores torna a justiça mais complexa e distante de um parâmetro geral orientador.",
        "O papel da justiça refere-se à manutenção de princípios fixos e incondicionais em função da diversidade cultural e de valores.",
        "O pressuposto da justiça é fomentar o critério de igualdade a fim de que esse valor torne-se absoluto em todas as sociedades.",
        "O aspecto fundamental da justiça é o exercício de dominação e controle, evitando a desintegração de uma sociedade diversificada."
      ],
      "correctIndex": 1,
      "selectedOption": null,
      "answered": false,
      "materia": "Filosofia"
    },
    {
      "question": "(Enem 2015) A natureza fez os homens tão iguais, quanto às faculdades do corpo e do espírito, que, embora por vezes se encontre um homem manifestamente mais forte de corpo, ou de espírito mais vivo do que outro, mesmo assim, quando se considera tudo isto em conjunto, a diferença entre um e outro homem não é suficientemente considerável para que um deles possa com base nela reclamar algum benefício a que outro não possa igualmente aspirar.\n\nPara Hobbes, antes da constituição da sociedade civil, quando dois homens desejavam o mesmo objeto, eles",
      "options": [
        "Entravam em conflito.",
        "Recorriam aos clérigos.",
        "Consultavam os anciãos.",
        "Apelavam aos governantes.",
        "Exerciam a solidariedade."
      ],
      "correctIndex": 0,
      "selectedOption": null,
      "answered": false,
      "materia": "Filosofia"
    },
    {
      "question": "(Enem PPL 2013) Hobbes realiza o esforço supremo de atribuir ao contrato uma soberania absoluta e indivisível. Ensina que, por um único e mesmo ato, os homens naturais constituem-se em sociedade política e submetem-se a um senhor, a um soberano. Não firmam contrato com esse senhor, mas entre si. É entre si que renunciam, em proveito desse senhor, a todo o direito e toda liberdade nocivos à paz.\n\nA proposta de organização da sociedade apresentada no texto encontra-se fundamentada na",
      "options": [
        "Imposição das leis e na respeitabilidade ao soberano.",
        "Abdicação dos interesses individuais e na legitimidade do governo.",
        "Alteração dos direitos civis e na representatividade do monarca.",
        "Cooperação dos súditos e na legalidade do poder democrático.",
        "Mobilização do povo e na autoridade do parlamento."
      ],
      "correctIndex": 1,
      "selectedOption": null,
      "answered": false,
      "materia": "Filosofia"
    },
    {
      "question": "(Enem 2013) Nasce daqui uma questão: se vale mais ser amado que temido ou temido que amado. Responde-se que ambas as coisas seriam de desejar; mas porque é difícil juntá-las, é muito mais seguro ser temido que amado, quando haja de faltar uma das duas. Porque dos homens se pode dizer, duma maneira geral, que são ingratos, volúveis, simuladores, covardes e ávidos de lucro, e enquanto lhes fazes bem são inteiramente teus, oferecem-te o sangue, os bens, a vida e os filhos, quando, como acima disse, o perigo está longe; mas quando ele chega, revoltam-se.\n\nA partir da análise histórica do comportamento humano em suas relações sociais e políticas, Maquiavel define o homem como um ser",
      "options": [
        "Munido de virtude, com disposição nata a praticar o bem a si e aos outros.",
        "Possuidor de fortuna, valendo-se de riquezas para alcançar êxito na política.",
        "Guiado por interesses, de modo que suas ações são imprevisíveis e inconstantes.",
        "Naturalmente racional, vivendo em um estado pré-social e portando seus direitos naturais.",
        "Sociável por natureza, mantendo relações pacíficas com seus pares."
      ],
      "correctIndex": 2,
      "selectedOption": null,
      "answered": false,
      "materia": "Filosofia"
    },
    {
      "question": "(Enem PPL 2013) Mas, sendo minha intenção escrever algo de útil para quem por tal se interesse, pareceu-me mais conveniente ir em busca da verdade extraída dos fatos e não à imaginação dos mesmos, pois muitos conceberam repúblicas e principados jamais vistos ou conhecidos como tendo realmente existido.\n\nA partir do texto, é possível perceber a crítica maquiaveliana à filosofia política de Platão, pois há nesta a",
      "options": [
        "Elaboração de um ordenamento político com fundamento na bondade infinita de Deus.",
        "Explicitação dos acontecimentos políticos do período clássico de forma imparcial.",
        "Utilização da oratória política como meio de convencer os oponentes na ágora.",
        "Investigação das constituições políticas de Atenas pelo método indutivo.",
        "Idealização de um mundo político perfeito existente no mundo das ideias."
      ],
      "correctIndex": 4,
      "selectedOption": null,
      "answered": false,
      "materia": "Filosofia"
    },
    {
      "question": "(Enem 2012) Não ignoro a opinião antiga e muito difundida de que o que acontece no mundo é decidido por Deus e pelo acaso. Essa opinião é muito aceita em nossos dias, devido às grandes transformações ocorridas, e que ocorrem diariamente, as quais escapam à conjectura humana. Não obstante, para não ignorar inteiramente o nosso livre-arbítrio, creio que se pode aceitar que a sorte decida metade dos nossos atos, mas [o livre-arbítrio] nos permite o controle sobre a outra metade.\n\nEm O Príncipe, Maquiavel refletiu sobre o exercício do poder em seu tempo. No trecho citado, o autor demonstra o vínculo entre o seu pensamento político e o humanismo renascentista ao",
      "options": [
        "Valorizar a interferência divina nos acontecimentos definidores do seu tempo.",
        "Rejeitar a intervenção do acaso nos processos políticos.",
        "Afirmar a confiança na razão autônoma como fundamento da ação humana.",
        "Romper com a tradição que valorizava o passado como fonte de aprendizagem.",
        "Redefinir a ação política com base na unidade entre fé e razão."
      ],
      "correctIndex": 2,
      "selectedOption": null,
      "answered": false,
      "materia": "Filosofia"
    },
    {
      "question": "(Enem 2012) É verdade que nas democracias o povo parece fazer o que quer; mas a liberdade política não consiste nisso. Deve-se ter sempre presente em mente o que é independência e o que é liberdade. A liberdade é o direito de fazer tudo o que as leis permitem; se um cidadão pudesse fazer tudo o que elas proíbem, não teria mais liberdade, porque os outros também teriam tal poder.\n\nA característica de democracia ressaltada por Montesquieu diz respeito",
      "options": [
        "Ao status de cidadania que o indivíduo adquire ao tomar as decisões por si mesmo.",
        "Ao condicionamento da liberdade dos cidadãos à conformidade às leis.",
        "À possibilidade de o cidadão participar no poder e, nesse caso, livre da submissão às leis.",
        "Ao livre-arbítrio do cidadão em relação àquilo que é proibido, desde que ciente das consequências.",
        "Ao direito do cidadão exercer sua vontade de acordo com seus valores pessoais."
      ],
      "correctIndex": 1,
      "selectedOption": null,
      "answered": false,
      "materia": "Filosofia"
    },
    {
      "question": "(Enem 2011) O brasileiro tem noção clara dos comportamentos éticos e morais adequados, mas vive sob o espectro da corrupção, revela pesquisa. Se o país fosse resultado dos padrões morais que as pessoas dizem aprovar, pareceria mais com a Escandinávia do que com Bruzundanga (corrompida nação fictícia de Lima Barreto).\n\nO distanciamento entre “reconhecer” e “cumprir” efetivamente o que é moral constitui uma ambiguidade inerente ao humano, porque as normas morais são",
      "options": [
        "Decorrentes da vontade divina e, por esse motivo, utópicas.",
        "Parâmetros idealizados, cujo cumprimento é destituído de obrigação.",
        "Amplas e vão além da capacidade de o indivíduo conseguir cumpri-las integralmente.",
        "Criadas pelo homem, que concede a si mesmo a lei à qual deve se submeter.",
        "Cumpridas por aqueles que se dedicam inteiramente a observar as normas jurídicas."
      ],
      "correctIndex": 2,
      "selectedOption": null,
      "answered": false,
      "materia": "Filosofia"
    },
    {
      "question": "(Enem PPL 2011) Subjaz na propaganda tanto política quanto comercial a ideia de que as massas podem ser conquistadas, dominadas e conduzidas, e, por isso, toda e qualquer propaganda tem um traço de coerção. Nesse sentido, a filósofa Hanna Arendt diz que “não apenas a propaganda política, mas toda a moderna publicidade de massa contém um elemento de coerção\".\n\nÀ luz do texto, qual a implicação da publicidade de massa para a democracia contemporânea?",
      "options": [
        "O fortalecimento da sociedade civil.",
        "A transparência política das ações do Estado.",
        "A dissociação entre os domínios retóricos e a política.",
        "O combate às práticas de distorção de informações.",
        "O declínio do debate político na esfera pública."
      ],
      "correctIndex": 4,
      "selectedOption": null,
      "answered": false,
      "materia": "Filosofia"
    },
    {
      "question": "(Enem 2021) Sócrates: “Quem não sabe o que uma coisa é, como poderia saber de que tipo de coisa ela é? Ou te parece ser possível alguém que não conhece absolutamente quem é Mênon, esse alguém saber se ele é belo, se é rico e ainda se é nobre? Parece-te ser isso possível? Assim, Mênon, que coisa afirmas ser a virtude?”.",
      "options": [
        "Escrita epistolar.",
        "Método dialético.",
        "Linguagem trágica.",
        "Explicação fiscalista.",
        "Suspensão judicativa."
      ],
      "correctIndex": 1,
      "selectedOption": null,
      "answered": false,
      "materia": "Filosofia"
    },
    {
      "question": "(Enem 2020) Vemos que toda cidade é uma espécie de comunidade, e toda comunidade se forma com vistas a algum bem, pois todas as ações de todos os homens são praticadas com vistas ao que lhe parece um bem; se todas as comunidades visam algum bem, é evidente que a mais importante de todas elas e que inclui todas as outras tem mais que todas este objetivo e visa ao mais importante de todos os bens.",
      "options": [
        "Ética e política, pois conduzem à eudaimonia.",
        "Retórica e linguagem, pois cuidam dos discursos na ágora.",
        "Metafísica e ontologia, pois tratam da filosofia primeira.",
        "Democracia e sociedade, pois se referem a relações sociais.",
        "Geração e corrupção, pois abarcam o campo da physis."
      ],
      "correctIndex": 0,
      "selectedOption": null,
      "answered": false,
      "materia": "Filosofia"
    },
    {
      "question": "(Enem PPL 2021) Os verdadeiros filósofos, tornados senhores da cidade, sejam eles muitos ou um só, desprezam as honras como as de hoje, por julgá-las indignas de um homem livre e sem valor algum, mas, ao contrário, têm em alta conta a retidão e as honras que dela decorrem e, julgando a justiça como algo muito importante e necessário, pondo-se a serviço dela e fazendo-a crescer, administram sua cidade.\n\nNo contexto da filosofia platônica, o texto expressa uma perspectiva aristocrática acerca do exercício do poder, uma vez que este é legitimado pelo(a)",
      "options": [
        "Prática da virtude.",
        "Consenso da elite.",
        "Decisão da maioria.",
        "Riqueza do indivíduo.",
        "Pertencimento de sangue."
      ],
      "correctIndex": 0,
      "selectedOption": null,
      "answered": false,
      "materia": "Filosofia"
    },
    {
      "question": "(Enem PPL 2021) A maior parte dos primeiros filósofos considerava como os únicos princípios de todas as coisas os que são da natureza da matéria. Aquilo de que todos os seres são constituídos, e de que primeiro são gerados e em que por fim se dissolvem. Pois deve haver uma natureza qualquer, ou mais do que uma, donde as outras coisas se engendram, mas continuando ela a mesma.\n\nO texto aristotélico, ao recorrer à cosmogonia dos pré-socráticos, salienta a preocupação desses filósofos com a",
      "options": [
        "Mutação ontológica dos entes.",
        "Alteração estética das condutas.",
        "Transformação progressiva da ascese.",
        "Sistematização crítica do conhecimento.",
        "Modificação imediata da espiritualidade."
      ],
      "correctIndex": 0,
      "selectedOption": null,
      "answered": false,
      "materia": "Filosofia"
    },
    {
      "question": "(Enem PPL 2020) Sem dúvida, os sons da voz (phone) exprimem a dor e o prazer; também a encontramos nos animais em geral; sua natureza lhes permite somente sentir a dor e o prazer e manifestar-lhes entre si. Mas o lógos é feito para exprimir o justo e o injusto. Este é o caráter distintivo do homem face a todos os outros animais: só ele percebe o bem e o mal, o justo e o injusto, e os outros valores; é a posse comum desses valores que faz a família e a cidade.",
      "options": [
        "Evolução espiritual da alma.",
        "Apreensão gradual da verdade.",
        "Segurança material do indivíduo.",
        "Capacidade racional de discernir.",
        "Possibilidade eventual de transcender."
      ],
      "correctIndex": 3,
      "selectedOption": null,
      "answered": false,
      "materia": "Filosofia"
    },
    {
      "question": "(Enem PPL 2020) Polemizando contra a tradicional tese aristotélica, que via na sociedade o resultado de um instinto primordial, Hobbes sustenta que no gênero humano, diferentemente do animal, não existe sociabilidade instintiva. Entre os indivíduos não existe um amor natural, mas somente uma explosiva mistura de temor e necessidade recíprocos que, se não fosse disciplinada pelo Estado, originaria uma incontrolável sucessão de violências e excessos. Referente à constituição da sociedade civil, considere, respectivamente, o correto posicionamento de Aristóteles e Hobbes:",
      "options": [
        "Instrumento artificial para a realização da justiça e forma de legitimação do exercício da coerção e da violência.",
        "Realização das disposições naturais do homem e artifício necessário para frear a natureza humana.",
        "Resultado involuntário da ação de cada indivíduo e anulação dos impulsos originários presentes na natureza humana.",
        "Objetivação dos desejos da maioria e representação construída para possibilitar as relações interpessoais.",
        "Realização da razão e expressão da vontade dos governados."
      ],
      "correctIndex": 1,
      "selectedOption": null,
      "answered": false,
      "materia": "Filosofia"
    },
    {
      "question": "(Enem PPL 2019) Tomemos o exemplo de Sócrates: é precisamente ele quem interpela as pessoas na rua, os jovens no ginásio, perguntando: “Tu te ocupas de ti?” O deus o encarregou disso, é sua missão, e ele não a abandonará, mesmo no momento em que for ameaçado de morte. Ele é certamente o homem que cuida do cuidado dos outros: esta é a posição particular do filósofo. O fragmento evoca o seguinte princípio moral da filosofia socrática, presente em sua ação dialógica:",
      "options": [
        "Examinar a própria vida.",
        "Ironizar o seu oponente.",
        "Sofismar com a verdade.",
        "Debater visando a aporia.",
        "Desprezar a virtude alheia."
      ],
      "correctIndex": 0,
      "selectedOption": null,
      "answered": false,
      "materia": "Filosofia"
    },
    {
      "question": "(Enem PPL 2019) Vimos que o homem sem lei é injusto e o respeitador da lei é justo; evidentemente todos os atos legítimos são, em certo sentido, atos justos, porque os atos prescritos pela arte do legislador são legítimos e cada um deles é justo. Ora, nas disposições que tomam sobre todos os assuntos, as leis têm em mira a vantagem comum, quer de todos, quer dos melhores ou daqueles que detêm o poder ou algo desse gênero; de modo que, em certo sentido, chamamos justos aqueles atos que tendem a produzir e a preservar, para a sociedade política, a felicidade e os elementos que a compõem.",
      "options": [
        "Moral e a vida privada.",
        "Virtude e os interesses públicos.",
        "Utilidade e os critérios pragmáticos.",
        "Lógica e os princípios metafísicos.",
        "Razão e as verdades transcendentes."
      ],
      "correctIndex": 1,
      "selectedOption": null,
      "answered": false,
      "materia": "Filosofia"
    },
    {
      "question": "(Enem Digital 2020) Há um tempo, belas e boas são todas as ações justas e virtuosas. Os que as conhecem nada podem preferir-lhes. Os que não as conhecem, não somente não podem praticá-las como, se o tentam, só cometem erros. Assim praticam os sábios atos belos e bons, enquanto os que não o são só podem descambar em faltas. E se nada se faz justo, belo e bom que não pela virtude, claro é que na sabedoria se resumem a justiça e todas as mais virtudes.",
      "options": [
        "Aceitação do sofrimento como gênese da felicidade suprema.",
        "Moderação dos prazeres com vistas à serenidade da alma.",
        "Contemplação da physis como fonte de conhecimento.",
        "Satisfação dos desejos com o objetivo de evitar a melancolia.",
        "Persecução da verdade como forma de agir corretamente."
      ],
      "correctIndex": 4,
      "selectedOption": null,
      "answered": false,
      "materia": "Filosofia"
    },
    {
      "question": "(Enem PPL 2019) Tomás de Aquino, filósofo cristão que viveu no século XIII, afirma: a lei é uma regra ou um preceito relativo às nossas ações. Ora, a norma suprema dos atos humanos é a razão. Desse modo, em última análise, a lei está submetida à razão; é apenas uma formulação das exigências racionais. Porém, é mister que ela emane da comunidade, ou de uma pessoa que legitimamente a representa.\n\nNo contexto do século XIII, a visão política do filósofo mencionado retoma o",
      "options": [
        "Pensamento idealista de Platão.",
        "Conformismo estoico de Sêneca.",
        "Ensinamento místico de Pitágoras.",
        "Paradigma de vida feliz de Agostinho.",
        "Conceito de bem comum de Aristóteles."
      ],
      "correctIndex": 4,
      "selectedOption": null,
      "answered": false,
      "materia": "Filosofia"
    },

    /* sociologia */

    {
      "question": "(Enem 2019) No sistema capitalista, as muitas manifestações de crise criam condições que forçam a algum tipo de racionalização. Em geral, essas crises periódicas têm o efeito de expandir a capacidade produtiva e de renovar as condições de acumulação. Podemos conceber cada crise como uma mudança do processo de acumulação para um nivel novo e superior. A condição para a inclusão dos trabalhadores no novo processo produtivo descrito no texto é a",
      "options": [
        "Associação sindical.",
        "Participação eleitoral.",
        "Migração internacional",
        "Qualificação profissional.",
        "Regulamentação funcional."
      ],
      "correctIndex": 3,
      "selectedOption": null,
      "answered": false,
      "materia": "Sociologia"
    },
    {
      "question": "(Enem PPL 2019) A estética relativamente estável do modernismo fordista cedeu lugar a todo o fermento, instabilidade e qualidades fugidias de uma estética pós-moderna que celebra a diferença, a efemeridade, o espetáculo, a moda e a mercadificação de formas culturais. No contexto descrito, as transformações estéticas impactam a produção de bens por meio da",
      "options": [
        "Promoção de empregos fabris, integrada às linhas de montagem.",
        "Ampliação dos custos de fabricação, impulsionada pelo consumo.",
        "Redução do tempo de vida dos produtos, acompanhada da crescente inovação.",
        "Diminuição da importância da organização logística, utilizada pelos fornecedores.",
        "Expansão de mercadorias estocadas, aliada a maiores custos de armazenamento."
      ],
      "correctIndex": 2,
      "selectedOption": null,
      "answered": false,
      "materia": "Sociologia"
    },
    {
      "question": "(Enem PPL 2018) Num país que conviveu com o trabalho escravo durante quatro séculos, o trabalho doméstico é ainda considerado um subemprego. E os indivíduos que atuam nessa área são, muitas vezes, vistos pelos patrões como um mal necessário: é preciso ter em casa alguém que limpe o banheiro, lave a roupa, tire o pó e arrume a gaveta. Existe uma inegável desvalorização das atividades domésticas em relação a outros tipos de trabalho. Objeto de legislação recente, o enfrentamento do problema mencionado resultou na:",
      "options": [
        "Criação de novos ofícios.",
        "Ampliação de direitos sociais.",
        "Redução da desigualdade de gênero.",
        "Fragilização da representação sindical.",
        "Erradicação da atividade informal."
      ],
      "correctIndex": 1,
      "selectedOption": null,
      "answered": false,
      "materia": "Sociologia"
    },
    {
      "question": "(Enem PPL 2016) A forma de organização interna da indústria citada gera a seguinte consequência para a mão de obra nela inserida:",
      "options": [
        "Ampliação da jornada diária.",
        "Melhoria da qualidade do trabalho.",
        "Instabilidade nos cargos ocupados.",
        "Eficiência na prevenção de acidentes.",
        "Desconhecimento das etapas produtivas."
      ],
      "correctIndex": 2,
      "selectedOption": null,
      "answered": false,
      "materia": "Sociologia"
    },
    {
      "question": "(Enem 2019) A comunidade de Mumbuca, em Minas Gerais, tem uma organização coletiva de tal forma expressiva que coopera para o abastecimento de mantimentos da cidade do Jequitinhonha, o que pode ser atestado pela feira aos sábados. Em Campinho da Independência, no Rio de Janeiro, o artesanato local encanta os frequentadores do litoral sul do estado, além do restaurante quilombola que atende aos turistas.\n\nNo texto, as estratégias territoriais dos grupos de remanescentes de quilombo visam garantir:",
      "options": [
        "Perdão de dívidas fiscais.",
        "Reserva de mercado local.",
        "Inserção econômica regional.",
        "Protecionismo comercial tarifário.",
        "Benefícios assistenciais públicos."
      ],
      "correctIndex": 2,
      "selectedOption": null,
      "answered": false,
      "materia": "Sociologia"
    },
    {
      "question": "(Enem 2019) A maior parte das agressões e manifestações discriminatórias contra as religiões de matrizes africanas ocorrem em locais públicos (57%).Éna rua, na via pública, que tiveram lugar mais de 2/3 das agressões, geralmente em locais próximos às casas de culto dessas religiões. O transporte público também é apontado como um local em que os adeptos das religiões de matrizes africanas são discriminados, geralmente quando se encontram paramentados por conta dos preceitos religiosos.\n\nAs práticas descritas no texto são incompatíveis com a dinâmica de uma sociedade laica e democrática porque",
      "options": [
        "Asseguram as expressões multiculturais.",
        "Promovem a diversidade de etnias.",
        "Falseiam os dogmas teológicos.",
        "Estimulam os rituais sincréticos.",
        "Restringem a liberdade de credo."
      ],
      "correctIndex": 4,
      "selectedOption": null,
      "answered": false,
      "materia": "Sociologia"
    },
    {
      "question": "(Enem 2019) A Declaração Universal dos Direitos Humanos, adotada e proclamada pela Assembleia Geral da ONU na Resolução 217-A, de 10 de dezembro de 1948, foi um acontecimento histórico de grande relevância. Ao afirmar, pela primeira vez em escala planetária, o papel dos direitos humanos na convivência coletiva, pode ser considerada um evento inaugural de uma nova concepção de vida internacional.\n\nA declaração citada no texto introduziu uma nova concepção nas relações internacionais a possibilitar a",
      "options": [
        "Superação da soberania estatal.",
        "Defesa dos grupos vulneráveis.",
        "Redução da truculência belicista.",
        "Impunidade dos atos criminosos.",
        "Inibição dos choques civilizacionais."
      ],
      "correctIndex": 1,
      "selectedOption": null,
      "answered": false,
      "materia": "Sociologia"
    },
    {
      "question": "(Enem PPL 2019) O frevo é uma forma de expressão musical, coreográfica e poética, enraizada no Recife e em Olinda, no estado de Pernambuco. O frevo é formado pela grande mescla de gêneros musicais, danças, capoeira e artesanato. É uma das mais ricas expressões da inventividade e capacidade de realização popular na cultura brasileira. Possui a capacidade de promover a criatividade humana e também o respeito à diversidade cultural. No ano de 2012, a Unesco proclamou o frevo como Patrimônio Imaterial da Humanidade.\n\nA característica da manifestação cultural descrita que justifica a sua condição de Patrimônio Imaterial da Humanidade é a",
      "options": [
        "Conversão dos festejos em produto da elite.",
        "Expressão de sentidos construídos coletivamente.",
        "Dominação ideológica de um grupo étnico sobre outros.",
        "Disseminação turística internacional dos eventos festivos.",
        "Identificação de simbologias presentes nos monumentos artísticos."
      ],
      "correctIndex": 1,
      "selectedOption": null,
      "answered": false,
      "materia": "Sociologia"
    },
    {
      "question": "(Enem PPL 2019) Quanto mais a vida social se torna mediada pelo mercado global de estilos, lugares e imagens, pelas viagens internacionais, pelas imagens da mídia e pelos sistemas de comunicação interligados, mais as identidades se tornam desvinculadas — desalojadas — de tempos, lugares, histórias e tradições específicos e parecem 'flutuar livremente'. Somos confrontados por uma gama de diferentes identidades (cada qual nos fazendo apelos, ou melhor, fazendo apelos a diferentes partes de nós), dentre as quais parece possível fazer uma escolha.\n\nDo ponto de vista conceitual, a transformação identitária descrita resulta na constituição de um sujeito",
      "options": [
        "Altruísta.",
        "Dependente.",
        "Nacionalista.",
        "Multifacetado.",
        "Territorializado."
      ],
      "correctIndex": 3,
      "selectedOption": null,
      "answered": false,
      "materia": "Sociologia"
    },
    {
      "question": "(Enem 2018) Outra importante manifestação das crenças e tradições africanas na Colônia eram os objetos conhecidos como 'bolsas de mandinga'. A insegurança tanto física como espiritual gerava uma necessidade generalizada de proteção: das catástrofes da natureza, das doenças, da má sorte, da violência dos núcleos urbanos, dos roubos, das brigas, dos malefícios de feiticeiros etc. Também para trazer sorte, dinheiro e até atrair mulheres, o costume era corrente nas primeiras décadas do século XVIII, envolvendo não apenas escravos, mas também homens brancos.\n\nA prática histórico-cultural de matriz africana descrita no texto representava um(a)",
      "options": [
        "Expressão do valor das festividades da população pobre.",
        "Ferramenta para submeter os cativos ao trabalho forçado.",
        "Estratégia de subversão do poder da monarquia portuguesa.",
        "Elemento de conversão dos escravos ao catolicismo romano.",
        "Instrumento para minimizar o sentimento de desamparo social."
      ],
      "correctIndex": 4,
      "selectedOption": null,
      "answered": false,
      "materia": "Sociologia"
    },
    {
      "question": "(Enem 2017) E venham, então, os alegres incendiários de dedos carbonizados! Vamos! Ateiem fogo às estantes das bibliotecas! Desviem o curso dos canais, para inundar os museus! Empunhem as picaretas, os machados, os martelos e deitem abaixo sem piedade as cidades veneradas!\n\nQue princípio marcante do Futurismo e comum a várias correntes artísticas e culturais das primeiras trés décadas do século XX está destacado no texto?",
      "options": [
        "A tradição é uma força incontornável.",
        "A arte é expressão da memória coletiva.",
        "A modernidade é a superação decisiva da história.",
        "A realidade cultural é determinada economicamente.",
        "A memória é um elemento crucial da identidade cultural."
      ],
      "correctIndex": 2,
      "selectedOption": null,
      "answered": false,
      "materia": "Sociologia"
    },
    {
      "question": "(Enem 2015) Só num sentido muito restrito, o indivíduo cria com seus próprios recursos o modo de falar e de pensar que lhe são atribuídos. Fala o idioma de seu grupo; pensa à maneira de seu grupo. Encontra a sua disposição apenas determinadas palavras e significados. Estas não só determinam, em grau considerável, as vias de acesso mental ao mundo circundante, mas também mostram, ao mesmo tempo, sob que ângulo e em que contexto de atividade os objetos foram até agora perceptíveis ao grupo ou ao indivíduo.\n\nIlustrando uma proposição básica da sociologia do conhecimento, o argumento de Karl Mannheim defende que o(a)",
      "options": [
        "Conhecimento sobre a realidade é condicionado socialmente.",
        "Submissão ao grupo manipula o conhecimento do mundo.",
        "Divergência é um privilégio de indivíduos excepcionais.",
        "Educação formal determina o conhecimento do idioma.",
        "Domínio das línguas universaliza o conhecimento."
      ],
      "correctIndex": 0,
      "selectedOption": null,
      "answered": false,
      "materia": "Sociologia"
    },
    {
      "question": "(Enem 2019) A criação do Sistema Único de Saúde (SUS) como uma política para todos constitui-se uma das mais importantes conquistas da sociedade brasileira no século XX. O SUS deve ser valorizado e defendido como um marco para a cidadania e o avanço civilizatório. A democracia envolve um modelo de Estado no qual políticas protegem os cidadãos e reduzem as desigualdades. O SUS é uma diretriz que fortalece a cidadania e contribui para assegurar o exercício de direitos, o pluralismo político e o bem-estar como valores de uma sociedade fraterna, pluralista e sem preconceitos, conforme prevê a Constituição Federal de 1988.\n\nSegundo o texto, duas características da concepção da política pública analisada são:",
      "options": [
        "Paternalismo e filantropia.",
        "Liberalismo e meritocracia.",
        "Universalismo e igualitarismo.",
        "Nacionalismo e individualismo.",
        "Revolucionarismo e coparticipação."
      ],
      "correctIndex": 2,
      "selectedOption": null,
      "answered": false,
      "materia": "Sociologia"
    },
    {
      "question": "(Enem 2018) A tribo não possui um rei, mas um chefe que não é chefe de Estado. O que significa isso? Simplesmente que o chefe não dispõe de nenhuma autoridade, de nenhum poder de coerção, de nenhum meio de dar uma ordem. O chefe não é um comandante, as pessoas da tribo não têm nenhum dever de obediência. O espaço da chefia não é o lugar do poder. Essencialmente encarregado de eliminar conflitos que podem surgir entre indivíduos, famílias e linhagens, o chefe só dispõe, para restabelecer a ordem e a concórdia, do prestígio que lhe reconhece a sociedade. Mas evidentemente prestígio não significa poder, e os meios que o chefe detém para realizar sua tarefa de pacificador limitam-se ao uso exclusivo da palavra.\n\nO modelo político das sociedades discutidas no texto contrasta com o do Estado liberal burguês porque se baseia em:",
      "options": [
        "Imposição ideológica e normas hierárquicas.",
        "Determinação divina e soberania monárquica.",
        "Intervenção consensual e autonomia comunitária.",
        "Mediação jurídica e regras contratualistas.",
        "Gestão coletiva e obrigações tributárias."
      ],
      "correctIndex": 2,
      "selectedOption": null,
      "answered": false,
      "materia": "Sociologia"
    },
    {
      "question": "(Enem 2018) Um dos teóricos da democracia moderna, Hans Kelsen, considera elemento essencial da democracia real (não da democracia ideal, que não existe em lugar algum) o método da seleção dos líderes, ou seja, a eleição. Exemplar, neste sentido, é a afirmação de um juiz da Corte Suprema dos Estados Unidos, por ocasião de uma eleição de 1902: “A cabine eleitoral é o templo das instituições americanas, onde cada um de nós é um sacerdote, ao qual é confiada a guarda da arca da aliança e cada um oficia do seu próprio altar.\n\nAs metáforas utilizadas no texto referem-se a uma concepção de democracia fundamentada no(a)",
      "options": [
        "Justificação teísta do direito.",
        "Rigidez da hierarquia de classe.",
        "Ênfase formalista na administração.",
        "Protagonismo do Executivo no poder.",
        "Centralidade do indivíduo na sociedade."
      ],
      "correctIndex": 4,
      "selectedOption": null,
      "answered": false,
      "materia": "Sociologia"
    },
    {
      "question": "(Enem PPL 2018) A elaboração da Lei n. 11.340/06 (Lei Maria da Penha) partiu, em grande medida, de uma perspectiva crítica aos resultados obtidos pela criação dos Juizados Especiais Criminais direcionada à banalização do conflito de gênero, observada na prática corriqueira da aplicação de medidas alternativas correspondentes ao pagamento de cestas básicas pelos acusados.\n\nNo contexto descrito, a lei citada pode alterar a situação da mulher ao proporcionar sua",
      "options": [
        "Atuação como provedora do lar.",
        "Inserção no mercado de trabalho.",
        "Presença em instituições policiais.",
        "Proteção contra ações de violência.",
        "Participação enquanto gestora pública."
      ],
      "correctIndex": 3,
      "selectedOption": null,
      "answered": false,
      "materia": "Sociologia"
    },
    {
      "question": "(Enem 2017) Uma sociedade é uma associação mais ou menos autossuficiente de pessoas que em suas relações mútuas reconhecem certas regras de conduto com obrigatórias e que, na maioria das vezes, agem de acordo com elas. Uma sociedade é bom ordenada não apenas quando está planejada para promover o bem de seus membros, mas quando é também efetivamente regulada por uma concepção pública de justiça. Isto é, trata-se de uma sociedade na qual todos aceitam, e sabem que os outros aceitam, o mesmo princípio de justiça.\n\nA visão expressa nesse texto do século XX remete a qual aspecto do pensamento moderno?",
      "options": [
        "A relação entre liberdade e autonomia do Liberalismo.",
        "A independência entre poder e moral do Racionalismo.",
        "A convenção entre cidadãos e soberano do Absolutismo.",
        "A dialética entre indivíduo e governo autocrata do Idealismo.",
        "A contraposição entre bondade e condição selvagem do Naturalismo."
      ],
      "correctIndex": 0,
      "selectedOption": null,
      "answered": false,
      "materia": "Sociologia"
    },
    {
      "question": "(Enem 2017) Mas assim que penetramos no universo da web, descobrimos que ele constitui não apenas um imenso “território” em expansão acelerada, mas que também oferece inúmeros “mapas”, filtros, seleções para ajudar o navegante a orientar-se. O melhor guia para a web é a própria web. Ainda que seja preciso ter a paciência de explorá-la. Ainda que seja preciso arriscar-se a ficar perdido, aceitar “a perda de tempo” para familiarizar-se com esta terra estranha. Talvez seja preciso ceder por um instante a seu aspecto lúdico para descobrir, no desvio de um link, os sites que mais se aproximam de nossos interesses profissionais ou de nossas paixões e que poderão, portanto, alimentar da melhor maneira possível nossa jornada pessoal.\n\nO usuário iniciante sente-se não raramente desorientado no oceano de informações e possibilidades disponíveis na rede mundial de computadores. Nesse sentido, Pierre Lévy destaca como um dos principais aspectos da internet o(a)",
      "options": [
        "Espaço aberto para a aprendizagem.",
        "Grande número de ferramentas de pesquisa.",
        "Ausência de mapas ou guias explicativos.",
        "Infinito número de páginas virtuais.",
        "Dificuldade de acesso aos sites de pesquisa."
      ],
      "correctIndex": 0,
      "selectedOption": null,
      "answered": false,
      "materia": "Sociologia"
    },
    {
      "question": "(Enem 2017) O comércio soube extrair um bom proveito da interatividade própria do meio tecnológico. A possibilidade de se obter um alto desenho do perfil de interesses do usuário, que deverá levar às últimas consequências o princípio da oferta como isca para o desejo consumista, foi o principal deles.\n\nDo ponto de vista comercial, o avanço das novas tecnologias, indicado no texto, está associado à",
      "options": [
        "Atuação dos consumidores como fiscalizadores da produção",
        "Exigência de consumidores conscientes de seus direitos.",
        "Relação direta entre fabricantes e consumidores.",
        "Individualização das mensagens publicitárias.",
        "Manutenção das preferências de consumo."
      ],
      "correctIndex": 3,
      "selectedOption": null,
      "answered": false,
      "materia": "Sociologia"
    },
    {
      "question": "(Enem 2016) Hoje, a indústria cultural assumiu a herança civilizatória da democracia de pioneiros e empresários, que tampouco desenvolvera uma fineza de sentido para os desvios espirituais. Todos são livres para dançar e para se divertir do mesmo modo que, desde a neutralização histórica da religião, são livres para entrar em qualquer uma das inúmeras seitas. Mas a liberdade de escolha da ideologia, que reflete sempre a coerção econômica, revela-se em todos os setores como a liberdade de escolher o que é sempre a mesma coisa.\n\nA liberdade de escolha na civilização ocidental, de acordo com a análise do texto, é um(a)",
      "options": [
        "Legado social.",
        "Patrimônio político.",
        "Produto da moralidade.",
        "Conquista da humanidade.",
        "Ilusão da contemporaneidade."
      ],
      "correctIndex": 4,
      "selectedOption": null,
      "answered": false,
      "materia": "Sociologia"
    },
    {
      "question": "(Enem 2015) Na sociedade contemporânea, onde as relações sociais tendem a reger-se por imagens midiáticas, a imagem de um indivíduo, principalmente na indústria do espetáculo, pode agregar valor econômico na medida de seu incremento técnico: amplitude do espelhamento e da atenção pública. Aparecer é então mais do que ser; o sujeito é famoso porque é falado. Nesse âmbito, a lógica circulatória do mercado, ao mesmo tempo que acena democraticamente para as massas com supostos “ganhos distributivos” (a informação ilimitada, a quebra das supostas hierarquias culturais), afeta a velha cultura disseminada na esfera pública. A participação nas redes sociais, a obsessão dos selfies, tanto falar e ser falado quanto ser visto são índices do desejo de “espelhamento”.\n\nA crítica contida no texto sobre a sociedade contemporânea enfatiza",
      "options": [
        "A prática identitária autorreferente.",
        "A dinâmica política democratizante.",
        "A produção instantânea de notícias.",
        "Os processos difusores de informações.",
        "Os mecanismos de convergência tecnológica."
      ],
      "correctIndex": 0,
      "selectedOption": null,
      "answered": false,
      "materia": "Sociologia"
    },
    {
      "question": "(Enem 2011) Em geral, os nossos tupinambás ficam bem admirados ao ver os franceses e os outros dos países longínquos terem tanto trabalho para buscar o seu arabotã, isto é, pau-brasil. Houve uma vez um ancião da tribo que me fez esta pergunta: “Por que vindes vós outros, mairs e perós (franceses e portugueses), buscar lenha de tão longe para vos aquecer? Não tendes madeira em vossa terra?”\n\nO viajante francês Jean de Léry (1534-1611) reproduz um diálogo travado, em 1557, com um ancião tupinambá, o qual demonstra uma diferença entre a sociedade europeia e a indígena no sentido:",
      "options": [
        "Do destino dado ao produto do trabalho nos seus sistemas culturais.",
        "Da preocupação com a preservação dos recursos ambientais.",
        "Do interesse de ambas em uma exploração comercial mais lucrativa do pau-brasil.",
        "Da curiosidade, reverência e abertura cultural recíprocas.",
        "Da preocupação com o armazenamento de madeira para os períodos de inverno."
      ],
      "correctIndex": 0,
      "selectedOption": null,
      "answered": false,
      "materia": "Sociologia"
    },
    {
      "question": "(Enem PPL 2011) As relações sociais, produzidas a partir da expansão do mercado capitalista ― e o sistema de fábrica é seu “estágio superior” ―, tornaram possível o desenvolvimento de uma determinada tecnologia, isto é, aquela que supõe a priori a expropriação dos saberes daqueles que participam do processo de trabalho. Nesse sentido, foi no sistema de fábrica que uma dada tecnologia pôde se impor, não apenas como instrumento para incrementar a produtividade do trabalho, mas, muito principalmente, como instrumento para controlar, disciplinar e hierarquizar esse processo de trabalho. Mais do que trocar ferramentas pela utilização de máquinas, o capitalismo, por meio do “sistema de fábrica”, expropriou o trabalhador do seu “saber fazer”, provocando, assim,",
      "options": [
        "A divisão e a hierarquização do processo laboral, que ocasionaram o distanciamento do trabalhador do seu produto final.",
        "O movimento dos trabalhadores das áreas urbanas em direção às rurais, devido à escassez de postos de trabalho nas fábricas.",
        "A associação da figura do trabalhador à do assalariado, fato que favorecia a valorização do seu trabalho e a inserção no processo fabril.",
        "A organização de grupos familiares em galpões para elaboração e execução de manufaturas que seriam comercializadas.",
        "A desestruturação de atividades lucrativas praticadas pelos artesãos ingleses desde a Baixa Idade Média."
      ],
      "correctIndex": 0,
      "selectedOption": null,
      "answered": false,
      "materia": "Sociologia"
    },
    {
      "question": "(Enem PPL 2011) Parece-me bastante significativo que a questão muito discutida sobre se o homem deve ser “ajustado” à máquina ou se a máquina deve ser ajustada à natureza do homem nunca tenha sido levantada a respeito dos meros instrumentos e ferramentas. E a razão disto é que todas as ferramentas da manufatura permanecem a serviço da mão, ao passo que as máquinas realmente exigem que o trabalhador as sirva, ajuste o ritmo natural do seu corpo ao movimento mecânico delas. Com base no texto, as principais consequências da substituição da ferramenta manual pela máquina são:",
      "options": [
        "O adestramento do corpo e a perda da autonomia do trabalhador.",
        "A reformulação dos modos de produção e o engajamento político do trabalhador.",
        "O aperfeiçoamento da produção manufatureira criativa e a rejeição do trabalho repetitivo.",
        "O abandono da produção manufatureira e o aperfeiçoamento da máquina.",
        "A flexibilização do controle ideológico e a manutenção da liberdade do trabalhador."
      ],
      "correctIndex": 0,
      "selectedOption": null,
      "answered": false,
      "materia": "Sociologia"
    },
    {
      "question": "(Enem 2010) A poluição e outras ofensas ambientais ainda não tinha messe nome, mas já eram largamente notadas no século XIX, nas grandes cidades inglesas e continentais. E a própria chegada ao campo das estradas de ferro suscitou protestos. A reação antimaquinista, protagonizada pelos diversos luddismos, antecipa a batalha atual dos ambientalistas. Esse era, então, o combate social contra os miasmas urbanos. O crescente desenvolvimento tecno-produtivo impõe modificações nas paisagens e nos objetos culturais vivenciados pelas sociedades. De acordo com o texto, pode-se dizer que tais movimentos sociais emergiram e se expressaram por meio:",
      "options": [
        "Das ideologias conservacionistas, com milhares de adeptos no meio urbano.",
        "Das políticas governamentais de preservação dos objetos naturais e culturais.",
        "Das teorias sobre a necessidade de harmonização entre técnica e natureza.",
        "Dos boicotes aos produtos das empresas exploradoras e poluentes.",
        "Da contestação à degradação do trabalho, das tradições e da natureza."
      ],
      "correctIndex": 4,
      "selectedOption": null,
      "answered": false,
      "materia": "Sociologia"
    },
    {
      "question": "(Enem 2010) Homens da Inglaterra, por que arar para os senhores que vos mantem na miséria?\nPor que tecer com esforços e cuidado as ricas roupas que vossos tiranos vestem?\nPor que alimentar, vestir e poupar do berço até o túmulo esses parasitas ingratos que exploram vosso suor — ah, que bebem vosso sangue?\nA análise do trecho permite identificar que o poeta romântico Shelley (1792-1822) registrou uma contradição nas condições socioeconômicas da nascente classe trabalhadora inglesa durante a Revolução Industrial. Tal contradição esta identificada:",
      "options": [
        "Na pobreza dos empregados, que estava dissociada da riqueza dos patrões.",
        "No salário dos operários, que era proporcional aos seus esforços nas indústrias.",
        "Na burguesia, que tinha seus negócios financiados pelo proletariado.",
        "No trabalho, que era considerado uma garantia de liberdade.",
        "Na riqueza, que não era usufruída por aqueles que a produziam."
      ],
      "correctIndex": 4,
      "selectedOption": null,
      "answered": false,
      "materia": "Sociologia"
    },
    {
      "question": "(Enem 2010) Um banco inglês decidiu cobrar de seus clientes cinco libras toda vez que recorressem aos funcionários de suas agências. E o motivo disso é que, na verdade, não querem clientes em suas agências; o que querem é reduzir o número de agências, fazendo com que os clientes usem as maquinas automáticas em todo tipo de transações. Em suma, eles querem se livrar de seus funcionários.\nO exemplo mencionado permite identificar um aspecto da adoção de novas tecnologias na economia capitalista contemporânea.\nUm argumento utilizado pelas empresas e uma consequência social de tal aspecto estão em:",
      "options": [
        "Qualidade total e estabilidade no trabalho.",
        "Pleno emprego e enfraquecimento dos sindicatos.",
        "Diminuição dos custos e insegurança no emprego.",
        "Responsabilidade social e redução do desemprego.",
        "Maximização dos lucros e aparecimento de empregos."
      ],
      "correctIndex": 2,
      "selectedOption": null,
      "answered": false,
      "materia": "Sociologia"
    },
    {
      "question": "(Enem PPL 2009) Entre 2004 e 2008, pelo menos 8 mil brasileiros foram libertados de fazendas onde trabalhavam como se fossem escravos. O governo criou uma lista em que ficaram expostos os nomes dos fazendeiros flagrados pela fiscalização. No Norte, Nordeste e Centro-Oeste, regiões que mais sofrem com a fraqueza do poder público, o bloqueio dos canais de financiamento agrícola para tais fazendeiros tem sido a principal arma de combate a esse problema, mas os governos ainda sofrem com a falta de informações, provocada pelas distâncias e pelo poder intimidador dos proprietários. Organizações não governamentais e grupos como a Pastoral da Terra têm agido corajosamente, acionando as autoridades públicas e ministrando aulas sobre direitos sociais e trabalhistas.\nNos lugares mencionados no texto, o papel dos grupos de defesa dos direitos humanos tem sido fundamental, porque eles:",
      "options": [
        "Negociam com os fazendeiros o reajuste dos honorários e a redução da carga horária de trabalho.",
        "Defendem os direitos dos consumidores junto aos armazéns e mercados das fazendas e carvoarias.",
        "Substituem as autoridades policiais e jurídicas na resolução dos conflitos entre patrões e empregados.",
        "Encaminham denúncias ao Ministério Público e promovem ações de conscientização dos trabalhadores.",
        "Fortalecem a administração pública ao ministrarem aulas aos seus servidores."
      ],
      "correctIndex": 3,
      "selectedOption": null,
      "answered": false,
      "materia": "Sociologia"
    },
    {
      "question": "(Enem 2020) A propriedade compreende, em seu conteúdo e alcance, além do tradicional direito de uso, gozo e disposição por parte de seu titular, a obrigatoriedade do atendimento de sua função social, cuja definição é inseparável do requisito obrigatório do uso racional da propriedade e dos recursos ambientais que lhe são integrantes. O proprietário, como membro integrante da comunidade, se sujeita a obrigações crescentes que, ultrapassando os limites do direito de vizinhança, no âmbito do direito privado, abrangem o campo dos direitos da coletividade, visando o bem-estar geral, no âmbito do direito público.\nOs movimentos em prol da reforma agrária, que atuam com base no conceito de direito à propriedade apresentado no texto, propõem-se a",
      "options": [
        "Reverter o processo de privatização fundiária.",
        "Ressaltar a inviabilidade da produção latifundiária.",
        "Defender a desapropriação dos espaços improdutivos.",
        "Impedir a produção exportadora nas terras agricultáveis.",
        "Coibir o funcionamento de empresas agroindustriais no campo."
      ],
      "correctIndex": 2,
      "selectedOption": null,
      "answered": false,
      "materia": "Sociologia"
    },
    {
      "question": "(Enem 2013) O sociólogo espanhol Manuel Castells sustenta que a comunicação de valores e a mobilização em torno do sentido são fundamentais. Os movimentos culturais (entendidos como movimentos que têm como objetivo defender ou propor modos próprios de vida e sentido) constroem-se em torno de sistemas de comunicação – essencialmente a internet e os meios de comunicação – porque esta é a principal via que esses movimentos encontram para chegar àquelas pessoas que podem eventualmente partilhar os seus valores, e a partir daqui atuar na consciência da sociedade no seu conjunto”.\nEm 2011, após uma forte mobilização popular via redes sociais, houve a queda do governo de Hosni Mubarak no Egito. Esse evento ratifica o argumento de que",
      "options": [
        "A internet atribui verdadeiros valores culturais aos seus usuários.",
        "A consciência das sociedades foi estabelecida com o advento da internet.",
        "A revolução tecnológica tem como principal objetivo a deposição de governantes antidemocráticos.",
        "Os recursos tecnológicos estão a serviço dos opressores e do fortalecimento de suas práticas políticas.",
        "Os sistemas de comunicação são mecanismos importantes, de adesão e compartilhamento de valores sociais."
      ],
      "correctIndex": 4,
      "selectedOption": null,
      "answered": false,
      "materia": "Sociologia"
    },


    /* espanhol */

    {
      "question": "(Enem 2019) Adelfos\n\nYo soy como las gentes que a mi tierra vinieron — soy de la raza mora, vieja amiga del sol —, que todo lo ganaron y todo lo perdieron. Tengo el alma de nardo del árabe español.\n\nNessa estrofe, o poeta e dramaturgo espanhol Manuel Machado reflete acerca",
      "options": [
        "De sua formação identitária plural.", "Da condição nômade de seus antepassados.","Da perda sofrida com o processo de migração.","Da dívida do povo espanhol para com o povo árabe.","De sua identificação com os elementos da natureza."
      ],
      "correctIndex": 0,
      "selectedOption": null,
      "answered": false,
      "materia": "Espanhol"
    },
    {
      "question": "(Enem 2015) Caña\n\nEl negro\n\nJunto al cañaveral.\n\nEl yanqui sobre el cañaveral.\n\nLa tierra\n\nBajo el cañaveral.\n\n¡Sangre\n\nQue se nos va!\n\nNesse poema de Nicolás Guillén, no qual o poeta reflete sobre o plantio da cana-de-açúcar na América Latina, as preposições junto, sobre e bajo são usadas para indicar metaforicamente:",
      "options": [
        "Desordens na organização da lavoura de cana-de-açúcar.",
        "Relações diplomáticas entre os países produtores de cana-de-açúcar.",
        "Localidades da América Latina nas quais a cana-de-açúcar é cultivada.",
        "Relações sociais dos indivíduos que vivem do plantio da cana-de-açúcar.",
        "Funções particulares de cada profissional na lavoura da cana-de-açúcar."
      ],
      "correctIndex": 3,
      "selectedOption": null,
      "answered": false,
      "materia": "Espanhol"
    },
    {
      "question": "(Enem 2016) Inestabilidad estable\n\nLos que llevan toda la vida esforzándose por conseguir un pensamiento estable, con suficiente solidez como para evitar que la incertidumbre se apodere de sus habilidades, todas esas lecciones sobre cómo asegurarse el porvenir, aquellos que nos aconsejaban que nos dejáramos de bagatelas poéticas y encontráramos un trabajo fixo y etcétera, abuelos, padres, maestros, suegros, bancos y seguradoras, nos estaban dando gato por liebre.\n\nY el mundo, este mundo que nos han creado, que al tocarlo en la pantalla creemos estar transformando a medida de nuestro deseo, nos está modelando según coeficiente de rentabilidad, nos está licuando para integrarnos a su metabolismo reflejo.\n\nO título do texto antecipa a opinião do autor pelo uso de dois termos contraditórios que expressam o sentido de",
      "options": [
        "Competitividade e busca do lucro, que caracterizam a sociedade contemporânea.",
        "Busca de estabilidade financeira e emocional, que marca o mundo atual.",
        "Negação dos valores defendidos pelas gerações anteriores em relação ao trabalho.",
        "Necessidade de realização pessoal e profissional no sistema vigente.",
        "Permanência da inconstância em uma sociedade marcada por contínuas mudanças."
      ],
      "correctIndex": 4,
      "selectedOption": null,
      "answered": false,
      "materia": "Espanhol"
    },
    {
      "question": "(Enem 2017) El carpintero\n\nOrlando Goicoechea reconoce las maderas por el olor, de qué árboles vienen, qué edad tienen, y oliéndolas sabe si fueron cortadas a tiempo o a destiempo y les adivina los posibles contratiempos.\n\nAl cabo de tantos años de trabajo, Orlando se ha dado el lujo de comprarse un video, y ve una película tras otra.\n\nNo sabía que eras loco por cine le dice el vecino.\n\nY Orlando le explica que no, que a él ni le va ni le viene, pero gracias al video puede detener las películas para estudiar los muebles.\n\nNo conto de Galeano, a expressão ni le va ni le viene encerra uma opinião a respeito de cinema que",
      "options": [
        "Desconstrói a ideia central do conto sobre a importância das atividades de lazer.",
        "Contradiz a percepção que o narrador tem em relação à profissão exercida por Orlando.",
        "Revela o descaso do narrador com relação ao ofício desempenhado por Orlando.",
        "Reforça a impressão do vizinho de que Orlando gostava de filmes.",
        "Evidencia a extrema devoção do carpinteiro ao seu ofício."
      ],
      "correctIndex": 4,
      "selectedOption": null,
      "answered": false,
      "materia": "Espanhol"
    },
    {
      "question": "(Enem 2014) Emigrantes\n\nEn todo emigrante existen dos posibles actitudes vitales: una la de considerar su experiencia como aventura pasajera, vivir mental y emocionalmente en la patria de origen, cultivando su nostalgia, y definir la realidad presente por comparación con el mundo que se ha dejado; la otra es vivir el presente tal como viene dado, proyectarlo en el futuro, cortar raíces y dominar nostalgias, sumergirse en la nueva cultura, aprenderla y asimilarla. El drama personal del emigrante reside en el hecho de que casi nunca es posible esa elección en términos absolutos y, al igual que el mestizo, se siente parte de dos mundos sin integrarse por completo en uno de ellos con exclusión del otro.\n\nO texto apresenta uma reflexão sobre a condição do imigrante, o qual, para o autor, tem de lidar com o dilema da",
      "options": [
        "Constatação de sua existência no entrelugar.",
        "Instabilidade da vida em outro país.",
        "Ausência de referências do passado.",
        "Apropriação dos valores do outro.",
        "Ruptura com o país de origem."
      ],
      "correctIndex": 0,
      "selectedOption": null,
      "answered": false,
      "materia": "Espanhol"
    },
    {
      "question": "(Enem 2014) En un año de campaña paraguaya, he visto muchas cosas tristes…\n\nHe visto la tierra, con su fertilidad incoercible y salvaje, sofocar al hombre, que arroja una semilla y obtiene cien plantas diferentes y no sabe cuál es la suya. He visto los viejos caminos que abrió la tiranía devorados por la vegetación, desleídos por las innundaciones, borrados por el abandono.\n\nRafael Barret nasceu na Espanha e, ainda jovem, foi viver no Paraguai.\n\nO fragmento do texto Lo que hai visto revela um pouco da percepção do escritor sobre a realidade paraguaia, marcada, em essência, pelo(a)",
      "options": [
        "Desalento frente às adversidades naturais.",
        "Amplo conhecimento da flora paraguaia.",
        "Impossibilidade de cultivo da terra.",
        "Necessidade de se construírem novos caminhos.",
        "Despreparo do agricultor no trato com a terra."
      ],
      "correctIndex": 0,
      "selectedOption": null,
      "answered": false,
      "materia": "Espanhol"
    },
    {
      "question": "(Enem 2010) Los animales\n\nEn la Unión Europea desde el 1º de octubre de 2004 el uso de un pasaporte es obligatorio para los animales que viajan con su dueño en cualquier compañía.\n\nAVISO ESPECIAL: en España los animales deben haber sido vacunados contra la rabia antes de su dueño solicitar la documentación. Consultar a un veterinario.\n\nDe acordo com as informações sobre aeroportos e estações ferroviárias na Europa, uma pessoa que more na Espanha e queira viajar para a Alemanha com o seu cachorro deve:",
      "options": [
        "Consultar as autoridades para verificar as possibilidades de viagem.",
        "Ter um certificado especial tirado em outubro de 2004.",
        "Tirar o passaporte do animal e logo vaciná-lo.",
        "Vacinar o animal contra todas as doenças.",
        "Vacinar o animal e depois solicitar o passaporte dele."
      ],
      "correctIndex": 4,
      "selectedOption": null,
      "answered": false,
      "materia": "Espanhol"
    },
    {
      "question": "(Enem 2010) No último parágrafo do fragmento sobre o bilinguismo no Paraguai, o autor afirma que a língua guaraní, nas escolas, deve ser tratada como língua de comunicação e não de imposição. Qual dos argumentos abaixo foi usado pelo autor para defender essa ideia?",
      "options": [
        "O guarani continua sendo usado pelos paraguaios, mesmo sem a escola e apesar dela.",
        "O ensino médio no Paraguai, sem o guarani, desmereceria todo o trabalho realizado e as esperanças acumuladas.",
        "A língua guarani encontrou uma funcionalidade real que assegura sua reprodução e continuidade, mas só isso não basta.",
        "A introdução do guarani nas escolas potencializou a difusão da língua, mas é necessário que haja uma postura ética em seu ensino.",
        "O bilinguismo na maneira de ensinar o guarani tem causado estragos contra a língua, a cultura e a lealdade dos paraguaios ao guarani."
      ],
      "correctIndex": 3,
      "selectedOption": null,
      "answered": false,
      "materia": "Espanhol"
    },
    {
      "question": "(Enem 2010) Em alguns países bilíngues, o uso de uma língua pode se sobrepor à outra, gerando uma mobilização social em prol da valorização da menos proeminente. De acordo com o texto, no caso do Paraguai, esse processo se deu pelo (a):",
      "options": [
        "Falta de continuidade do ensino guarani nos programas escolares.",
        "Preconceito existente contra o guarani principalmente nas escolas.",
        "Esperança acumulada na reforma educativa da educação média.",
        "Inclusão e permanência do ensino do guarani nas escolas.",
        "Continuísmo do ensino do castelhano nos centros urbanos."
      ],
      "correctIndex": 3,
      "selectedOption": null,
      "answered": false,
      "materia": "Espanhol"
    },
    {
      "question": "(Enem 2014) Aunque me cuesta mucho trabajo y me hace sudar la gota gorda, y, como todo escritor, siento a veces la amenaza de la parálisis, de la sequía de la imaginación, nada me ha hecho gozar en la vida tanto como pasarme los meses y los años construyendo una historia, desde su incierto despuntar, esa imagen que la memoria almacenó de alguna experiencia vivida, que se volvió un desasosiego, un entusiasmo, un fantaseo que germinó luego en un proyecto y en la decisión de intentar convertir esa niebla agitada de fantasmas en una historia. “Escribir es una manera de vivir”, dijo Flaubert.\n\nO trecho apresentado trata do fazer literário, a partir da perspectiva de Vargas Llosa.\n\nCom base no fragmento “me hace sudar la gota gorda”, infere-se que o artifício da escritura, para o escritor:",
      "options": [
        "Ativa a memória e a fantasia.",
        "Baseia-se na imaginação inspiradora.",
        "Fundamenta-se nas experiências de vida.",
        "Requer entusiasmo e motivação.",
        "Demanda expressiva dedicação."
      ],
      "correctIndex": 4,
      "selectedOption": null,
      "answered": false,
      "materia": "Espanhol"
    },
    {
      "question": "(Enem 2016) Al soñar que un cántaro\n\nEn la cabeza acarreas,\n\nSerá éxito y triunfo lo que tú veas.\n\nBañarse en un río\n\nDonde el agua escalda,\n\nEs augurio de enemigos\n\nY de cuchillo en la espalda.\n\nBañarse en un río de agua puerca,\n\nEs perder a alguien cerca.\n\nO poema retoma elementos da cultura popular mexicana que refletem um dos aspectos que a constitui, caracterizado pela",
      "options": [
        "Percepção dos perigos de banhar-se em rios de águas poluídas.",
        "Crença na relevância dos sonhos como premonições ou conselhos.",
        "Necessidade de resgate da tradição de carregar água em cântaros.",
        "Exaltação da importância da preservação da água.",
        "Cautela no trato com inimigos e pessoas traiçoeiras."
      ],
      "correctIndex": 1,
      "selectedOption": null,
      "answered": false,
      "materia": "Espanhol"
    },
    {
      "question": "Na introdução do romance, o narrador resgata lembranças de Plácida Linero relacionadas a seu filho Santiago Nasar. Nessa introdução, o uso da expressão augurio aciago remete ao(à)",
      "options": [
        "Elação mística que se estabelece entre Plácida e seu filho Santiago.",
        "Destino trágico de Santiago, que Plácida foi incapaz de prever nos sonhos.",
        "Descompasso entre a felicidade de Santiago nos sonhos e seu azar na realidade.",
        "Crença de Plácida na importância da interpretação dos sonhos para mudar o futuro.",
        "Presença recorrente de elementos sombrios que se revelam nos sonhos de Santiago."
      ],
      "correctIndex": 1,
      "selectedOption": null,
      "answered": false,
      "materia": "Espanhol"
    },
    {
      "question": "(Enem 2018) El día en que lo iban a matar, Santiago Nasar se levantó a las 5:30 de la mañana para esperar el buque en que llegaba el obispo. Había soñado que atravesaba un bosque de higuerones donde caía una llovizna tierna, y por un instante fue feliz en el sueño, pero al despertar se sintió por completo salpicado de cagada de pájaros. “Siempre soñaba con árboles”, me dijo Plácida Linero, su madre, evocando 27 años después los pormenores de aquel lunes ingrato. “La semana anterior había soñado que iba solo en un avión de papel de estaño que volaba sin tropezar por entre los almendros”, me dijo. Tenía una reputación muy bien ganada de intérprete certera de los sueños ajenos, siempre que se los contaran en ayunas, pero no había advertido ningún augurio aciago en esos dos sueños de su hijo, ni en los otros sueños con árboles que él le había contado en las mañanas que precedieron a su muerte.\n\nNa introdução do romance, o narrador resgata lembranças de Plácida Linero relacionadas a seu filho Santiago Nasar. Nessa introdução, o uso da expressão augurio aciago remete ao(à)",
      "options": [
        "Elação mística que se estabelece entre Plácida e seu filho Santiago.",
        "Destino trágico de Santiago, que Plácida foi incapaz de prever nos sonhos.",
        "Descompasso entre a felicidade de Santiago nos sonhos e seu azar na realidade.",
        "Crença de Plácida na importância da interpretação dos sonhos para mudar o futuro.",
        "Presença recorrente de elementos sombrios que se revelam nos sonhos de Santiago."
      ],
      "correctIndex": 1,
      "selectedOption": null,
      "answered": false,
      "materia": "Espanhol"
    },
    {
      "question": "(ENEM 2022) En los subúbios de La Habana, Ilaman al amigo mi tierra o mi sangre. En Caracas, el amigo es mi pana o mi llave: pana, por panaderia, la fuente del buen pan para las hambres del alma; y llave por... — Llave, por llave — me dice Mario Benedetti. Y me cuenta que cuando vivia en Buenos Aires, en los tiempos del terror, él llevaba cinco llaves ajenas en su llavero: cinco llaves, de cinco casas, de cinco amigos: las llaves que lo salvaron.\n\nNesse texto, o autor demonstra como as diferentes expressões existentes em espanhol para se referir a 'amigo' variam em função",
      "options": [
        "das peculiaridades dos subúrbios hispano-americanos.",
        "da força da conexão espiritual entre os amigos.",
        "do papel da amizade em diferentes contextos.",
        "do hábito de reunir amigos em torno da mesa.",
        "dos graus de intimidade entre os amigos."
      ],
      "correctIndex": 2,
      "selectedOption": null,
      "answered": false,
      "materia": "Espanhol"
    },
    {
      "question": "(ENEM 2022)Pequeño hermano\n\nEs, no cabe duda, el instrumento más presente y más poderoso de todos los que entraron en nuestras vidas. Ni la televisión ni el ordenador, no hablemos ya del obsoleto fax o de las agendas o los libros eletrónicos, ha tenido tal influencia, tal predicamentosobre nosotros. El móvil somos nosotros mismos. Todo desactivado e inerte, inocuo, ya les digo. Y de repente, tras un viaje y tres o cuatro imprudentes fotos, salta un aviso en la pantalla.Con sonido, además, pese a que tengo también todas las alertas desactivadas. Y mi monstruo doméstico me dice: tienes un recuerdo nuevo. Lo repetiré: tienes un recuerdo nuevo. ¿ Y tú qué sabes? ¿ Y a ti, máquina demoníaca, qué te importa? ¿ Cómo te atreves a decime qué son o no son mis recurdos? ¿ Qué es esta introsión, este descaro? El pequeño hertmano lo sabe casi todo. Sólo hay una esperanza: que la obsolescencia programada mate antes al pequeño hermano y que nosotros sigamos vivos, con los recuerdos que nos dé la gana.\n\nNo texto, o autor faz uma crítica ao(a)",
      "options": [
        "conhecimento das pessoas sobre as tecnologias.",
        "uso do celular alheio por pessoas não autorizadas.",
        "funcionamento de recursos tecnológicos obsoletos.",
        "ingerência do celular sobre as escolhas dos usuários.",
        "falta de informação sobre a configuração de alertas no celular."
      ],
      "correctIndex": 3,
      "selectedOption": null,
      "answered": false,
      "materia": "Espanhol"
    },
    {
      "question": "(ENEM 2021) 'En el suelo, apoyado en el mostrador, se acurrucaba, inmóvil como una cosa, un hombre muy viejo. Los muchos años lo habían reducido y pulido como las aguas a una piedra o las generaciones de los hombres a una sentencia. Era oscuro, chico y reseco, y estaba como fuera del tiempo, en una eternidad.' \n\nNo âmbito literário, são mobilizados diferentes recursos que visam à expressividade. No texto, a analogia estabelecida pela expressão “como las aguas a una piedra” tem a função de",
      "options": [
        "enfatizar a ação do tempo sobre a personagem.",
        "descrever a objetificação do ambiente.",
        "expor a anacronia da personagem.",
        "caracterizar o espaço do conto.",
        "narrar a perenidade da velhice."
      ],
      "correctIndex": 0,
      "selectedOption": null,
      "answered": false,
      "materia": "Espanhol"
    },
    {
      "question": "(ENEM 2021 PPL) 'Lo único cierto es que llegué a México en 1965 y me planté en casa de León Felipe y en casa de Pedro Garfias y les dije aquí estoy para lo que gusten mandar. Y les debí de caer simpática, porque antipática no soy, aunque a veces soy pesada, pero antipática nunca. Y lo primero que hice fue coger una escoba y ponerme a barrer el suelo de sus casas y luego a limpiar las ventanas y cada vez que podía les pedía dinero y les hacía compra. Y ellos me decían con ese tono español tan peculiar, esa musiquilla distinta que no los abandonó nunca, como si encircularan las zetas y las ces y como si dejaran a las eses más huérfanas y libidinosas que nunca, Auxilio, me decían, deja ya de trasegar por el piso, Auxilio, deja esos papeles tranquilos, mujer, que el polvo siempre se ha avenido con la literatura.' \n\nNo fragmento do romance, a uruguaia Auxilio narra a experiência que viveu no México ao trabalhar voluntariamente para dois escritores espanhóis. Com base na relação com os escritores, ela reflete sobre a(s)",
      "options": [
        "variação linguística do espanhol.",
        "sujeira dos livros de literatura.",
        "distintas maneiras de acolher do mexicano.",
        "orientações sobre a limpeza das casas dos espanhóis.",
        "dificuldades de comunicação entre patrão e empregada."
      ],
      "correctIndex": 0,
      "selectedOption": null,
      "answered": false,
      "materia": "Espanhol"
    },
    {
      "question": "(ENEM 2021 Digital) En el suelo, apoyado en el mostrador, se acurrucaba, inmóvil como una cosa, un hombre muy viejo. Los muchos años lo habían reducido y pulido como las aguas a una piedra o las generaciones de los hombres a una sentencia. Era oscuro, chico y reseco, y estaba como fuera del tiempo, en una eternidad.\n\nNo âmbito literário, são mobilizados diferentes recursos que visam à expressividade. No texto, a analogia estabelecida pela expressão 'como las aguas a una piedra' tem a função de",
      "options": [
        "enfatizar a ação do tempo sobre a personagem.",
        "descrever a objetificação do ambiente.",
        "expor a anacronia da personagem.",
        "caracterizar o espaço do conto.",
        "narrar a perenidade da velhice."
      ],
      "correctIndex": 0,
      "selectedOption": null,
      "answered": false,
      "materia": "Espanhol"
    },
    {
      "question": "(ENEM 2021)  Lo único cierto es que llegué a México en 1965 y me planté en casa de León Felipe y en casa de Pedro Garfias y les dije aqui estoy para lo que gusten mandar. Y les debí de caer simpática, porque antipática no soy, aunque a veces soy pesada, pero antipática nunca. Y lo primero que hice fue coger una escoba y ponerme a barrer el suelo de sus casas y luego a limpiar las ventanas y cada vez que podia les pedia dinero y les hacía compra. Y ellos me decían con ese tono espanol tan peculiar, esa musiquilla distinta que no los abandono nunca, como si encircularan las zetas y las ces y como si dejaran a las eses más huérfanas y libidinosas que nunca, Auxilio, me decían, deja ya de trasegar por el piso, Auxilio, deja esos papeies tranquilos, mujer, que el polvo siempre se ha avenido con la literatura.\n\nNo fragmento do romance, a uruguaia Auxilio narra a experiência que viveu no México ao trabalhar voluntariamente para dois escritores espanhóis. Com base na relação com os escritores, ela reflete sobre a(s)",
      "options": [
        "variação linguística do espanhol.",
        "sujeira dos livros de literatura.",
        "distintas maneiras de acolher do mexicano.",
        "orientações sobre a limpeza das casas dos espanhóis.",
        "dificuldades de comunicação entre patrão e empregada."
      ],
      "correctIndex": 0,
      "selectedOption": null,
      "answered": false,
      "materia": "Espanhol"
    },
    {
      "question": "(ENEM 2021) Pablo Pueblo\n\nRegresa un hombre en silencio De su trabajo cansado Su paso no lleva prisa Su sombra nunca Io alcanza\n\nLo espera el barrio de siempre Con el farol en la esquina Con la basura allá en frente Y el ruido de la cantina\n\nPablo Pueblo llega hasta el zaguán oscuro Y vuelve a ver las paredes Con las viejas papeletas Que prometían futuros en lides politiqueras Y en su cara se dibuja la decepción de la esperaRubén Blades é um compositor panamenho de canções socialmente engajadas.\n\nO título 'Pablo Pueblo', associado ao conteúdo da letra da canção, revela uma crítica social ao",
      "options": [
        "contrapor a individualidade de um sujeito a uma estrutura social marcada pela decepção na atuação política.",
        "demonstrar que o problema sofrido pelo indivíduo atinge toda a comunidade.",
        "relativizar a importância que se dá ao sofrimento individual em uma estrutura social baseada na exploração.",
        "descrever a vida de um sujeito que nunca resolve suas inquietações e, por isso, mantém-se silencioso.",
        "usar um apelido jocoso para designar a atuação de um indivíduo em seu próprio bairro."
      ],
      "correctIndex": 0,
      "selectedOption": null,
      "answered": false,
      "materia": "Espanhol"
    },
    {
      "question": "(ENEM 2019 PPL) Dicen que hablamos muy alto. Algunos, incluso, piensan que no hablamos sino que gritamos. La corresponsal mexicana Patricia Alvarado admite que, a veces, pedimos perdón, pero es “para arrebatarle la palabra al otro y seguir hablando”. Nos reprochan que escuchamos poco. O nada. “Cuando dos españoles se enfrentan están más pendientes de las palabras que van a utilizar en la réplica que en reflexionar sobre los argumentos que les están exponiendo”, opina el alemán Paul Ingendaay, del Frankfurter Allgemeine. “Ninguna autocrítica le sirve al español para cambiar”. \n\nDe acordo com o texto, ao participarem de um diálogo, os espanhóis habitualmente",
      "options": [
        "se enfurecem com os ouvintes e exageram no gestual.",
        "se apoderam do turno de fala e opinam com obstinação.",
        "se ofendem com a audiência e censuram os argumentos contrários.",
        "se desculpam com o grupo e reconhecem o tom de voz inadequado.",
        "se interessam por entender as considerações e preferem diálogos cordiais."
      ],
      "correctIndex": 1,
      "selectedOption": null,
      "answered": false,
      "materia": "Espanhol"
    },
    {
      "question": "(ENEM 2019 PPL) Aunque es más conocida como cuna de la papa, la sociedad inca también fue la civilización del maíz, cultivo conocido en el Perú desde, por lo menos, 1 200 años a.C. Los antiguos agricultores peruanos lograron sofisticación en la selección y creación de nuevas variedades adaptables a los diversos espacios geográficos y climáticos. Al respecto, el cronista Bernabé Cobo cuenta que en el antiguo Perú se hallaba maíz, llamado choclo, de todos los colores: blanco, amarillo morado, negro colorado y mezclado. Hoy en día, en ese país se cultivan más de 55 variedades de la popular mazorca, más que en ningún otro lugar del mundo. En los Comentarios Reales de los Incas, Garcilaso de la Vega nos ilustra sobre los hábitos alimenticios incaicos relatando que uno de los pilares de la alimentación era el maíz y que lo comían tostado o cocinado en agua. En ocasiones solemnes molían los granos para hacer un pan llamado humita. Al maíz tostado se le denominaba como aún se le llama hoy: cancha, antecesora de las palomitas. \n\nO texto destaca a importância do milho na história do Peru. Informa que os antigos agricultores peruanos",
      "options": [
        "desenvolveram cinquenta e cinco variedades da planta.",
        "introduziram o milho em substituição à cultura da batata.",
        "expandiram o cultivo do milho a outras partes do mundo.",
        "produziram espécies de milho adaptáveis a diversos solos.",
        "transformaram o preparo da pipoca em um evento solene."
      ],
      "correctIndex": 3,
      "selectedOption": null,
      "answered": false,
      "materia": "Espanhol"
    },
    {
      "question": "(ENEM 2018 PPL) ¡Ojalá que a Rosaura la boca se le hiciera chicharrón! Y que nunca hubiera dejado escapar esas repugnantes, malolientes, incoherentes, pestilentes, indecentes y repelentes palabras. En fin, no sabía por qué tenía que pensar en esas cosas tan desagradables en estos momentos que deberían ser para ella los más felices de su vida, ni sabía por qué estaba tan molesta. Y ojalá que ella viviera lo suficiente como para impedir que su hermana llevara a cabo tan nefastas intenciones. Nadie se explicaba este comportamiento, algunos creían que era porque le había afectado profundamente la idea de no volver a tener más hijos. Por lo que fuera, pero tal parecía que la ira dominaba los pensamientos y las acciones de todos en la casa. Tita estaba literalmente “como agua para chocolate”. \n\nLaura Esquivel, em sua obra, trata, entre outros temas, dos sentimentos e da natureza humanos. Com base nesse trecho do romance, a expressão como agua para chocolate faz referência",
      "options": [
        "à forte queimadura na boca de Rosaura.",
        "às rudes palavras proferidas pela irmã de Tita.",
        "ao comportamento inexplicável da irmã de Rosaura.",
        "à felicidade da protagonista por ser um dia especial.",
        "ao estado de fúria de Tita desencadeado pela fala de Rosaura."
      ],
      "correctIndex": 4,
      "selectedOption": null,
      "answered": false,
      "materia": "Espanhol"
    },
    {
      "question": "(ENEM 2018 PPL) Con una chacra de Portezuelo como escenario, algunos dirigentes frentistas se reunieron para evaluar el estado de la coalición de gobierno y discutir estrategias para las elecciones del año próximo. Ministros de Estado, legisladores y sindicalistas departieron allí sobre alineamientos electorales dentro del Frente Amplio. Los acompañó en la ocasión el rector de la Universidad de la República, Rodrigo Arocena, un funcionario que por su investidura debería mostrar menos la hilacha y cuidarse de aparecer vinculado a confabulaciones y maniobras de política partidaria. \n\nNo texto do jornal uruguaio, o autor utiliza a expressão idiomática mostrar menos la hilacha para sugerir que o reitor da universidade deve",
      "options": [
        "ser menos ingênuo.",
        "evitar se perder em ilações.",
        "agir de modo menos prepotente.",
        "ter mais zelo com os arranjos políticos.",
        "privar-se de expor suas tendências ideológicas."
      ],
      "correctIndex": 4,
      "selectedOption": null,
      "answered": false,
      "materia": "Espanhol"
    },
    {
      "question": "(ENEM 2018 PPL) Pasear por el centro de Barcelona (España) de noche implica, a ciencia cierta, tropezarse con, por ejemplo, jóvenes bebiendo en portales y plazas, con alguno de ellos aliviando la vejiga en las esquinas... La orden para la policía local ha sido la de multiplicar la ofensiva contra la falta de civismo, combatiéndose también, por lo tanto, las molestias callejeras que perturban el sueño. Y, aunque no hay milagros, las cifras ya constatan el esfuerzo de este año por poner un freno. Con respecto a las molestias (ruidos, peleas, música a altas horas en la vía pública), las multas se han multiplicado por cuatro. Las multas por consumir alcohol en la calle superan ya las 5 000 este verano. \n\nPara combater a falta de civismo, a polícia da cidade de Barcelona tem",
      "options": [
        "aumentado a aplicação de multas.",
        "encarcerado os jovens baderneiros.",
        "isolado o centro da cidade.",
        "controlado a distribuição de álcool.",
        "proibido a música em alto volume."
      ],
      "correctIndex": 0,
      "selectedOption": null,
      "answered": false,
      "materia": "Espanhol"
    },
    {
      "question": "(ENEM 2018) Mayo 15 Que manana no sea otro nombre de hoy. En el ano 2011, miles de jóvenes, despojados de suscasas y de sus empleos, ocuparon las plazas y las callesde varias ciudades de Espana. Y la indignación se difundió. La buena salud resultómás contagiosa que las pestes, y las voces de losindignados atravesaron las fronteras dibujadas en losmapas. Así resonaron en el mundo: Nos dijeron “ja la puta calle!”, y aquí estamos. Apaga la tele y enciende la calle. La llaman crisis, pero es estafa. No falta dinero: sobran ladrones. Los mercados gobiernan. Yo no los voté. Ellos toman decisiones por nosotros, sin nosotros. Se alquila esclavo econômico. Estoy buscando mis derechos. ¿Alguien los ha visto? Si no nos dejan sonar, no los dejaremos dormir.\n\n Ao elencar algumas frases proferidas durante protestos na Espanha, o enunciador transcreve, de forma direta, as reivindicações dos manifestantes para",
      "options": [
        "provocá-los de forma velada.",
        "dar voz ao movimento popular.",
        "fomentar o engajamento do leitor.",
        "favorecer o diálogo entre governo e sociedade.",
        "instaurar dúvidas sobre a legitimidade da causa."
      ],
      "correctIndex": 1,
      "selectedOption": null,
      "answered": false,
      "materia": "Espanhol"
    },
    {
      "question": "(ENEM 2010 PPL) El Camino de la lengua nos lleva hasta el siglo X, época en la que aparecen las Glosas Emilianenses en el monasterio de Suso en San Millán (La Rioja). Las Glosas Emilianenses están consideradas como el testimonio escrito más antiguo del castellano. Paso a paso y pueblo a pueblo, el viajero llegará al siglo XV para asistir al nacimiento de la primera Gramática de la Lengua Castellana, la de Nebrija. Más tarde, escritores como Miguel de Cervantes, Calderón de la Barca, Miguel de Unamuno, Santa Teresa de Jesús o el contemporáneo Miguel Delibes irán apareciendo a lo largo del itinerario.Pero la literatura no es el único atractivo de este viaje que acaba de comenzar. Nuestra ruta está llena de palacios, conventos, teatros y restaurantes. La riqueza gastronômica de esta región es algo que el viajero debe tener muy en cuenta.\n\nO “Camino de la lengua”, um percurso para turistas na Espanha, conduz o viajante por um roteiro que, além da temática original sobre a língua e a literatura espanholas, envolve também os aspectos",
      "options": [
        "turísticos e místicos.",
        "culturais e educacionais.",
        "históricos e de enriquecimento.",
        "literários e de conflito religioso.",
        "arquitetônicos e gastronômicos."
      ],
      "correctIndex": 2,
      "selectedOption": null,
      "answered": false,
      "materia": "Espanhol"
    },
    {
      "question": "(ENEM 2012 PPL) Si hay una palabra que llama a la unanimidad en el mundo de la política contemporánea, fuera de la palabra “democracia”, es la palabra “integración”. Obviamente detrás de esta palabra vienen interpretaciones muy diversas, cuando no totalmente contradictorias. La Alternativa Bolivariana de las Américas (ALBA), por ejemplo, es un proceso de integración, al centro del cual se encuentra una perspectiva de solidaridad de los países latinoamericanos, y de resistencia anti-hegemónica de sus pueblos, pero igualmente llaman proceso de integración al Tratado de Libre Comercio de América del Norte (TLCAN) que involucra a EEUU, Canadá y México, un TLC que representa una verdadera anexión económica de México por parte de los Estados Unidos, mediante el comercio, que ha llevado a la quiebra y a la miseria a millones de campesinos, ha profundizado la brecha social y acelera la destrucción del medio ambiente.\n\nConforme o texto, a palavra “integración” representa um chamado à união no mundo contemporâneo, embora receba interpretações bastante diversas. A crítica suscitada no texto em relação a um dos sentidos assumidos por essa palavra reside nas consequências que derivam",
      "options": [
        "da condição de miséria de inúmeras pessoas do campo.",
        "da destruição do meio ambiente em ritmo acelerado.",
        "da solidariedade crescente entre os países da América Latina.",
        "do aprofundamento da crise econômica e das diferenças sociais.",
        "do enlace comercial dos países da América do Norte."
      ],
      "correctIndex": 4,
      "selectedOption": null,
      "answered": false,
      "materia": "Espanhol"
    },
    {
      "question": "(ENEM 2012 PPL) La inexistencia de un imperio colonial español contemporáneo en África subsahariana durante los siglos XIX y XX es la causa de la ausencia actual de la lengua española en ese espacio como seña lingüística, con la excepción del Estado ecuatoguineano. En consecuencia, la lengua española es, en ese subcontinente, un idioma muy poco conocido y promovido. Por otro lado, la importante presencia colonial portuguesa en África tuvo como consecuencia el nacimiento de cinco Estados oficialmente lusófonos. Convendrá, en esos países del África subsahariana, la promoción del español a partir de la afinidad con el portugués, lengua consolidada ya en ese espacio.\n\nNo artigo, após um esboço sobre a presença do espanhol na África subsaariana, propõe-se",
      "options": [
        "projetar o espanhol no território africano lusófono.",
        "reforçar o ensino do espanhol na Guiné Equatorial.",
        "substituir o português pelo espanhol em cinco Estados.",
        "amparar a promoção da fusão entre línguas próximas.",
        "desenvolver o conhecimento sobre o português da África."
      ],
      "correctIndex": 3,
      "selectedOption": null,
      "answered": false,
      "materia": "Espanhol"
    },
    {
      "question": "(ENEM 2012 PPL) El nombre de Sefarad, como es denominada España en lengua hebrea, despierta en gentes de Estambul o de Nueva York, de Sofía o de Caracas, el vago recuerdo de una casa abandonada precipitadamente bajo la noche. Por eso muchas de estas gentes, descendientes de los judíos españoles expulsados en 1492, conservan las viejas llaves de los hogares de sus antepasados en España. Se ha escrito que jamás una nación ha tenido unos hijos tan fieles como ellos, que después de quinientos años de exilio siguen llamándose “sefarditas” (españoles) y mantienen celosamente el idioma “sefardita” y las costumbres de sus orígenes. En la cocina y en los lances de amor, en las fiestas y en las ceremonias religiosas, los sefarditas viven todavía la melancolía de ser españoles.\n\nOs sefarditas são descendentes dos judeus expulsos da Espanha em 1492. O autor do texto, ao vincular a melancolia à identidade dos sefarditas, destaca a",
      "options": [
        "conservação de um modo de vida próprio da nação da qual eles foram desmembrados.",
        "fidelidade à língua hebraica que era falada pelos seus antepassados na Península Ibérica.",
        "lealdade por eles demonstrada às autoridades que os baniram dos territórios castelhanos.",
        "manutenção feita pelos judeus das casas que possuíam na Espanha, no final do século XV.",
        "observação das tradições impostas aos judeus nas cidades orientais para onde migraram."
      ],
      "correctIndex": 0,
      "selectedOption": null,
      "answered": false,
      "materia": "Espanhol"
    },

/* portugues */

    {
      "question": "(Enem 2015) Posso mandar por e-mail?\n\nAtualmente, é comum “disparar” currículos na internet com a expectativa de alcançar o maior número possível de selecionadores. Essa, no entanto, é uma ideia equivocada: é preciso saber quem vai receber seu currículo e se a vaga é realmente indicada para seu perfil, sob o risco de estar “queimando o filme” com um futuro empregador. Ao enviar o currículo por e-mail, tente saber quem vai recebê-lo e faça um texto sucinto de apresentação, com a sugestão a seguir:\n\nAssunto: Currículo para a vaga de gerente de marketing.\nMensagem: Boa tarde. Meu nome é José da Silva e gostaria de me candidatar à vaga de gerente de marketing. Meu currículo segue anexo.\n\nO texto integra um guia de modelos e técnicas de elaboração de textos e cumpre a função social de:",
      "options": [
        "Divulgar um padrão oficial de redação e envio de currículos.",
        "Indicar um modelo de currículo para pleitear uma vaga de emprego.",
        "Instruir o leitor sobre como ser eficiente no envio de currículo por e-mail.",
        "Responder a uma pergunta de um assinante da revista sobre o envio de currículo por e-mail.",
        "Orientar o leitor sobre como alcançar o maior número possível de selecionadores de currículos."
      ],
      "correctIndex": 2,
      "selectedOption": null,
      "answered": false,
      "materia": "Português"
    },
    {
      "question": "(Enem PPL 2015) Anfíbio com formato de cobra é descoberto no Rio Madeira (RO)\nAnimal raro foi encontrado por biólogos em canteiro de obras de usina. Exemplares estão no Museu Emilio Goeldi, no Pará\n\nO trabalho de um grupo de biólogos no canteiro de obras da Usina Hidrelétrica Santo Antônio, no Rio Madeira, em Porto Velho, resultou na descoberta de um anfíbio de formato parecido com uma cobra. Atretochoana eiselti é o nome científico do animal raro descoberto em Rondônia. Até então, só havia registro do anfíbio no Museu de História Natural de Viena e na Universidade de Brasília. Nenhum deles tem a descrição exata de localidade, apenas “América do Sul”. A descoberta ocorreu em dezembro do ano passado, mas apenas agora foi divulgada.\n\nA notícia é um gênero textual em que predomina a função referencial da linguagem. No texto, essa predominância evidencia-se pelo(a):",
      "options": [
        "Recorrência de verbos no presente para convencer o leitor.",
        "Uso da impessoalidade para assegurar a objetividade da informação.",
        "Questionamento do código linguístico na construção da notícia.",
        "Utilização de expressões úteis que mantêm aberto o canal de comunicação com o leitor.",
        "Emprego dos sinais de pontuação para expressar as emoções do autor."
      ],
      "correctIndex": 1,
      "selectedOption": null,
      "answered": false,
      "materia": "Português"
    },
    {
      "question": "(Enem 2015) Em junho de 1913, embarquei para a Europa a fim de me tratar num sanatório suíço. Escolhi o de Clavadel, perto de Davos-Platz, porque a respeito dele me falara João Luso, que ali passara um inverno com a senhora. Mais tarde vim a saber que antes de existir no lugar um sanatório, lá estivera por algum tempo Antõnio Nobre. “Ao cair das folhas”, um de seus mais belos sonetos, talvez o meu predileto, está datado de “Clavadel, outubro, 1895”. Fiquei na Suíça até outubro de 1914.\n\nNo relato de memórias do autor, entre os recursos usados para organizar a sequência dos eventos narrados, destaca-se a:",
      "options": [
        "Construção de frases curtas a fim de conferir dinamicidade ao texto.",
        "Presença de advérbios de lugar para indicar a progressão dos fatos.",
        "Alternância de tempos do pretérito para ordenar os acontecimentos.",
        "Inclusão de enunciados com comentários e avaliações pessoais.",
        "Alusão a pessoas marcantes na trajetória de vida do escritor."
      ],
      "correctIndex": 2,
      "selectedOption": null,
      "answered": false,
      "materia": "Português"
    },
    {
      "question": "(Enem PPL 2015) O rap constitui-se em uma expressão artística por meio da qual os MCs relatam poeticamente a condição social em que vivem e retratam suas experiências cotidianas.\n\nO “relato poético” é uma característica fundamental desse gênero musical, em que o:",
      "options": [
        "MC canta de forma melodiosa as letras, que retratam a complexa realidade em que se encontra.",
        "Rap se limita a usar sons eletrônicos nas músicas, que seriam responsáveis por retratar a realidade da periferia.",
        "Rap se caracteriza pela proximidade das notas na melodia, em que a letra é mais recitada do que cantada, como em uma poesia.",
        "MC canta enquanto outros músicos o acompanham com instrumentos, tais como o contrabaixo elétrico e o teclado.",
        "MC canta poemas amplamente conhecidos, fundamentando sua atuação na memorização de suas letras."
      ],
      "correctIndex": 2,
      "selectedOption": null,
      "answered": false,
      "materia": "Português"
    },
    {
      "question": "(Enem 2015) L.J.C.\n\n— 5 tiros?\n\n— É.\n\n— Brincando de pegador?\n\n— É. O PM pensou que...\n\n— Hoje?\n\n— Cedinho.\n\nOs sinais de pontuação são elementos com importantes funções para a progressão temática. Nesse miniconto, as reticências foram utilizadas para indicar:",
      "options": [
        "Uma fala hesitante.",
        "Uma informação implícita.",
        "Uma situação incoerente.",
        "A eliminação de uma ideia.",
        "A interrupção de uma ação."
      ],
      "correctIndex": 1,
      "selectedOption": null,
      "answered": false,
      "materia": "Português"
    },
    {
      "question": "(Enem PPL 2015) Centro das atenções em um planeta cada vez mais interconectado, a Floresta Amazônica expõe inúmeros dilemas. Um dos mais candentes diz respeito à madeira e sua exploração econômica, uma saga que envolve os muitos desafios para a conservação dos recursos naturais às gerações futuras.\n\nCom o olhar jornalístico, crítico e ao mesmo tempo didático, adentramos a Amazônia em busca de histórias e sutilezas que os dados nem sempre revelam. Lapidamos estatísticas e estudos científicos para construir uma síntese útil a quem direciona esforços para conservar a floresta, seja no setor público, seja no setor privado, seja na sociedade civil.\n\nGuiada como uma reportagem, rica em informações ilustradas, a obra Madeira de ponta a ponta revela a diversidade de fraudes na cadeia de produção, transporte e comercialização da madeira, bem como as iniciativas de boas práticas que se disseminam e trazem esperança rumo a um modelo de convivência entre desenvolvimento e manutenção da floresta.\n\nA fim de alcançar seus objetivos comunicativos, os autores escreveram esse texto para:",
      "options": [
        "Apresentar informações e comentários sobre o livro.",
        "Noticiar as descobertas científicas oriundas da pesquisa.",
        "Defender as práticas sustentáveis de manejo da madeira.",
        "Ensinar formas de combate à exploração ilegal de madeira.",
        "Demonstrar a importância de parcerias para a realização da pesquisa."
      ],
      "correctIndex": 0,
      "selectedOption": null,
      "answered": false,
      "materia": "Português"
    },
    {
      "question": "(Enem 2016) L.J.C.\n\n— 5 tiros?\n\n— É.\n\n— Brincando de pegador?\n\n— É. O PM pensou que...\n\n— Hoje?\n\n— Cedinho.\n\nOs sinais de pontuação são elementos com importantes funções para a progressão temática. Nesse miniconto, as reticências foram utilizadas para indicar:",
      "options": [
        "Uma fala hesitante.",
        "Uma informação implícita.",
        "Uma situação incoerente.",
        "A eliminação de uma ideia.",
        "A interrupção de uma ação."
      ],
      "correctIndex": 1,
      "selectedOption": null,
      "answered": false,
      "materia": "Português"
    },
    {
      "question": "(Enem 2016) Centro das atenções em um planeta cada vez mais interconectado, a Floresta Amazônica expõe inúmeros dilemas. Um dos mais candentes diz respeito à madeira e sua exploração econômica, uma saga que envolve os muitos desafios para a conservação dos recursos naturais às gerações futuras.\n\nCom o olhar jornalístico, crítico e ao mesmo tempo didático, adentramos a Amazônia em busca de histórias e sutilezas que os dados nem sempre revelam. Lapidamos estatísticas e estudos científicos para construir uma síntese útil a quem direciona esforços para conservar a floresta, seja no setor público, seja no setor privado, seja na sociedade civil.\n\nGuiada como uma reportagem, rica em informações ilustradas, a obra Madeira de ponta a ponta revela a diversidade de fraudes na cadeia de produção, transporte e comercialização da madeira, bem como as iniciativas de boas práticas que se disseminam e trazem esperança rumo a um modelo de convivência entre desenvolvimento e manutenção da floresta.\n\nA fim de alcançar seus objetivos comunicativos, os autores escreveram esse texto para:",
      "options": [
        "Apresentar informações e comentários sobre o livro.",
        "Noticiar as descobertas científicas oriundas da pesquisa.",
        "Defender as práticas sustentáveis de manejo da madeira.",
        "Ensinar formas de combate à exploração ilegal de madeira.",
        "Demonstrar a importância de parcerias para a realização da pesquisa."
      ],
      "correctIndex": 0,
      "selectedOption": null,
      "answered": false,
      "materia": "Português"
    },
    {
      "question": "(Enem PPL 2015) O rap constitui-se em uma expressão artística por meio da qual os MCs relatam poeticamente a condição social em que vivem e retratam suas experiências cotidianas.\n\nO “relato poético” é uma característica fundamental desse gênero musical, em que o:",
      "options": [
        "MC canta de forma melodiosa as letras, que retratam a complexa realidade em que se encontra.",
        "Rap se limita a usar sons eletrônicos nas músicas, que seriam responsáveis por retratar a realidade da periferia.",
        "Rap se caracteriza pela proximidade das notas na melodia, em que a letra é mais recitada do que cantada, como em uma poesia.",
        "MC canta enquanto outros músicos o acompanham com instrumentos, tais como o contrabaixo elétrico e o teclado.",
        "MC canta poemas amplamente conhecidos, fundamentando sua atuação na memorização de suas letras."
      ],
      "correctIndex": 2,
      "selectedOption": null,
      "answered": false,
      "materia": "Português"
    },
    {
      "question": "(Enem Digital 2020) Na sociologia e na literatura, o brasileiro foi por vezes tratado como cordial e hospitaleiro, mas não é isso o que acontece nas redes sociais: a democracia racial apregoada por Gilberto Freyre passa ao largo do que acontece diariamente nas comunidades virtuais do país. Levantamento inédito realizado pelo projeto Comunica que Muda [...] mostra em números a intolerância do internauta tupiniquim. Entre abril e junho, um algoritmo vasculhou plataformas [...] atrás de mensagens e textos sobre temas sensíveis, como racismo, posicionamento político e homofobia. Foram identificadas 393 284 menções, sendo 84% delas com abordagem negativa, de exposição do preconceito e da discriminação.\n\nAo abordar a postura do internauta brasileiro mapeada por meio de uma pesquisa em plataformas virtuais, o texto",
      "options": [
        "Minimiza o alcance da comunicação digital.",
        "Refuta ideias preconcebidas sobre o brasileiro.",
        "Relativiza responsabilidades sobre a noção de respeito.",
        "Exemplifica conceitos contidos na literatura e na sociologia.",
        "Expõe a ineficácia dos estudos para alterar tal comportamento."
      ],
      "correctIndex": 1,
      "selectedOption": null,
      "answered": false,
      "materia": "Português"
    },
    {
      "question": "(Enem Digital 2020) Enquanto isso, nos bastidores do universo\n\nVocê planeja passar um longo tempo em outro país, trabalhando e estudando, mas o universo está preparando a chegada de um amor daqueles de tirar o chão, um amor que fará você jogar fora seu atlas e criar raízes no quintal como se fosse uma figueira.\n\nVocê treina para a maratona mais desafiadora de todas, mas não chegará com as duas pernas intactas na hora da largada, e a primeira perplexidade será esta: a experiência da frustração.\n\nO universo nunca entrega o que promete. Aliás, ele nunca prometeu nada, você é que escuta vozes.\n\nNo dia em que você pensa que não tem nada a dizer para o analista, faz a revelação mais bombástica dos seus dois anos de terapia. O resultado de um exame de rotina coloca sua rotina de cabeça para baixo. Você não imaginava que iriam tantos amigos à sua festa, e tampouco imaginou que justo sua grande paixão não iria. Quando achou que estava bela, não arrasou corações. Quando saiu sem maquiagem e com uma camiseta puída, chamou a atenção. E assim seguem os dias à prova de planejamento e contrariando nossas vontades, pois, por mais que tenhamos ensaiado nossa fala e estejamos preparados para a melhor cena, nos bastidores do universo alguém troca nosso papel de última hora, tornando surpreendente a nossa vida.\n\nEntre as estratégias argumentativas utilizadas para sustentar a tese apresentada nesse fragmento, destaca-se a recorrência de",
      "options": [
        "Estruturas sintáticas semelhantes, para reforçar a velocidade das mudanças da vida.",
        "Marcas de interlocução, para aproximar o leitor das experiências vividas pela autora.",
        "Formas verbais no presente, para exprimir reais possibilidades de concretização das ações.",
        "Construções de oposição, para enfatizar que as expectativas são afetadas pelo inesperado.",
        "Sequências descritivas, para promover a identificação do leitor com as situações apresentadas."
      ],
      "correctIndex": 3,
      "selectedOption": null,
      "answered": false,
      "materia": "Português"
    },
    {
      "question": "(Enem Digital 2020) PROPAGANDA — O exame dos textos e mensagens de Propaganda revela que ela apresenta posições parciais, que refletem o pensamento de uma minoria, como se exprimissem, em vez disso, a convicção de uma população; trata-se, no fundo, de convencer o ouvinte ou o leitor de que, em termos de opinião, está fora do caminho certo, e de induzi-lo a aderir às teses que lhes são apresentadas, por um mecanismo bem conhecido da psicologia social, o do conformismo induzido por pressões do grupo sobre o indivíduo isolado.\n\nDe acordo com o texto, as estratégias argumentativas e o uso da linguagem na produção da propaganda favorecem a",
      "options": [
        "Reflexão da sociedade sobre os produtos anunciados.",
        "Difusão do pensamento e das preferências das grandes massas.",
        "Imposição das ideias e posições de grupos específicos.",
        "Decisão consciente do consumidor a respeito de sua compra.",
        "Identificação dos interesses do responsável pelo produto divulgado."
      ],
      "correctIndex": 2,
      "selectedOption": null,
      "answered": false,
      "materia": "Português"
    },
    {
      "question": "(Enem Digital 2020) A obra de Túlio Piva poderia ser objeto de estudo nos bancos escolares, ao lado de Noel, Ataulfo e Lupicínio. Se o criador optou por permanecer em sua querência Santiago, e depois Porto Alegre, a obra alçou voos mais altos, com passagens na Rússia, Estados Unidos e Venezuela. Tem que ter mulata, seu samba maior, é coisa de craque. Um retrato feito de ritmo e poesia, uma ode ao gênero que amou desde sempre. E o paradoxo: misto de gaúcho e italiano, nascido na fronteira com a Argentina, falando de samba, morro e mulata, com categoria. E que categoria! Uma batida de violão que fez história. O tango transmudado em samba.\n\nO texto é um trecho da crítica musical sobre a obra de Túlio Piva. Para enfatizar a qualidade do artista, usou-se como recurso argumentativo o(a)",
      "options": [
        "Contraste entre o local de nascimento e a escolha pelo gênero samba.",
        "Exemplo de temáticas gaúchas abordadas nas letras de sambas.",
        "Alusão a gêneros musicais brasileiros e argentinos.",
        "Comparação entre sambistas de diferentes regiões.",
        "Aproximação entre a cultura brasileira e a argentina."
      ],
      "correctIndex": 0,
      "selectedOption": null,
      "answered": false,
      "materia": "Português"
    },
    {
      "question": "(Enem Digital 2020) O último longa de Carlão acompanha a operária Silmara, que vive com o pai, um ex-presidiário, numa casa da periferia paulistana. Ciente de sua beleza, o que lhe dá certa soberba, a jovem acredita que terá um destino diferente do de suas colegas. Cruza o caminho de dois cantores por quem é apaixonada. E constata, na prática, que o romantismo dos contos de fada tem perna curta.\n\nReconhece-se, nesse trecho, uma posição crítica aos ideais de amor e felicidade encontrados nos contos de fada. Essa crítica é traduzida",
      "options": [
        "Pela descrição da dura realidade da vida das operárias.",
        "Pelas decepções semelhantes às encontradas nos contos de fada.",
        "Pela ilusão de que a beleza garantiria melhor sorte na vida e no amor.",
        "Pelas fantasias existentes apenas na imaginação de pessoas apaixonadas.",
        "Pelos sentimentos intensos dos apaixonados enquanto vivem o romantismo."
      ],
      "correctIndex": 2,
      "selectedOption": null,
      "answered": false,
      "materia": "Português"
    },
    {
      "question": "(Enem Digital 2020) Descubra e aproveite um momento todo seu. Quando você quebra o delicado chocolate, o irresistível recheio cremoso começa a derreter na sua boca, acariciando todos os seus sentidos. Criado por nossa empresa. Paixão e amor por chocolate desde 1845.\n\nO texto publicitário tem a intenção de persuadir o público-alvo a consumir determinado produto ou serviço. No anúncio, essa intenção assume a forma de um convite, estratégia argumentativa linguisticamente marcada pelo uso de",
      "options": [
        "Conjunção (quando).",
        "Adjetivo (irresistível).",
        "Verbo no imperativo (descubra).",
        "Palavra do campo afetivo (paixão).",
        "Expressão sensorial (acariciando)."
      ],
      "correctIndex": 2,
      "selectedOption": null,
      "answered": false,
      "materia": "Português"
    },
    {
      "question": "(Enem Digital 2020) Censura moralista\n\nHá tempos que a leitura está em pauta. E, diz-se, em crise. Comenta-se esta crise, por exemplo, apontando a precariedade das práticas de leitura, lamentando a falta de familiaridade dos jovens com livros, reclamando da falta de bibliotecas em tantos municípios, do preço dos livros em livrarias, num nunca acabar de problemas e de carências. Mas, de um tempo para cá, pesquisas acadêmicas vêm dizendo que talvez não seja exatamente assim, que brasileiros leem, sim, só que leem livros que as pesquisas tradicionais não levam em conta. E, também de um tempo para cá, políticas educacionais têm tomado a peito investir em livros e em leitura.\n\nOs falantes, nos textos que produzem, sejam orais ou escritos, posicionam-se frente a assuntos que geram consenso ou despertam polêmica. No texto, a autora",
      "options": [
        "Ressalta a importância de os professores incentivarem os jovens às práticas de leitura.",
        "Critica pesquisas tradicionais que atribuem a falta de leitura à precariedade de bibliotecas.",
        "Rebate a ideia de que as políticas educacionais são eficazes no combate à crise de leitura.",
        "Questiona a existência de uma crise de leitura com base nos dados de pesquisas acadêmicas.",
        "Atribui a crise da leitura à falta de incentivos e ao desinteresse dos jovens por livros de qualidade."
      ],
      "correctIndex": 3,
      "selectedOption": null,
      "answered": false,
      "materia": "Português"
    },
    {
      "question": "(Enem Digital 2020) Nós, brasileiros, estamos acostumados a ver juras de amor, feitas diante de Deus, serem quebradas por traição, interesses financeiros e sexuais. Casais se separam como inimigos, quando poderiam ser bons amigos, sem traumas. Bastante interessante a reportagem sobre separação. Mas acho que os advogados consultados, por sua competência, estão acostumados a tratar de grandes separações. Será que a maioria dos leitores da revista tem obras de arte que precisam ser fotografadas antes da separação? Não seria mais útil dar conselhos mais básicos? Não seria interessante mostrar que a separação amigável não interfere no modo de partilha dos bens? Que, seja qual for o tipo de separação, ela não vai prejudicar o direito à pensão dos filhos? Que acordo amigável deve ser assinado com atenção, pois é bastante complicado mudar suas cláusulas? Acho que essas são dicas que podem interessar ao leitor médio.\n\nO texto foi publicado em uma revista de grande circulação na seção de carta do leitor. Nele, um dos leitores manifesta-se acerca de uma reportagem publicada na edição anterior. Ao fazer sua argumentação, o autor do texto",
      "options": [
        "Faz uma síntese do que foi abordado na reportagem.",
        "Discute problemas conjugais que conduzem à separação.",
        "Aborda a importância dos advogados em processos de separação.",
        "Oferece dicas para orientar as pessoas em processos de separação.",
        "Rebate o enfoque dado ao tema pela reportagem, lançando novas ideias."
      ],
      "correctIndex": 4,
      "selectedOption": null,
      "answered": false,
      "materia": "Português"
    },
    {
      "question": "(Enem Digital 2020) O senso comum é que só os seres humanos são capazes de rir. Isso não é verdade?\n\nNão. O riso básico — o da brincadeira, da diversão, da expressão física do riso, do movimento da face e da vocalização — nós compartilhamos com diversos animais. Em ratos, já foram observadas vocalizações ultrassônicas — que nós não somos capazes de perceber — e que eles emitem quando estão brincando de “rolar no chão”. Acontecendo de o cientista provocar um dano em um local específico no cérebro, o rato deixa de fazer essa vocalização e a brincadeira vira briga séria. Sem o riso, o outro pensa que está sendo atacado. O que nos diferencia dos animais é que não temos apenas esse mecanismo básico. Temos um outro mais evoluído. Os animais têm o senso de brincadeira, como nós, mas não têm senso de humor. O córtex, a parte superficial do cérebro deles, não é tão evoluído como o nosso. Temos mecanismos corticais que nos permitem, por exemplo, interpretar uma piada.\n\nA coesão textual é responsável por estabelecer relações entre as partes do texto. Analisando o trecho “Acontecendo de o cientista provocar um dano em um local específico no cérebro”, verifica-se que ele estabelece com a oração seguinte uma relação de",
      "options": [
        "Finalidade, porque os danos causados ao cérebro têm por finalidade provocar a falta de vocalização dos ratos.",
        "Oposição, visto que o dano causado em um local específico no cérebro é contrário à vocalização dos ratos.",
        "Condição, pois é preciso que se tenha lesão específica no cérebro para que não haja vocalização dos ratos.",
        "Consequência, uma vez que o motivo de não haver mais vocalização dos ratos é o dano causado no cérebro.",
        "Proporção, já que à medida que se lesiona o cérebro não é mais possível que haja vocalização dos ratos."
      ],
      "correctIndex": 2,
      "selectedOption": null,
      "answered": false,
      "materia": "Português"
    },
    {
      "question": "(Enem Digital 2020) Miss Universo: \"As pessoas racistas devem procurar ajuda\"\n\nSÃO PAULO - Leila Lopes, de 25 anos, não é a primeira negra a receber a faixa de Miss Universo. A primazia coube a Janelle \"Penny\" Commissiong, de Trinidad e Tobago, vencedora do concurso em 1977. Depois dela vieram Chelsi Smith, dos Estados Unidos, em 1995; Wendy Fitzwilliam, também de Trindad e Tobago, em 1998, e Mpule Kwelagobe, de Botswana, em 1999. Em 1986, a gaúcha Deise Nunes, que foi a primeira negra a se eleger Miss Brasil, ficou em sexto lugar na classificação geral. Ainda assim a estupidez humana faz com que, vez ou outra, surjam manifestações preconceituosas como a de um site brasileiro que, às vésperas da competição, e se valendo do anonimato de quem o criou, emitiu opiniões do tipo \"Como alguém consegue achar uma preta bonita?\" Após receber o título, a mulher mais linda do mundo - que tem o português como língua materna e também fala fluentemente o inglês - disse o que pensa de atitudes como essa e também sobre como sua conquista pode ajudar os necessitados de Angola e de outros países.\n\nO uso da expressão “ainda assim” presente nesse texto tem como finalidade",
      "options": [
        "Criticar o teor das informações fatuais até ali veiculadas.",
        "Questionar a validade das ideias apresentadas anteriormente.",
        "Comprovar a veracidade das informações expressas anteriormente.",
        "Introduzir argumentos que reforçam o que foi dito anteriormente.",
        "Enfatizar o contrassenso entre o que é dito antes e o que vem em seguida."
      ],
      "correctIndex": 4,
      "selectedOption": null,
      "answered": false,
      "materia": "Português"
    },
    {
      "question": "(Enem 2014) Tarefa\n\nMorder o fruto amargo e não cuspir\n\nMas avisar aos outros quanto é amargo\n\nCumprir o trato injusto e não falhar\n\nMas avisar aos outros quanto é injusto\n\nSofrer o esquema falso e não ceder\n\nMas avisar aos outros quanto é falso\n\nDizer também que são coisas mutáveis...\n\nE quando em muitos a não pulsar\n\n— do amargo e injusto e falso por mudar —\n\nEntão confiar à gente exausta o plano\n\nDe um mundo novo e muito mais humano.\n\nNa organização do poema, os empregos da conjunção “mas” articulam, para além de sua função sintática,",
      "options": [
        "A ligação entre verbos semanticamente semelhantes.",
        "A oposição entre ações aparentemente inconciliáveis.",
        "A introdução do argumento mais forte de uma sequência.",
        "O reforço da causa apresentada no enunciado introdutório.",
        "A intensidade dos problemas sociais presentes no mundo."
      ],
      "correctIndex": 2,
      "selectedOption": null,
      "answered": false,
      "materia": "Português"
    },
    {
      "question": "(Enem 2010) Os filhos de Anna eram bons, uma coisa verdadeira e sumarenta. Cresciam, tomavam banho, exigiam para si, malcriados, instantes cada vez mais completos. A estouros. O calor era forte no apartamento que estavam aos poucos pagando. Mas o vento batendo nas cortinas que ela mesma cortara lembrava-lhe que se quisesse podia parar e enxugar a testa, olhando o calmo horizonte. Como um lavrador. Ela plantara as sementes que tinha na mão, não outras, mas essas apenas.\n\nA autora emprega por duas vezes o conectivo mas no fragmento apresentado. Observando aspectos da organização, estruturação e funcionalidade dos elementos que articulam o texto, o conectivo mas",
      "options": [
        "Expressa o mesmo conteúdo nas duas situações em que aparece no texto.",
        "Quebra a fluidez do texto e prejudica a compreensão, se usado no início da frase.",
        "Ocupa posição fixa, sendo inadequado seu uso na abertura da frase.",
        "Contém uma ideia de sequência temporal que direciona a conclusão do leitor.",
        "Assume funções discursivas distintas nos dois contextos de uso."
      ],
      "correctIndex": 4,
      "selectedOption": null,
      "answered": false,
      "materia": "Português"
    },
    {
      "question": "(Enem 2011) Não tem tradução\n\n[...]\n\nLá no morro, se eu fizer uma falseta\n\nA Risoleta desiste logo do francês e do inglês\n\nA gíria que o nosso morro criou\n\nBem cedo a cidade aceitou e usou\n\n[...]\n\nEssa gente hoje em dia que tem mania de exibição\n\nNão entende que o samba não tem tradução no idioma francês\n\nTudo aquilo que o malandro pronuncia\n\nCom voz macia é brasileiro, já passou de português\n\nAmor lá no morro é amor pra chuchu\n\nAs rimas do samba não são I love you\n\nE esse negócio de alô, alô boy e alô Johnny\n\nSó pode ser conversa de telefone\n\nAs canções de Noel Rosa, compositor brasileiro de Vila Isabel, apesar de revelarem uma aguçada preocupação do artista com seu tempo e com as mudanças político-culturais no Brasil, no início dos anos 1920, ainda são modernas. Nesse fragmento do samba Não tem tradução, por meio do recurso da metalinguagem, o poeta propõe",
      "options": [
        "Incorporar novos costumes de origem francesa e americana, juntamente com vocábulos estrangeiros.",
        "Respeitar e preservar o português padrão como forma de fortalecimento do idioma do Brasil.",
        "Valorizar a fala popular brasileira como patrimônio linguístico e forma legítima de identidade nacional.",
        "Mudar os valores sociais vigentes à época, com o advento do novo e quente ritmo da música popular brasileira.",
        "Ironizar a malandragem carioca, aculturada pela invasão de valores étnicos de sociedades mais desenvolvidas."
      ],
      "correctIndex": 2,
      "selectedOption": null,
      "answered": false,
      "materia": "Português"
    },
    {
      "question": "(Enem 2016) TEXTO I\nNesta época do ano, em que comprar compulsivamente é a principal preocupação de boa parte da população, é imprescindível refletirmos sobre a importância da mídia na propagação de determinados comportamentos que induzem ao consumismo exacerbado. No clássico livro O capital, Karl Marx aponta que no capitalismo os bens materiais, ao serem fetichizados, passam a assumir qualidades que vão além da mera materialidade. As coisas são personificadas e as pessoas são coisificadas. Em outros termos, um automóvel de luxo, uma mansão em um bairro nobre ou a ostentação de objetos de determinadas marcas famosas são alguns dos fatores que conferem maior valorização e visibilidade social a um indivíduo.\nTEXTO II\nTodos os dias, em algum nível, o consumo atinge nossa vida, modifica nossas relações, gera e rege sentimentos, engendra fantasias, aciona comportamentos, faz sofrer, faz gozar. Às vezes constrangendo-nos em nossas ações no mundo, humilhando e aprisionando, às vezes ampliando nossa imaginação e nossa capacidade de desejar, consumimos e somos consumidos. Numa época toda codificada como a nossa, o código da alma (o código do ser) virou código do consumidor! Fascínio pelo consumo, fascínio do consumo. Felicidade, luxo, bem-estar, boa forma, lazer, elevação espiritual, saúde, turismo, sexo, família e corpo são hoje reféns da engrenagem do consumo.\nEsses textos propõem uma reflexão crítica sobre o consumismo. Ambos partem do ponto de vista de que esse hábito",
      "options": [
        "Desperta o desejo de ascensão social.",
        "Provoca mudanças nos valores sociais.",
        "Advém de necessidades suscitadas pela publicidade.",
        "Deriva da inerente busca por felicidade pelo ser humano.",
        "Resulta de um apelo do mercado em determinadas datas."
      ],
      "correctIndex": 1,
      "selectedOption": null,
      "answered": false,
      "materia": "Português"
    },
    {
      "question": "(Enem 2010) Fora da ordem\nEm 1588, o engenheiro militar italiano Agostinho Romelli publicou Le Diverse ET Artificiose Machine , no qual descrevia uma máquina de ler livros. Montada para girar verticalmente, como uma roda de hamster, a invenção permitia que o leitor fosse de um texto ao outro sem se levantar de sua cadeira.\nHoje podemos alternar entre documentos com muito mais facilidade – um clique no mouse é suficiente para acessarmos imagens, textos, vídeos e sons instantaneamente. Para isso, usamos o computador, e principalmente a internet – tecnologias que não estavam disponíveis no Renascimento, época em que Romelli viveu.\nO inventor italiano antecipou, no século XVI, um dos princípios definidores do hipertexto: a quebra de linearidade na leitura e a possibilidade de acesso ao texto conforme o interesse do leitor. Além de ser característica essencial da internet, do ponto de vista da produção do texto, a hipertextualidade se manifesta também em textos impressos, como:\nDicionários, pois a forma do texto dá liberdade de acesso à informação.\nDocumentários, pois o autor faz uma seleção dos fatos e das imagens.\nRelatos pessoais, pois o narrador apresenta sua percepção dos fatos.\nEditoriais, pois o editorialista faz uma abordagem detalhada dos fatos.\nRomances românticos, pois os eventos ocorrem em diversos cenários.",
      "options": [
        "Dicionários, pois a forma do texto dá liberdade de acesso à informação.",
        "Documentários, pois o autor faz uma seleção dos fatos e das imagens.",
        "Relatos pessoais, pois o narrador apresenta sua percepção dos fatos.",
        "Editoriais, pois o editorialista faz uma abordagem detalhada dos fatos.",
        "Romances românticos, pois os eventos ocorrem em diversos cenários."
      ],
      "correctIndex": 0,
      "selectedOption": null,
      "answered": false,
      "materia": "Português"
    },
    {
      "question": "(Enem 2009) Diferentemente do texto escrito, que em geral compele os leitores a lerem numa onda linear – da esquerda para a direita e de cima para baixo, na página impressa – hipertextos encorajam os leitores a moverem-se de um bloco de texto a outro, rapidamente e não sequencialmente. Considerando que o hipertexto oferece uma multiplicidade de caminhos a seguir, podendo ainda o leitor incorporar seus caminhos e suas decisões como novos caminhos, inserindo informações novas, o leitor-navegador passa a ter um papel mais ativo e uma oportunidade diferente da de um leitor de texto impresso. Dificilmente dois leitores de hipertextos farão os mesmos caminhos e tomarão as mesmas decisões.\n\nNo que diz respeito à relação entre o hipertexto e o conhecimento por ele produzido, o texto apresentado deixa claro que o hipertexto muda a noção tradicional de autoria, porque:",
      "options": [
        "É o leitor que constrói a versão final do texto.",
        "O autor detém o controle absoluto do que escreve.",
        "Aclara os limites entre o leitor e o autor.",
        "Propicia um evento textual-interativo em que apenas o autor é ativo.",
        "Só o autor conhece o que eletronicamente se dispõe para o leitor."
      ],
      "correctIndex": 0,
      "selectedOption": null,
      "answered": false,
      "materia": "Português"
    },
    {
      "question": "(Enem 2009) Texto I\n\nO professor deve ser um guia seguro, muito senhor de sua língua; se outra for a orientação, vamos cair na “língua brasileira”, refúgio nefasto e confissão nojenta de ignorância do idioma pátrio, recurso vergonhoso de homens de cultura falsa e de falso patriotismo.\n\nComo havemos de querer que respeitem a nossa nacionalidade se somos os primeiros a descuidar daquilo que exprime e representa o idioma pátrio?\n\nTexto II\n\nAlguns leitores poderão achar que a linguagem desta Gramática se afasta do padrão estrito usual neste tipo de livro. Assim, o autor escreve tenho que reformular, e não tenho de reformular; pode-se colocar dois constituintes, e não podem-se colocar dois constituintes; e assim por diante. Isso foi feito de caso pensado, com a preocupação de aproximar a linguagem da gramática do padrão atual brasileiro presente nos textos técnicos e jornalísticos de nossa época.\n\nConfrontando-se as opiniões defendidas nos dois textos, conclui-se que:",
      "options": [
        "Ambos os textos tratam da questão do uso da língua com o objetivo de criticar a linguagem do brasileiro.",
        "Os dois textos defendem a ideia de que o estudo da gramática deve ter o objetivo de ensinar as regras prescritivas da língua.",
        "A questão do português falado no Brasil é abordada nos dois textos, que procuram justificar como é correto e aceitável o uso coloquial do idioma.",
        "O primeiro texto enaltece o padrão estrito da língua, ao passo que o segundo defende que a linguagem jornalística deve criar suas próprias regras gramaticais.",
        "O primeiro texto prega a rigidez gramatical no uso da língua, enquanto o segundo defende uma adequação da língua escrita ao padrão atual brasileiro."
      ],
      "correctIndex": 4,
      "selectedOption": null,
      "answered": false,
      "materia": "Português"
    },
    {
      "question": "(Enem 2005) A DANÇA E A ALMA\n\nA DANÇA? Não é movimento,\n\nSúbito gesto musical.\n\nÉ concentração, num momento,\n\nDa humana graça natural.\n\nNo solo não, no éter pairamos,\n\nNele amaríamos ficar.\n\nA dança – não vento nos ramos:\n\nSeiva, força, perene estar.\n\nUm estar entre céu e chão,\n\nNovo domínio conquistado, onde busque nossa paixão\n\nLibertar-se por todo lado...\n\nOnde a alma possa descrever\n\nSuas mais divinas parábolas\n\nSem fugir à forma do ser,\n\nPor sobre o mistério das fábulas.\n\nA definição de dança, em linguagem de dicionário, que mais se aproxima do que está expresso no poema é:",
      "options": [
        "A mais antiga das artes, servindo como elemento de comunicação e afirmação do homem em todos os momentos de sua existência.",
        "A forma de expressão corporal que ultrapassa os limites físicos, possibilitando ao homem a liberação de seu espírito.",
        "A manifestação do ser humano, formada por uma sequência de gestos, passos e movimentos desconcertados.",
        "O conjunto organizado de movimentos do corpo, com ritmo determinado por instrumentos musicais, ruídos, cantos, emoções etc.",
        "O movimento diretamente ligado ao psiquismo do indivíduo e, por consequência, ao seu desenvolvimento intelectual e à sua cultura."
      ],
      "correctIndex": 1,
      "selectedOption": null,
      "answered": false,
      "materia": "Português"
    },
    {
      "question": "(Enem 2018) Qualquer que tivesse sido o seu trabalho anterior, ele o abandonara, mudara de profissão e passara pesadamente a ensinar no curso primário: era tudo o que sabíamos dele.\n\nO professor era gordo, grande e silencioso, de ombros contraídos. Em vez de nó na garganta, tinha ombros contraídos. Usava paletó curto demais, óculos sem aro, com um fio de ouro encimando o nariz grosso e romano. E eu era atraída por ele. Não amor, mas atraída pelo seu silêncio e pela controlada impaciência que ele tinha em nos ensinar e que, ofendida, eu adivinhara. Passei a me comportar mal na sala. Falava muito alto, mexia com os colegas, interrompia a lição com piadinhas, até que ele dizia, vermelho:\n\n— Cale-se ou expulso a senhora da sala.\n\nFerida, triunfante, eu respondia em desafio: pode me mandar! Ele não mandava, senão estaria me obedecendo. Mas eu o exasperava tanto que se tornara doloroso para mim ser objeto do ódio daquele homem que de certo modo eu amava. Não o amava como a mulher que eu seria um dia, amava-o como uma criança que tenta desastradamente proteger um adulto, com a cólera de quem ainda não foi covarde e vê um homem forte de ombros tão curvos.\n\nEntre os elementos constitutivos dos gêneros está a sua própria estrutura composicional, que pode apresentar um ou mais tipos textuais, considerando-se o objetivo do autor. Nesse fragmento, a sequência textual que caracteriza o gênero conto é a:",
      "options": [
        "Expositiva, em que se apresentam as razões da atitude provocativa da aluna.",
        "Injuntiva, em que se busca demonstrar uma ordem dada pelo professor à aluna.",
        "Descritiva, em que se constrói a imagem do professor com base nos sentidos da narradora.",
        "Argumentativa, em que se defende a opinião da enunciadora sobre o personagem-professor.",
        "Narrativa, em que se contam fatos ocorridos com o professor e a aluna em certo tempo e lugar."
      ],
      "correctIndex": 4,
      "selectedOption": null,
      "answered": false,
      "materia": "Português"
    },
    {
      "question": "(Enem PPL 2017) Um conto de palavras que valessem mais por sua modulação que por seu significado. Um conto abstrato e concreto como uma composição tocada por um grupo instrumental; límpido e obscuro, espiral azul num campo de narcisos defronte a uma torre a descortinar um lago assombrado em que o atirar uma pedra espraia a água em lentos círculos sob os quais nada um peixe turvo que é visto por ninguém e no entanto existe como algas do oceano. Um contorastro de uma lesma também evento do universo qual a luz de um quasar a bilhões de anosluz; um conto em que os vocábulos são como notas indeterminadas numa pauta; que é como bater suave e espaçado de um sino propagando-se nos corredores de um mosteiro [...]. Um conto noturno com a fulguração de um sonho que, quanto mais se quer, mais se perde; é preciso resistir à tentação das proparoxítonas e do sentido, a vida é uma peça pregada cujo maior mistério é o nada.\n\nUtilizando o recurso da metalinguagem, o narrador busca definir o gênero conto pelo procedimento estético que estabelece uma:",
      "options": [
        "Confluência de cores, destacando a importância do espaço.",
        "Composição de sons, valorizando a construção musical do texto.",
        "Percepção de sombras, endossando o caráter obscuro da escrita.",
        "Cadeia de imagens, enfatizando a ideia de sobreposição de sentidos.",
        "Hierarquia de palavras, fortalecendo o valor unívoco dos significados."
      ],
      "correctIndex": 3,
      "selectedOption": null,
      "answered": false,
      "materia": "Português"
    },
    {
      "question": "(Enem 2016) L.J.C.\n\n— 5 tiros?\n\n— É.\n\n— Brincando de pegador?\n\n— É. O PM pensou que...\n\n— Hoje?\n\n— Cedinho.\n\nOs sinais de pontuação são elementos com importantes funções para a progressão temática. Nesse miniconto, as reticências foram utilizadas para indicar:",
      "options": [
        "Uma fala hesitante.",
        "Uma informação implícita.",
        "Uma situação incoerente.",
        "A eliminação de uma ideia.",
        "A interrupção de uma ação."
      ],
      "correctIndex": 1,
      "selectedOption": null,
      "answered": false,
      "materia": "Português"
    },
    {
      "question": "(Enem 2016) Centro das atenções em um planeta cada vez mais interconectado, a Floresta Amazônica expõe inúmeros dilemas. Um dos mais candentes diz respeito à madeira e sua exploração econômica, uma saga que envolve os muitos desafios para a conservação dos recursos naturais às gerações futuras.\n\nCom o olhar jornalístico, crítico e ao mesmo tempo didático, adentramos a Amazônia em busca de histórias e sutilezas que os dados nem sempre revelam. Lapidamos estatísticas e estudos científicos para construir uma síntese útil a quem direciona esforços para conservar a floresta, seja no setor público, seja no setor privado, seja na sociedade civil.\n\nGuiada como uma reportagem, rica em informações ilustradas, a obra Madeira de ponta a ponta revela a diversidade de fraudes na cadeia de produção, transporte e comercialização da madeira, bem como as iniciativas de boas práticas que se disseminam e trazem esperança rumo a um modelo de convivência entre desenvolvimento e manutenção da floresta.\n\nA fim de alcançar seus objetivos comunicativos, os autores escreveram esse texto para:",
      "options": [
        "Apresentar informações e comentários sobre o livro.",
        "Noticiar as descobertas científicas oriundas da pesquisa.",
        "Defender as práticas sustentáveis de manejo da madeira.",
        "Ensinar formas de combate à exploração ilegal de madeira.",
        "Demonstrar a importância de parcerias para a realização da pesquisa."
      ],
      "correctIndex": 0,
      "selectedOption": null,
      "answered": false,
      "materia": "Português"
    },
    {
    "question": "(Enem PPL 2017) No Brasil, os postos de combustíveis comercializavam uma gasolina com cerca de 22% de álcool anidro. Na queima de 1 litro desse combustível são liberados cerca de 2 kg de CO2 na atmosfera. O plantio de árvores pode atenuar os efeitos dessa emissão de CO2. A quantidade de carbono fixada por uma árvore corresponde a aproximadamente 50% de sua biomassa seca, e para cada 12g de carbono fixados, 44g de CO2 são retirados da atmosfera. No Brasil, o plantio de eucalipto (Eucalyptus grandis) é bem difundido, sendo que após 11 anos essa árvore pode ter a massa de 106 KG, dos quais 29 kg são água. Uma única árvore de Eucalyptus grandis, com as características descritas, é capaz de fixar a quantidade de Co2 liberada na queima de um volume dessa gasolina mais próximo de",
    "options": ["19 L.", "39 L", "71 L.", "97 L.", "141 L."],
    "correctIndex": 2,
    "selectedOption": null,
    "answered": false,
    "materia": "Quimica"
  },
  {
    "question": "(Enem 2016) Para cada litro de etanol produzido em uma indústria de cana-de-açúcar são gerados cerca de 18 L de vinhaça que é utilizada na irrigação das plantações de cana-de-açúcar, já que contém teores médios de nutrientes N, P e K iguais a 357 mg/L, 60mg/L e 2 034 mg/L, respectivamente. Uso de vinhaça e impactos nas propriedades do solo e lençol freático.\nNa produção de 27 000 L de etanol, a quantidade total de fósforo, em kg, disponível na vinhaça será mais próxima de",
    "options": ["1.", "29.", "60.", "170.", "1 000."],
    "correctIndex": 1,
    "selectedOption": null,
    "answered": false,
    "materia": "Quimica"
  },
  {
    "question": "(Enem 2014) A capacidade de limpeza e a eficiência de um sabão dependem de sua propriedade de formar micelas estáveis, que arrastam com facilidade as moléculas impregnadas no material a ser limpo. Tais micelas têm em sua estrutura partes capazes de interagir com substâncias polares, como a água, e partes que podem interagir com substâncias apolares, como as gorduras e os óleos.\n A substância capaz de formar as estruturas mencionadas é",
    "options": ["C₁₈H₃₆.", "C₁₇H₃₃ COONa.", "CH₃CH₂COONa.", "CH₃ CH₂ CH₂ COOH.", "CH₃CH₂CH₂CH₂OCH₂CH₂CH₂CH₃."],
    "correctIndex": 1,
    "selectedOption": null,
    "answered": false,
    "materia": "Quimica"
  },
  {
    "question": "(Enem 2012) Em uma planície, ocorreu um acidente ambiental em decorrência do derramamento de grande quantidade de um hidrocarboneto que se apresenta na forma pastosa à temperatura ambiente. Um químico ambiental utilizou uma quantidade apropriada de uma solução de para-dodecil-benzenossulfonato de sódio, um agente tensoativo sintético, para diminuir os impactos desse acidente. Essa intervenção produz resultados positivos para o ambiente porque a",
    "options": [
      "Reduzir a quantidade de resíduos tóxicos nos efluentes da lavagem.",
      "Eliminar a necessidade de tratamento da água consumida.",
      "Elevar a capacidade de clareamento dos jeans.",
      "Aumentar a resistência do jeans a peróxidos.",
      "Associar ação bactericida ao clareamento."
    ],
    "correctIndex": 0,
    "selectedOption": null,
    "answered": false,
    "materia": "Quimica"
  },
  {
    "question": "(Enem 2018) Companhias que fabricam jeans usam cloro para o clareamento, seguido de lavagem. Algumas estão substituindo o cloro por substâncias ambientalmente mais seguras como peróxidos, que podem ser degradados por enzimas chamadas peroxidases. Pensando nisso, pesquisadores inseriram genes codificadores de peroxidases em leveduras cultivadas nas condições de clareamento e lavagem dos jeans e selecionaram as sobreviventes para produção dessas enzimas.\n Nesse caso, o uso dessas leveduras modificadas objetiva",
    "options": [
      "Reduzir a quantidade de resíduos tóxicos nos efluentes da lavagem.",
      "Eliminar a necessidade de tratamento da água consumida.",
      "Elevar a capacidade de clareamento dos jeans.",
      "Aumentar a resistência do jeans a peróxidos.",
      "Associar ação bactericida ao clareamento."
    ],
    "correctIndex": 0,
    "selectedOption": null,
    "answered": false,
    "materia": "Quimica"
  },
  {
    "question": "(Enem PPL 2018) Sobre a diluição do ácido sulfúrico em água, o químico e escritor Primo Levi afirma que, “está escrito em todos os tratados, é preciso operar às avessas, quer dizer, verter o ácido na água e não o contrário, senão aquele líquido oleoso de aspecto tão inócuo está sujeito a iras furibundas: sabem-no até os meninos do ginásio”. O alerta dado por Levi justifica-se porque a",
    "options": [
      "Diluição do ácido libera muito calor.",
      "Mistura de água e ácido é explosiva.",
      "Água provoca a neutralização do ácido.",
      "Mistura final de água e ácido separa-se em fases.",
      "Água inibe a liberação dos vapores provenientes do ácido."
    ],
    "correctIndex": 0,
    "selectedOption": null,
    "answered": false,
    "materia": "Quimica"
  },
  {
    "question": "(Enem PPL 2017) Muitas indústrias e fábricas lançam para o ar, através de suas chaminés, poluentes prejudiciais às plantas e aos animais. Um desses poluentes reage quando em contato com o gás oxigênio e a água da atmosfera, conforme as equações químicas:\n\nEquação 1: 2 SO2 + O2 → 2 SO3\n\nEquação 2: SO3 + H2O → H2SO4\n\nDe acordo com as equações, a alteração ambiental decorrente da presença desse poluente intensifica o(a)",
    "options": ["Formação de chuva ácida.", "Surgimento de ilha de calor.", "Redução da camada de ozônio.", "Ocorrência de inversão térmica.", "Emissão de gases de efeito estufa."],
    "correctIndex": 0,
    "selectedOption": null,
    "answered": false,
    "materia": "Quimica"
  },
  {
    "question": "(Enem PPL 2017) Alguns profissionais burlam a fiscalização quando adicionam quantidades controladas de solução aquosa de hidróxido de sódio a tambores de leite de validade vencida. Assim que o teor de acidez, em termos de ácido lático, encontra-se na faixa permitida pela legislação, o leite adulterado passa a ser comercializado. A reação entre o hidróxido de sódio e o ácido lático pode ser representada pela equação química:\n\nCH3CH(OH)COOH (aq) + NaOH (aq) → CH3CH(OH)COONa (aq) + H2O (l)\n\nA consequência dessa adulteração e o(a)",
    "options": ["Aumento do pH do leite.", "Diluição significativa do leite.", "Precipitação do lactato de sódio.", "Diminuição da concentração de sais.", "Aumento da concentração dos íons H+."],
    "correctIndex": 0,
    "selectedOption": null,
    "answered": false,
    "materia": "Quimica"
  },
  {
    "question": "(Enem 2012) Os tubos de PVC, material organoclorado sintético, são normalmente utilizados como encanamento na construção civil. Ao final da sua vida útil, uma das formas de descarte desses tubos pode ser a incineração. Nesse processo libera-se HCℓ(g), cloreto de hidrogênio, dentre outras substâncias. Assim, é necessário um tratamento para evitar o problema da emissão desse poluente. Entre as alternativas possíveis para o tratamento, é apropriado canalizar e borbulhar os gases provenientes da incineração em",
    "options": ["Água dura.", "Água de cal.", "Água salobra.", "Água destilada.", "Água desmineralizada"],
    "correctIndex": 1,
    "selectedOption": null,
    "answered": false,
    "materia": "Quimica"
  },
  {
    "question": "(Enem 2017) As centrífugas são equipamentos utilizados em laboratórios, clínicas e indústrias. Seu funcionamento faz uso da aceleração centrífuga obtida pela rotação de um recipiente e que serve para a separação de sólidos em suspensão em líquidos ou de líquidos misturados entre si \nNesse aparelho, a separação das substâncias ocorre em função",
    "options": ["Das diferentes densidades.", "Dos diferentes raios de rotação.", "Das diferentes velocidades angulares.", "Das diferentes quantidades de cada substância.", "Da diferente coesão molecular de cada substância."],
    "correctIndex": 0,
    "selectedOption": null,
    "answered": false,
    "materia": "Quimica"
  },
  {
    "question": "(Enem 2016) Em Bangladesh, mais da metade dos poços artesianos cuja água serve à população local está contaminada com arsênio proveniente de minerais naturais e de pesticidas. O arsênio apresenta efeitos tóxicos cumulativos. A ONU desenvolveu um kit para tratamento dessa água a fim de torná-la segura para o consumo humano. O princípio desse kit é a remoção do arsênio por meio de uma reação de precipitação com sais de ferro(III) que origina um sólido volumoso de textura gelatinosa.\n\nCom o uso desse kit, a população local pode remover o elemento tóxico por meio de",
    "options": ["Fervura.", "Filtração.", "Destilação.", "Calcinação.", "Evaporação."],
    "correctIndex": 1,
    "selectedOption": null,
    "answered": false,
    "materia": "Quimica"
  },
  {
    "question": "(Enem 2015) Um grupo de pesquisadores desenvolveu um método simples, barato e eficaz de remoção de petróleo contaminante na água, que utiliza um plástico produzido a partir do líquido da castanha-de-caju (LCC). A composição química do LCC é muito parecida com a do petróleo e suas moléculas, por suas características, interagem formando agregados com o petróleo. Para retirar os agregados da água, os pesquisadores misturam ao LCC nanopartículas magnéticas.\n\nEssa técnica considera dois processos de separação de misturas, sendo eles, respectivamente,",
    "options": ["Flotação de decantação.", "Decomposição e centrifugação.", "Floculação e separação magnética.", "Destilação fracionada e peneiração.", "Dissolução fracionada e magnetização."],
    "correctIndex": 2,
    "selectedOption": null,
    "answered": false,
    "materia": "Quimica"
  },
  {
    "question": "(Enem 2013) Entre as substâncias usadas para o tratamento de água está o sulfato de alumínio que, em meio alcalino, forma partículas em suspensão na água, às quais as impurezas presentes no meio se aderem.\n\nO método de separação comumente usado para retirar o sulfato de alumínio com as impurezas aderidas é a",
    "options": [
      "Flotação.",
      "Levigação.",
      "Ventilação.",
      "Peneiração.",
      "Centrifugação."
    ],
    "correctIndex": 0,
    "selectedOption": null,
    "answered": false,
    "materia": "Quimica"
  },
  {
    "question": "(Enem 2013) O brasileiro consome em média 500 miligramas de cálcio por dia, quando a quantidade recomendada é o dobro. Uma alimentação balanceada é a melhor decisão para evitar problemas no futuro, como a osteoporose, uma doença que atinge os ossos. Ela se caracteriza pela diminuição substancial de massa óssea, tornando os ossos frágeis e mais suscetíveis a fraturas.\n\nConsiderando-se o valor de 6 × 10^23 mol–1 para a constante de Avogadro e a massa molar do cálcio igual a 40 g/mol, qual a quantidade mínima diária de átomos de cálcio a ser ingerida para que uma pessoa supra suas necessidades?",
    "options": [
      "7,5 × 10²¹",
      "1,5 × 10²²",
      "7,5 × 10²³",
      "1,5 × 10²⁵",
      "4,8 × 10²⁵"
    ],
    "correctIndex": 1,
    "selectedOption": null,
    "answered": false,
    "materia": "Quimica"
  },
  {
    "question": "(Enem 2013) A produção de aço envolve o aquecimento do minério de ferro, junto com carvão (carbono) e ar atmosférico em uma série de reações de oxirredução. O produto é chamado de ferro-gusa e contém cerca de 3,3% de carbono. Uma forma de eliminar o excesso de carbono é a oxidação a partir do aquecimento do ferro-gusa com gás oxigênio puro. Os dois principais produtos formados são aço doce (liga de ferro com teor de 0,3% de carbono restante) e gás carbônico. As massas molares aproximadas dos elementos carbono e oxigênio são, respectivamente, 12 g/mol e 16 g/mol.\n\nConsiderando que um forno foi alimentado com 2,5 toneladas de ferro-gusa, a massa de gás carbônico formada, em quilogramas, na produção de aço doce, é mais próxima de",
    "options": [
      "28.",
      "75.",
      "175.",
      "275.",
      "303."
    ],
    "correctIndex": 3,
    "selectedOption": null,
    "answered": false,
    "materia": "Quimica"
  },
  {
    "question": "(Enem 2013) A varfarina é um fármaco que diminui a agregação plaquetária, e por isso é utilizada como anticoagulante, desde que esteja presente no plasma, com uma concentração superior a 1,0 mg/L. Entretanto, concentrações plasmáticas superiores a 4,0 mg/L podem desencadear hemorragias. As moléculas desse fármaco ficam retidas no espaço intravascular e dissolvidas exclusivamente no plasma, que representa aproximadamente 60% do sangue em volume. Em um medicamento, a varfarina é administrada por via intravenosa na forma de solução aquosa, com concentração de 3,0 mg/mL. Um indivı́duo adulto, com volume sanguı́neo total de 5,0 L, será submetido a um tratamento com solução injetável desse medicamento.\n\nQual é o máximo volume da solução do medicamento que pode ser administrado a esse indivı́duo, pela via intravenosa, de maneira que não ocorram hemorragias causadas pelo anticoagulante?",
    "options": [
      "1,0 mL",
      "1,7 mL",
      "2,7 mL",
      "4,0 mL",
      "6,7 mL"
    ],
    "correctIndex": 3,
    "selectedOption": null,
    "answered": false,
    "materia": "Quimica"
  },
  {
    "question": "(Enem 2018) Alguns materiais sólidos são compostos por átomos que interagem entre si formando ligações que podem ser covalentes, iônicas ou metálicas. A figura apresenta a energia potencial interatômica em um sólido cristalino. Analisando essa figura, observa-se que, na temperatura de zero kelvin, a distância de equilíbrio da ligação entre os átomos (R0) corresponde ao valor mínimo de energia potencial. Acima dessa temperatura, a energia térmica fornecida aos átomos aumenta sua energia cinética e faz com que eles oscilem em torno de uma posição de equilíbrio média (círculos cheios), que é diferente para cada temperatura. A distância de ligação pode variar sobre toda a extensão das linhas horizontais, identificadas com o valor da temperatura de T1 a T4 (temperaturas crescentes).\n\nO deslocamento observado na distância média revela o fenômeno da",
    "options": [
      "Ionização.",
      "Dilatação.",
      "Dissociação.",
      "Quebra de ligações covalentes.",
      "Formação de ligações metálicas."
    ],
    "correctIndex": 1,
    "selectedOption": null,
    "answered": false,
    "materia": "Quimica"
  },
  {
    "question": "(Enem 2017) Partículas microscópicas existentes na atmosfera funcionam como núcleos de condensação de vapor de água que, sob condições adequadas de temperatura e pressão, propiciam a formação das nuvens e consequentemente das chuvas. No ar atmosférico, tais partículas são formadas pela reação de ácidos (HX) com a base NH3, de forma natural ou antropogênica, dando origem a sais de amônio (NH4X), de acordo com a equação genérica:\n\nHX (g) + NH3 (g) → NH4X (s)\n\nA fixação de moléculas de vapor de água pelos núcleos de condensação ocorre por",
    "options": [
      "Ligações iônicas.",
      "Interações dipolo-dipolo.",
      "Interações dipolo-dipolo induzido.",
      "Interações íon-dipolo.",
      "Ligações covalentes."
    ],
    "correctIndex": 3,
    "selectedOption": null,
    "answered": false,
    "materia": "Quimica"
  },
  {
    "question": "(Enem 2016) O carvão ativado é um material que possui elevado teor de carbono, sendo muito utilizado para a remoção de compostos orgânicos voláteis do meio, como o benzeno. Para a remoção desses compostos, utiliza-se a adsorção. Esse fenômeno ocorre por meio de interações do tipo intermoleculares entre a superfície do carvão (adsorvente) e o benzeno (adsorvato, substância adsorvida).\n\nNo caso apresentado, entre o adsorvente e a substância adsorvida ocorre a formação de:",
    "options": [
      "Ligações dissulfeto.",
      "Ligações covalentes.",
      "Ligações de hidrogênio.",
      "Interações dipolo induzido – dipolo induzido.",
      "Interações dipolo permanente – dipolo permanente."
    ],
    "correctIndex": 3,
    "selectedOption": null,
    "answered": false,
    "materia": "Quimica"
  },
  {
    "question": "(Enem 2015) A hidroponia pode ser definida como uma técnica de produção de vegetais sem necessariamente a presença de solo. Uma das formas de implementação é manter as plantas com suas raízes suspensas em meio líquido, de onde retiram os nutrientes essenciais. Suponha que um produtor de rúcula hidropônica precise ajustar a concentração do íon nitrato (NO-3) para 0,009 mol/L em um tanque de 5 000 litros e, para tanto, tem em mãos uma solução comercial nutritiva de nitrato de cálcio 90 g/L. As massas molares dos elementos N, O e Ca são iguais a 14 g/mol, 16 g/mol e 40 g/mol, respectivamente.\n\nQual o valor mais próximo do volume da solução nutritiva, em litros, que o produtor deve adicionar ao tanque?",
    "options": [
      "26",
      "41",
      "45",
      "51",
      "82"
    ],
    "correctIndex": 1,
    "selectedOption": null,
    "answered": false,
    "materia": "Quimica"
  },
  {
    "question": "(Enem 2013) A produção de aço envolve o aquecimento do minério de ferro, junto com carvão (carbono) e ar atmosférico em uma série de reações de oxirredução. O produto é chamado de ferro-gusa e contém cerca de 3,3% de carbono. Uma forma de eliminar o excesso de carbono é a oxidação a partir do aquecimento do ferro-gusa com gás oxigênio puro. Os dois principais produtos formados são aço doce (liga de ferro com teor de 0,3% de carbono restante) e gás carbônico. As massas molares aproximadas dos elementos carbono e oxigênio são, respectivamente, 12 g/mol e 16 g/mol.\n\nConsiderando que um forno foi alimentado com 2,5 toneladas de ferro-gusa, a massa de gás carbônico formada, em quilogramas, na produção de aço doce, é mais próxima de",
    "options": ["28", "75", "175", "275", "303"],
    "correctIndex": 3,
    "selectedOption": null,
    "answered": false,
    "materia": "Quimica"
  },
  {
    "question": "(Enem 2012) Aspartame é um edulcorante artificial (adoçante dietético) que apresenta potencial adoçante 200 vezes maior que o açúcar comum, permitindo seu uso em pequenas quantidades. Muito usado pela indústria alimentícia, principalmente nos refrigerantes diet, tem valor energético que corresponde a 4 calorias/grama. É contraindicado a portadores de fenilcetonúria, uma doença genética rara que provoca o acúmulo da fenilalanina no organismo, causando retardo mental. O IDA (índice diário aceitável) desse adoçante é 40 mg/kg de massa corpórea.\n\nCom base nas informações do texto, a quantidade máxima recomendada de aspartame, em mol, que uma pessoa de 70 kg de massa corporal pode ingerir por dia é mais próxima de\n\nDado: massa molar do aspartame = 294 g/mol",
    "options": [
      "1,3 × 10–4",
      "9,5 × 10–3",
      "4 × 10–2",
      "2,6",
      "823"
    ],
    "correctIndex": 1,
    "selectedOption": null,
    "answered": false,
    "materia": "Quimica"
  },
  {
    "question": "(Enem 2018) Na mitologia grega, Nóbia era a filha de Tântalo, dois personagens conhecidos pelo sofrimento. O elemento químico de número atômico (Z) igual a 41 tem propriedades químicas e físicas tão parecidas com as do elemento de número atômico 73 que chegaram a ser confundidos. Por isso, em homenagem a esses dois personagens da mitologia grega, foi conferido a esses elementos os nomes de nióbio (Z = 41) e tântalo (Z = 73). Esses dois elementos químicos adquiriram grande importância econômica na metalurgia, na produção de supercondutores e em outras aplicações na indústria de ponta, exatamente pelas propriedades químicas e físicas comuns aos dois.\n\nA importância econômica e tecnológica desses elementos, pela similaridade de suas propriedades químicas e físicas, deve-se a",
    "options": [
      "Terem elétrons no subnível f.",
      "Serem elementos de transição interna.",
      "Pertencerem ao mesmo grupo na tabela periódica.",
      "Terem seus elétrons mais externos dos níveis 4 e 5, respectivamente.",
      "Estarem localizados na família dos alcalinos terrosos e alcalinos, respectivamente."
    ],
    "correctIndex": 2,
    "selectedOption": null,
    "answered": false,
    "materia": "Quimica"
  },
  {
    "question": "(Enem 2017) No ar que respiramos existem os chamados “gases Inertes”. Trazem curiosos nomes gregos, que significam “o Novo”, “o Oculto”, “o Inativo”. E de fato são de tal modo inertes, tão satisfeitos em sua condição, que não interferem em nenhuma reação química, não se combinam com nenhum outro elemento e justamente por esse motivo ficaram sem ser observados durante séculos: só em 1962 um químico, depois de longos e engenhosos esforços, conseguiu forçar “o Estrangeiro” (o xenônio) a combinar-se fugazmente com o flúor ávido e vivaz, e a façanha pareceu tão extraordinária que lhe foi conferido o Prêmio Nobel.\n\nQual propriedade do flúor justifica sua escolha como reagente para o processo mencionado?",
    "options": [
      "Densidade.",
      "Condutância.",
      "Eletronegatividade.",
      "Estabilidade nuclear.",
      "Temperatura de ebulição."
    ],
    "correctIndex": 2,
    "selectedOption": null,
    "answered": false,
    "materia": "Quimica"
  },
  {
    "question": "(ENEM 2016) Para lavar e refrescar o ambiente, que estava a 40 °C, uma pessoa resolveu jogar água sobre um piso de granito. Ela observou que o líquido se concentrou em algumas regiões, molhando parcialmente a superfície. Ao adicionar detergente sobre essa água, a pessoa verificou que o líquido se espalhou e deixou o piso totalmente molhado.\n\nA molhabilidade da superfície foi melhorada em função da",
    "options": [
      "Solubilidade do detergente em água ser alta.",
      "Tensão superficial da água ter sido reduzida.",
      "Pressão de vapor da água ter sido diminuída.",
      "Densidade da solução ser maior que a da água.",
      "Viscosidade da solução ser menor que a da água."
    ],
    "correctIndex": 1,
    "selectedOption": null,
    "answered": false,
    "materia": "Quimica"
  },
  {
    "question": "(ENEM PPL 2016) O principal componente do sal de cozinha é o cloreto de sódio, mas o produto pode ter aluminossilicato de sódio em pequenas concentrações. Esse sal, que é insolúvel em água, age como antiumectante, evitando que o sal de cozinha tenha um aspecto empedrado.\n\nO procedimento de laboratório adequado para verificar a presença do antiumectante em uma amostra de sal de cozinha é o(a)",
    "options": [
      "Realização do teste de chama.",
      "Medida do pH de uma solução aquosa.",
      "Medida da turbidez de uma solução aquosa.",
      "Ensaio da presença de substâncias orgânicas.",
      "Verificação da presença de cátions monovalentes."
    ],
    "correctIndex": 2,
    "selectedOption": null,
    "answered": false,
    "materia": "Quimica"
  },
  {
    "question": "(ENEM 2016) Primeiro, em relação àquilo a que chamamos água, quando congela, parece-nos estar a olhar para algo que se tornou pedra ou terra, mas quando derrete e se dispersa, esta torna-se bafo e ar; o ar, quando é queimado, torna-se fogo; e, inversamente, o fogo, quando se contrai e se extingue, regressa à forma do ar; o ar, novamente concentrado e contraído, torna-se nuvem e nevoeiro, mas, a partir destes estados, se for ainda mais comprimido, torna-se água corrente, e de água torna-se novamente terra e pedras; e deste modo, como nos parece, dão geração uns aos outros de forma cíclica.\n\nDo ponto de vista da ciência moderna, os “quatro elementos” descritos por Platão correspondem, na verdade, às fases sólida, líquida, gasosa e plasma da matéria. As transições entre elas são hoje entendidas como consequências macroscópicas de transformações sofridas pela matéria em escala microscópica.\n\nExcetuando-se a fase de plasma, essas transformações sofridas pela matéria, em nível microscópico, estão associadas a uma",
    "options": [
      "Troca de átomos entre as diferentes moléculas do material.",
      "Transmutação nuclear dos elementos químicos do material.",
      "Redistribuição de prótons entre os diferentes átomos do material.",
      "Mudança na estrutura espacial formada pelos diferentes constituintes do material.",
      "Alteração nas proporções dos diferentes isótopos de cada elemento presente no material."
    ],
    "correctIndex": 3,
    "selectedOption": null,
    "answered": false,
    "materia": "Quimica"
  },
  {
    "question": "(Enem 2014) Com o objetivo de substituir as sacolas de polietileno, alguns supermercados têm utilizado um novo tipo de plástico ecológico, que apresenta em sua composição amido de milho e uma resina polimérica termoplástica, obtida a partir de uma fonte petroquímica. ERENO, D. “Plásticos de vegetais”.\n\nNesses plásticos, a fragmentação da resina polimérica é facilitada porque os carboidratos presentes:",
    "options": [
      "Dissolvem-se na água.",
      "Absorvem água com facilidade.",
      "Caramelizam por aquecimento e quebram.",
      "São digeridos por organismos decompositores.",
      "Decompõem-se espontaneamente em contato com água e gás carbônico."
    ],
    "correctIndex": 3,
    "selectedOption": null,
    "answered": false,
    "materia": "Quimica"
  },
  {
    "question": "(Enem PPL 2014) No Brasil e no mundo têm surgido movimentos e leis para banir o uso de sacolas plásticas, em supermercados, feitas de polietileno. Obtida a partir do petróleo, a matéria-prima do polietileno é o gás etileno, que depois de polimerizado dá origem ao plástico, composto essencialmente formado pela repetição de grupos —CH2—. O principal motivo do banimento é a poluição, pois se estima que as sacolas levam cerca de 300 anos para se degradarem no meio ambiente, sendo resistentes a ataques químicos, à radiação e a microrganismos.\n\nO motivo pelo qual essas sacolas demoram muito tempo para se degradarem é que suas moléculas",
    "options": [
      "Apresentam muitas insaturações.",
      "Contêm carbono em sua composição.",
      "São formadas por elementos de alta massa atômica.",
      "São muito longas e formadas por ligações químicas fortes.",
      "Têm origem no petróleo, que é uma matéria-prima não renovável."
    ],
    "correctIndex": 3,
    "selectedOption": null,
    "answered": false,
    "materia": "Quimica"
  },
  {
    "question": "(Enem 2011) Segundo dados do Balanço Energético Nacional de 2008, do Ministério das Minas e Energia, a matriz energética brasileira é composta por hidrelétrica (80%), termelétrica (19,9%) e eólica (0,1%). Nas termelétricas, esse percentual é dividido conforme o combustı́vel usado, sendo: gás natural (6,6%), biomassa (5,3%), derivados de petróleo (3,3%), energia nuclear (3,1%) e carvão mineral (1,6%). Com a geração de eletricidade da biomassa, pode-se considerar que ocorre uma compensação do carbono liberado na queima do material vegetal pela absorção desse elemento no crescimento das plantas. Entretanto, estudos indicam que as emissões de metano (CH4) das hidrelétricas podem ser comparáveis às emissões de CO2 das termelétricas.\n\nNo Brasil, em termos do impacto das fontes de energia no crescimento do efeito estufa, quanto à emissão de gases, as hidrelétricas seriam consideradas como uma fonte",
    "options": [
      "Limpa de energia, contribuindo para minimizar os efeitos deste fenômeno.",
      "Eficaz de energia, tornando-se o percentual de oferta e os benefı́cios verificados.",
      "Limpa de energia, não afetando ou alterando os nı́veis dos gases do efeito estufa.",
      "Poluidora, colaborando com nı́veis altos de gases de efeito estufa em função de seu potencial de oferta.",
      "Alternativa, tomando-se por referência a grande emissão de gases de efeito estufa das demais fontes geradoras."
    ],
    "correctIndex": 3,
    "selectedOption": null,
    "answered": false,
    "materia": "Quimica"
  },

  //Física

  {
    "question": "(Enem Digital 2020) No Autódromo de Interlagos, um carro de Fórmula 1 realiza a curva S do Senna numa trajetória curvilínea. Enquanto percorre esse trecho, o velocímetro do carro indica velocidade constante. Quais são a direção e o sentido da aceleração do carro?",
    "options": [
      "Radial, apontada para fora da curva.",
      "Radial, apontada para dentro da curva.",
      "Aceleração nula, portanto, sem direção nem sentido.",
      "Tangencial, apontada no sentido da velocidade do carro.",
      "Tangencial, apontada no sentido contrário à velocidade do carro."
    ],
    "correctIndex": 1,
    "selectedOption": null,
    "answered": false,
    "materia": "Física"
  },
  {
    "question": "(Enem PPL 2020) Um motorista fez uma viagem de 100 km partindo da cidade A até a cidade B. Nos primeiros 30 km, a velocidade média na qual esse motorista viajou foi de 90 km/h. No segundo trecho, de 40 km, a velocidade média foi de 80 km/h. Suponha que a viagem foi realizada em 1 h 30 min. A velocidade média do motorista, em quilômetro por hora, no último trecho da viagem foi de",
    "options": [
      "45.",
      "67.",
      "77.",
      "85.",
      "113."
    ],
    "correctIndex": 0,
    "selectedOption": null,
    "answered": false,
    "materia": "Física"
  },
  {
    "question": "(Enem PPL 2020) Os acidentes de trânsito são causados geralmente por excesso de velocidade. Em zonas urbanas no Brasil, o limite de velocidade normalmente adotado é de 60 km h−1. Uma alternativa para diminuir o número de acidentes seria reduzir esse limite de velocidade. Considere uma pista seca em bom estado, onde um carro é capaz de frear com uma desaceleração constante de 5 m s−1 e que o limite de velocidade reduza de 60 km h−1 para 50 km h−1. Nessas condições, a distância necessária para a frenagem desde a velocidade limite até a parada completa do veículo será reduzida em um valor mais próximo de",
    "options": [
      "1 m.",
      "9 m.",
      "15 m.",
      "19 m.",
      "38 m."
    ],
    "correctIndex": 1,
    "selectedOption": null,
    "answered": false,
    "materia": "Física"
  },
  {
    "question": "(Enem 2018 PPL) Ao soltar um martelo e uma pena na Lua em 1973, o astronauta David Scott confirmou que ambos atingiram juntos a superfície. O cientista italiano Galileu Galilei (1564-1642), um dos maiores pensadores de todos os tempos, previu que, se minimizarmos a resistência do ar, os corpos chegariam juntos à superfície. Na demonstração, o astronauta deixou cair em um mesmo instante e de uma mesma altura um martelo de 1,32 kg e uma pena de 30 g. Durante a queda no vácuo, esses objetos apresentam iguais",
    "options": [
      "Inércias.",
      "Impulsos.",
      "Trabalhos.",
      "Acelerações.",
      "Energias potenciais."
    ],
    "correctIndex": 3,
    "selectedOption": null,
    "answered": false,
    "materia": "Física"
  },
  {
    "question": "(Enem 2018 PPL) Em uma corrida de dez voltas disputada por dois carros antigos, A e B, o carro A completou as dez voltas antes que o carro B completasse a oitava volta. Sabe-se que durante toda a corrida os dois carros mantiveram velocidades constantes iguais a 18 m/s e 14 m/s. Sabe-se também que o carro B gastaria 288 segundos para completar oito voltas. A distância, em metro, que o carro B percorreu do início da corrida até o momento em que o carro A completou a décima volta foi mais próxima de",
    "options": [
      "6 480.",
      "5 184.",
      "5 040.",
      "4 032.",
      "3 920."
    ],
    "correctIndex": 4,
    "selectedOption": null,
    "answered": false,
    "materia": "Física"
  },
  {
    "question": "(Enem 2020) Há muitos mitos em relação a como se proteger de raios, cobrir espelhos e não pegar em facas, garfos e outros objetos metálicos, por exemplo. Mas, de fato, se houver uma tempestade com raios, alguns cuidados são importantes, como evitar ambientes abertos. Um bom abrigo para proteção é o interior de um automóvel, desde que este não seja conversível. Qual o motivo físico da proteção fornecida pelos automóveis, conforme citado no texto?",
    "options": [
      "Isolamento elétrico dos pneus.",
      "Efeito de para-raios da antena.",
      "Blindagem pela carcaça metálica.",
      "Escoamento da água pela lataria.",
      "Aterramento pelo fio terra da bateria."
    ],
    "correctIndex": 2,
    "selectedOption": null,
    "answered": false,
    "materia": "Física"
  },
  {
    "question": "(ENEM PPL 2020) Um cordão de 200 pequenas lâmpadas é utilizado em árvores de Natal. Uma pessoa verifica que, ao retirar somente uma lâmpada de qualquer posição, outras nove não acendem mais, porém as demais 190 lâmpadas permanecem em pleno funcionamento. Com base nessa informação, ela tenta identificar a estrutura do circuito e a relação entre os valores das quantidades físicas envolvidas, entre as quais a razão entre as intensidades da corrente elétrica em uma das lâmpadas e da corrente elétrica total no cordão com as 200 lâmpadas ligadas. O valor dessa razão é igual a",
    "options": [
      "1/200.",
      "1/100.",
      "1/20.",
      "1/10.",
      "1"
    ],
    "correctIndex": 2,
    "selectedOption": null,
    "answered": false,
    "materia": "Física"
  },
  {
    "question": "(Enem 2018 PPL) Em uma manhã ensolarada, uma jovem vai até um parque para acampar e ler. Ela monta sua barraca próxima de seu carro, de uma árvore e de um quiosque de madeira. Durante sua leitura, a jovem não percebe a aproximação de uma tempestade com muitos relâmpagos. A melhor maneira de essa jovem se proteger dos relâmpagos é",
    "options": [
      "A entrar no carro.",
      "Entrar na barraca.",
      "Entrar no quiosque.",
      "Abrir um guarda-chuva.",
      "Ficar embaixo da árvore."
    ],
    "correctIndex": 0,
    "selectedOption": null,
    "answered": false,
    "materia": "Física"
  },
  {
    "question": "(ENEM 2017) Fusível é um dispositivo de proteção contra sobrecorrente em circuitos. Quando a corrente que passa por esse componente elétrico é maior que sua máxima corrente nominal, o fusível queima. Dessa forma, evita que a corrente elevada danifique os aparelhos do circuito. Suponha que o circuito elétrico mostrado seja alimentado por uma fonte de tensão U e que o fusível suporte uma corrente nominal de 500 mA. Qual é o máximo valor da tensão U para que o fusível não queime?",
    "options": [
      "20 V",
      "40 V",
      "60 V",
      "120 V",
      "185 V"
    ],
    "correctIndex": 3,
    "selectedOption": null,
    "answered": false,
    "materia": "Física"
  },
  {
    "question": "(Enem 2017 PPL) As lâmpadas econômicas transformam 80% da energia elétrica consumida em luz e dissipam os 20% restantes em forma de calor. Já as incandescentes transformam 20% da energia elétrica consumida em luz e dissipam o restante em forma de calor. Assim, quando duas dessas lâmpadas possuem luminosidades equivalentes, a econômica apresenta uma potência igual a um quarto da potência da incandescente. Quando uma lâmpada incandescente de 60W é substituída por uma econômica de mesma luminosidade, deixa-se de transferir para o ambiente, a cada segundo, uma quantidade de calor, em joule, igual a",
    "options": [
      "3.",
      "12.",
      "15.",
      "45.",
      "48."
    ],
    "correctIndex": 3,
    "selectedOption": null,
    "answered": false,
    "materia": "Física"
  },
  {
    "question": "(ENEM PPL 2016) Um eletricista deve instalar um chuveiro que tem as especificações 220 V — 4 400 W a 6 800 W. Para a instalação de chuveiros, recomenda-se uma rede própria, com fios de diâmetro adequado e um disjuntor dimensionado à potência e à corrente elétrica previstas, com uma margem de tolerância próxima de 10%. Os disjuntores são dispositivos de segurança utilizados para proteger as instalações elétricas de curtos-circuitos e sobrecargas elétricas e devem desarmar sempre que houver passagem de corrente elétrica superior à permitida no dispositivo. Para fazer uma instalação segura desse chuveiro, o valor da corrente máxima do disjuntor deve ser",
    "options": [
      "20 A.",
      "25 A.",
      "30 A.",
      "35 A.",
      "40 A."
    ],
    "correctIndex": 3,
    "selectedOption": null,
    "answered": false,
    "materia": "Física"
  },
  {
    "question": "(ENEM 2020) Os fones de ouvido tradicionais transmitem a música diretamente para os nossos ouvidos. Já os modelos dotados de tecnologia redutora de ruído – Cancelamento de Ruído (CR) – além de transmitirem música, também reduzem todo ruído inconsistente à nossa volta, como o barulho de turbinas de avião e aspiradores de pó. Os fones de ouvido CR não reduzem realmente barulhos irregulares como discursos e choros de bebês. Mesmo assim, a supressão do ronco das turbinas do avião contribui para reduzir a “fadiga de ruído”, um cansaço persistente provocado pela exposição a um barulho alto por horas a fio. Esses aparelhos também permitem que nós ouçamos músicas ou assistamos a vídeos no trem ou no avião a um volume muito menor (e mais seguro). A tecnologia redutora de ruído CR utilizada na produção de fones de ouvido baseia-se em qual fenômeno ondulatório?",
    "options": [
      "Absorção.",
      "Interferência.",
      "Polarização.",
      "Reflexão.",
      "Difração."
    ],
    "correctIndex": 1,
    "selectedOption": null,
    "answered": false,
    "materia": "Física"
  },
  {
    "question": "(ENEM 2020) Dois engenheiros estão verificando se uma cavidade perfurada no solo está de acordo com o planejamento de uma obra, cuja profundidade requerida é de 30 m. O teste é feito por um dispositivo denominado oscilador de áudio de frequência variável, que permite relacionar a profundidade com os valores da frequência de duas ressonâncias consecutivas, assim como em um tubo sonoro fechado. A menor frequência de ressonância que o aparelho mediu foi 135 Hz. Considere que a velocidade do som dentro da cavidade perfurada é de 360 m s-1. Se a profundidade estiver de acordo com o projeto, qual será o valor da próxima frequência de ressonância que será medida?",
    "options": [
      "137 Hz.",
      "138 Hz.",
      "141 Hz.",
      "144 Hz.",
      "159 Hz."
    ],
    "correctIndex": 2,
    "selectedOption": null,
    "answered": false,
    "materia": "Física"
  },
  {
    "question": "(ENEM Digital 2020) Para se deslocar e obter alimentos, alguns mamíferos, como morcegos e golfinhos, contam com a sofisticada capacidade biológica de detectar a posição de objetos e animais pela emissão e recepção de ondas ultrassônicas. O fenômeno ondulatório que permite o uso dessa capacidade biológica é a",
    "options": [
      "Reflexão.",
      "Difração.",
      "Refração.",
      "Dispersão.",
      "Polarização."
    ],
    "correctIndex": 0,
    "selectedOption": null,
    "answered": false,
    "materia": "Física"
  },
  {
    "question": "(Enem 2018) O sonorizador é um dispositivo físico implantado sobre a superfície de uma rodovia de modo que provoque uma trepidação e ruído quando da passagem de um veículo sobre ele, alertando para uma situação atípica à frente, como obras, pedágios ou travessia de pedestres. Ao passar sobre os sonorizadores, a suspensão do veículo sofre vibrações que produzem ondas sonoras, resultando em um barulho peculiar. Considere um veículo que passe com velocidade constante igual a 108 km/h sobre um sonorizador cujas faixas são separadas por uma distância de 8 cm. A frequência da vibração do automóvel percebida pelo condutor durante a passagem nesse sonorizador é mais próxima de",
    "options": [
      "8,6 hertz.",
      "13,5 hertz.",
      "375 hertz.",
      "1 350 hertz.",
      "4 860 hertz."
    ],
    "correctIndex": 2,
    "selectedOption": null,
    "answered": false,
    "materia": "Física"
  },
  {
    "question": "(Enem 2018 PPL) As notas musicais podem ser agrupadas de modo a formar um conjunto. Esse conjunto pode formar uma escala musical. Dentre as diversas escalas existentes, a mais difundida é a escala diatônica, que utiliza as notas denominadas dó, ré, mi, fá, sol, lá e si. Essas notas estão organizadas em ordem crescente de alturas, sendo a nota dó a mais baixa e a nota si a mais alta. Considerando uma mesma oitava, a nota si é a que tem menor",
    "options": [
      "Amplitude.",
      "Frequência.",
      "Velocidade.",
      "Intensidade.",
      "Comprimento de onda."
    ],
    "correctIndex": 4,
    "selectedOption": null,
    "answered": false,
    "materia": "Física"
  },
  {
    "question": "(Enem 2019) A maioria das pessoas fica com a visão embaçada ao abrir os olhos debaixo dʼágua. Mas há uma exceção: o povo moken, que habita a costa da Tailândia. Essa característica se deve principalmente à adaptabilidade do olho e à plasticidade do cérebro, o que significa que você também, com algum treinamento, poderia enxergar relativamente bem debaixo dʼágua. Estudos mostraram que as pupilas de olhos de indivíduos moken sofrem redução significativa debaixo dʼágua, o que faz com que os raios luminosos incidam quase paralelamente ao eixo óptico da pupila. A acuidade visual associada à redução das pupilas é fisicamente explicada pela diminuição",
    "options": [
      "Da intensidade luminosa incidente na retina.",
      "Da difração dos feixes luminosos que atravessam a pupila.",
      "Da intensidade dos feixes luminosos em uma direção por polarização.",
      "Do desvio dos feixes luminosos refratados no interior do olho.",
      "Das reflexões dos feixes luminosos no interior do olho."
    ],
    "correctIndex": 3,
    "selectedOption": null,
    "answered": false,
    "materia": "Física"
  },
  {
    "question": "(Enem 2019) Quando se considera a extrema velocidade com que a luz se espalha por todos os lados e que, quando vêm de diferentes lugares, mesmo totalmente opostos, [os raios luminosos] se atravessam uns aos outros sem se atrapalharem, compreende-se que, quando vemos um objeto luminoso, isso não poderia ocorrer pelo transporte de uma matéria que venha do objeto até nós, como uma flecha ou bala atravessa o ar; pois certamente isso repugna bastante a essas duas propriedades da luz, principalmente a última. O texto contesta que concepção acerca do comportamento da luz?",
    "options": [
      "O entendimento de que a luz precisa de um meio de propagação, difundido pelos defensores da existência do éter.",
      "O modelo ondulatório para a luz, o qual considera a possibilidade de interferência entre feixes luminosos.",
      "O modelo corpuscular defendido por Newton, que descreve a luz como um feixe de partículas.",
      "A crença na velocidade infinita da luz, defendida pela maioria dos filósofos gregos.",
      "A ideia defendida pelos gregos de que a luz era produzida pelos olhos."
    ],
    "correctIndex": 2,
    "selectedOption": null,
    "answered": false,
    "materia": "Física"
  },
  {
    "question": "(Enem 2017 PPL) A aquisição de um telescópio deve levar em consideração diversos fatores, entre os quais estão o aumento angular, a resolução ou poder de separação e a magnitude limite. O aumento angular informa quantas vezes mais próximo de nós percebemos o objeto observado e é calculado como sendo a razão entre as distâncias focais da objetiva (F1) e da ocular (F2). A resolução do telescópio (P) informa o menor ângulo que deve existir entre dois pontos observados para que seja possível distingui-los. A magnitude limite (M) indica o menor brilho que um telescópio pode captar. Os valores numéricos de P e M são calculados pelas expressões: D é o valor numérico do diâmetro da objetiva do telescópio, expresso em centímetro. Ao realizar a observação de um planeta distante e de baixa luminosidade, não se obteve uma imagem nítida. Para melhorar a qualidade dessa observação, os valores de D, F1 e F2 devem ser, respectivamente,",
    "options": [
      "Aumentado, aumentado e diminuído.",
      "Aumentado, diminuído e aumentado.",
      "Aumentado, diminuído e diminuído.",
      "Diminuído, aumentado e aumentado.",
      "Diminuído, aumentado e diminuído."
    ],
    "correctIndex": 0,
    "selectedOption": null,
    "answered": false,
    "materia": "Física"
  },
  {
    "question": "(Enem 2017) A retina é um tecido sensível à luz, localizado na parte posterior do olho, onde ocorre o processo de formação de imagem. Nesse tecido, encontram-se vários tipos celulares específicos. Um desses tipos celulares são cones, os quais convertem os diferentes comprimentos de onda da luz visível em sinais elétricos, que são transmitidos pelo nervo óptico até o cérebro. Em relação à visão, a degeneração desse tipo celular irá",
    "options": [
      "Comprometer a capacidade de visão em cores.",
      "Impedir a projeção dos raios luminosos na retina.",
      "Provocar a formação de imagens invertidas na retina.",
      "Causar dificuldade de visualização de objetos próximos.",
      "Acarretar a perda da capacidade de alterar o diâmetro da pupila."
    ],
    "correctIndex": 0,
    "selectedOption": null,
    "answered": false,
    "materia": "Física"
  },
  {
    "question": "(Enem 2015) Será que uma miragem ajudou a afundar o Titanic? O fenômeno ótico conhecido como Fata Morgana pode fazer com que uma falsa parede de água apareça sobre o horizonte molhado. Quando as condições são favoráveis, a luz refletida pela água fria pode ser desviada por uma camada incomum de ar quente acima, chegando até o observador, vinda de muitos ângulos diferentes. De acordo com estudos de pesquisadores da Universidade de San Diego, uma Fata Morgana pode ter obscurecido os icebergs da visão da tripulação que estava a bordo do Titanic. Dessa forma, a certa distância, o horizonte verdadeiro fica encoberto por uma névoa escurecida, que se parece muito com águas calmas no escuro. O fenômeno ótico que, segundo os pesquisadores, provoca a Fata Morgana é a",
    "options": [
      "Ressonância.",
      "Refração.",
      "Difração.",
      "Reflexão.",
      "Difusão."
    ],
    "correctIndex": 1,
    "selectedOption": null,
    "answered": false,
    "materia": "Física"
  },
  {
    "question": "(Enem 2012) Alguns povos indı́genas ainda preservam suas tradições realizando a pesca com lanças, demonstrando uma notável habilidade. Para figar um peixe em um lago com águas tranquilas o ı́ndio deve mirar abaixo da posição em que enxerga o peixe. Ele deve proceder dessa forma porque os raios de luz",
    "options": [
      "Refletidos pelo peixe não descrevem uma trajetória retilı́nea no interior da água.",
      "Emitidos pelos olhos do ı́ndio desviam sua trajetória quando passam do ar para a água.",
      "Espalhados pelo peixe são refletidos pela superfı́cie da água.",
      "Emitidos pelos olhos do ı́ndio são espalhados pela superfı́cie da água.",
      "Refletidos pelo peixe desviam sua trajetória quando passam da água para o ar."
    ],
    "correctIndex": 4,
    "selectedOption": null,
    "answered": false,
    "materia": "Física"
  },
  {
    "question": "(Enem 2020) Os manuais de refrigerador apresentam a recomendação de que o equipamento não deve ser instalado próximo a fontes de calor, como fogão e aquecedores, ou em local onde incida diretamente a luz do sol. A instalação em local inadequado prejudica o funcionamento do refrigerador e aumenta o consumo de energia. O não atendimento dessa recomendação resulta em aumento do consumo de energia porque",
    "options": [
      "O fluxo de calor por condução no condensador sofre considerável redução.",
      "A temperatura da substância refrigerante no condensador diminui mais rapidamente.",
      "O fluxo de calor promove significativa elevação da temperatura no interior do refrigerador.",
      "A liquefação da substância refrigerante no condensador exige mais trabalho do compressor.",
      "As correntes de convecção nas proximidades do condensador ocorrem com maior dificuldade."
    ],
    "correctIndex": 3,
    "selectedOption": null,
    "answered": false,
    "materia": "Física"
  },
  {
    "question": "(Enem Digital 2020) Um fabricante de termômetros orienta em seu manual de instruções que o instrumento deve ficar três minutos em contato com o corpo para aferir a temperatura. Esses termômetros são feitos com o bulbo preenchido com mercúrio conectado a um tubo capilar de vidro. De acordo com a termodinâmica, esse procedimento se justifica, pois é necessário que",
    "options": [
      "O termômetro e o corpo tenham a mesma energia interna.",
      "A temperatura do corpo passe para o termômetro.",
      "O equilíbrio térmico entre os corpos seja atingido.",
      "A quantidade de calor dos corpos seja a mesma.",
      "O calor do termômetro passe para o corpo."
    ],
    "correctIndex": 2,
    "selectedOption": null,
    "answered": false,
    "materia": "Física"
  },
  {
    "question": "(Enem 2019) Em 1962, um jingle (vinheta musical) criado por Heitor Carillo fez tanto sucesso que extrapolou as fronteiras do rádio e chegou à televisão ilustrado por um desenho animado. Nele, uma pessoa respondia ao fantasma que batia em sua porta, personificando o “frio”, que não o deixaria entrar, pois não abriria a porta e compraria lãs e cobertores para aquecer sua casa. Apesar de memorável, tal comercial televisivo continha incorreções a respeito de conceitos físicos relativos à calorimetria.\n\nPara solucionar essas incorreções, deve-se associar à porta e aos cobertores, respectivamente, as funções de:",
    "options": [
      "Aquecer a casa e os corpos.",
      "Evitar a entrada do frio na casa e nos corpos.",
      "Minimizar a perda de calor pela casa e pelos corpos.",
      "Diminuir a entrada do frio na casa e aquecer os corpos.",
      "Aquecer a casa e reduzir a perda de calor pelos corpos."
    ],
    "correctIndex": 2,
    "selectedOption": null,
    "answered": false,
    "materia": "Física"
  },
  {
    "question": "(Enem 2017) No manual fornecido pelo fabricante de uma ducha elétrica de 220V é apresentado um gráfico com a variação da temperatura da água em função da vazão para três condições (morno, quente e superquente). Na condição superquente, a potência dissipada é de 6500W. Considere o calor específico da água igual a 4200J/(kg ºC) e densidade da água igual a 1 kg/L.\n\nCom base nas informações dadas, a potência na condição morno corresponde a que fração da potência na condição superquente?",
    "options": [
      "1/3",
      "1/5",
      "3/5",
      "3/8",
      "5/8"
    ],
    "correctIndex": 3,
    "selectedOption": null,
    "answered": false,
    "materia": "Física"
  },
  {
    "question": "(Enem 2017 PPL) O aproveitamento da luz solar como fonte de energia renovável tem aumentado significativamente nos últimos anos. Uma das aplicações é o aquecimento de água(ρ água = 1 kg/L) para uso residencial. Em um local, a intensidade da radiação solar efetivamente captada por um painel solar com área de 1m² é de 0,03 kW/m². O valor do calor específico da água é igual a 4,2 kJ/(kgºC).\n\nNessa situação, em quanto tempo é possível aquecer 1 litro de água de 20ºC até 70ºC?",
    "options": [
      "490 s",
      "2800 s",
      "6300 s",
      "7000 s",
      "9800 s"
    ],
    "correctIndex": 3,
    "selectedOption": null,
    "answered": false,
    "materia": "Física"
  },
  {
    "question": "(Enem Digital 2020) Um fabricante de termômetros orienta em seu manual de instruções que o instrumento deve ficar três minutos em contato com o corpo para aferir a temperatura. Esses termômetros são feitos com o bulbo preenchido com mercúrio conectado a um tubo capilar de vidro.\n\nDe acordo com a termodinâmica, esse procedimento se justifica, pois é necessário que",
    "options": [
      "O termômetro e o corpo tenham a mesma energia interna.",
      "A temperatura do corpo passe para o termômetro.",
      "O equilíbrio térmico entre os corpos seja atingido.",
      "A quantidade de calor dos corpos seja a mesma.",
      "O calor do termômetro passe para o corpo."
    ],
    "correctIndex": 2,
    "selectedOption": null,
    "answered": false,
    "materia": "Física"
  },
  {
    "question": "(Enem 2015 PPL) Num sistema de freio convencional, as rodas do carro travam e os pneus derrapam no solo, caso a força exercida sobre o pedal seja muito intensa. O sistema ABS evita o travamento das rodas, mantendo a força de atrito no seu valor estático máximo, sem derrapagem. O coeficiente de atrito estático da borracha em contato com o concreto vale ue=1,0 e o coeficiente de atrito cinético para o mesmo par de materiais é uc=0,75. Dois carros, com velocidades iniciais iguais a 108 km/h, iniciam a frenagem numa estrada perfeitamente horizontal de concreto no mesmo ponto. O carro 1 tem sistema ABS e utiliza a força de atrito estática máxima para a frenagem; já o carro 2 trava as rodas, de maneira que a força de atrito efetiva é a cinética. Considere g=10m/s².\n\nAs distâncias, medidas a partir do ponto em que iniciam a frenagem, que os carros 1 (d1) e 2 (d2) percorrem até parar são, respectivamente,",
    "options": [
      "D1 = 45 m e d2 = 60 m.",
      "D1 = 60 m e d2 = 45 m.",
      "D1 = 90 m e d2 = 120 m.",
      "D1 = 5,8x10² m e d2 = 7,8x10² m.",
      "D1 = 7,8x10² m e d2 = 5,8x10² m."
    ],
    "correctIndex": 0,
    "selectedOption": null,
    "answered": false,
    "materia": "Física"
  },
  {
    "question": "(Enem 2016 PPL) Observou-se que todas as formigas de um formigueiro trabalham de maneira ordeira e organizada. Foi feito um experimento com duas formigas e os resultados obtidos foram esboçados em um plano cartesiano no qual os eixos estão graduados em quilômetros. As duas formigas partiram juntas do ponto O, origem do plano cartesiano xOy. Uma delas caminhou horizontalmente para o lado direito, a uma velocidade de 4 km/h. A outra caminhou verticalmente para cima, a uma velocidade de 3 km/h.\n\nApós 2 horas de movimento, quais as coordenadas cartesianas das posições de cada formiga?",
    "options": [
      "(8;0) e (0;6).",
      "(4;0) e (0;6).",
      "(4;0) e (0;3).",
      "(0;8) e (6;0).",
      "(0;4) e (3;0)."
    ],
    "correctIndex": 0,
    "selectedOption": null,
    "answered": false,
    "materia": "Física"
  },
  {
    "question": "(Enem 2014 PPL) Na Antiguidade, algumas pessoas acreditavam que, no lançamento oblíquo de um objeto, a resultante das forças que atuavam sobre ele tinha o mesmo sentido da velocidade em todos os instantes do movimento. Isso não está de acordo com as interpretações científicas atualmente ultilizadas para explicas esse fenômeno.\n\nDesprezando a resistência do ar, qual é a direção e o sentido do vetor força resultante que atua sobre o objeto no ponto mais alto da trajetória?\n\nIndefinido, pois ele é nulo, assim como a velocidade vertical nesse ponto.\nVertical para baixo, pois somente o peso está presente durante o movimento.\nHorizontal no sentido do movimento, pois devido à inércia o objeto mantém seu movimento.\nInclinando na direção do lançamento, pois a força inicial que atua sobre o objeto é constante.\nInclinando para baixo e no sentido do movimento, pois aponta para o ponto onde o objeto cairá.",
    "options": [
      "Indefinido, pois ele é nulo, assim como a velocidade vertical nesse ponto.",
      "Vertical para baixo, pois somente o peso está presente durante o movimento.",
      "Horizontal no sentido do movimento, pois devido à inércia o objeto mantém seu movimento.",
      "Inclinando na direção do lançamento, pois a força inicial que atua sobre o objeto é constante.",
      "Inclinando para baixo e no sentido do movimento, pois aponta para o ponto onde o objeto cairá."
    ],
    "correctIndex": 1,
    "selectedOption": null,
    "answered": false,
    "materia": "Física"
  },


  /* ingles */

  {
    "question": "(Enem 2018) Lava Mae: Creating Showers on Wheels for the Homeless\n\nSan Francisco, according to recent city numbers, has 4,300 people living on the streets. Among the many problems the homeless face is little or no access to showers. San Francisco only has about 16 to 20 shower stalls to accommodate them. But Doniece Sandoval has made it her mission to change that. The 51-year-old former marketing executive started Lava Mae, a sort of showers on wheels, a new project that aims to turn decommissioned city buses into shower stations for the homeless. Each bus will have two shower stations and Sandoval expects that they’ll be able to provide 2,000 showers a week.\n\nA relação dos vocábulos shower, bus e homeless, no texto, refere-se a",
    "options": [
      "Empregar moradores de rua em lava a jatos para ônibus.",
      "Criar acesso a banhos gratuitos para moradores de rua.",
      "Comissionar sem-teto para dirigir os ônibus da cidade.",
      "Exigir das autoridades que os ônibus municipais tenham banheiros.",
      "Abrigar dois mil moradores de rua em ônibus que foram adaptados."
    ],
    "correctIndex": 1,
    "selectedOption": null,
    "answered": false,
    "materia": "Inglês"
  },
  {
    "question": "(Enem 2017) One of the things that made an incredible impression on me in the film was Frida’s comfort in and celebration of her own unique beauty. She didn’t try to fit into conventional ideas or images about womanhood or what makes someone or something beautiful. Instead, she fully inhabited her own unique gifts, not particularly caring what other people thought. She was magnetic and beautiful in her own right. She painted for years, not to be a commercial success or to be discovered, but to express her own inner pain, joy, family, love and culture. She absolutely and resolutely was who she was. The trueness of her own unique vision and her ability to stand firmly in her own truth was what made her successful in the end.\n\nA autora desse comentário sobre o filme Frida mostra-se impressionada com o fato de a pintora",
    "options": [
      "Ter uma aparência exótica.",
      "Vender bem a sua imagem.",
      "Ter grande poder de sedução.",
      "Assumir sua beleza singular.",
      "Recriar-se por meio da pintura."
    ],
    "correctIndex": 3,
    "selectedOption": null,
    "answered": false,
    "materia": "Inglês"
  },
  {
    "question": "(Enem 2017) Letters\n\nChildren and Guns\n\nPublished: May 7, 2013\n\nTo the Editor: Re “Girl’s Death by Gunshot Is Rejected as Symbol” (news article, May 6): I find it abhorrent that the people of Burkesville, Ky., are not willing to learn a lesson from the tragic shooting of a 2-year-old girl by her 5-year-old brother. I am not judging their lifestyle of introducing guns to children at a young age, but I do feel that it’s irresponsible not to practice basic safety with anything potentially lethal — guns, knives, fire and so on. How can anyone justify leaving guns lying around, unlocked and possibly loaded, in a home with two young children? I wish the family of the victim comfort during this difficult time, but to dismiss this as a simple accident leaves open the potential for many more such “accidents” to occur. I hope this doesn’t have to happen several more times for legislators to realize that something needs to be changed.\n\nEMILY LOUBATON\n\nBrooklyn, May 6, 2013\n\nNo que diz respeito à tragédia ocorrida em Burkesville, a autora da carta enviada ao The New York Times busca",
    "options": [
      "Reconhecer o acidente noticiado como um fato isolado.",
      "Responsabilizar o irmão da vítima pelo incidente ocorrido.",
      "Apresentar versão diferente da notícia publicada pelo jornal.",
      "Expor sua indignação com a negligência de portadores de armas.",
      "Reforçar a necessidade de proibição do uso de armas por crianças."
    ],
    "correctIndex": 3,
    "selectedOption": null,
    "answered": false,
    "materia": "Inglês"
  },
  {
    "question": "(Enem 2017) Israel Travel Guide\n\nIsrael has always been a standout destination. From the days of prophets to the modern day nomad this tiny slice of land on the eastern Mediteranean has long attracted visitors. While some arrive in the ‘Holy Land’ on a spiritual quest, many others are on cultural tours, beach holidays and eco-tourism trips. Weeding through Israel’s convoluted history is both exhilarating and exhausting. There are crumbling temples, ruined cities, abandoned forts and hundreds of places associated with the Bible. And while a sense of adventure is required, most sites are safe and easily accessible. Most of all, Israel is about its incredibly diverse population. Jews come from all over the world to live here, while about 20% of the population is Muslim. Politics are hard to get away from in Israel as everyone has an opinion on how to move the country forward — with a ready ear you’re sure to hear opinions from every side of the political spectrum.\n\nAntes de viajar, turistas geralmente buscam informações sobre o local para onde pretendem ir. O trecho do guia de viagens de Israel",
    "options": [
      "Descreve a história desse local para que turistas valorizem seus costumes milenares.",
      "Informa hábitos religiosos para auxiliar turistas a entenderem as diferenças culturais.",
      "Divulga os principais pontos turísticos para ajudar turistas a planejarem sua viagem.",
      "Recomenda medidas de segurança para alertar turistas sobre possíveis riscos locais.",
      "Apresenta aspectos gerais da cultura do país para continuar a atrair turistas estrangeiros."
    ],
    "correctIndex": 4,
    "selectedOption": null,
    "answered": false,
    "materia": "Inglês"
  },
  {
    "question": "(Enem 2016) Frankentissue: printable cell technology\n\nIn November, researchers from the University of Wollongong in Australia announced a new bio-ink that is a step toward really printing living human tissue on an inkjet printer. It is like printing tissue dot-by-dot. A drop of bio-ink contains 10,000 to 30,000 cells. The focus of much of this research is the eventual production of tailored tissues suitable for surgery, like living Band-Aids, which could be printed on the inkjet.\n\nHowever, it is still nearly impossible to effectively replicate nature’s ingenious patterns on a home office accessory. Consider that the liver is a series of globules, the kidney a set of pyramids. Those kinds of structures demand 3D printers that can build them up, layer by layer. At the moment, skin and other flat tissues are most promising for the inkjet.",
    "options": [
      "Uso de um produto natural com milhares de células para reparar tecidos humanos.",
      "Criação de uma impressora especial para traçar mapas cirúrgicos detalhados.",
      "Desenvolvimento de uma tinta para produzir pele e tecidos humanos finos.",
      "Reprodução de células em 3D para ajudar nas cirurgias de recuperação dos rins.",
      "Extração de glóbulos do fígado para serem reproduzidos em laboratório."
    ],
    "correctIndex": 2,
    "selectedOption": null,
    "answered": false,
    "materia": "Inglês"
  },
  {
    "question": "(Enem 2016) BOGOF is used as a noun as in ‘There are some great bogofs on at the supermarket’ or an adjective, usually with a word such as ‘offer’ or ‘deal’ – ‘there are some great bogof offers in store’.\n\nWhen you combine the first letters of the words in a phrase or the name of an organisation, you have an acronym. Acronyms are spoken as a word so NATO (North Atlantic Treaty Organisation) is not pronounced N-A-T-O. We say NATO. Bogof, when said out loud, is quite comical for a native speaker, as it sounds like an insult, ‘Bog off!’ meaning go away, leave me alone, slightly childish and a little old-fashioned.\n\nBOGOF is the best-known of the supermarket marketing strategies. The concept was first imported from the USA during the 1970s recession, when food prices were very high. It came back into fashion in the late 1990s, led by big supermarket chains trying to gain a competitive advantage over each other. Consumers\n\nConsiderando-se as informações do texto, a expressão “bogof” é usada para",
    "options": [
      "Anunciar mercadorias em promoção.",
      "Pedir para uma pessoa se retirar.",
      "Comprar produtos fora de moda.",
      "Indicar recessão na economia.",
      "Chamar alguém em voz alta."
    ],
    "correctIndex": 0,
    "selectedOption": null,
    "answered": false,
    "materia": "Inglês"
  },
  {
    "question": "(Enem 2015) My brother the star, my mother the earth\n\nMy father the sun, my sister the moon,\n\nTo my life give beauty, to my\n\nBody give strength, to my corn give\n\nGoodness, to my house give peace, to\n\nMy spirit give truth, to my elders give\n\nWisdom.\n\nProduções artístico-culturais revelam visões de mundo próprias de um grupo social. Esse poema demonstra a estreita relação entre a tradição oral da cultura indígena norte-americana e a:",
    "options": [
      "Transmissão de hábitos alimentares entre gerações.",
      "Dependência da sabedoria de seus ancestrais.",
      "Representação do corpo em seus rituais.",
      "Importância dos elementos da natureza.",
      "Preservação da estrutura familiar."
    ],
    "correctIndex": 3,
    "selectedOption": null,
    "answered": false,
    "materia": "Inglês"
  },
  {
    "question": "(Enem 2015) Why am I compelled to write? Because the writing saves me from this complacency I fear. Because I have no choice. Because I must keep the spirit of my revolt and myself alive. Because the world I create in the writing compensates for what the real world does not give me. By writing I put order in the world, give it a handle so I can grasp it.\n\nGloria Evangelina Anzaldúa, falecida em 2004, foi uma escritora americana de origem mexicana que escreveu sobre questões culturais e raciais. Na citação, o intuito da autora é evidenciar as:",
    "options": [
      "Razões pelas quais ela escreve.",
      "Compensações advindas da escrita.",
      "Possibilidades de mudar o mundo real.",
      "Maneiras de ela lidar com seus medos.",
      "Escolhas que ela faz para ordenar o mundo."
    ],
    "correctIndex": 0,
    "selectedOption": null,
    "answered": false,
    "materia": "Inglês"
  },
  {
    "question": "(Enem 2014) The Road Not Taken (by Robert Frost)\n\nTwo roads diverged in a wood, and I —\n\nI took the one less traveled by,\n\nAnd that has made all the difference.\n\nEstes são os versos finais do famoso poema The Road Not Taken, do poeta americano Robert Frost.\n\nLevando-se em consideração que a vida é comumente metaforizada como uma viagem, esses versos indicam que o autor",
    "options": [
      "Festeja o fato de ter sido ousado na escolha que fez em sua vida.",
      "Lamenta por ter sido um viajante que encontrou muitas bifurcações.",
      "Viaja muito pouco e que essa escolha fez toda a diferença em sua vida.",
      "Reconhece que as dificuldades em sua vida foram todas superadas.",
      "Percorre várias estradas durante as diferentes fases de sua vida."
    ],
    "correctIndex": 0,
    "selectedOption": null,
    "answered": false,
    "materia": "Inglês"
  },
  {
    "question": "(Enem 2014) If You Can’t Master English, Try Globish\n\nPARIS — It happens all the time: during an airport delay the man to the left, a Korean perhaps, starts talking to the man opposite, who might be Colombian, and soon they are chatting away in what seems to be English. But the native English speaker sitting between them cannot understand a word.\n\nThey don’t know it, but the Korean and the Colombian are speaking Globish, the latest addition to the 6,800 languages that are said to be spoken across the world. Not that its inventor, Jean-Paul Nerrière, considers it a proper language.\n\n“It is not a language, it is a tool,” he says. “A language is the vehicle of a culture. Globish doesn’t want to be that at all. It is a means of communication.”\n\nNerrière doesn’t see Globish in the same light as utopian efforts such as Kosmos, Volapuk, Novial or staunch Esperanto. Nor should it be confused with barbaric Algol (for Algorithmic language). It is a sort of English lite: a means of simplifying the language and giving it rules so it can be understood by all.\n\nConsiderando as ideias apresentadas no texto, o Globish (Global English) é uma variedade da língua inglesa que",
    "options": [
      "Tem status de língua por refletir uma cultura global.",
      "Facilita o entendimento entre o falante nativo e o não nativo.",
      "Tem as mesmas características de projetos utópicos como o esperanto.",
      "Altera a estrutura do idioma para possibilitar a comunicação internacional.",
      "Apresenta padrões de fala idênticos aos da variedade usada pelos falantes nativos."
    ],
    "correctIndex": 3,
    "selectedOption": null,
    "answered": false,
    "materia": "Inglês"
  },
  {
    "question": "(Enem 2013) National Geographic News\n\nChristine Dell’Amore\n\nPublished April 26, 2010\n\nOur bodies produce a small steady amount of natural morphine, a new study suggests. Traces of the chemical are often found in mouse and human urine, leading scientists to wonder whether the drug is being made naturally or being delivered by something the subjects consumed. The new research shows that mice produce the “incredible painkiller” — and that humans and other mammals possess the same chemical road map for making it, said study co-author Meinhart Zenk, who studies plant-based pharmaceuticals at the Donald Danforth Plant Science Center in St. Louis, Missouri.\n\nAo ler a matéria publicada na National Geographic, para a realização de um trabalho escolar, um estudante descobriu que",
    "options": [
      "Os compostos químicos da morfina, produzidos por humanos, são manipulados no Missouri.",
      "Os ratos e os humanos possuem a mesma via metabólica para produção de morfina.",
      "A produção de morfina em grande quantidade minimiza a dor em ratos e humanos.",
      "Os seres humanos têm uma predisposição genética para inibir a dor.",
      "A produção de morfina é um traço incomum entre os animais."
    ],
    "correctIndex": 1,
    "selectedOption": null,
    "answered": false,
    "materia": "Inglês"
  },
  {
    "question": "(Enem 2013) Steve Jobs: A Life Remembered 1955-2011\n\nReadersdigest.ca takes a look back at Steve Jobs, and his contribution to our digital world.\n\nCEO. Tech-Guru. Artist. There are few corporate figures as famous and well-regarded as former-Apple CEO Steve Jobs. His list of achievements is staggering, and his contribution to modern technology, digital media, and indeed the world as a whole, cannot be downplayed.\n\nWith his passing on October 5, 2011, readersdigest.ca looks back at some of his greatest achievements, and pays our respects to a digital pioneer who helped pave the way for a generation of technology, and possibilities, few could have imagined.\n\nInformações sobre pessoas famosas são recorrentes na mídia, divulgadas de forma impressa ou virtualmente. Em relação a Steve Jobs, esse texto propõe",
    "options": [
      "Expor as maiores conquistas da sua empresa.",
      "Descrever suas criações na área da tecnologia.",
      "Enaltecer sua contribuição para o mundo digital.",
      "Lamentar sua ausência na criação de novas tecnologias.",
      "Discutir o impacto de seu trabalho para a geração digital."
    ],
    "correctIndex": 2,
    "selectedOption": null,
    "answered": false,
    "materia": "Inglês"
  },
  {
    "question": "(Enem 2012) Quotes of the Day\n\nFriday, Sep. 02, 2011\n\n“There probably was a shortage of not just respect and boundaries but also love. But you do need, when they cross the line and break the law, to be very tough.”\n\nBritish Prime Minister DAVID CAMERON, arguing that those involved in the recent riots in England need “tough love” as he vows to “get to grips” with the country’s problem families.\n\nA respeito dos tumultos causados na Inglaterra em agosto de 2011, as palavras de alerta de David Cameron têm como foco principal",
    "options": [
      "Enfatizar a discriminação contra os jovens britânicos e suas famílias.",
      "Criticar as ações agressivas demonstradas nos tumultos pelos jovens.",
      "Estabelecer relação entre a falta de limites dos jovens e o excesso de amor.",
      "Reforçar a ideia de que os jovens precisam de amor, mas também de firmeza.",
      "Descrever o tipo de amor que gera problemas às famílias de jovens britânicos."
    ],
    "correctIndex": 3,
    "selectedOption": null,
    "answered": false,
    "materia": "Inglês"
  },
  {
    "question": "(Enem 2022) I tend the mobile now like an injured bird We text, text, text our significant words. I re-read your first, your second, your third, Look for your small xx, feeling absurd. The codes we send arrive with a broken chord. I try to picture your hands, their image is blurred. Nothing my thumbs press will ever be heard.",
    "options": ["contentamento com a interação virtual.", "zelo com o envio de mensagens.", "preocupação com a composição de textos.", "mágoa com o comportamento de alguém.", "insatisfação com uma forma de comunicação."],
    "correctIndex": 4,
    "selectedOption": null,
    "answered": false,
    "materia": "Inglês"
  },
  {
    "question": "(Enem 2022) A Tean's Viow of Social Media\n\n Instagram is made up of all photos and videos. There is the home page that showcases the posts from people you follow, an explore tab which offers posts from accounts all over the wold, and your own page, with a notification tab to show who likes and comments on your posts. It has some downsides though. It is known to make many people feel insecure or down about themselves because the platform shoncases the highlights of everyone's lives, while rarely showing the negatives. This can make one feel like their life is not going as well as others, contributing to the growing rates of anxiety or depression in many teens today. There is an underlying desire for acceptance through the number of likes or followers one has. O termo “downsides” introduz a ideia de que o Instagram é responsável por",
    "options": ["oferecer recursos de fotografia.", "divulgar problemas dos usuários.", "estimular aceitação dos seguidores.", "provocar ansiedade nos adolescentes.", "aproximar pessoas ao redor do mundo."],
    "correctIndex": 3,
    "selectedOption": null,
    "answered": false,
    "materia": "Inglês"
  },
  {
    "question": "“(Enem 2022) Two hundred years ago, Jane Austen lived in a world where single men boasted vast estates; single ladies were expected to speak several languages, sing and play the piano. In both cases, it was, of course, advantageous if you looked good too. So, how much has — or hasn't — changed? Dating apps opaquely outline the demands of today's relationship market; users ruminate long and hard over their choice of pictures and what they write in their biographies to hook in potential lovers, and that's just your own profile. What do you look for in a future partner's profile — potential signifiers of a popular personality, a good job, a nice car? These apps are a poignant reminder of the often classist atitudes we still adopt, as well as the financial and aesthetic expectations we demand from potential partners. O texto aborda relações interpessoais com o objetivo de",
    "options": ["problematizar o papel de gênero em casamentos modernos.", "apontar a relevância da educação formal na escolha de parceiros,", "comparar a expectativa de parceiros amorosos em épocas distintas.", "discutir o uso de aplicativos para proporcionar encontros românticos,", "valorizar a importância da aparência física na  seleção de pretendentes."],
    "correctIndex": 2,
    "selectedOption": null,
    "answered": false,
    "materia": "Inglês"
  },
  {
    "question": "(Enem PPL 2018)Most people today have a mobile phone. In fact, many people can't imagine how they ever got along without a portable phone. However, many people also complain about cell phone users. People complain about other people loudly discussing personal matters in public places. They complain when cell phones ring in movie theaters and concert halls. They complain about people driving too slow, and not paying attention to where they are going because they are talking on a cell phone. And they complain about people walking around talking to people who aren't there. Whenever a new communications technology becomes popular, it changes the way society is organized. Society has to invent rules for the polite way to use the new devices. Our social etiquette, our rules of politeness for cell phones, is still evolving. O uso de celulares em lugares públicos tem sido prática corrente. O texto aponta que essa prática tem gerado",
    "options": ["anseios por recursos para ampliar os benefícios dos dispositivos.", "reclamações sobre a falta de normas no comportamento dos usuários.", "questionamentos a respeito da dependência constante dessa tecnologia.", "discussões acerca da legislação para a comercialização de telefones.", "dúvidas dos usuários em relação ao manuseio de novos aparelhos."],
    "correctIndex": 1,
    "selectedOption": null,
    "answered": false,
    "materia": "Inglês"
  },
  {
    "question": "(Enem 2018) Lava Mae: Creating Showers on Wheels for the Homeless\n\nSan Francisco, according to recent city numbers, has 4,300 people living on the streets. Among the many problems the homeless face is little or no access to showers. San Francisco only has about 16 to 20 shower stalls to accommodate them. But Doniece Sandoval has made it her mission to change that. The 51-year-old former marketing executive started Lava Mae, a sort of showers on wheels, a new project that aims to turn decommissioned city buses into shower stations for the homeless. Each bus will have two shower stations and Sandoval expects that they'll be able to provide 2,000 showers a week. A relação dos vocábulos shower, bus e homeless, no texto, refere-se a",
    "options": ["empregar moradores de rua em lava a jatos para ônibus.", "criar acesso a banhos gratuitos para moradores de rua.", "comissionar sem-teto para dirigir os ônibus da cidade.", "exigir das autoridades que os ônibus municipais tenham banheiros.", "abrigar dois mil moradores de rua em ônibus que foram adaptados."],
    "correctIndex": 1,
    "selectedOption": null,
    "answered": false,
    "materia": "Inglês"
  },
  {
    "question": "(Enem 2010) The six-year molars are the first permanent teeth.\n\nThey are the “keystone” of the dental arch. They are also extremely susceptible to decay. Parents have to understand that these teeth are very important. Over 25% of 6 to 7 year old children have beginning cavities in one of the molars. The early loss of one of these molars causes serious problems in childhood and adult life. It is never easy for parents to make kids take care of their teeth. Even so, parents have to insist and never give up. O texto aborda uma temática inerente ao processo de desenvolvimento do ser humano, a dentição. Há informação quantificada na mensagem quando se diz que as cáries dos dentes mencionados",
    "options": ["acontecem em mais de 25% das crianças entre seis e sete anos.", "ocorrem em menos de 25% das crianças entre seis e sete anos.", "surgem em uma pequena minoria das crianças.", "começam em crianças acima dos 7 anos.", "podem levar dezenas de anos para ocorrer."],
    "correctIndex": 0,
    "selectedOption": null,
    "answered": false,
    "materia": "Inglês"
  },
  {
    question: "(Enem 2011) Last Monday was a really awful day. I got to school late because I had missed the bus. Then I had a Math test and did badly because I hadn't studied for it. Things went from bad to worse: while I was waiting for the bus home I realized I had lost my money so I had to walk home. I really wanted to go to the cinema with my parents that evening but by the time I got home they had already gone out. I put my dinner in the oven, went to watch TV and fell asleep. When I woke up an hour later, there was a terrible smell and smoke coming up the stairs: I had forgotten to take my dinner out of the oven. The intention of the narrator in this text is",
    options: [
    'descrever o incidente na cozinha.',
    'justificar a perda de uma prova.',
    'lamentar a perda da aula.',
    'reclamar do atraso do ônibus.',
    'relatar um dia de problemas.'
    ],
    correctIndex: 4,
    selectedOption: null,
    answered: false,
    materia: 'Inglês'
  },
  {
    "question": "(ENEM 2014) Turning Brown\nA four-year-old boy was eating an apple in the back seat of the car, when he asked, 'Daddy, why is my apple turning brown?' 'Because,' his dad explained, 'after you ate the skin off, the meat of the apple came into contact with the air, which caused it to oxidize, thus changing the molecular structure and turning it into a different color.' There was a long silence. Then the son asked softly, 'Daddy, are you talking to me?' Considerando os participantes da conversa nessa piada, nota-se que o efeito de humor é obtido em função",
    "options": [
      "da dificuldade que o pai estava enfrentando para dar uma resposta ao filho.",
      "de o pai dizer que a maçã tem carne e que muda de cor em contato com o ar.",
      "de um menino de quatro anos entender uma explicação científica sobre a oxidação.",
      "do fato de a criança não saber por que a maçã que estava comendo era marrom.",
      "da escolha inadequada do tipo de linguagem para se conversar com uma criança."
    ],
    "correctIndex": 4,
    "selectedOption": null,
    "answered": false,
    "materia": "Inglês"
  },
  {
    "question": "(ENEM 2014) I read a study that measured the efficiency of I locomotion for various species on the planet. The condor used the least energy to move a kilometer. Humans came in with a rather unimpressive showing about a third of the way down the list ... That didn't look so good, but then someone at Scientific American had the insight to test the efficiency of locomotion for a man on a bicycle. And a man on a bicycle blew the condor away. That's what a computer is to me: the computer is the most remarkable tool that we've ever come up with. It's the equivalent of a bicycle for our minds. Ao abordar o deslocamento de várias espécies, com base em um estudo que leu, Steve Jobs apresenta o computador como uma ferramenta que",
    "options": [
      "amplia a quantidade de energia gasta no planeta.",
      "alcança a mesma velocidade de uma bicicleta.",
      "altera a velocidade com a qual nos movemos.",
      "torna os meios de transporte mais eficientes.",
      "aumenta o potencial de nossas mentes."
    ],
    "correctIndex": 4,
    "selectedOption": null,
    "answered": false,
    "materia": "Inglês"
  },
  {
    "question": "(ENEM 2014) Tennesse Mountain Properties\nDescription\nOwn a renovated house for less than $290 per month!!!!!!!! New windows, siding, flooring (laminate throughout and tile in entry way and bathroom), kitchen cabinets, counter top, back door, fresh paint and laundry on main floor. Heat bills are very low due to a good solid house and an energy efficient furnace. Em jornais, há diversos anúncios que servem aos leitores. O conteúdo do anúncio veiculado por este texto interessará a alguém que esteja procurando",
    "options": [
      "emprego no setor imobiliário.",
      "imóvel residencial para compra.",
      "serviço de reparos em domicílio.",
      "pessoa para trabalho doméstico.",
      "curso de decorador de interiores."
    ],
    "correctIndex": 1,
    "selectedOption": null,
    "answered": false,
    "materia": "Inglês"
  },
  {
    "question": "(ENEM 2016) 36 hours in Buenos Aires\n\nContemporary Argentine history is a roller coaster of financial booms and cracks, set to gripping political soap operas. But through all the highs and lows, one thing has remained constant: Buenos Aires’s graceful elegance and cosmopolitan cool. This attractive city continues to draw food lovers, design buffs and party people with its riotous night life, fashion-forward styling and a favorable exchange rate. Even with the uncertain economy, the creative energy and enterprising spirit of Porteños, as residents are called, prevail — just look to the growing ranks of art spaces, boutiques, restaurants and hotels.\nNesse artigo de jornal, Buenos Aires é apresentada como a capital argentina, que",
    "options": [
      "foi objeto de novelas televisivas baseadas em sua vida noturna e artística.",
      "manteve sua elegância e espírito cosmopolita, apesar das crises econômicas.",
      "teve sua energia e aspecto empreendedor ofuscados pela incerteza da economia.",
      "foi marcada historicamente por uma vida financeira estável, com repercussão na arte.",
      "parou de atrair apreciadores da gastronomia, devido ao alto valor de sua moeda."
    ],
    "correctIndex": 1,
    "selectedOption": null,
    "answered": false,
    "materia": "Inglês"
  },
  {
    "question": "(ENEM 2016) On the Meaning of Being Chinese\n\nEthnically speaking, I feel I am complicated to classify, but who isn’t, right? To me, being Chinese-Brazilian in America means a history of living in three opposite cultures, and sometimes feeling that I did not belong in neither, a constant struggle that immigrants, and national citizens, face when their appearance is foreign to natives in the country. Jokingly, I say that I am Asian in America, Brazilian in China, and a “gringa” in Brazil. Nevertheless, 1 believe that dealing with these hard to reconcile extremes have somehow helped me to become more comfortable with my identity.\nNesse fragmento, Beleza Li resume sua experiência de vida ao descrever a complexidade em",
    "options": [
      "viver como imigrante em um país asiático.",
      "definir quem ela é no que concerne à etnia.",
      "compreender as culturas que a constituem.",
      "lidar com brincadeiras sobre sua aparência.",
      "lutar contra a discriminação nos Estados Unidos."
    ],
    "correctIndex": 1,
    "selectedOption": null,
    "answered": false,
    "materia": "Inglês"
  },
  {
    "question": "(ENEM 2017) The Four Oxen and the Lion\n\nA Lion used to prowl about a field in which Four Oxen used to live. Many a time he tried to attack them; but whenever he came near, they turned their tails to one another, so that whichever way he approached them he was met by the horns of one of them. At last, however, they quarreled among themselves, and each went off to pasture alone in a separate corner of the field. Then the Lion attacked them one by one and soon made an end of all four.\nA fábula The Four Oxen and the Lion ilustra um preceito moral, como se espera em textos desse gênero. Essa moral, podendo ser compreendida como o tema do texto, está expressa em:",
    "options": [
      "O mais forte sempre vence.",
      "A união faz a força.",
      "A força carrega a justiça nas costas.",
      "O ataque é a melhor defesa.",
      "O inimigo da vida é a morte."
    ],
    "correctIndex": 1,
    "selectedOption": null,
    "answered": false,
    "materia": "Inglês"
  },
  {
    "question": "(ENEM 2017) One of the things that made an incredible impression on me in the film was Frida’s comfort in and celebration of her own unique beauty. She didn’t try to fit into conventional ideas or images about womanhood or what makes someone or something beautiful. Instead, she fully inhabited her own unique gifts, not particularly caring what other people thought. She was magnetic and beautiful in her own right. She painted for years, not to be a commercial success or to be discovered, but to express her own inner pain, joy, family, love and culture. She absolutely and resolutely was who she was. The trueness of her own unique vision and her ability to stand firmly in her own truth was what made her successful in the end. A autora desse comentário sobre o filme Frida mostra-se impressionada com o fato de a pintora",
    "options": [
      "ter uma aparência exótica.",
      "vender bem a sua imagem.",
      "ter grande poder de sedução.",
      "assumir sua beleza singular.",
      "recriar-se por meio da pintura."
    ],
    "correctIndex": 3,
    "selectedOption": null,
    "answered": false,
    "materia": "Inglês"
  },
  {
    "question": "(ENEM 2015) Why am I compelled to write? Because the writing saves me from this complacency I fear. Because I have no choice. Because I must keep the spirit of my revolt and myself alive. Because the world I create in the writing compensates for what the real world does not give me. By writing I put order in the world, give it a handle so I can grasp it. Gloria Evangelina Anzaldúa, falecida em 2004, foi uma escritora americana de origem mexicana que escreveu sobre questões culturais e raciais. Na citação, o intuito da autora é evidenciar as",
    "options": [
      "razões pelas quais ela escreve.",
      "compensações advindas da escrita.",
      "possibilidades de mudar o mundo real.",
      "maneiras de ela lidar com seus medos.",
      "escolhas que ela faz para ordenar o mundo."
    ],
    "correctIndex": 0,
    "selectedOption": null,
    "answered": false,
    "materia": "Inglês"
  },
  {
    "question": "(ENEM 2015) My brother the star, my mother the earth my father the sun, my sister the moon, to my life give beauty, to my body give strength, to my corn give goodness, to my house give peace, to my spirit give truth, to my elders give wisdom.",
    "options": [
      "transmissão de hábitos alimentares entre gerações.",
      "dependência da sabedoria de seus ancestrais.",
      "representação do corpo em seus rituais.",
      "importância dos elementos da natureza.",
      "preservação da estrutura familiar."
    ],
    "correctIndex": 3,
    "selectedOption": null,
    "answered": false,
    "materia": "Inglês"
  },
  {
    "question": "(ENEM 2014) The Road Not Taken (by Robert Frost)\n\nTwo roads diverged in a wood, and I — I took the one less traveled by, And that has made all the difference.",
    "options": [
      "festeja o fato de ter sido ousado na escolha que fez em sua vida.",
      "lamenta por ter sido um viajante que encontrou muitas bifurcações.",
      "viaja muito pouco e que essa escolha fez toda a diferença em sua vida.",
      "reconhece que as dificuldades em sua vida foram todas superadas.",
      "percorre várias estradas durante as diferentes fases de sua vida."
    ],
    "correctIndex": 0,
    "selectedOption": null,
    "answered": false,
    "materia": "Inglês"
  },
  

  //Biologia

  {
    "question": "(Enem 2021) O plantio por estaquia é um método de propagação de plantas no qual partes de um espécime são colocadas no solo para produzir novas gerações. Na floricultura, é comum utilizar o caule das roseiras para estaquia, pois a propagação da planta é positiva em razão da aplicação de auxinas na porção inferior do caule.\n\nA utilização de auxinas no método de estaquia das roseiras contribui para",
    "options": ["Floração da planta.", "Produção de gemas laterais.", "Formação de folhas maiores.", "Formação de raízes adventícias.", "Produção de compostos energéticos."],
    "correctIndex": 3,
    "selectedOption": null,
    "answered": false,
    "materia": "Biologia"
  },
  {
    "question": "(Enem Digital 2020) A ampla diversidade genética é uma característica presente nas plantas fanerógamas, que ocorreu em razão da presença de estruturas reprodutivas que lhes garantiram o sucesso adaptativo. Os insetos contribuem para a manutenção e o aumento da variabilidade genética, ao transportarem diretamente para o órgão reprodutivo da flor uma importante estrutura desse grupo vegetal.\n\nQual estrutura vegetal carregada pelos insetos está diretamente relacionada ao incremento do referido processo nesse grupo vegetal?",
    "options": [
      "Arquegônio, que protege o embrião multicelular",
      "Broto, que propaga vegetativamente as plantas",
      "Fruto, que garante uma maior eficiência na dispersão",
      "Grão de pólen, que favorece a fecundação cruzada",
      "Semente alada, que favorece a dispersão aérea"
    ],
    "correctIndex": 3,
    "selectedOption": null,
    "answered": false,
    "materia": "Biologia"
  },
  {
    "question": "(Enem PPL 2020) As plantas, em sua fase de crescimento, necessitam de grande quantidade de carbono, sequestrado pela fotossíntese, para a produção de biomassa.\n\nO sequestro de carbono pelas plantas é aumentado",
    "options": [
      "Reciclando papel.",
      "Mantendo intactas as florestas nativas.",
      "Fazendo o replantio das áreas degradadas.",
      "Evitando a queima de madeira e de áreas de floresta.",
      "Substituindo a madeira de bens duráveis por materiais alternativos."
    ],
    "correctIndex": 2,
    "selectedOption": null,
    "answered": false,
    "materia": "Biologia"
  },
  {
    "question": "(Enem 2020) Na indústria farmacêutica, é muito comum o emprego de substâncias de revestimento em medicamentos de uso oral, pois trazem uma série de benefícios como alteração de sabor em medicamentos que tenham gosto ruim, melhoria da assimilação do composto, entre outras ações. Alguns compostos poliméricos à base do polissacarídeo celulose são utilizados para garantir que o fármaco somente seja liberado quando em contato com soluções aquosas cujo pH se encontre próximo da faixa da neutralidade.\n\nQual é a finalidade do uso desse revestimento à base de celulose?",
    "options": [
      "Diminuir a absorção do princípio ativo no intestino.",
      "Impedir que o fármaco seja solubilizado no intestino.",
      "Garantir que o fármaco não seja afetado pelas secreções gástricas.",
      "Permitir a liberação do princípio ativo pela ação das amilases salivares.",
      "Facilitar a liberação do fármaco pela ação dos sais biliares sobre o revestimento."
    ],
    "correctIndex": 2,
    "selectedOption": null,
    "answered": false,
    "materia": "Química"
  },
  {
    "question": "(Enem 2020) Plantas pioneiras são as que iniciam o processo natural de cicatrização de uma área desprovida de vegetação. Em geral, têm pequeno porte e crescem muito rápido. Desenvolvem-se à pleno sol e são pouco exigentes quanto às condições do solo. Produzem grande quantidade de sementes e possuem ciclo de vida curto.\n\nEssas plantas são importantes em um projeto de restauração ambiental, pois promovem, no solo",
    "options": [
      "Aumento da incidência de luz solar.",
      "Diminuição da absorção de água.",
      "Estabilização da umidade.",
      "Elevação de temperatura.",
      "Liberação de oxigênio."
    ],
    "correctIndex": 2,
    "selectedOption": null,
    "answered": false,
    "materia": "Biologia"
  },
  {
    "question": "(Enem Digital 2020) Um produtor de morangos notou, no início da manhã, que em alguns pontos das extremidades das folhas dos morangueiros ocorriam gotículas de água. Procurando informação a respeito do fenômeno, o agricultor descobre que isso é também observado em outras plantas herbáceas de pequeno porte.\n\nEsse fenômeno fisiológico ocorre em condições de elevada umidade do ar e",
    "options": [
      "Escassez de sais minerais.",
      "Abundante suprimento hídrico.",
      "Abundante período de transpiração.",
      "Ausência de resistência estomática.",
      "Ausência de substâncias impermeabilizantes."
    ],
    "correctIndex": 1,
    "selectedOption": null,
    "answered": false,
    "materia": "Biologia"
  },
  {
    "question": "(Enem 2020 PPL) A irradiação e o sucesso evolutivo das angiospermas estão associados à ação de animais que atuam na polinização de suas flores, principalmente os insetos. Nessa relação, os insetos foram e ainda são beneficiados com alimento.\n\nPara as angiospermas, essa coevolução foi vantajosa por",
    "options": [
      "Reduzir a ação dos herbívoros.",
      "Reduzir a competição interespecífica.",
      "Aumentar sua variabilidade genética.",
      "Aumentar a produção de grãos de pólen.",
      "Aumentar a independência da água para reprodução."
    ],
    "correctIndex": 2,
    "selectedOption": null,
    "answered": false,
    "materia": "Biologia"
  },
  {
    "question": "(Enem 2020 PPL) Um anatomista vegetal, examinando os tecidos de uma espécie de angiosperma, evidenciou a presença de:\n\nI. epiderme com cutícula fina;\nII. aerênquima bem desenvolvido;\nIII. feixes vasculares pouco desenvolvidos;\nIV. estômatos na face superior das folhas.\n\nEm que local pode ser encontrado esse vegetal?",
    "options": [
      "Em uma restinga, ambiente com solo arenoso e alta luminosidade.",
      "Em um ambiente aquático, onde há grande disponibilidade hídrica.",
      "No cerrado, ambiente com solo pobre em nutrientes e sujeito a queimadas.",
      "Em uma floresta, ambiente com boa disponibilidade hídrica e rica diversidade.",
      "Em um afloramento rochoso, ambiente com pouco solo e muita luminosidade."
    ],
    "correctIndex": 1,
    "selectedOption": null,
    "answered": false,
    "materia": "Biologia"
  },
  {
    "question": "(Enem 2018) O deserto é um bioma que se localiza em regiões de pouca umidade. A fauna é, predominantemente, composta por animais roedores, aves, répteis e artrópodes. Uma adaptação, associada a esse bioma, presente nos seres vivos dos grupos citados é o(a)",
    "options": [
      "Existência de numerosas glândulas sudoríparas na epiderme.",
      "Eliminação de excretas nitrogenadas de forma concentrada.",
      "Desenvolvimento do embrião no interior de ovo com casca.",
      "Capacidade de controlar a temperatura corporal.",
      "Respiração realizada por pulmões foliáceos."
    ],
    "correctIndex": 1,
    "selectedOption": null,
    "answered": false,
    "materia": "Biologia"
  },
  {
    "question": "(Enem 2018) O cruzamento de duas espécies da família das Anonáceas, a cherimoia (Annona cherimola) com a fruta-pinha (Annona squamosa), resultou em uma planta híbrida denominada de atemoia. Recomenda-se que o seu plantio seja por meio de enxertia.\n\nUm dos benefícios dessa forma de plantio é a",
    "options": [
      "Ampliação da variabilidade genética.",
      "Produção de frutos das duas espécies.",
      "Manutenção do genótipo da planta híbrida.",
      "Reprodução de clones das plantas parentais.",
      "Modificação do genoma decorrente da transgenia."
    ],
    "correctIndex": 2,
    "selectedOption": null,
    "answered": false,
    "materia": "Biologia"
  },
  {
    "question": "(Enem 2016 PPL) Em uma aula de biologia sobre formação vegetal brasileira, a professora destacou que, em uma região, a flora convive com condições ambientais curiosas. As características dessas plantas não estão relacionadas com a falta de água, mas com as condições do solo, que é pobre em sais minerais, ácido e rico em alumínio. Além disso, essas plantas possuem adaptações ao fogo.\n\nAs características adaptativas das plantas que correspondem à região destacada pela professora são:",
    "options": [
      "Raízes escoras e respiratórias.",
      "Raízes tabulares e folhas largas.",
      "Casca grossa e galhos retorcidos.",
      "Raízes aéreas e perpendiculares ao solo.",
      "Folhas reduzidas ou modificadas em espinhos."
    ],
    "correctIndex": 2,
    "selectedOption": null,
    "answered": false,
    "materia": "Biologia"
  },
  {
    "question": "(Enem 2021) O rompimento da barragem de rejeitos de mineração no município mineiro de Mariana e o derramamento de produtos tóxicos nas águas do Rio Doce, ocorridos em 2015, ainda têm consequências para os organismos que habitam o Parque Nacional Marinho de Abrolhos, localizado a mais de 1 000 quilômetros de distância. Esse desastre ambiental afetou o fitoplâncton, as esponjas, as algas macroscópicas, os peixes herbívoros e os golfinhos.\n\nConcentrações mais elevadas dos compostos citados são encontradas em",
    "options": [
      "Esponjas.",
      "Golfinhos.",
      "Fitoplâncton.",
      "Peixes herbívoros.",
      "Algas macroscópicas."
    ],
    "correctIndex": 1,
    "selectedOption": null,
    "answered": false,
    "materia": "Biologia"
  },
  {
    "question": "(Enem 2021) Uma escola iniciou o processo educativo para implantação da coleta seletiva e destino de materiais recicláveis. Para atingir seus objetivos, a instituição planejou:\n\n1) Sensibilizar a comunidade escolar, desenvolvendo atividades em sala e extraclasse de maneira contínua;\n\n2) capacitar o pessoal responsável pela limpeza da escola quanto aos novos procedimentos adotados com a coleta seletiva; e\n\n3) distribuir coletores de materiais recicláveis específicos nas salas, pátio e outros ambientes para acondicionamento dos resíduos.\n\nPara completar a ação proposta no ambiente escolar, o que falta ser inserido no planejamento?",
    "options": [
      "Realizar campanhas educativas de sensibilização em bairros vizinhos para fortalecer a coleta seletiva.",
      "Firmar parceria com a prefeitura ou cooperativa de catadores para recolhimento dos materiais recicláveis e destinação apropriada.",
      "Organizar visitas ao lixão ou aterro local para identificar aspectos importantes sobre a disposição final do lixo.",
      "Divulgar na rádio local, no local impresso e nas redes sociais que a escola está realizando a coleta seletiva.",
      "Colocar recipientes coletores de lixo reciclável fora da escola para entrega voluntária pela população."
    ],
    "correctIndex": 1,
    "selectedOption": null,
    "answered": false,
    "materia": "Biologia"
  },
  {
    "question": "(Enem 2021) A curcumina, uma das substâncias que confere a cor alaranjada ao açafrão, pode auxiliar no combate à dengue quando adicionada à água de criadouros do mosquito transmissor. Essa substância acumula-se no intestino do inseto após ser ingerida com a água do criadouro e, quando ativada pela luz, induz a produção de espécies reativas de oxigênio que danificam de forma fatal o tecido do tubo digestório.\n\nA forma de combate relatada tem como atividade o(a)",
    "options": [
      "Morte do indivíduo adulto.",
      "Redução da eclosão dos ovos.",
      "Comprometimento da metamorfose.",
      "Impedimento do desenvolvimento da larva.",
      "Repelência da forma transmissora da doença."
    ],
    "correctIndex": 3,
    "selectedOption": null,
    "answered": false,
    "materia": "Biologia"
  },
  {
    "question": "(Enem 2021) Estudo aponta que a extinção de preguiças-gigantes, cuja base da dieta eram frutos e sementes, provocou impactos consideráveis na vegetação do Pantanal brasileiro. A flora, embora não tenha desaparecido, tornou-se menos abundante que no passado, além de ocupar áreas mais restritas.\n\nO evento descrito com a flora ocorreu em razão da redução",
    "options": [
      "Da produção de flores.",
      "Do tamanho das plantas.",
      "De fatores de disseminação das sementes.",
      "Da quantidade de semente por fruto.",
      "Dos hábitats disponíveis para as plantas."
    ],
    "correctIndex": 2,
    "selectedOption": null,
    "answered": false,
    "materia": "Biologia"
  },
  {
    "question": "(Enem Digital 2020) A rotação de culturas, juntamente com a cobertura permanente e o mínimo revolvimento do solo, compõem os princípios básicos do sistema de plantio direto. O aumento da diversidade biológica do solo contribui para a estabilidade da produção agrícola por causa de diversos fatores, entre eles o processo de fixação biológica de nitrogênio, realizado por bactérias.\n\nNesse processo biológico, ocorre a transformação de",
    "options": [
      "N2 em NH3.",
      "NO3− em N2.",
      "NH3 em NH4+.",
      "NO2− em NO3−.",
      "NH4+ em NO2−."
    ],
    "correctIndex": 0,
    "selectedOption": null,
    "answered": false,
    "materia": "Biologia"
  },
  {
    "question": "(Enem Digital 2020) Gralha-do-cerrado (Cyanocorax cristatellus) é uma espécie de ave que tem um característico topete frontal alongado, plumagem azul-escura, parte posterior do pescoço e garganta pretos, barriga e ponta da cauda brancas. Alcança até 35 centímetros de comprimento. A espécie é onívora e sua ampla dieta inclui frutos, insetos, sementes, pequenos répteis e ovos de outras espécies de aves.\n\nAlém das características morfológicas do animal, a descrição da gralha-do-cerrado diz respeito a seu",
    "options": [
      "Hábitat.",
      "Ecótopo.",
      "Nível trófico.",
      "Nicho ecológico.",
      "Ecossistema."
    ],
    "correctIndex": 3,
    "selectedOption": null,
    "answered": false,
    "materia": "Biologia"
  },
  {
    "question": "(Enem Digital 2020) A perfuração de poços para a extração de petróleo causa soterramento do leito submarino, contaminação química e aumento da turbidez da água. Além disso, o vazamento desses hidrocarbonetos gera efeitos adversos, em especial no metabolismo de organismos aquáticos, influenciando as cadeias alimentares de ecossistemas marinhos. Essas consequências negativas advêm das propriedades do petróleo, uma mistura oleosa de substâncias orgânicas, de coloração escura e menos densa que a água.\n\nA consequência do vazamento dessa mistura na produtividade primária do ecossistema é o(a)",
    "options": [
      "Redução da atividade do fitoplâncton, em decorrência da alteração na zona fótica.",
      "Intoxicação dos animais filtradores, em decorrência da absorção de óleo.",
      "Bioacumulação do óleo no zooplâncton, por causa da sua agregação.",
      "Mortandade dos peixes, causada pela obstrução das suas brânquias.",
      "Dizimação da população de bentônicos, pelo seu soterramento."
    ],
    "correctIndex": 0,
    "selectedOption": null,
    "answered": false,
    "materia": "Biologia"
  },
  {
    "question": "(Enem PPL 2020) O Protocolo de Montreal é um tratado internacional que diz respeito à defesa do meio ambiente. Uma de suas recomendações é a redução da utilização de substâncias propelentes, como os CFCs (Cloro-Flúor-Carbono), em aerossóis e aparelhos de refrigeração.\n\nEssa recomendação visa",
    "options": [
      "Evitar a chuva ácida.",
      "Prevenir a inversão térmica.",
      "Preservar a camada de ozônio.",
      "Controlar o aquecimento global.",
      "Impedir a formação de ilhas de calor."
    ],
    "correctIndex": 2,
    "selectedOption": null,
    "answered": false,
    "materia": "Biologia"
  },
  {
    "question": "(Enem PPL 2020) Uma atividade que vem crescendo e tem se tornado uma fonte de renda para muitas pessoas é o recolhimento das embalagens feitas com alumínio. No Brasil, atualmente, mais de 95% dessas embalagens são recicladas para fabricação de outras novas.\n\nO interesse das fábricas de embalagens no uso desse material reciclável ocorre porque o(a)",
    "options": [
      "Reciclagem resolve o problema de desemprego da população local.",
      "Produção de embalagens a partir de outras já usadas é mais fácil e rápida.",
      "Alumínio das embalagens feitas de material reciclado é de melhor qualidade.",
      "Compra de matéria-prima para confecção de embalagens de alumínio não será mais necessária.",
      "Custo com a compra de matéria-prima para a produção de embalagens de alumínio é reduzido."
    ],
    "correctIndex": 4,
    "selectedOption": null,
    "answered": false,
    "materia": "Biologia"
  },
  {
    "question": "(Enem 2020) Megaespectáculos com queima de grande quantidade de fogos de artifício em festas de final de ano são muito comuns no Brasil. Após a queima, grande quantidade de material particulado permanece suspensa no ar. Entre os resíduos, encontram-se compostos de sódio, potássio, bário, cálcio, chumbo, antimônio, cromo, além de percloratos e gases, como os dióxidos de nitrogênio e enxofre.\n\nAs substâncias resultantes da queima de fogos de artifício",
    "options": [
      "são inflamáveis.",
      "ainda são explosivos.",
      "Sódio e o potássio são os principais responsáveis pela toxicidade do produto da queima.",
      "contêm metais pesados e tóxicos que resultam em poluição atmosférica.",
      "o material particulado gerado se deposita na superfície das folhas das plantas impedindo os processos de respiração celular."
    ],
    "correctIndex": 3,
    "selectedOption": null,
    "answered": false,
    "materia": "Biologia"
  },
  {
    "question": "(Enem 2020) Grandes reservatórios de óleo leve de melhor qualidade e que produz petróleo mais fino foram descobertos no litoral brasileiro numa camada denominada pré-sal, formada há 150 milhões de anos.\n\nA utilização desse recurso energético acarreta para o ambiente um desequilíbrio no ciclo do",
    "options": [
      "Nitrogênio, devido à nitrificação ambiental transformando amônia em nitrito.",
      "Nitrogênio, devido ao aumento dos compostos nitrogenados no ambiente terrestre.",
      "Carbono, devido ao aumento dos carbonatos dissolvidos no ambiente marinho.",
      "Carbono, devido à liberação das cadeias carbônicas aprisionadas abaixo dos sedimentos.",
      "Fósforo, devido à liberação dos fosfatos acumulados no ambiente marinho."
    ],
    "correctIndex": 0,
    "selectedOption": null,
    "answered": false,
    "materia": "Biologia"
  },
  {
    "question": "(Enem 2020) O dióxido de carbono passa para o estado sólido (gelo seco) a -78 °C e retorna ao estado gasoso à temperatura ambiente. O gás é facilmente solubilizado em água, capaz de absorver radiação infravermelha da superfície da terra e não conduz eletricidade. Ele é utilizado como matéria-prima para a fotossíntese até o limite de saturação. Após a fixação pelos organismos autotróficos, o gás retoma ao meio ambiente pela respiração aeróbica, fermentação, decomposição ou por resíduos industriais, queima de combustíveis fósseis e queimadas. Apesar da sua importância ecológica, seu excesso causa perturbações no equilíbrio ambiental.\n\nConsiderando as propriedades descritas, o aumento atmosférico da substância afetará os organismos aquáticos em razão da",
    "options": [
      "Redução do potencial hidrogeniônico da água.",
      "Restrição da aerobiose pelo excesso de poluentes.",
      "Diminuição da emissão de oxigênio pelos autótrofos.",
      "Limitação de transferência de energia entre os seres vivos.",
      "Retração dos oceanos pelo congelamento do gás nos polos."
    ],
    "correctIndex": 0,
    "selectedOption": null,
    "answered": false,
    "materia": "Biologia"
  },
  {
    "question": "(Enem 2021) A deficiência de lipase ácida lisossômica é uma doença hereditária associada a um gene do cromossomo 10. Os pais dos pacientes podem não saber que são portadores dos genes da doença até o nascimento do primeiro filho afetado. Quando ambos os progenitores são portadores, existe uma chance, em quatro, de que seu bebê possa nascer com essa doença.\n\nEssa é uma doença hereditária de caráter",
    "options": [
      "Recessivo.",
      "Dominante.",
      "Codominante.",
      "Poligênico.",
      "Polialélico."
    ],
    "correctIndex": 0,
    "selectedOption": null,
    "answered": false,
    "materia": "Biologia"
  },
  {
    "question": "(Enem Digital 2020) Alterações no genoma podem ser ocasionadas por falhas nos mecanismos de cópia e manutenção do DNA, que ocorrem aleatoriamente. Assim, a cada ciclo de replicação do DNA, existe uma taxa de erro mais ou menos constante de troca de nucleotídeos, independente da espécie. Partindo-se desses pressupostos, foi construída uma árvore filogenética de alguns mamíferos, conforme a figura, na qual o comprimento da linha horizontal é proporcional ao tempo de surgimento da espécie a partir de seu ancestral mais próximo.\n\nQual espécie é geneticamente mais semelhante ao seu ancestral mais próximo?",
    "options": [
      "Cavalo",
      "Ovelha",
      "Veado",
      "Porco",
      "Vaca"
    ],
    "correctIndex": 4,
    "selectedOption": null,
    "answered": false,
    "materia": "Biologia"
  },
  {
    "question": "(Enem Digital 2020) Fenômenos epigenéticos levam a modificações do DNA e das histonas, que influenciam o remodelamento da cromatina e, consequentemente, a disponibilização ou não de genes para a transcrição.\n\nEsses fenômenos atuam na",
    "options": [
      "Regulação da expressão gênica.",
      "Alteração nas sequências de bases.",
      "Correção de mutações em determinados genes.",
      "Associação dos ribossomos ao RNA mensageiro.",
      "Alteração nas sequências dos aminoácidos das histonas"
    ],
    "correctIndex": 0,
    "selectedOption": null,
    "answered": false,
    "materia": "Biologia"
  },
  {
    "question": "(Enem Digital 2020) Os frutos da pupunha têm cerca de 1g em populações silvestres no Acre, mas chegam a 70 g em plantas domesticadas por populações indígenas. No princípio, porém, a domesticação não era intencional. Os grupos humanos apenas identificavam vegetais mais saborosos ou úteis, e sua propagação se dava pelo descarte de sementes para perto dos sítios habitados.\n\nA mudança de fenótipo (tamanho dos frutos) nas populações domesticadas de pupunha deu-se porque houve",
    "options": [
      "Introdução de novos genes.",
      "Redução da pressão de mutação.",
      "Diminuição da uniformidade genética.",
      "Aumento da frequência de alelos de interesse.",
      "Expressão de genes de resistência a patógenos."
    ],
    "correctIndex": 3,
    "selectedOption": null,
    "answered": false,
    "materia": "Biologia"
  },
  {
    "question": "(Enem 2019) Com base nos experimentos de plantas de Mendel, foram estabelecidos três princípios básicos, que são conhecidos como leis da uniformidade, segregação e distribuição independente. A lei da distribuição independente refere-se ao fato de que os membros de pares diferentes de genes segregam-se independentemente, uns dos outros, para a prole.\n\nHoje, sabe-se que isso nem sempre é verdade. Por quê?",
    "options": [
      "Distribuição depende do caráter de dominância ou recessividade do gene.",
      "Os organismos nem sempre herdam cada um dos genes de cada um dos genitores.",
      "As alterações cromossômicas podem levar a falhas na segregação durante a meiose.",
      "Os genes localizados fisicamente próximos no mesmo cromossomo tendem a ser herdados juntos.",
      "O cromossomo que contém dois determinados genes pode não sofrer a disjunção na primeira fase da meiose."
    ],
    "correctIndex": 3,
    "selectedOption": null,
    "answered": false,
    "materia": "Biologia"
  },
  {
    "question": "(Enem 2018) Um estudante relatou que o mapeamento do DNA da cevada foi quase todo concluído e seu código genético desvendado. Chamou atenção para o número de genes que compõem esse código genético e que a semente da cevada, apesar de pequena, possui um genoma mais complexo que o humano, sendo boa parte desse código constituída de sequências repetidas. Nesse contexto, o conceito de código genético está abordado de forma equivocada.\n\nCientificamente esse conceito é definido como",
    "options": [
      "Trincas de nucleotídeos que codificam os aminoácidos.",
      "Localização de todos os genes encontrados em um genoma.",
      "Codificação de sequências repetidas presentes em um genoma.",
      "Conjunto de todos os RNAS mensageiros transcritos em um organismo.",
      "Todas as sequências de pares de bases presentes em um organismo."
    ],
    "correctIndex": 0,
    "selectedOption": null,
    "answered": false,
    "materia": "Biologia"
  },
  {
    "question": "(Enem 2018) O cruzamento de duas espécies da família das Anonáceas, a cherimoia (Annona cherimola) com a fruta-pinha (Annona squamosa), resultou em uma planta híbrida denominada de atemoia. Recomenda-se que o seu plantio seja por meio de enxertia.\n\nUm dos benefícios dessa forma de plantio é a",
    "options": [
      "Ampliação da variabilidade genética.",
      "Produção de frutos das duas espécies.",
      "Manutenção do genótipo da planta híbrida.",
      "Reprodução de clones das plantas parentais.",
      "Modificação do genoma decorrente da transgenia."
    ],
    "correctIndex": 2,
    "selectedOption": null,
    "answered": false,
    "materia": "Biologia"
  },
  {
    "question": "(Enem 2017) A distrofia muscular Duchenne (DMD) é uma doença causada por uma mutação em um gene localizado no cromossomo X. Pesquisadores estudaram uma família na qual gêmeas monozigóticas eram portadoras de um alelo mutante recessivo para esse gene (heterozigóticas). O interessante é que uma das gêmeas apresentava o fenótipo relacionado ao alelo mutante, isto é, DMD, enquanto a sua irmã apresentava fenótipo normal.\n\nA diferença na manifestação da DMD entre as gêmeas pode ser explicada pela",
    "options": [
      "Dominância incompleta do alelo mutante em relação ao alelo normal.",
      "Falha na separação dos cromossomos X no momento da separação dos dois embriões.",
      "Recombinação cromossômica em uma divisão celular embrionária anterior à separação dos dois embriões.",
      "Inativação aleatória de um dos cromossomos X em fase posterior à divisão que resulta nos dois embriões.",
      "Origem paterna do cromossomo portador do alelo mutante em uma das gêmeas e origem materna na outra."
    ],
    "correctIndex": 3,
    "selectedOption": null,
    "answered": false,
    "materia": "Biologia"
  },

  //História

  {
    "question": "(Enem 2021) Eu, Dom João, pela graça de Deus, faço saber a V. Mercê que me aprouve banir para essa cidade vários ciganos — homens, mulheres e crianças — devido ao seu escandaloso procedimento neste reino. Tiveram ordem de seguir em diversos navios destinados a esse porto, e, tendo eu proibido, por lei recente, o uso da sua língua habitual, ordeno a V. Mercê que cumpra essa lei sob ameaça de penalidades, não permitindo que ensinem dita língua a seus filhos, de maneira que daqui por diante o seu uso desapareça.\n\nA ordem emanada da Coroa portuguesa para sua colônia americana, em 1718, apresentava um tratamento da identidade cultural pautado em",
    "options": [
      "Converter grupos infiéis à religião oficial.",
      "Suprimir formas divergentes de interação social.",
      "Evitar envolvimento estrangeiro na economia local.",
      "Reprimir indivíduos engajados em revoltas nativistas.",
      "Controlar manifestações artísticas de comunidades autóctones."
    ],
    "correctIndex": 1,
    "selectedOption": null,
    "answered": false,
    "materia": "História"
  },
  {
    "question": "(Enem 2020) O movimento sedicioso ocorrido na capitania de Pernambuco, no ano 1817, foi analisado de formas diferentes por dois meios de comunicação daquela época. O Correio Braziliense apontou para o fato de ser “a comoção no Brasil motivada por um descontentamento geral, e não por maquinações de alguns indivíduos”. Já a Gazeta do Rio de Janeiro considerou o movimento como um “pontual desvio de norma, apenas uma 'mancha' nas 'páginas da História Portuguesa', tão distinta pelos testemunhos de amor e respeito que os vassalos desta nação consagram ao seu soberano”.\n\nOs fragmentos das matérias jornalísticas sobre o acontecimento, embora com percepções diversas, relacionam-se a um aspecto do processo de independência da colônia luso-americana expresso em dissensões entre",
    "options": [
      "Quadros dirigentes em torno da abolição da ordem escravocrata.",
      "Grupos regionais acerca da configuração político-territorial.",
      "Intelectuais laicos acerca da revogação do domínio eclesiástico.",
      "Homens livres em torno da extensão do direito de voto.",
      "Elites locais acerca da ordenação do monopólio fundiário."
    ],
    "correctIndex": 1,
    "selectedOption": null,
    "answered": false,
    "materia": "História"
  },
  {
    "question": "(Enem Digital 2020) Dias depois da morte de D. Mariquinha, Seu Lula, todo de luto, reuniu os negros no pátio da casa-grande e falou para eles. A voz não era mais aquela voz mansa de outros tempos. Agora Seu Lula era o dono de tudo. O feitor, o negro Deodato, recebera as suas instruções aos gritos. Seu Lula não queria vadiação naquele engenho. Agora, todas as tardes, os negros teriam que rezar as ave-marias. Negro não podia mais andar de reza para S. Cosme e S. Damião. Aquilo era feitiçaria. [...]\n\nE o feitor Deodato, com a proteção do senhor, começou a tratar a escravatura como um carrasco. O chicote cantava no lombo dos negros, sem piedade. Todos os dias chegavam negros chorando aos pés de D. Amélia, pedindo valia, proteção contra o chicote do Deodato. A fama da maldade do feitor espalhara-se pela várzea. O senhor de engenho do Santa Fé tinha um escravo que matava negro na peia. [...] E o Santa Fé foi ficando assim o engenho sinistro da várzea.\n\nA condição dos trabalhadores escravizados do Santa Fé torna-se exponencialmente aflitiva após a morte da senhora do engenho.\n\nNessa passagem, o sofrimento a que se submetem é intensificado pela reação à",
    "options": [
      "Mania do novo senhor de se dirigir a eles aos gritos.",
      "Saudade do afeto antes dispensado por D. Mariquinha.",
      "Privação sumária de suas crenças e práticas ritualísticas.",
      "Inércia moral de D. Amélia ante as imposições do marido.",
      "Reputação do Santa Fé de lugar funesto a seus moradores."
    ],
    "correctIndex": 2,
    "selectedOption": null,
    "answered": false,
    "materia": "História"
  },
  {
    "question": "(Enem 2020) Porque todos confessamos não se poder viver sem alguns escravos, que busquem a lenha e a água, e façam cada dia o pão que se come, e outros serviços que não são possíveis poderem-se fazer pelos Irmãos Jesuítas, máxime sendo tão poucos, que seria necessário deixar as confissões e tudo mais. Parece-me que a Companhia de Jesus deve ter e adquirir escravos, justamente, por meios que as Constituições permitem, quando puder para nossos colégios e casas de meninos.\n\nO texto explicita premissas da expansão ultramarina portuguesa ao buscar justificar a",
    "options": [
      "Propagação do ideário cristão.",
      "Valorização do trabalho braçal.",
      "Adoção do cativeiro na Colônia.",
      "Adesão ao ascetismo contemplativo.",
      "Alfabetização dos indígenas nas Missões."
    ],
    "correctIndex": 2,
    "selectedOption": null,
    "answered": false,
    "materia": "História"
  },
  {
    "question": "(Enem Digital 2020) As pessoas do Rio de Janeiro se fazem transportar em cadeirinhas bem douradas sustentadas por negros. Esta cadeira é seguida por um ou dois negros domésticos, trajados de librés mas com os pés nus. Se é uma mulher que se transporta, ela tem frequentemente quatro ou cinco negras indumentadas com asseio; elas vão enfeitadas com muitos colares e brincos de ouro. Outras são levadas em uma rede. Os que querem andar a pé são acompanhados por um negro, que leva uma sombrinha ou guarda-chuva, como se queira chamar.\n\nEssas práticas, relatadas pelo capelão de um navio que ancorou na cidade do Rio de Janeiro em dezembro de 1748, simbolizavam o seguinte aspecto da sociedade colonial:",
    "options": [
      "A devoção de criados aos proprietários, como expressão da harmonia do elo patriarcal.",
      "A utilização de escravos bem-vestidos em atividades degradantes, como marca da hierarquia social.",
      "A mobilização de séquitos nos passeios, como evidência do medo da violência nos centros urbanos.",
      "A inserção de cativos na prestação de serviços pessoais, como fase de transição para o trabalho livre.",
      "A concessão de vestes opulentas aos agregados, como forma de amparo concedido pela elite senhorial."
    ],
    "correctIndex": 1,
    "selectedOption": null,
    "answered": false,
    "materia": "História"
  },
  {
    "question": "(Enem PPL 2020) Nas cidades, os agentes sociais que se rebelavam contra o arbítrio do governo também eram proprietários de escravos. Levavam seu protesto às autoridades policiais pelo recrutamento sem permissão. Conseguimos levantar, em ocorrências policiais de 1867, na Província do Rio de Janeiro, 140 casos de escravos aprisionados e remetidos à Corte para serem enviados aos campos de batalha.\n\nDesconstruindo o mito dos “voluntários da pátria”, o texto destaca o descontentamento com a mobilização para a Guerra do Paraguai expresso pelo grupo dos",
    "options": [
      "Pais, pela separação forçada dos filhos.",
      "Cativos, pelo envio compulsório ao conflito.",
      "Religiosos, pela diminuição da frequência aos cultos.",
      "Oficiais, pelo despreparo militar dos novos recrutas.",
      "Senhores, pela perda do investimento em mão de obra."
    ],
    "correctIndex": 4,
    "selectedOption": null,
    "answered": false,
    "materia": "História"
  },
  {
    "question": "(Enem 2021) Durante os anos de 1854-55, o governo brasileiro — por meio de sua representação diplomática em Londres — e os livre-cambistas ingleses — nas colunas do Daily News e na Câmara dos Comuns — aumentaram à pressão pela revogação da Lei Aberdeen. O governo britânico, entretanto, ainda receava que, sem um tratado anglo-brasileiro satisfatório para substituí-la, não haverá nada que impedisse os brasileiros de um dia voltarem aos seus velhos hábitos.\n\nAs tensões diplomáticas expressas no texto indicam o interesse britânico em",
    "options": [
      "Estabelecer jurisdição conciliadora.",
      "Compartilhar negócios marítimos.",
      "Fomentar políticas higienistas.",
      "Manter a proibição comercial.",
      "Promover o negócio familiar."
    ],
    "correctIndex": 3,
    "selectedOption": null,
    "answered": false,
    "materia": "História"
  },
  {
    "question": "(Enem Digital 2020) Depois da Independência, em 1822, o país enfrentaria problemas que com frequência emergiram durante a formação dos Estados nacionais da América Latina. Em muitas regiões do Brasil, essas divergências foram acompanhadas de revoltas, inclusive contra o imperador D. Pedro I. Com a abdicação deste, em 1831, o país atravessaria tempos ainda mais turbulentos sob o regime regencial.\n\nA instabilidade política no país, ao longo dos períodos mencionados, foi decorrente da(s)",
    "options": [
      "Disputas entre as tendências unitarista e federalista.",
      "Tensão entre as forças do Exército e Marinha nacional.",
      "Dinâmicas demográficas nas fronteiras amazônica e platina.",
      "Extensão do direito de voto aos estrangeiros e ex-escravos.",
      "Reivindicações da ex-metrópole nas esferas comercial e diplomática."
    ],
    "correctIndex": 0,
    "selectedOption": null,
    "answered": false,
    "materia": "História"
  },
  {
    "question": "(Enem 2019) Entre os combatentes estava a mais famosa heroína da Independência. Nascida em Feira de Santana, filha de lavradores pobres, Maria Quitéria de Jesus tinha trinta anos quando a Bahia começou a pegar em armas contra os portugueses. Apesar da proibição de mulheres nos batalhões de voluntários, decidiu se alistar às escondidas. Cortou os cabelos, amarrou os seios, vestiu-se de homem e incorporou-se às fileiras brasileiras com o nome de Soldado Medeiros.\n\nNo processo de Independência do Brasil, o caso mencionado é emblemático porque evidencia a",
    "options": [
      "Rigidez hierárquica da estrutura social.",
      "Inserção feminina nos ofícios militares.",
      "Adesão pública dos imigrantes portugueses.",
      "Flexibilidade administrativa do governo imperial.",
      "Receptividade metropolitana aos ideais emancipatórios."
    ],
    "correctIndex": 0,
    "selectedOption": null,
    "answered": false,
    "materia": "História"
  },
  {
    "question": "(Enem 2021) O governo Vargas, principalmente durante o Estado Novo (1937-1945), pretendeu construir um Estado capaz de criar uma nova sociedade. Uma dimensão-chave desse projeto tinha no território seu foco principal. Não por acaso, foram criadas então instituições encarregadas de fornecer dados confiáveis para a ação do governo, como o Conselho Nacional de Geografia, o Conselho Nacional de Cartografia, o Conselho Nacional de Estatística e o Instituto Brasileiro de Geografia e Estatística (IBGE), este de 1938.\n\nA criação dessas instituições pelo governo Vargas representava uma estratégia política de",
    "options": [
      "Levantar informações para a preservação da paisagem dos sertões.",
      "Controlar o crescimento exponencial da população brasileira.",
      "Obter conhecimento científico das diversidades regionais.",
      "Conter o fluxo migratório do campo para a cidade.",
      "Propor a criação de novas unidades da federação."
    ],
    "correctIndex": 2,
    "selectedOption": null,
    "answered": false,
    "materia": "História"
  },
  {
    "question": "(Enem 2021) Quando Getúlio Vargas se suicidou, em agosto de 1954, o país parecia à beira do caos. Acuado por uma grave crise política, o velho líder preferiu uma bala no peito à humilhação de aceitar uma nova deposição, como a que sofrera em outubro de 1945. Entretanto, ao contrário do que imaginavam os inimigos, ao ruído do estampido não se seguiu o silêncio que cerca a derrota.\n\nO evento analisado no texto teve como repercussão imediata na política nacional a",
    "options": [
      "Reação popular.",
      "Intervenção militar.",
      "Abertura democrática.",
      "Campanha anticomunista.",
      "Radicalização oposicionista."
    ],
    "correctIndex": 0,
    "selectedOption": null,
    "answered": false,
    "materia": "História"
  },
  {
    "question": "(Enem 2021) Manifesto dos Pioneiros da Educação Nova — 1932\n\nA Educação Nova, alargando a sua finalidade para além dos limites das classes, assume, com uma feição mais humana, a sua verdadeira função social, preparando-se para formar 'a hierarquia democrática' pela 'hierarquia das capacidades', recrutadas em todos os grupos sociais, a que se abrem as mesmas oportunidades de educação. Ela tem, por objeto, organizar e desenvolver os meios de ação durável com o fim de 'dirigir os desenvolvimentos natural e integral do ser humano em cada uma das etapas de seu crescimento', de acordo com uma certa concepção do mundo.\n\nOs autores do manifesto citado procuravam contrapor-se ao caráter oligárquico da sociedade brasileira.\n\nNesse sentido, o trecho propõe uma relação necessária entre",
    "options": [
      "Ensino técnico e mercado de trabalho.",
      "Acesso à escola e valorização do mérito.",
      "Ampliação de vagas e formação de gestores.",
      "Disponibilidade de financiamento e pesquisa avançada.",
      "Remuneração de professores e extinção do analfabetismo."
    ],
    "correctIndex": 1,
    "selectedOption": null,
    "answered": false,
    "materia": "História"
  },
  {
    "question": "(Enem PPL 2020) Há outras razões fortes para promover a participação da população em eleições. Grande parte dela, particularmente os mais pobres, esteve sempre alijada do processo eleitoral no Brasil, não somente nos períodos ditatoriais, mas também nos democráticos. Na eleição de 1933, por exemplo, apenas 3,3% da população do país votaram. Em 1945, com a volta da democracia, foram parcos 13,4%. Em 1962, só 20% dos brasileiros foram às urnas.\n\nO baixo índice de participação popular em eleições nos períodos mencionados ocorria em função da",
    "options": [
      "Adoção do voto facultativo.",
      "Exclusão do sufrágio feminino.",
      "Interdição das pessoas analfabetas.",
      "Exigência da comprovação de renda.",
      "Influência dos interesses das oligarquias."
    ],
    "correctIndex": 2,
    "selectedOption": null,
    "answered": false,
    "materia": "História"
  },
  {
    "question": "(Enem PPL 2020) Sendo função social antes que direito, o voto era concedido àqueles a quem a sociedade julgava poder confiar sua preservação. No Império, como na República, foram excluídos os pobres (seja pela renda, seja pela exigência de alfabetização), os mendigos, as mulheres, os menores de idade, os praças de pré, os membros de ordens religiosas.\n\nA restrição à participação eleitoral mencionada no texto visava assegurar o poder político aos(às)",
    "options": [
      "Assalariados urbanos.",
      "Oligarquias regionais.",
      "Empresários industriais.",
      "Profissionais liberais.",
      "Círculos militares."
    ],
    "correctIndex": 1,
    "selectedOption": null,
    "answered": false,
    "materia": "História"
  },
  {
    "question": "(Enem 2014) O problema central a ser resolvido pelo Novo Regime era a organização de outro pacto de poder que pudesse substituir o arranjo imperial com grau suficiente de estabilidade. O próprio presidente Campos Sales resumiu claramente seu objetivo: “É de lá, dos estados, que se governa a República, por cima das multidões que tumultuam agitadas nas ruas da capital da União. A política dos estados é a política nacional”.\n\nNessa citação, o presidente do Brasil no período expressa uma estratégia política no sentido de:",
    "options": [
      "Governar com a adesão popular.",
      "Atrair o apoio das oligarquias regionais.",
      "Conferir maior autonomia às prefeituras.",
      "Democratizar o poder do governo central.",
      "Ampliar a influência da capital no cenário nacional."
    ],
    "correctIndex": 1,
    "selectedOption": null,
    "answered": false,
    "materia": "História"
  },
  {
    "question": "(Enem 2014) A Estrada de Ferro Noroeste do Brasil, que começa a ser construída apenas em 1905, foi criada, ao contrário das outras grandes ferrovias paulistas, para ser uma ferrovia de penetração, buscando novas áreas para a agricultura e povoamento. Até 1890, o café era quem ditava o traçado das ferrovias, que eram vistas apenas como auxiliadoras da produção cafeeira.\n\nEssa nova orientação dada à expansão ferroviária, durante a Primeira República, tinha como objetivo a:",
    "options": [
      "Articulação de polos produtores para exportação.",
      "Criação de infraestrutura para atividade industrial.",
      "Integração de pequenas propriedades policultoras.",
      "Valorização das regiões de baixa densidade demográfica.",
      "Promoção de fluxos migratórios do campo para a cidade."
    ],
    "correctIndex": 3,
    "selectedOption": null,
    "answered": false,
    "materia": "História"
  },
  {
    "question": "(Enem 2013) Depois de dez anos de aparente imobilidade, 77 950 operários estavam em greve em São Bernardo, Santo André, São Caetano e Diadema – o chamado ABCD, coração industrial do país. Em todas as fábricas, os operários cruzaram os braços em silêncio. Apanhado de surpresa, o governo militar ficou por algum tempo sem ação. Os empregadores, por sua vez, sofriam sérios prejuízos a cada dia de greve.\n\nO movimento sindical, em fins dos anos 1970, começou a se rearticular e a patrocinar greves de significativa repercussão. Essas greves aconteceram em um contexto político-institucional de",
    "options": [
      "Revogação da negociação coletiva entre patrões e empregados.",
      "Afirmação dos direitos individuais por parte de minorias.",
      "Suspensão da legislação trabalhista forjada durante a Era Vargas.",
      "Limitação à liberdade das organizações sindicais e populares.",
      "Discordância dos empresários com as políticas industriais."
    ],
    "correctIndex": 3,
    "selectedOption": null,
    "answered": false,
    "materia": "História"
  },
  {
    "question": "(Enem PPL 2013) O trabalho de recomposição que nos espera não admite medidas contemporizadoras. Implica o reajustamento social e econômico de todos os rumos até aqui seguidos. Comecemos por desmontar a máquina do favoritismo parasitário, com toda sua descendência espúria.\n\nDiscurso de posse de Getúlio Vargas como chefe do governo provisório, pronunciado em 03 de novembro de 1930.\n\nEm seu discurso de posse, como forma de legitimar o regime político implantado em 1930, Getúlio Vargas estabelece uma crítica ao",
    "options": [
      "Funcionamento regular dos partidos políticos.",
      "Controle político exercido pelas oligarquias estaduais.",
      "Centralismo presente na Constituição então em vigor.",
      "Mecanismo jurídico que impedia as fraudes eleitorais.",
      "Imobilismo popular nos processos político-eleitorais."
    ],
    "correctIndex": 1,
    "selectedOption": null,
    "answered": false,
    "materia": "História"
  },
  {
    "question": "(Enem PPL 2013) No alvorecer do século XX, o Rio de Janeiro sofreu, de fato, uma intervenção que alterou profundamente sua fisionomia e estrutura, e que repercutiu como um terremoto nas condições de vida da população.\n\nO texto refere-se à reforma urbanística ocorrida na capital da República, na qual a ação governamental e seu resultado social encontram-se na:",
    "options": [
      "Cobrança de impostos — ocupação da periferia.",
      "Destruição de cortiços — revolta da população pobre.",
      "Criação do transporte de massa — ampliação das favelas.",
      "Construção de hospitais públicos — insatisfação da elite urbana.",
      "Edificação de novas moradias — concentração de trabalhadores."
    ],
    "correctIndex": 1,
    "selectedOption": null,
    "answered": false,
    "materia": "História"
  },
  {
    "question": "(Enem Libras 2017) A construção da Transamazônica foi interpretada por alguns estudiosos como uma espécie de contrarreforma agrária, na medida em que abriu para as populações rurais pobres uma nova fronteira de expansão. Na prática, porém, os projetos de colonização da Amazônia fracassaram ou não tiveram continuidade. Em 1985, o MST retoma a ancestral luta pela reforma agrária brasileira. Essa luta não é nova, sendo defendida por abolicionistas do século XIX e pelas Ligas Camponesas nos anos 1950-60.\n\nO processo histórico mencionado evidencia, em temporalidades distintas, um confronto entre",
    "options": [
      "Projetos políticos de ocupação fundiária e resistência social.",
      "Estratégias públicas de qualificação técnica e cultura tradicional.",
      "Mecanismos legais de delimitação territorial e articulação legislativa.",
      "Planejamentos estatais de reforma trabalhista e organização partidária.",
      "Modelos econômicos de desenvolvimento nacional e mobilização sindical."
    ],
    "correctIndex": 0,
    "selectedOption": null,
    "answered": false,
    "materia": "História"
  },
  {
    "question": "(Enem Libras 2017) Falavam em fuzilamentos, em gente que era embarcada nos aviões militares e atirada em alto-mar. Havia muita confusão. Sempre que há mudança violenta de poder, a regra dos entendidos é sumir, evaporar-se, não se expor, nos primeiros momentos da rebordosa, um sargento qualquer pode decidir sobre um fuzilamento. Depois as coisas se organizam, até mesmo a violência é estruturada, até mesmo o arbítrio. Mas quem, no meio tempo, foi fuzilado, fuzilado fica.\n\nA narrativa refere-se ao seguinte aspecto da segurança nacional durante a Ditadura Militar:",
    "options": [
      "Institucionalização da repressão como política estatal.",
      "Normatização da censura como mecanismo de controle.",
      "Legitimação da propaganda como estratégia psicossocial.",
      "Validação do conformismo como salvaguarda do consenso.",
      "Ordenação do bipartidarismo como prerrogativa institucional."
    ],
    "correctIndex": 0,
    "selectedOption": null,
    "answered": false,
    "materia": "História"
  },
  {
    "question": "(Enem 2016) A Operação Condor está diretamente vinculada às experiências históricas das ditaduras civil-militares que se disseminaram pelo Cone Sul entre as décadas de 1960 e 1980. Depois do Brasil (e do Paraguai de Stroessner), foi a vez da Argentina (1966), Bolívia (1966 e 1971), Uruguai e Chile (1973) e Argentina (novamente, em 1976). Em todos os casos se instalaram ditaduras civil-militares (em menor ou maior medida) com base na Doutrina de Segurança Nacional e tendo como principais características um anticomunismo militante, a identificação do inimigo interno, a imposição do papel político das Forças Armadas e a definição de fronteiras ideológicas.\n\nPADRÓS, E. S. et al. Ditadura de Segurança Nacional no Rio Grande do Sul (1964-1985):\n\nLevando-se em conta o contexto em que foi criada, a referida operação tinha como objetivo coordenar a",
    "options": [
      "Modificação de limites territoriais.",
      "Sobrevivência de oficiais exilados.",
      "Interferência de potências mundiais.",
      "Repressão de ativistas oposicionistas.",
      "Implantação de governos nacionalistas."
    ],
    "correctIndex": 3,
    "selectedOption": null,
    "answered": false,
    "materia": "História"
  },
  {
    "question": "(Enem 2014) A Comissão Nacional da Verdade (CNV) reuniu representantes de comissões estaduais e de várias instituições para apresentar um balanço dos trabalhos feitos e assinar termos de cooperação com quatro organizações. O coordenador da CNV estima que, até o momento, a comissão examinou, 'por baixo', cerca de 30 milhões de páginas de documentos e fez centenas de entrevistas.\n\nA notícia descreve uma iniciativa do Estado que resultou da ação de diversos movimentos sociais no Brasil diante de eventos ocorridos entre 1964 e 1988. O objetivo dessa iniciativa é",
    "options": [
      "Anular a anistia concedida aos chefes militares.",
      "Rever as condenações judiciais aos presos políticos.",
      "Perdoar os crimes atribuídos aos militantes esquerdistas.",
      "Comprovar o apoio da sociedade aos golpistas anticomunistas.",
      "Esclarecer as circunstâncias de violações aos direitos humanos."
    ],
    "correctIndex": 4,
    "selectedOption": null,
    "answered": false,
    "materia": "História"
  },
  {
    "question": "(Enem 2013) Depois de dez anos de aparente imobilidade, 77 950 operários estavam em greve em São Bernardo, Santo André, São Caetano e Diadema – o chamado ABCD, coração industrial do país. Em todas as fábricas, os operários cruzaram os braços em silêncio. Apanhado de surpresa, o governo militar ficou por algum tempo sem ação. Os empregadores, por sua vez, sofriam sérios prejuízos a cada dia de greve.\n\nO movimento sindical, em fins dos anos 1970, começou a se rearticular e a patrocinar greves de significativa repercussão. Essas greves aconteceram em um contexto político-institucional de",
    "options": [
      "Revogação da negociação coletiva entre patrões e empregados.",
      "Afirmação dos direitos individuais por parte de minorias.",
      "Suspensão da legislação trabalhista forjada durante a Era Vargas.",
      "Limitação à liberdade das organizações sindicais e populares.",
      "Discordância dos empresários com as políticas industriais."
    ],
    "correctIndex": 3,
    "selectedOption": null,
    "answered": false,
    "materia": "História"
  },
  {
    "question": "(Enem PPL 2013) O trabalho de recomposição que nos espera não admite medidas contemporizadoras. Implica o reajustamento social e econômico de todos os rumos até aqui seguidos. Comecemos por desmontar a máquina do favoritismo parasitário, com toda sua descendência espúria.\n\nDiscurso de posse de Getúlio Vargas como chefe do governo provisório, pronunciado em 03 de novembro de 1930.\n\nEm seu discurso de posse, como forma de legitimar o regime político implantado em 1930, Getúlio Vargas estabelece uma crítica ao",
    "options": [
      "Funcionamento regular dos partidos políticos.",
      "Controle político exercido pelas oligarquias estaduais.",
      "Centralismo presente na Constituição então em vigor.",
      "Mecanismo jurídico que impedia as fraudes eleitorais.",
      "Imobilismo popular nos processos político-eleitorais."
    ],
    "correctIndex": 1,
    "selectedOption": null,
    "answered": false,
    "materia": "História"
  },
  {
    "question": "(Enem PPL 2013) No alvorecer do século XX, o Rio de Janeiro sofreu, de fato, uma intervenção que alterou profundamente sua fisionomia e estrutura, e que repercutiu como um terremoto nas condições de vida da população.\n\nO texto refere-se à reforma urbanística ocorrida na capital da República, na qual a ação governamental e seu resultado social encontram-se na:",
    "options": [
      "Cobrança de impostos — ocupação da periferia.",
      "Destruição de cortiços — revolta da população pobre.",
      "Criação do transporte de massa — ampliação das favelas.",
      "Construção de hospitais públicos — insatisfação da elite urbana.",
      "Edificação de novas moradias — concentração de trabalhadores."
    ],
    "correctIndex": 1,
    "selectedOption": null,
    "answered": false,
    "materia": "História"
  },
  {
    "question": "(Enem Libras 2017) A construção da Transamazônica foi interpretada por alguns estudiosos como uma espécie de contrarreforma agrária, na medida em que abriu para as populações rurais pobres uma nova fronteira de expansão. Na prática, porém, os projetos de colonização da Amazônia fracassaram ou não tiveram continuidade. Em 1985, o MST retoma a ancestral luta pela reforma agrária brasileira. Essa luta não é nova, sendo defendida por abolicionistas do século XIX e pelas Ligas Camponesas nos anos 1950-60.\n\nO processo histórico mencionado evidencia, em temporalidades distintas, um confronto entre",
    "options": [
      "Projetos políticos de ocupação fundiária e resistência social.",
      "Estratégias públicas de qualificação técnica e cultura tradicional.",
      "Mecanismos legais de delimitação territorial e articulação legislativa.",
      "Planejamentos estatais de reforma trabalhista e organização partidária.",
      "Modelos econômicos de desenvolvimento nacional e mobilização sindical."
    ],
    "correctIndex": 0,
    "selectedOption": null,
    "answered": false,
    "materia": "História"
  },
  {
    "question": "(Enem Libras 2017) Falavam em fuzilamentos, em gente que era embarcada nos aviões militares e atirada em alto-mar. Havia muita confusão. Sempre que há mudança violenta de poder, a regra dos entendidos é sumir, evaporar-se, não se expor, nos primeiros momentos da rebordosa, um sargento qualquer pode decidir sobre um fuzilamento. Depois as coisas se organizam, até mesmo a violência é estruturada, até mesmo o arbítrio. Mas quem, no meio tempo, foi fuzilado, fuzilado fica.\n\nA narrativa refere-se ao seguinte aspecto da segurança nacional durante a Ditadura Militar:",
    "options": [
      "Institucionalização da repressão como política estatal.",
      "Normatização da censura como mecanismo de controle.",
      "Legitimação da propaganda como estratégia psicossocial.",
      "Validação do conformismo como salvaguarda do consenso.",
      "Ordenação do bipartidarismo como prerrogativa institucional."
    ],
    "correctIndex": 0,
    "selectedOption": null,
    "answered": false,
    "materia": "História"
  },
  {
    "question": "(Enem 2016) A Operação Condor está diretamente vinculada às experiências históricas das ditaduras civil-militares que se disseminaram pelo Cone Sul entre as décadas de 1960 e 1980. Depois do Brasil (e do Paraguai de Stroessner), foi a vez da Argentina (1966), Bolívia (1966 e 1971), Uruguai e Chile (1973) e Argentina (novamente, em 1976). Em todos os casos se instalaram ditaduras civil-militares (em menor ou maior medida) com base na Doutrina de Segurança Nacional e tendo como principais características um anticomunismo militante, a identificação do inimigo interno, a imposição do papel político das Forças Armadas e a definição de fronteiras ideológicas.\n\nPADRÓS, E. S. et al. Ditadura de Segurança Nacional no Rio Grande do Sul (1964-1985):\n\nLevando-se em conta o contexto em que foi criada, a referida operação tinha como objetivo coordenar a",
    "options": [
      "Modificação de limites territoriais.",
      "Sobrevivência de oficiais exilados.",
      "Interferência de potências mundiais.",
      "Repressão de ativistas oposicionistas.",
      "Implantação de governos nacionalistas."
    ],
    "correctIndex": 3,
    "selectedOption": null,
    "answered": false,
    "materia": "História"
  },
  {
    "question": "(Enem 2014) A Comissão Nacional da Verdade (CNV) reuniu representantes de comissões estaduais e de várias instituições para apresentar um balanço dos trabalhos feitos e assinar termos de cooperação com quatro organizações. O coordenador da CNV estima que, até o momento, a comissão examinou, 'por baixo', cerca de 30 milhões de páginas de documentos e fez centenas de entrevistas.\n\nA notícia descreve uma iniciativa do Estado que resultou da ação de diversos movimentos sociais no Brasil diante de eventos ocorridos entre 1964 e 1988. O objetivo dessa iniciativa é",
    "options": [
      "Anular a anistia concedida aos chefes militares.",
      "Rever as condenações judiciais aos presos políticos.",
      "Perdoar os crimes atribuídos aos militantes esquerdistas.",
      "Comprovar o apoio da sociedade aos golpistas anticomunistas.",
      "Esclarecer as circunstâncias de violações aos direitos humanos."
    ],
    "correctIndex": 4,
    "selectedOption": null,
    "answered": false,
    "materia": "História"
  },
  {
    "question": "(Enem 2013) Depois de dez anos de aparente imobilidade, 77 950 operários estavam em greve em São Bernardo, Santo André, São Caetano e Diadema – o chamado ABCD, coração industrial do país. Em todas as fábricas, os operários cruzaram os braços em silêncio. Apanhado de surpresa, o governo militar ficou por algum tempo sem ação. Os empregadores, por sua vez, sofriam sérios prejuízos a cada dia de greve.\n\nO movimento sindical, em fins dos anos 1970, começou a se rearticular e a patrocinar greves de significativa repercussão. Essas greves aconteceram em um contexto político-institucional de",
    "options": [
      "Revogação da negociação coletiva entre patrões e empregados.",
      "Afirmação dos direitos individuais por parte de minorias.",
      "Suspensão da legislação trabalhista forjada durante a Era Vargas.",
      "Limitação à liberdade das organizações sindicais e populares.",
      "Discordância dos empresários com as políticas industriais."
    ],
    "correctIndex": 3,
    "selectedOption": null,
    "answered": false,
    "materia": "História"
  },
  {
    "question": "(Enem 2020) O movimento sedicioso ocorrido na capitania de Pernambuco, no ano 1817, foi analisado de formas diferentes por dois meios de comunicação daquela época. O Correio Braziliense apontou para o fato de ser “a comoção no Brasil motivada por um descontentamento geral, e não por maquinações de alguns indivíduos”. Já a Gazeta do Rio de Janeiro considerou o movimento como um “pontual desvio de norma, apenas uma 'mancha' nas 'páginas da História Portuguesa\", tão distinta pelos testemunhos de amor e respeito que os vassalos desta nação consagram ao seu soberano”.\n\nOs fragmentos das matérias jornalísticas sobre o acontecimento, embora com percepções diversas, relacionam-se a um aspecto do processo de independência da colônia luso-americana expresso em dissensões entre",
    "options": [
      "Quadros dirigentes em torno da abolição da ordem escravocrata.",
      "Grupos regionais acerca da configuração politico-territorial.",
      "Intelectuais laicos acerca da revogação do domínio eclesiástico.",
      "Homens livres em torno da extensão do direito de voto.",
      "Elites locais acerca da ordenação do monopólio fundiário."
    ],
    "correctIndex": 1,
    "selectedOption": null,
    "answered": false,
    "materia": "História"
  },
  {
    "question": "(Enem PPL 2020) A originalidade do Absolutismo português talvez esteja no fato de ter sido o regime político europeu que melhor sintetizou a ideia do patrimonialismo estatal: os recursos materiais da nação se confundindo com os bens pessoais do monarca.\n\nNa colonização do Brasil, o patrimonialismo da Coroa portuguesa ficou evidente",
    "options": [
      "Nas capitanias hereditárias.",
      "Na catequização indígena.",
      "No sistema de plantation.",
      "Nas reduções jesuítas.",
      "No tráfico de escravos."
    ],
    "correctIndex": 0,
    "selectedOption": null,
    "answered": false,
    "materia": "História"
  },
  {
    "question": "(Enem PPL 2013) É preciso ressaltar que, de todas as capitanias brasileiras, Minas era a mais urbanizada. Não havia ali hegemonia de um ou dois grandes centros. A região era repleta de vilas e arraiais, grandes e pequenos, em cujas ruas muita gente circulava.\n\nAs regiões da América portuguesa tiveram distintas lógicas de ocupação. Uma explicação para a especificidade da região descrita no texto está identificada na",
    "options": [
      "Apropriação cultural diante das influências externas.",
      "Produção manufatureira diante do exclusivo comercial.",
      "Insubordinação religiosa diante da hierarquia eclesiástica.",
      "Fiscalização estatal diante das particularidades econômicas.",
      "Autonomia administrativa diante das instituições metropolitanas."
    ],
    "correctIndex": 3,
    "selectedOption": null,
    "answered": false,
    "materia": "História"
  },
  {
    "question": "(Enem PPL 2012) Em teoria, as pessoas livres da Colônia foram enquadradas em uma hierarquia característica do Antigo Regime. A transferência desse modelo, de sociedade de privilégios, vigente em Portugal, teve pouco efeito prático no Brasil. Os títulos de nobreza eram ambicionados. Os fidalgos eram raros e muita gente comum tinha pretensões à nobreza.\n\nAo reelaborarem a lógica social vigente na metrópole, os sujeitos do mundo colonial construíram uma distinção que ordenava a vida cotidiana a partir da",
    "options": [
      "Concessão de títulos nobiliárquicos por parte da Igreja Católica.",
      "Afirmação de diferenças fundadas na posse de terras e de escravos.",
      "Imagem do Rei e de sua Corte como modelo a ser seguido.",
      "Miscigenação associada a profissões de elevada qualificação.",
      "Definição do trabalho como princípio ético da vida em sociedade."
    ],
    "correctIndex": 1,
    "selectedOption": null,
    "answered": false,
    "materia": "História"
  },
  {
    "question": "(Enem 2016) Em 1935, o governo brasileiro começou a negar vistos a judeus. Posteriormente, durante o Estado Novo, uma circular secreta proibiu a concessão de vistos a “pessoas de origem semita”, inclusive turistas e negociantes, o que causou uma queda de 75% da imigração judaica ao longo daquele ano. Entretanto, mesmo com as imposições da lei, muitos judeus continuaram entrando ilegalmente no país durante a guerra e as ameaças de deportação em massa nunca foram concretizadas, apesar da extradição de alguns indivíduos por sua militância política.\n\nUma razão para a adoção da política de imigração mencionada no texto foi o(a)",
    "options": [
      "Receio do controle sionista sobre a economia nacional.",
      "Reserva de postos de trabalho para a mão de obra local.",
      "Oposição do clero católico à expansão de novas religiões.",
      "Apoio da diplomacia varguista às opiniões dos líderes árabes.",
      "Simpatia de membros da burocracia pelo projeto totalitário alemão."
    ],
    "correctIndex": 4,
    "selectedOption": null,
    "answered": false,
    "materia": "História"
  },
  {
    "question": "(Enem 2015) A Justiça Eleitoral foi criada em 1932, como parte de uma ampla reforma no processo eleitoral incentivada pela Revolução de 1930. Sua criação foi um grande avanço institucional, garantindo que as eleições tivessem o aval de um orgão teoricamente imune à influência dos mandatários.\n\nEm relação ao regime democrático no país, a instituição analisada teve o seguinte papel:",
    "options": [
      "Implementou o voto direto para presidente.",
      "Combateu as fraudes sistemáticas nas apurações.",
      "Alterou as regras para as candidaturas na ditadura.",
      "Impulsionou as denúncias de corrupção administrativa.",
      "Expandiu a participação com o fim do critério censitário."
    ],
    "correctIndex": 1,
    "selectedOption": null,
    "answered": false,
    "materia": "História"
  },
  {
    "question": "(Enem PPL 2013) O trabalho de recomposição que nos espera não admite medidas contemporizadoras. Implica o reajustamento social e econômico de todos os rumos até aqui seguidos. Comecemos por desmontar a máquina do favoritismo parasitário, com toda sua descendência espúria.\n\nDiscurso de posse de Getúlio Vargas como chefe do governo provisório, pronunciado em 03 de novembro de 1930.\n\nEm seu discurso de posse, como forma de legitimar o regime político implantado em 1930, Getúlio Vargas estabelece uma crítica ao",
    "options": [
      "Funcionamento regular dos partidos políticos.",
      "Controle político exercido pelas oligarquias estaduais.",
      "Centralismo presente na Constituição então em vigor.",
      "Mecanismo jurídico que impedia as fraudes eleitorais.",
      "Imobilismo popular nos processos político-eleitorais."
    ],
    "correctIndex": 1,
    "selectedOption": null,
    "answered": false,
    "materia": "História"
  },
  {
    "question": "(Enem 2012) Fugindo à luta de classes, a nossa organização sindical tem sido um instrumento de harmonia e de cooperação entre o capital e o trabalho. Não se limitou a um sindicalismo puramente “operário”, que conduziria certamente a luta contra o “patrão”, como aconteceu com outros povos.\n\nNesse documento oficial, à época do Estado Novo (1937-1945), é apresentada uma concepção de organização sindical que",
    "options": [
      "Elimina os conflitos no ambiente das fábricas.",
      "Limita os direitos associativos do segmento patronal.",
      "Orienta a busca do consenso entre trabalhadores e patrões.",
      "Proíbe o registro de estrangeiros nas entidades profissionais do país.",
      "Desobriga o Estado quanto aos direitos e deveres da classe trabalhadora."
    ],
    "correctIndex": 2,
    "selectedOption": null,
    "answered": false,
    "materia": "História"
  },
  {
    "question": "(ENEM 2011) É difícil encontrar um texto sobre a Proclamação da República no Brasil que não cite a afirmação de Aristides Lobo, no Diário Popular de São Paulo, de que “o povo assistiu àquilo bestializado”. Essa versão foi relida pelos enaltecedores da Revolução de 1930, que não descuidaram da forma republicana, mas realçaram a exclusão social, o militarismo e o estrangeirismo da fórmula implantada em 1889. Isto porque o Brasil brasileiro teria nascido em 1930\n\nO texto defende que a consolidação de uma determinada memória sobre a Proclamação da República no Brasil teve, na Revolução de 1930, um de seus momentos mais importantes. Os defensores da Revolução de 1930 procuraram construir uma visão negativa para os eventos de 1889, porque esta era uma maneira de",
    "options": [
      "Valorizar as propostas políticas democráticas e liberais vitoriosas.",
      "Resgatar simbolicamente as figuras políticas ligadas à Monarquia.",
      "Criticar a política educacional adotada durante a República Velha.",
      "Legitimar a ordem política inaugurada com a chegada desse grupo ao poder.",
      "Destacar a ampla participação popular obtida no processo da Proclamação."
    ],
    "correctIndex": 3,
    "selectedOption": null,
    "answered": false,
    "materia": "História"
  },

  //Geografia

  {
    "question": "(Enem 2019) O bônus demográfico é caracterizado pelo período em que, por causa da redução do número de filhos por mulher, a estrutura populacional fica favorável ao crescimento econômico. Isso acontece porque há proporcionalmente menos crianças na população, e o percentual de idosos ainda não é alto. A ação estatal que contribui para o aproveitamento do bônus demográfico é o estímulo à",
    "options": [
      "Atração de imigrantes",
      "Elevação da carga tributária.",
      "Qualificação da mão de obra.",
      "Admissão de exilados políticos.",
      "Concessão de aposentadorias."
    ],
    "correctIndex": 2,
    "selectedOption": null,
    "answered": false,
    "materia": "Geografia"
  },
  {
    "question": "(Enem PPL 2019) Uma ação tomada por alguns países que pode funcionar é proporcionar bolsas de estudo e empréstimos para aqueles que querem estudar em centros universitários fora do país, com a contrapartida de que, após a conclusão da faculdade, essas pessoas possam pagar ao governo voltando e trabalhando no país de origem. Desburocratizar o exercício de certas profissões e incentivar centros de excelência também pode ajudar. As medidas governamentais descritas buscam conter a ocorrência do seguinte processo demográfico:",
    "options": [
      "Transferência de refugiados.",
      "Deslocamento sazonal.",
      "Movimento pendular.",
      "Fuga de cérebros.",
      "Fluxo de retorno."
    ],
    "correctIndex": 3,
    "selectedOption": null,
    "answered": false,
    "materia": "Geografia"
  },
  {
    "question": "(Enem PPL 2019) O meu pai era paulista\n\nMeu avô, pernambucano\n\nO meu bisavô, mineiro\n\nMeu tataravô, baiano\n\nVou na estrada há muitos anos\n\nSou um artista brasileiro\n\nA característica familiar descrita deriva do seguinte aspecto demográfico:",
    "options": [
      "Migração interna.",
      "População relativa.",
      "Expectativa de vida.",
      "Taxa de mortalidade.",
      "Índice de fecundidade"
    ],
    "correctIndex": 0,
    "selectedOption": null,
    "answered": false,
    "materia": "Geografia"
  },
  {
    "question": "(Enem PPL 2019) Embora os centros de decisão permaneçam fortemente centralizados nas cidades mundiais, as atividades produtivas podem ser desconcentradas, desde que haja conexões fáceis entre as unidades produtivas e os centros de gestão e exista a disponibilidade de trabalho qualificado e uma base técnica adequada às operações industriais. A mudança nas atividades produtivas a que o texto faz referência é motivada pelo seguinte fator:",
    "options": [
      "Definição volátil das taxas aduaneiras e cambiais.",
      "Prestação regulada de serviços bancários e financeiros.",
      "Controle estrito do planejamento familiar e fluxo populacional.",
      "Renovação constante das normas jurídicas e marcos contratuais.",
      "Oferta suficiente de infraestruturas logísticas e serviços especializados."
    ],
    "correctIndex": 4,
    "selectedOption": null,
    "answered": false,
    "materia": "Geografia"
  },
  {
    "question": "(Enem 2010) As secas e o apelo econômico da borracha - produto que no final do século XIX alcançava preços altos nos mercados internacionais - motivaram a movimentação de massas humanas oriundas do Nordeste do Brasil para o Acre. Entretanto, até o início do século XX, essa região pertencia à Bolívia, embora a maioria da sua população fosse brasileira e não obedecesse à autoridade boliviana. Para reagir à presença de brasileiros, o governo de La Paz negociou o arrendamento da região a uma entidade internacional, o Bolivian Syndicate, iniciando violentas disputas dos dois lados da fronteira. O conflito só terminou em 1903, com a assinatura do Tratado de Petrópolis, pelo qual o Brasil comprou o território por 2 milhões de libras esterlinas. Compreendendo o contexto em que ocorreram os fatos apresentados, o Acre tornou-se parte do território nacional brasileiro",
    "options": [
      "Pela formalização do Tratado de Petrópolis, que indenizava o Brasil pela sua anexação.",
      "Por meio do auxílio do Bolivian Syndicate aos emigrantes brasileiros na região.",
      "Devido à crescente emigração de brasileiros que exploravam os seringais.",
      "Em função da presença de inúmeros imigrantes estrangeiros na região.",
      "Pela indenização que os emigrantes brasileiros pagaram à Bolívia."
    ],
    "correctIndex": 2,
    "selectedOption": null,
    "answered": false,
    "materia": "Geografia"
  },
  {
    "question": "(Enem 2009) O movimento migratório no Brasil é significativo, principalmente em função do volume de pessoas que saem de uma região com destino a outras regiões. Um desses movimentos ficou famoso nos anos 80, quando muitos nordestinos deixaram a região Nordeste em direção ao Sudeste do Brasil. Segundo os dados do IBGE de 2000, este processo continuou crescente no período seguinte, os anos 90, com um acréscimo de 7,6% nas migrações deste mesmo fluxo. A Pesquisa de Padrão de Vida, feita pelo IBGE, em 1996, aponta que, entre os nordestinos que chegam ao Sudeste, 48,6% exercem trabalhos manuais não qualificados, 18,5% são trabalhadores manuais qualificados, enquanto 13,5%, embora não sejam trabalhadores manuais, se encontram em áreas que não exigem formação profissional. O mesmo estudo indica também que esses migrantes possuem, em média, condição de vida e nível educacional acima dos de seus conterrâneos e abaixo dos de cidadãos estáveis do Sudeste. Com base nas informações contidas no texto, depreende-se que",
    "options": [
      "O processo migratório foi desencadeado por ações de governo para viabilizar a produção industrial no Sudeste.",
      "Os governos estaduais do Sudeste priorizaram a qualificação da mão-de-obra migrante.",
      "O processo de migração para o Sudeste contribui para o fenômeno conhecido como inchaço urbano.",
      "As migrações para o sudeste desencadearam a valorização do trabalho manual, sobretudo na década de 80.",
      "A falta de especialização dos migrantes é positiva para os empregadores, pois significa maior versatilidade profissional."
    ],
    "correctIndex": 2,
    "selectedOption": null,
    "answered": false,
    "materia": "Geografia"
  },
  {
    "question": "(Enem PPL 2015) Sabe-se o que era a mata do Nordeste, antes da monocultura da cana: um arvoredo tanto e tamanho e tão basto e de tantas prumagens que não podia homem dar conta. O canavial desvirginou todo esse mato grosso do modo mais cru: pela queimada. A fogo é que foram se abrindo no mato virgem os claros por onde se estendeu o canavial civilizador, mas ao mesmo tempo devastador.\n\nAnalisando os desdobramentos da atividade canavieira sobre o meio físico, o autor salienta um paradoxo, caracterizado pelo(a)",
    "options": [
      "Demanda de trabalho, que favorecia a escravidão.",
      "Modelo civilizatório, que acarretou danos ambientais.",
      "Rudimento das técnicas produtivas, que eram ineficientes.",
      "Natureza da atividade econômica, que concentrou riqueza.",
      "Predomínio da monocultura, que era voltada para exportação."
    ],
    "correctIndex": 1,
    "selectedOption": null,
    "answered": false,
    "materia": "Geografia"
  },
  {
    "question": "(Enem PPL 2014) Desde 2002, o Instituto do Patrimônio Histórico e Artístico Nacional (lphan) tem registrado certos bens imateriais como patrimônio cultural do país. Entre as manifestações que já ganharam esse status está o ofício das baianas do acarajé. Enfatize-se: o ofício das baianas, não a receita do acarajé. Quando uma baiana prepara o acarajé, há uma série de códigos imperceptíveis para quem olha de fora. A cor da roupa, a amarra dos panos e os adereços mudam de acordo com o santo e com a hierarquia dela no candomblé. O lphan conta que, registrando o ofício, 'esse e outros mundos ligados ao preparo do acarajé podem ser descortinados'. De acordo com o autor, o lphan evidencia a necessidade de se protegerem certas manifestações históricas para que continuem existindo, destacando-se nesse caso a",
    "options": [
      "Mistura de tradições africanas, indígenas e portuguesas no preparo do alimento por parte das cozinheiras baianas.",
      "Relação com o sagrado no ato de preparar o alimento, sobressaindo-se o uso de símbolos e insígnias pelas cozinheiras.",
      "Utilização de certos ingredientes que se mostram cada vez mais raros de encontrar, com as mudanças nos hábitos alimentares.",
      "Necessidade de preservação dos locais tradicionais de preparo do acarajé, ameaçados com as transformações urbanas no país.",
      "Importância de se treinarem as cozinheiras baianas a fim de resgatar o modo tradicional de preparo do acarajé, que remonta à escravidão."
    ],
    "correctIndex": 2,
    "selectedOption": null,
    "answered": false,
    "materia": "Geografia"
  },
  {
    "question": "(Enem 2012) A moderna “conquista da Amazônia” inverteu o eixo geográfico da colonização da região. Desde a época colonial até meados do século XIX, as correntes principais e população movimentaram-se no sentido Leste-Oeste, estabelecendo uma ocupação linear articulada. Nas últimas décadas, os fluxos migratórios passaram a se verificar no sentido Sul-Norte, conectando o Centro-Sul à Amazônia. O primeiro eixo geográfico de ocupação das terras amazônicas demonstra um padrão relacionado à criação de",
    "options": [
      "Núcleos urbanos em áreas litorâneas.",
      "Centros agrícolas modernos no interior.",
      "Vias férreas entre espaços de mineração.",
      "Faixas de povoamento ao longo das estradas.",
      "Povoados interligados próximos a grandes rios."
    ],
    "correctIndex": 4,
    "selectedOption": null,
    "answered": false,
    "materia": "Geografia"
  },
  {
    "question": "(Enem PPL 2012) O Ofício das Baianas de Acarajé constitui um bem cultural de natureza imaterial, inscrito no Livro dos Saberes em 2005, que consiste em uma prática tradicional de produção e venda, em tabuleiro, das chamadas comidas de baiana, feitas com azeite de dendê e ligadas ao culto dos orixás, amplamente disseminadas na cidade de Salvador, Bahia. O texto contém a descrição de um bem cultural que foi reconhecido pelo IPHAN (Instituto do Patrimônio Histórico Artístico Nacional) como patrimônio imaterial, pois representa",
    "options": [
      "Uma técnica culinária com valor comercial e atratividade turística.",
      "Um símbolo da vitalidade dessas mulheres e de suas comunidades.",
      "Uma manifestação artística antiga e de abrangência nacional.",
      "Um modo de fazer e viver ligado a uma identidade étnica e regional.",
      "Uma fusão de ritos das diferentes heranças e tradições religiosas do país."
    ],
    "correctIndex": 3,
    "selectedOption": null,
    "answered": false,
    "materia": "Geografia"
  },
  {
    "question": "(Enem PPL 2012) A integração do espaço amazônico ao espaço nacional se deu no contexto das questões de fronteiras de políticas, no sentido do dinamismo pioneiro da integração. Essas fronteiras foram elementos fundamentais para a compreensão da geopolítica dos militares, que não apenas objetivavam a posse do vazio demográfico, mas representavam os interesses do governo brasileiro em manter sob sua influência uma grande área no interior do continente. No texto, são apresentados fundamentos da política de colonização de uma importante região brasileira, ao longo do período dos governos militares. Uma estratégia estatal para a ocupação desse espaço foi:",
    "options": [
      "Demarcação de reservas para preservação da floresta.",
      "Criação de restrições para exploração de recursos minerais.",
      "Adoção de estímulos para expansão de grupos econômicos privados.",
      "Concessão de incentivos fiscais para instalação da indústria automobilística.",
      "Construção de uma densa rede de transporte para escoamento da produção agrícola."
    ],
    "correctIndex": 2,
    "selectedOption": null,
    "answered": false,
    "materia": "Geografia"
  },
  {
    "question": "(Enem 2019) O Instituto Brasileiro do Meio Ambiente e dos Recursos Naturais Renováveis (Ibama) está investigando o exterminio de abelhas por intoxicação por agrotóxicos em colmeias de São Paulo e Minas Gerais. Os estudos com inseticidas do tipo neonicotinoides devem estar concluídos no primeiro semestre de 2015. Trata-se de um problema de escala mundial, presente, inclusive, em países do chamado primeiro mundo, e que traz, como consequência, grave ameaça aos seres vivos do planeta, inclusive ao homem.\n\nQual solução para o problema apresentado garante a produtividade da agricultura moderna?",
    "options": [
      "Preservação da área de mata ciliar.",
      "Adoção da prática de adubação química.",
      "Utilização da técnica de controle biológico.",
      "Ampliação do modelo de monocultura tropical.",
      "Intensificação da drenagem do solo de várzea."
    ],
    "correctIndex": 2,
    "selectedOption": null,
    "answered": false,
    "materia": "Geografia"
  },
  {
    "question": "(Enem 2018) A agricultura ecológica e a produção orgânica de alimentos estão ganhando relevância em diferentes partes do mundo. No campo brasileiro, também acontece o mesmo. Impulsionado especialmente pela expansão da demanda de alimentos saudáveis, o setor cresce a cada ano, embora permaneça relativamente marginalizado na agenda de prioridades da política agrícola praticada no país.\n\nQue tipo de intervenção do poder público no espaço rural é capaz de reduzir a marginalização produtiva apresentada no texto?",
    "options": [
      "Subsidiar os cultivos de base familiar.",
      "Favorecer as práticas de fertilização química.",
      "Restringir o emprego de maquinário moderno.",
      "Controlar a expansão de sistemas de irrigação.",
      "Regulamentar o uso de sementes selecionadas."
    ],
    "correctIndex": 0,
    "selectedOption": null,
    "answered": false,
    "materia": "Geografia"
  },
  {
    "question": "(Enem 2014)\n\nMas plantar pra dividir\nNão faço mais isso, não.\nEu sou um pobre caboclo,\nGanho a vida na enxada.\nO que eu colho é dividido\nCom quem não planta nada.\nSe assim continuar vou deixar o meu sertão, mesmo os olhos cheios d’água e com dor no coração.\nVou pro Rio carregar massas pros pedreiros em construção.\nDeus até está ajudando: está chovendo no sertão!\n\nNo trecho da canção, composta na década de 1960, retrata-se a insatisfação do trabalhador rural com",
    "options": [
      "A distribuição desigual da produção.",
      "Os financiamentos feitos ao produtor rural.",
      "A ausência de escolas técnicas no campo.",
      "Os empecilhos advindos das secas prolongadas.",
      "A precariedade de insumos no trabalho do campo."
    ],
    "correctIndex": 0,
    "selectedOption": null,
    "answered": false,
    "materia": "Geografia"
  },
  {
    "question": "(Enem 2019) Localizado a 160 km da cidade de Porto Velho (capital do estado de Rondônia), nos limites da Reserva Extrativista Jaci-Paraná e Terra Indígena Karipunas, o povoado de União Bandeirantes surgiu em 2000 a partir de movimentos de camponeses, madeireiros, pecuaristas e grileiros que, à revelia do ordenamento territorial e diante da passividade governamental, demarcaram e invadiram terras na área rural fundando a vila. Atualmente, constitui-se na região de maior produção agrícola e leiteira do município de Porto Velho, fornecendo, inclusive, alimentos para a Hidrelétrica de Jirau.\n\nA dinâmica de ocupação teritorial descrita foi decorrente da",
    "options": [
      "Mecanização do processo produtivo.",
      "Adoção da colonização dirigida.",
      "Realização de reforma agrária.",
      "Ampliação de franjas urbanas.",
      "Expansão de frentes pioneiras."
    ],
    "correctIndex": 4,
    "selectedOption": null,
    "answered": false,
    "materia": "Geografia"
  },
  {
    "question": "(Enem 2018) Uma pesquisa realizada por Carolina Levis, especialista em ecologia do Instituto Nacional de Pesquisas da Amazônia, e publicada na revista Science, demonstra que as espécies vegetais domesticadas pelas civilizações pré-colombianas são as mais dominantes. “A domesticação de plantas na floresta começou há mais de 8 000 anos. Primeiro eram selecionadas as plantas com características que poderiam ser úteis ao homem e em um segundo momento era feita a propagação dessas espécies. Começaram a cultivá-las em pátios e jardins, por meio de um processo quase intuitivo de seleção”.\n\nO texto apresenta um novo olhar sobre a configuração da Floresta Amazônica por romper com a ideia de",
    "options": [
      "Primazia de saberes locais.",
      "Ausência de ação antrópica.",
      "Insuficiência de recursos naturais.",
      "Necessidade de manejo ambiental.",
      "Predominância de práticas agropecuárias."
    ],
    "correctIndex": 1,
    "selectedOption": null,
    "answered": false,
    "materia": "Geografia"
  },
  {
    "question": "(Enem 2014) O cidadão norte-americano desperta num leito construı́do segundo padrão originário do Oriente Próximo, mas modificado na Europa Setentrional antes de ser transmitido à América. Sai debaixo de cobertas feitas de algodão cuja planta se tornou doméstica na Índia. No restaurante, toda uma série de elementos tomada de empréstimo o espera. O prato é feito de uma espécie de cerâmica inventada na China. A faca é de aço, liga feita pela primeira vez na Índia do Sul; o garfo é inventado na Itália medieval; a colher vem de um original romano. Lê notı́cias do dia impressas em caracteres inventados pelos antigos semitas, em material inventado na China e por um processo inventado na Alemanha.\n\nA situação descrita é um exemplo de como os costumes resultam da",
    "options": [
      "Assimilação de valores de povos exóticos.",
      "Experimentação de hábitos sociais variados.",
      "Recuperação de heranças da Antiguidade Clássica.",
      "Fusão de elementos de tradições culturais diferentes.",
      "Valorização de comportamento de grupos privilegiados."
    ],
    "correctIndex": 3,
    "selectedOption": null,
    "answered": false,
    "materia": "Geografia"
  },
  {
    "question": "(Enem 2019) A cidade medieval é, antes de mais nada, uma sociedade da abundância, concentrada num pequeno espaço em meio a vastas regiões pouco povoadas. Em seguida, é um lugar de produção e de trocas, onde se articulam o artesanato e o comércio, sustentados por uma economia monetária. É também o centro de um sistema de valores particular, do qual emerge a prática laboriosa e criativa do trabalho, o gosto pelo negócio e pelo dinheiro, a inclinação para o luxo, o senso da beleza. É ainda um sistema de organização de um espaço fechado com muralhas, onde se penetra por portas e se caminha por ruas e praças e que é guarnecido por torres.\n\nNo texto, o espaço descrito se caracteriza pela associação entre a ampliação das atividades urbanas e a",
    "options": [
      "Emancipação do poder hegemônico da realeza.",
      "Aceitação das práticas usurárias dos religiosos.",
      "Independência da produção alimentar dos campos.",
      "Superação do ordenamento corporativo dos ofícios.",
      "Permanência dos elementos arquitetônicos de proteção."
    ],
    "correctIndex": 4,
    "selectedOption": null,
    "answered": false,
    "materia": "Geografia"
  },
  {
    "question": "(Enem 2019) A hospitalidade pura consiste em acolher aquele que chega antes de lhe impor condições, antes de saber e indagar o que quer que seja, ainda que seja um nome ou um 'documento' de identidade. Mas ela também supõe que se dirija a ele, de maneira singular, chamando-o portanto e reconhecendo-he um nome proprio: 'Como você se chama?' A hospitalidade consiste em fazer tudo para se dirigir ao outro, em Ihe conceder, até mesmo perguntar seu nome, evitando que essa pergunta se torne uma 'condição', um inquérito policial, um fichamento ou um simples controle das fronteiras. Uma arte e uma poética, mas também toda uma politica dependem disso, toda uma ética se decide ai.\n\nAssociado ao contexto migratório contemporaneo, o conceito de hospitalidade proposto pelo autor impõe a",
    "options": [
      "Necessidade de anulação da diferença.",
      "Cristalização da biografia.",
      "Incorporação da alteridade.",
      "Supressão da comunicação.",
      "Verificação da proveniência."
    ],
    "correctIndex": 2,
    "selectedOption": null,
    "answered": false,
    "materia": "Geografia"
  },
  {
    "question": "(Enem 2019) Localizado a 160 km da cidade de Porto Velho (capital do estado de Rondônia), nos limites da Reserva Extrativista Jaci-Paraná e Terra Indígena Karipunas, o povoado de União Bandeirantes surgiu em 2000 a partir de movimentos de camponeses, madeireiros, pecuaristas e grileiros que, à revelia do ordenamento territorial e diante da passividade governamental, demarcaram e invadiram terras na área rural fundando a vila. Atualmente, constitui-se na região de maior produção agrícola e leiteira do município de Porto Velho, fornecendo, inclusive, alimentos para a Hidrelétrica de Jirau.\n\nA dinâmica de ocupação teritorial descrita foi decorrente da",
    "options": [
      "Mecanização do processo produtivo.",
      "Adoção da colonização dirigida.",
      "Realização de reforma agrária.",
      "Ampliação de franjas urbanas.",
      "Expansão de frentes pioneiras."
    ],
    "correctIndex": 4,
    "selectedOption": null,
    "answered": false,
    "materia": "Geografia"
  },
  {
    "question": "(Enem PPL 2019) A cidade\n\nE a situação sempre mais ou menos,\n\nSempre uns com mais e outros com menos.\n\nA cidade não para, a cidade só cresce\n\nA letra da canção do início dos anos 1990 destaca uma questão presente nos centros urbanos brasileiros que se refere ao(a)",
    "options": [
      "Déficit de transporte público.",
      "Estagnação do setor terciário.",
      "Controle das taxas de natalidade.",
      "Elevação dos índices de criminalidade.",
      "Desigualdade da distribuição de renda."
    ],
    "correctIndex": 4,
    "selectedOption": null,
    "answered": false,
    "materia": "Geografia"
  },
  {
    "question": "(Enem PPL 2019) O consumo da habitação, em especial aquela dotada de atributos especiais no espaço urbano, contribui para o entendimento do fenômeno, pois certas áreas tornam-se alvos de operações comerciais de prestígio com a produção e/ou a renovação de construções, diferente de outras porções da cidade, dotadas de menor infraestrutura.\n\nO conceito que define o processo descrito denomina-se",
    "options": [
      "Escala cartográfica.",
      "Conurbação metropolitana.",
      "Território nacional.",
      "Especulação imobiliária.",
      "Paisagem natural."
    ],
    "correctIndex": 3,
    "selectedOption": null,
    "answered": false,
    "materia": "Geografia"
  },
  {
    "question": "(Enem PPL 2019) Estima-se que no Brasil mais de 20% da população tenha algum tipo de dificuldade de locomoção, seja por deficiência física, motora, sensorial ou mesmo por uma condição específica transitória. Para que essa parcela da população exerça plenamente o seu direito constitucional de ir e vir, os sistemas de transporte têm de apresentar características adequadas de acessibilidade, dentro dos conceitos do desenho universal.\n\nNo meio urbano, o atendimento da proposta de inclusão social apresentada no texto demanda um conjunto de intervenções técnicas que promovam o(a)",
    "options": [
      "Ocupação de áreas periféricas.",
      "Democratização do espaço público.",
      "Alargamento da malha de rodovias.",
      "Monitoramento de fluxos populacionais.",
      "Expansão de sistemas de comunicação."
    ],
    "correctIndex": 1,
    "selectedOption": null,
    "answered": false,
    "materia": "Geografia"
  },
  {
    "question": "(Enem PPL 2017) As intervenções da urbanização, com a modificação das formas ou substituição de materiais superficiais, alteram de maneira radical e irreversível os processos hidrodinâmicos nos sistemas geomorfológicos, sobretudo no meio tropical úmido, em que a dinâmica de circulação de água desempenha papel fundamental.\n\nNesse contexto, a influência da urbanização, por meio das intervenções técnicas nesse ambiente, favorece o",
    "options": [
      "Abastecimento do lençol freático.",
      "Escoamento superficial concentrado.",
      "Acontecimento da evapotranspiração.",
      "Movimento de água em subsuperfície.",
      "Armazenamento das bacias hidrográficas."
    ],
    "correctIndex": 1,
    "selectedOption": null,
    "answered": false,
    "materia": "Geografia"
  },
  {
    "question": "(Enem PPL 2017) Está cada vez mais difícil delimitar o que é rural e o que é urbano. Pode-se dizer que o rural hoje só pode ser entendido como um continuum do urbano do ponto de vista espacial; e do ponto de vista da organização da atividade econômica, as cidades não podem mais ser identificadas apenas com a atividade industrial, nem os campos com a agricultura e a pecuária.\n\nAs articulações espaciais tratadas no texto resultam do(a)",
    "options": [
      "Aumento da geração de riquezas nas propriedades agrícolas.",
      "Crescimento da oferta de empregos nas áreas cultiváveis.",
      "Integração dos diferentes lugares nas cadeias produtivas.",
      "Redução das desigualdades sociais nas regiões agrárias.",
      "Ocorrência de crises financeiras nos grandes centros."
    ],
    "correctIndex": 2,
    "selectedOption": null,
    "answered": false,
    "materia": "Geografia"
  },
  {
    "question": "(Enem 2016) O Rio de Janeiro tem projeção imediata no próprio estado e no Espírito Santo, em parcela do sul do estado da Bahia, e na Zona da Mata, em Minas Gerais, onde tem influência dividida com Belo Horizonte. Compõem a rede urbana do Rio de Janeiro, entre outras cidades: Vitória, Juiz de Fora, Cachoeiro de Itapemirim, Campos dos Goytacazes, Volta Redonda - Barra Mansa, Teixeira de Freitas, Angra dos Reis e Teresópolis.\n\nO conceito que expressa a relação entre o espaço apresentado e a cidade do Rio de Janeiro é:",
    "options": [
      "Frente pioneira.",
      "Zona de transição.",
      "Região polarizada.",
      "Área de conurbação.",
      "Periferia metropolitana."
    ],
    "correctIndex": 2,
    "selectedOption": null,
    "answered": false,
    "materia": "Geografia"
  },
  {
    "question": "(Enem 2019) Tratava-se agora de construir um ritmo novo. Para tanto, era necessário convocar todas as forças vivas da Nação, todos os homens que, com vontade de trabalhar e confiança no futuro, pudessem erguer, num tempo novo, um novo Tempo. E, à grande convocação que conclamava o povo para a gigantesca tarefa, começaram a chegar de todos os cantos da imensa pátria os trabalhadores: os homens simples e quietos, com pés de raiz, rostos de couro e mãos de pedra, e no calcanho, em carro de boi, em lombo de burro, em paus-de-arara, por todas as formas possíveis e imagináveis, em sua mudez cheia de esperança, muitas vezes deixando para trás mulheres e filhos a aguardar suas promessas de melhores dias; foram chegando de tantos povoados, tantas cidades cujos nomes pareciam cantar saudades aos seus ouvidos, dentro dos antigos ritmos da imensa pátria... Terra de sol, Terra de luz... Brasil! Brasil! Brasília!\n\nNo texto, a narrativa produzida sobre a construção de Brasília articula os elementos políticos e socioeconômicos indicados, respectivamente, em:",
    "options": [
      "Pelo simbólico e migração inter-regional.",
      "Organização sindical e expansão do capital.",
      "Segurança territorial e estabilidade financeira.",
      "Consenso partidário e modernização rodoviária.",
      "Perspectiva democrática e eficácia dos transportes."
    ],
    "correctIndex": 0,
    "selectedOption": null,
    "answered": false,
    "materia": "Geografia"
  },
  {
    "question": "(Enem 2016) O Rio de Janeiro tem projeção imediata no próprio estado e no Espírito Santo, em parcela do sul do estado da Bahia, e na Zona da Mata, em Minas Gerais, onde tem influência dividida com Belo Horizonte. Compõem a rede urbana do Rio de Janeiro, entre outras cidades: Vitória, Juiz de Fora, Cachoeiro de Itapemirim, Campos dos Goytacazes, Volta Redonda - Barra Mansa, Teixeira de Freitas, Angra dos Reis e Teresópolis.\n\nO conceito que expressa a relação entre o espaço apresentado e a cidade do Rio de Janeiro é:",
    "options": [
      "Frente pioneira.",
      "Zona de transição.",
      "Região polarizada.",
      "Área de conurbação.",
      "Periferia metropolitana."
    ],
    "correctIndex": 2,
    "selectedOption": null,
    "answered": false,
    "materia": "Geografia"
  },
  {
    "question": "(Enem 2019) A fome não é um problema técnico, pois ela não se deve à falta de alimentos, isso porque a fome convive hoje com as condições materiais para resolvê-la.\n\nO texto demonstra que o problema alimentar apresentado tem uma dimensão politica por estar associado ao(a)",
    "options": [
      "Escala de produtividade regional.",
      "Padrão de distribuição de renda.",
      "Dificuldade de armazenamento de grãos.",
      "Crescimento da população mundial.",
      "Custo de escoamento dos produtos."
    ],
    "correctIndex": 1,
    "selectedOption": null,
    "answered": false,
    "materia": "Geografia"
  },
  {
    "question": "(Enem 2019) Brasil, Alemanha, Japão e Índia pedem reforma do Conselho de Segurança\n\nOs representantes do G4 (Brasil, Alemanha, Índia e Japão) reiteraram, em setembro de 2018, a defesa pela ampliação do Conselho de Segurança da Organização das Nações Unidas (ONU) durante reunião em Nova York (Estados Unidos). Em declaração conjunta, de dez itens, os chanceleres destacaram que o órgão, no formato em que está, com apenas cinco membros permanentes e dez rotativos, não reflete o século 21. 'A reforma do Conselho de Segurança é essencial para enfrentar os desafios complexos de hoje. Como aspirantes a novos membros permanentes de um conselho reformado, os ministros reiteraram seu compromisso de trabalhar para fortalecer o funcionamento da ONU e da ordem multilateral global, bem como seu apoio às respectivas candidaturas', afirma a declaração conjunta.\n\nOs países mencionados no texto justificam sua pretensão com base na seguinte característica comum:",
    "options": [
      "Extensividade de área territorial.",
      "Protagonismo em escala regional.",
      "Investimento em tecnologia militar.",
      "Desenvolvimento de energia nuclear.",
      "Disponibilidade de recursos minerais."
    ],
    "correctIndex": 1,
    "selectedOption": null,
    "answered": false,
    "materia": "Geografia"
  },
  {
    "question": "(Enem 2019) Saudado por centenas de militantes de movimentos sociais de quarenta países, o papa Francisco encerrou no dia 09/07/2015 o 2º Encontro Mundial dos Movimentos Populares, em Santa Cruz de La Sierra, na Bolívia. Segundo ele, a “globalização da esperança, que nasce dos povos e cresce entre os pobres, deve substituir esta globalização da exclusão e da indiferença”.\n\nNo texto há uma crítica ao seguinte aspecto do mundo globalizado:",
    "options": [
      "Liberdade política",
      "Mobilidade humana.",
      "Conectividade cultural.",
      "Disparidade econômica.",
      "Complementaridade comercial."
    ],
    "correctIndex": 3,
    "selectedOption": null,
    "answered": false,
    "materia": "Geografia"
  },
  {
    "question": "(Enem PPL 2019) Produto do fim da Guerra Fria, a Convenção sobre a Proibição das Armas Químicas (CPAQ) marcou um momento novo das relações internacionais no campo da segurança. Aberta para assinaturas em Paris, em janeiro de 1993, após cerca de duas décadas de negociações na Conferência do Desarmamento em Genebra, a CPAQ entrou em vigor em abril de 1997. Ao abrir a I Conferência dos Estados-Partes na CPAQ, em Haia, o secretário-geral da ONU, Kofi Annan, descreveu o evento como um “momentoso ato de paz”. Disse: “O que vocês fizeram com sua livre vontade foi anunciar a essa e a todas as futuras gerações que as armas químicas são instrumentos que nenhum Estado com algum respeito por si mesmo e nenhum povo com algum senso de dignidade usaria em conflitos domésticos ou internacionais”\n\nBUSTANI, J. M. A Convenção sobre a Proibição de Armas Químicas: trajetória futura. Parcerias Estratégicas, n. 9, out. 2000\n\nO que a Convenção representou para o cenário geopolítico mundial?",
    "options": [
      "Esgotamento dos pactos bélicos multilaterais.",
      "Restrição aos complexos industriais militares.",
      "Enfraquecimento de blocos políticos regionais.",
      "Cerceamento às agências de inteligência estatal.",
      "Desestabilização das empresas produtoras de munições."
    ],
    "correctIndex": 1,
    "selectedOption": null,
    "answered": false,
    "materia": "Geografia"
  },
  {
    "question": "(Enem 2018) Em Beirute, no Líbano, quando perguntado sobre onde se encontram os refugiados sírios, a resposta do homem é imediata: “em todos os lugares e em lugar nenhum”. Andando ao acaso, não é raro ver, sob um prédio ou num canto de calçada, ao abrigo do vento, uma família refugiada em volta de uma refeição frugal posta sobre jornais como se fossem guardanapos. Também se vê de vez em quando uma tenda com a sigla ACNUR (Alto Comissariado das Nações Unidas para Refugiados), erguida em um dos raros terrenos vagos da capital.\n\nO cenário descrito aponta para uma crise humanitária que é explicada pelo processo de",
    "options": [
      "Migração massiva de pessoas atingidas por catástrofe natural.",
      "Hibridização cultural de grupos caracterizados por homogeneidade social.",
      "Desmobilização voluntária de militantes cooptados por seitas extremistas.",
      "Peregrinação religiosa de fiéis orientados por lideranças fundamentalistas.",
      "Desterritorialização forçada de populações afetadas por conflitos armados."
    ],
    "correctIndex": 4,
    "selectedOption": null,
    "answered": false,
    "materia": "Geografia"
  },
  {
    "question": "(Enem 2018) A situação demográfica de Israel é muito particular. Desde 1967, a esquerda sionista afirma que Israel deveria se desfazer rapidamente da Cisjordânia e da Faixa de Gaza, argumentando a partir de uma lógica demográfica aparentemente inexorável. Devido à taxa de nascimento árabe ser muito mais elevada, a anexação dos territórios palestinos, formal ou informal, acarretaria dentro de uma ou duas gerações uma maioria árabe “entre o rio e o mar”.\n\nA preocupação apresentada no texto revela um aspecto da condução política desse Estado identificado ao(a)",
    "options": [
      "Abdicação da interferência militar em conflito local.",
      "Busca da preeminência étnica sobre o espaço nacional.",
      "Admissão da participação proativa em blocos regionais.",
      "Rompimento com os interesses geopolíticos das potências globais.",
      "Compromisso com as resoluções emanadas dos organismos internacionais."
    ],
    "correctIndex": 1,
    "selectedOption": null,
    "answered": false,
    "materia": "Geografia"
  },




  ];

  constructor() {}

  addResult(score: number) {
    this.results.push({
      score
    });
  }

  getResults() {
    return this.results;
  }

  getQuestions() {
    return this.questions;
  }

  getQuestionsByMateria(materia: string): any[] {
    const filteredQuestions = this.questions.filter((q) => q.materia === materia);
    /*  console.log(filteredQuestions); */ // Adicione este log para depurar
    return filteredQuestions;
  }

}
