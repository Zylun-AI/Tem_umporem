# Roteiro: "E se a humanidade tivesse que recomeçar no maior deserto de sal do mundo?"
# Fontes: Wikipedia ("Salar de Uyuni"): 10.582 km², maior planície de sal do mundo, ~3.656 m de altitude; a altura varia menos de 1 m na área toda;
#   ~10 bilhões de toneladas de sal (menos de 25 mil t extraídas por ano, cooperativa de Colchani); salmoura com lítio embaixo da crosta (~23 mi t de lítio, 2024);
#   restos de lagos pré-históricos (Lago Minchin, ~30–42 mil anos); ilhas = topos de vulcões antigos com depósitos de algas/fósseis parecidos com coral;
#   cactos gigantes crescem ~1 cm por ano até ~12 m; usado pra calibrar satélites ("cerca de cinco vezes" melhor que o oceano); três espécies de flamingo
#   se reproduzem ali todo novembro; hotéis feitos de blocos de sal (o primeiro em 1993–95). Wikipedia ("Palacio de Sal"): ~1 milhão de blocos de 35 cm.
#   National Geographic (2017/2025): estação chuvosa de dezembro a abril = efeito espelho com uma lâmina fina de água; estação seca = polígonos de sal no chão.
# O "Mofo Azul", a Vila Espelho, a Ilha do Cacto e os personagens são ficção.
META = dict(
    format='long',
    title='E se a humanidade tivesse que recomeçar no maior deserto de sal do mundo?',
    description="""E se o único lugar seguro do planeta fosse um deserto branco, plano até o horizonte, feito de sal? 🧂🪞

A Renata é química e entende tudo de sal. O Seu Quirino trabalhou a vida inteira nas salinas de Mossoró. A doutora Gilda cuida da saúde da vila. E o Benício, de dez anos, cria um flamingo que acha que é gente. Juntos, eles vão aprender a viver no Salar de Uyuni… até a noite em que a chuva começa a derreter as casas e o chão vira um espelho.

⏱️ CAPÍTULOS
{CHAPTERS}

📚 Fontes: Wikipedia ("Salar de Uyuni") — 10.582 km², maior planície de sal do mundo, cerca de 3.650 m de altitude, altura que varia menos de 1 metro em toda a área, cerca de 10 bilhões de toneladas de sal, lítio na salmoura, restos do Lago Minchin, ilhas que eram topos de vulcões, cactos que crescem cerca de 1 cm por ano até uns 12 m, calibração de satélites, três espécies de flamingo que se reproduzem ali em novembro, hotéis de blocos de sal; Wikipedia ("Palacio de Sal") — cerca de 1 milhão de blocos de 35 cm; National Geographic — efeito espelho na estação chuvosa (dezembro a abril) e polígonos de sal na estação seca. O "Mofo Azul", a Vila Espelho e os personagens são ficção. História ilustrativa baseada nesses fatos.

⚠️ Na vida real: em tempestade de raios num lugar aberto, saia da água, fique agachado com os pés juntos e longe das outras pessoas, e nunca se abrigue embaixo de algo alto e isolado.

💬 E você? Moraria numa casa feita de sal? Comenta aí!
🔔 Me conta nos comentários onde a humanidade deveria recomeçar no próximo episódio.

#ese #salardeuyuni #uyuni #bolivia #desertodesal #historiasanimadas #curiosidades #animação""",
    tags=['e se', 'e se a humanidade recomeçasse', 'salar de uyuni', 'uyuni', 'bolívia', 'deserto de sal', 'espelho do céu', 'flamingo', 'história animada', 'cenário hipotético', 'curiosidades'],
    thumb=dict(beat='b20', frac=0.95, text='AS CASAS DERRETERAM', text2='no deserto de sal'),
    chapters=[('b01', 'A noite do espelho'), ('b04', 'O Mofo Azul'), ('b06', 'O deserto branco'), ('b12', 'A vida no sal'), ('b16', 'O preço do sal'), ('b19', 'A chuva'), ('b24', 'Os montinhos'), ('b28', 'O final')],
)
BEATS = [
 # ---------- GANCHO ----------
 dict(id="b01", pre=0.6, post=0.4,
  text="Noite. Chuva. E um chão tão liso e molhado que [[c:o céu aparece embaixo dos seus pés.]] Não dá pra saber onde termina a terra e onde começa o céu."),
 dict(id="b02", pre=0.2, post=0.3,
  text="Cento e quarenta pessoas andam em fila no meio desse espelho, no escuro, com raios caindo em volta. E atrás delas, [[r:as casas estão derretendo.]]"),
 dict(id="b03", pre=0.1, post=0.5,
  text="Pra entender como a humanidade foi parar num deserto feito de sal, a gente precisa voltar cinco anos."),
 # ---------- COMEÇO ----------
 dict(id="b04", pre=0.3, post=0.3,
  text="Nessa história, tudo começou com o Mofo Azul: um fungo que crescia em tudo que era úmido. Pão, grãos, madeira, plantação… [[r:em poucas semanas, a comida do mundo apodreceu.]]"),
 dict(id="b05", pre=0.2, post=0.3,
  text="Mas o Mofo Azul tinha um inimigo antigo, que a gente usa há milhares de anos pra guardar comida: [[y:o sal.]] Onde tem muito sal, quase nada apodrece. E os sobreviventes foram atrás do maior pedaço de sal do planeta."),
 dict(id="b06", pre=0.3, post=0.3,
  text="O Salar de Uyuni, na Bolívia. [[y:Mais de dez mil quilômetros quadrados]] de sal puro, a quase 3.700 metros de altitude. É a maior planície de sal do mundo."),
 dict(id="b07", pre=0.2, post=0.3,
  text="E é absurdamente plano. Na área inteira, a altura do chão varia [[c:menos de um metro.]] É tão liso que os cientistas usam o salar pra calibrar satélites lá do espaço."),
 dict(id="b08", pre=0.2, post=0.3,
  text="A Renata era química e explicou: há dezenas de milhares de anos, aqui existia um lago gigante. A água secou, e sobrou o sal. Cerca de [[y:dez bilhões de toneladas.]] Embaixo da crosta ainda tem salmoura, cheia de lítio."),
 dict(id="b09", pre=0.2, post=0.3,
  text="O Seu Quirino tinha trabalhado a vida inteira nas salinas de Mossoró, no Rio Grande do Norte. Ele olhou aquele branco todo e falou: [[g:sal eu conheço. Sal tem que respeitar.]]"),
 dict(id="b10", pre=0.2, post=0.3,
  text="A doutora Gilda cuidava da saúde da vila. E o Benício, de dez anos, achou um filhote de flamingo perdido e criou ele no quintal. O flamingo achava que era gente. [[y:O nome dele era Chiclete.]]"),
 dict(id="b11", pre=0.2, post=0.3,
  text="Eles fundaram a Vila Espelho. E as casas foram feitas do único material que tinha de sobra: [[y:blocos de sal]], cortados do chão. Na Bolívia, tem até hotel assim, com cerca de um milhão de blocos."),
 # ---------- VANTAGENS ----------
 dict(id="b12", pre=0.3, post=0.3,
  text="E o sal salvou a comida. A carne era salgada e seca no sol forte, que nem carne-de-sol. [[g:O Mofo Azul não chegava perto.]]"),
 dict(id="b13", pre=0.2, post=0.3,
  text="No meio do salar existem ilhas de pedra, que eram o topo de vulcões antigos. Nelas crescem cactos que sobem [[c:mais ou menos um centímetro por ano]] e chegam a doze metros. A vila fez a horta numa ilha dessas: a Ilha do Cacto."),
 dict(id="b14", pre=0.2, post=0.3,
  text="Todo mês de novembro, chegava o espetáculo: três espécies de flamingo vêm pro salar ter os filhotes. [[y:O céu ficava cor-de-rosa.]] E o Chiclete andava no meio deles… mas sempre voltava pra casa do Benício."),
 dict(id="b15", pre=0.2, post=0.3,
  text="Na seca, o chão do salar racha em hexágonos, como um favo de mel gigante. E o Seu Quirino fez o que fazia em Mossoró: [[y:montinhos de sal]], um a cada cem passos, ligando a vila até a Ilha do Cacto."),
 # ---------- O PREÇO ----------
 dict(id="b16", pre=0.3, post=0.3,
  text="Mas tem um porém. O sol a quase quatro mil metros queima a pele e os olhos. E o branco reflete tudo. [[r:Sem óculos escuros, os olhos queimam, igual acontece na neve.]]"),
 dict(id="b17", pre=0.2, post=0.3,
  text="As noites são geladas, a água doce tem que vir de longe… e no meio do branco, [[c:tudo parece igual.]] Sem os montinhos, era muito fácil se perder."),
 dict(id="b18", pre=0.2, post=0.3,
  text="E o Seu Quirino avisava todo ano: [[r:casa de sal não gosta de chuva.]] Ninguém dava muita bola. Afinal, quase não chovia."),
 # ---------- A CHUVA ----------
 dict(id="b19", pre=0.3, post=0.3,
  text="Até o verão em que a estação chuvosa veio forte. Choveu um dia. Dois. [[r:Três dias sem parar.]] A água cobriu o salar, e o chão virou um espelho até o horizonte."),
 dict(id="b20", pre=0.2, post=0.3,
  text="E as paredes começaram a escorrer. Os blocos ficaram moles, as quinas arredondaram. [[r:As casas da Vila Espelho estavam derretendo.]]"),
 dict(id="b21", pre=0.2, post=0.3,
  text="O único lugar firme era a Ilha do Cacto, de pedra. Mas pra chegar lá, era preciso atravessar o salar alagado, de noite. E no espelho, [[c:não dava pra ver o horizonte.]]"),
 dict(id="b22", pre=0.2, post=0.3,
  text="Aí vieram os raios. Num lugar completamente plano, quem está de pé é a coisa mais alta. A doutora Gilda gritou a regra: [[y:se o raio chegar perto, agacha, pés juntos, longe um do outro.]]"),
 dict(id="b23", pre=0.2, post=0.3,
  text="A Renata quis esperar o dia clarear. Mas o Seu Quirino apontou a lanterna pra frente. No meio da água, brilhando branquinho, [[g:estava o primeiro montinho de sal.]]"),
 # ---------- OS MONTINHOS ----------
 dict(id="b24", pre=0.3, post=0.3,
  text="Todo mundo segurou numa corda, em fila. E o Benício, que conhecia o caminho de cor, foi na frente com a lanterna. [[y:Um montinho. Cem passos. Outro montinho.]]"),
 dict(id="b25", pre=0.2, post=0.3,
  text="No meio do caminho, um raio caiu perto. A fila inteira se agachou e esperou. E quando ele levantou a lanterna de novo, o próximo montinho não estava lá. [[r:A chuva tinha derretido.]]"),
 dict(id="b26", pre=0.2, post=0.3,
  text="Silêncio. Água pra todo lado. Até que, no escuro, alguém começou a andar na frente, bem devagar, pernas compridas… [[y:o Chiclete.]] Ele dormia todo dia na ilha e sabia o caminho. E a fila seguiu o flamingo."),
 dict(id="b27", pre=0.2, post=0.3,
  text="De madrugada, cento e quarenta pessoas pisaram na pedra da Ilha do Cacto. [[g:Ninguém ficou pra trás.]] E de manhã, o céu abriu dos dois lados: em cima, e embaixo."),
 # ---------- FINAL ----------
 dict(id="b28", pre=0.3, post=0.3,
  text="A vila foi refeita com base de pedra e telhado largo, que nem um chapéu. Os montinhos agora são de pedra também. E toda casa tem uma placa: [[y:sal tem que respeitar.]]"),
 dict(id="b29", pre=0.3, post=0.5,
  text="A humanidade não sobreviveu no salar por causa do sal. Sobreviveu porque, num lugar onde tudo é igual, [[y:alguém se lembrou de deixar marcas no caminho.]]"),
 dict(id="b30", pre=0.2, post=1.2,
  text="E você? Moraria numa casa feita de sal? Comenta aqui. Se inscreve, deixa o like, e me conta onde a humanidade deveria recomeçar no próximo episódio. Até lá!"),
]
