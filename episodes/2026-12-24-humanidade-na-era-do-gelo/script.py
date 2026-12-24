# Roteiro: "E se a humanidade tivesse que recomeçar na Era do Gelo?"
# Fontes: Univ. of Arizona / Tierney et al., Nature 2020 — Último Máximo Glacial há ~20 mil anos, ~6 °C mais frio que hoje (Ártico ~14 °C);
#   nível do mar ~120 m mais baixo (Doggerland: dava pra andar da Grã-Bretanha à Europa continental); estepe dos mamutes;
#   Live Science / Archaeology Magazine (dez/2025, Open Research Europe): estruturas de ossos de mamute de Mezhyrich (Ucrânia), ~18 mil anos,
#   crânios e ossos longos na base, presas e ossos chatos no teto, uma delas usada por mais de 400 anos, 5 a 7 pessoas por abrigo;
#   UCL (Janssens et al. 2018): cachorro de Bonn-Oberkassel (Alemanha), ~14.200 anos, enterrado com duas pessoas, doente (provável cinomose)
#   entre 19 e 23 semanas e só sobreviveu com cuidado humano; EarthSky (Arppe et al. 2019): últimos mamutes na Ilha de Wrangel, ~4 mil anos atrás.
# O "Grande Silêncio", o túnel no tempo, a Vila Marfim, o tambor de ossos e os personagens são ficção.
META = dict(
    format='long',
    title='E se a humanidade tivesse que recomeçar na Era do Gelo?',
    description="""E se a única saída da humanidade fosse um túnel no tempo… só de ida… pra vinte mil anos atrás, no auge da Era do Gelo? 🦣❄️

A Fernanda é arqueóloga e estuda o povo da Era do Gelo. O Seu Nestor trabalhou a vida inteira num curtume em Franca e entende de couro como ninguém. A doutora Rute cuida da saúde da vila. E o Enzo, de dez anos, só queria ver um mamute de perto… até achar um filhote de lobo tremendo de frio na neve.

⏱️ CAPÍTULOS
{CHAPTERS}

📚 Fontes: Universidade do Arizona / Tierney et al. (Nature, 2020) — o Último Máximo Glacial, há cerca de 20 mil anos, foi uns 6 °C mais frio que hoje; nível do mar cerca de 120 m mais baixo; Live Science e Archaeology Magazine (2025) — estruturas de ossos de mamute de Mezhyrich, com cerca de 18 mil anos, uma delas usada por mais de 400 anos; UCL / Janssens et al. (2018) — o cachorro de Bonn-Oberkassel, de cerca de 14 mil anos, que sobreviveu a uma doença grave graças ao cuidado humano; EarthSky / Arppe et al. (2019) — os últimos mamutes viveram na Ilha de Wrangel até cerca de 4 mil anos atrás. O "Grande Silêncio", o túnel no tempo, a Vila Marfim e os personagens são ficção.

💬 E você? Teria coragem de morar na Era do Gelo? Comenta aí!
🔔 Me conta nos comentários onde a humanidade deveria recomeçar no próximo episódio.

#ese #eradogelo #mamute #lobo #cachorro #historiasanimadas #curiosidades #animação""",
    tags=['e se', 'e se a humanidade recomeçasse', 'era do gelo', 'mamute', 'mamute lanoso', 'leão das cavernas', 'lobo', 'origem do cachorro', 'história animada', 'cenário hipotético', 'curiosidades'],
    thumb=dict(beat='b25', frac=0.75, text='O LEÃO CHEGOU', text2='a humanidade na Era do Gelo'),
    chapters=[('b01', 'A nevasca'), ('b04', 'O túnel no tempo'), ('b06', 'A Era do Gelo'), ('b13', 'A Vila Marfim'), ('b17', 'O preço do frio'), ('b20', 'O lobinho Tapioca'), ('b23', 'A noite do leão'), ('b28', 'O final')],
)
BEATS = [
 # ---------- GANCHO ----------
 dict(id="b01", pre=0.6, post=0.4,
  text="Uma noite de nevasca, no meio da Era do Gelo. A fogueira da vila quase apagando. E lá fora, no escuro, [[r:dois olhos amarelos chegando perto.]]"),
 dict(id="b02", pre=0.2, post=0.3,
  text="É um leão-das-cavernas, maior do que qualquer leão de hoje. E a única coisa entre ele e a vila [[y:é um lobinho de pelo cinza.]]"),
 dict(id="b03", pre=0.1, post=0.5,
  text="Pra entender como a humanidade foi parar vinte mil anos no passado, a gente precisa voltar seis anos."),
 # ---------- COMEÇO ----------
 dict(id="b04", pre=0.3, post=0.3,
  text="Nessa história, um vírus estranho matou quase todas as abelhas e os insetos que levam o pólen de flor em flor. Foi o Grande Silêncio. [[r:E as plantações pararam de dar fruto.]]"),
 dict(id="b05", pre=0.2, post=0.3,
  text="Os cientistas tinham um último plano: um túnel no tempo. Só de ida. E ele só abria pra um lugar: [[y:vinte mil anos atrás, no auge da Era do Gelo.]]"),
 dict(id="b06", pre=0.3, post=0.3,
  text="Nessa época, a Terra era [[c:uns seis graus mais fria]] do que hoje, na média. Uma camada de gelo de até três quilômetros de espessura cobria o Canadá e o norte da Europa."),
 dict(id="b07", pre=0.2, post=0.3,
  text="E com tanta água presa no gelo, o mar ficou [[y:uns cento e vinte metros mais baixo.]] Dava pra ir andando da Inglaterra até o resto da Europa."),
 dict(id="b08", pre=0.2, post=0.3,
  text="Mas ao sul do gelo tinha um mundo enorme: a estepe dos mamutes. Um mar de capim gelado [[g:que ia da Europa até o Alasca.]] Mamutes, cavalos selvagens, bisões e renas pastavam ali aos milhares."),
 dict(id="b09", pre=0.2, post=0.3,
  text="A Fernanda era arqueóloga e estudava justamente o povo da Era do Gelo. Ela sabia uma coisa que mais ninguém ali sabia: [[y:como eles sobreviveram.]]"),
 dict(id="b10", pre=0.2, post=0.3,
  text="O Seu Nestor tinha trabalhado a vida inteira num curtume em Franca, no interior de São Paulo. [[g:Ele entendia de couro como ninguém.]]"),
 dict(id="b11", pre=0.2, post=0.3,
  text="A doutora Rute cuidava da saúde da vila. E o Enzo, de dez anos, só queria saber de uma coisa: [[c:ver um mamute de perto.]] Ele tinha um caderno inteiro só com desenhos de bichos da Era do Gelo."),
 dict(id="b12", pre=0.2, post=0.3,
  text="E ele viu. Um mamute-lanoso tinha uns três metros de altura, pelo comprido e presas curvas enormes. [[y:Era tipo um elefante de casaco.]]"),
 # ---------- VANTAGENS ----------
 dict(id="b13", pre=0.3, post=0.3,
  text="A Fernanda mostrou o segredo. Na Europa, onde hoje fica a Ucrânia, arqueólogos acharam construções de uns dezoito mil anos [[y:feitas com ossos de mamute.]]"),
 dict(id="b14", pre=0.2, post=0.3,
  text="Crânios e ossos grandes na base, presas no teto e couro por cima. Uma delas foi usada por [[g:mais de quatrocentos anos.]] E a vila não caçou mamute: catou os ossos dos que já tinham morrido."),
 dict(id="b15", pre=0.2, post=0.3,
  text="Assim nasceu a Vila Marfim. O Seu Nestor costurou roupas de pele em camadas, com agulha de osso. Pele macia por dentro, couro por fora, e a costura bem fechadinha pro vento não entrar. [[g:E a doutora Rute nunca mais viu um dedo congelado.]]"),
 dict(id="b16", pre=0.2, post=0.3,
  text="E o frio tinha vantagem. O chão congelado era [[c:uma geladeira natural.]] A comida guardada no gelo durava o inverno inteiro. E água nunca faltava: era só derreter a neve no fogo."),
 # ---------- O PREÇO ----------
 dict(id="b17", pre=0.3, post=0.3,
  text="Mas tem um porém. A estepe era cheia de bichos que hoje não existem mais. Rinoceronte-lanudo, urso-das-cavernas… [[r:e o leão-das-cavernas.]]"),
 dict(id="b18", pre=0.2, post=0.3,
  text="Ele era maior do que os leões de hoje, e caçava na estepe aberta. Por isso a regra número um da vila era simples: [[y:a fogueira nunca apaga.]] Leão não gosta de fogo, nem de barulho, nem de bando grande."),
 dict(id="b19", pre=0.2, post=0.3,
  text="E tinha os lobos. De noite, eles rondavam a vila atrás de restos de comida. [[r:Só se viam os olhos brilhando no escuro.]]"),
 # ---------- TAPIOCA ----------
 dict(id="b20", pre=0.3, post=0.3,
  text="Até que, depois de uma nevasca, o Enzo achou um filhote de lobo sozinho, tremendo de frio na neve. [[c:Ele deu o nome de Tapioca.]]"),
 dict(id="b21", pre=0.2, post=0.3,
  text="Metade da vila queria mandar o bicho embora. Mas a Fernanda contou que, na Alemanha, acharam um cachorro de uns [[y:catorze mil anos, enterrado junto com duas pessoas.]]"),
 dict(id="b22", pre=0.2, post=0.3,
  text="Ele ficou muito doente quando era filhote, provavelmente de cinomose. E só sobreviveu [[g:porque alguém cuidou dele por semanas.]] Foi assim, aos pouquinhos, que o lobo virou cachorro."),
 # ---------- A NOITE DO LEÃO ----------
 dict(id="b23", pre=0.3, post=0.3,
  text="No quinto inverno, veio a pior nevasca de todas. O vento apagou as tochas. E de madrugada, [[r:a fogueira da vila virou só brasa.]]"),
 dict(id="b24", pre=0.2, post=0.3,
  text="Foi aí que o Tapioca acordou. Ele ficou de pé, olhando pro escuro… [[r:e começou a uivar.]] O Enzo nunca tinha ouvido aquele uivo. Não era choro. Era um aviso."),
 dict(id="b25", pre=0.2, post=0.3,
  text="O Enzo correu pra fora. E lá estava ele, a vinte passos das cabanas: [[r:o leão-das-cavernas, abaixado, chegando perto.]]"),
 dict(id="b26", pre=0.2, post=0.3,
  text="O Seu Nestor pegou um osso e bateu no tambor da vila, feito de ossos de mamute. [[y:E a vila inteira saiu batendo osso, gritando e acendendo tochas.]]"),
 dict(id="b27", pre=0.2, post=0.3,
  text="O leão parou. Olhou o fogo. Olhou aquela barulheira toda… [[g:e foi embora pro escuro.]] Ninguém se machucou. Nem o leão."),
 # ---------- FINAL ----------
 dict(id="b28", pre=0.3, post=0.3,
  text="De manhã, ninguém mais falou em mandar o Tapioca embora. [[g:Ele ganhou o lugar mais quentinho da vila]], do lado da fogueira. E todo dia, o Enzo dividia com ele um pedaço da comida."),
 dict(id="b29", pre=0.2, post=0.3,
  text="Na vida real, os últimos mamutes viveram numa ilha da Sibéria até uns quatro mil anos atrás, [[y:quando as pirâmides do Egito já existiam.]]"),
 dict(id="b30", pre=0.2, post=0.4,
  text="E o lobo virou o melhor amigo do ser humano. Talvez tenha começado assim: [[c:com uma criança, um filhote e uma fogueira.]] Hoje existem centenas de raças de cachorro no mundo. E todas vieram do lobo."),
 dict(id="b31", pre=0.3, post=1.2,
  text="E você? Teria coragem de morar na Era do Gelo? Comenta aí. Se inscreve no canal pra não perder o próximo. E me conta onde a humanidade deveria recomeçar no próximo episódio."),
]
