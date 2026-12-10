# Roteiro: "E se a humanidade tivesse que recomeçar na Sibéria?"
# Fontes: OMM/WMO (Weather & Climate Extremes Archive): menor temperatura da Ásia, −67,8 °C em Oimiakon, 6/fev/1933.
# Live Science ("What is the coldest city in the world?"): Iakutsk ~336 mil moradores, maior cidade construída em permafrost; a maioria dos prédios fica em estacas/pilares pra não derreter o chão.
# Cruz Vermelha Americana via ReliefWeb (maio/2001, "Winter chills bring spring floods to Siberia") e Reuters/MarineLink (17/05/2001): barragens de gelo no Lena;
#   em Lensk a água subiu mais de 5 m acima do nível de alerta, a maioria dos prédios submersos, cerca de 12 mil pessoas retiradas de avião ou barco.
# Alaska Science Forum / Univ. do Alasca Fairbanks ("Winds give assist to dusting of river ice") e Nebraska Public Media (Platte): "ice dusting" = espalhar pó escuro (cinza) no gelo do rio pra ele derreter antes e evitar barragens de gelo.
# O "Grande Calorão", a Vila Lariço, a Curva do Urso e os personagens são ficção.
META = dict(
    format='long',
    title='E se a humanidade tivesse que recomeçar na Sibéria?',
    description="""E se o calor tomasse conta do planeta, e o último lugar bom pra viver fosse um dos mais frios da Terra? ❄️🌲

A Kátia é geógrafa e estudou rios congelados. O Seu Ademar é lenhador do Paraná. A doutora Vera é a médica da vila. E o Tico, de dez anos, adotou um filhote de rena chamado Floco. Juntos, eles vão aprender a viver na taiga da Sibéria… até a noite em que o rio congelado acorda.

⏱️ CAPÍTULOS
{CHAPTERS}

📚 Fontes: Organização Meteorológica Mundial — −67,8 °C em Oimiakon (1933); Live Science — Iakutsk, a maior cidade construída em permafrost, prédios em estacas; Cruz Vermelha Americana/ReliefWeb e Reuters (2001) — barragens de gelo no rio Lena e a enchente de Lensk; Universidade do Alasca Fairbanks e Nebraska Public Media — "ice dusting", cinza espalhada no gelo do rio pra evitar barragens de gelo. O "Grande Calorão", a Vila Lariço e os personagens são ficção. História ilustrativa baseada nesses fatos.

💬 E você? Aguentaria um inverno de −50 °C? Comenta aí!
🔔 Me conta nos comentários onde a humanidade deveria recomeçar no próximo episódio.

#ese #siberia #taiga #historiasanimadas #curiosidades #animação""",
    tags=['e se', 'e se a humanidade recomeçasse', 'sibéria', 'taiga', 'frio extremo', 'permafrost', 'rena', 'história animada', 'cenário hipotético', 'curiosidades'],
    thumb=dict(beat='b24', frac=0.55, text='O RIO ACORDOU', text2='e a água vem pra vila'),
    chapters=[('b01', 'O rio que acorda'), ('b04', 'O Grande Calorão'), ('b09', 'Como viver no frio'), ('b14', 'O preço da Sibéria'), ('b18', 'A barragem de gelo'), ('b22', 'A cinza'), ('b24', 'A noite do degelo'), ('b29', 'O final')],
)
BEATS = [
 # ---------- GANCHO ----------
 dict(id="b01", pre=0.6, post=0.4,
  text="Essa é a Vila Lariço, na Sibéria. Lá fora faz [[c:cinquenta graus abaixo de zero]]. E mesmo assim, duzentas pessoas escolheram morar aqui."),
 dict(id="b02", pre=0.2, post=0.3,
  text="Mas hoje é a noite em que o rio acorda. Um mar de gelo [[r:começa a se mexer]]… e a água está subindo em direção às casas."),
 dict(id="b03", pre=0.1, post=0.5,
  text="Pra entender como essas pessoas vieram parar no lugar mais frio do mundo, a gente precisa voltar cinco anos."),
 # ---------- COMEÇO ----------
 dict(id="b04", pre=0.9, post=0.2,
  text="Cinco anos antes, começa o Grande Calorão. Nessa história, os verões perto do Equador ficam tão quentes e úmidos que o corpo humano [[r:não consegue mais se resfriar]]."),
 dict(id="b05", pre=0.1, post=0.3,
  text="As pessoas vão subindo pro norte, cada vez mais longe do calor. E um grupo chega à [[g:taiga]], a floresta gelada que cobre a Sibéria, o maior bioma de terra do planeta."),
 dict(id="b06", pre=0.2, post=0.3,
  text="Na beira de um rio enorme, como o Lena, duzentas pessoas fundam a Vila Lariço. O lariço é a árvore daqui: um pinheiro que [[y:perde as folhas]] no inverno."),
 dict(id="b07", pre=0.1, post=0.2,
  text="Tem a Kátia, trinta e dois anos, geógrafa, que estudou rios congelados. O Seu Ademar, lenhador do Paraná. A doutora Vera, médica. E o Tico, de dez anos."),
 dict(id="b08", pre=0.1, post=0.3,
  text="E tem o Floco: um filhote de [[y:rena]] que o Tico encontrou sozinho na neve, e que agora segue ele pra todo lado."),
 # ---------- VANTAGENS ----------
 dict(id="b09", pre=0.2, post=0.2,
  text="Primeira lição da Sibéria: o frio daqui é seco. Com roupa em camadas, de lã e pele, dá pra trabalhar lá fora. E a floresta dá o que mais importa: [[y:lenha]]."),
 dict(id="b10", pre=0.1, post=0.2,
  text="As casas são de tronco, com um fogão enorme no meio que esquenta tudo. E todas ficam em cima de [[c:estacas]]."),
 dict(id="b11", pre=0.1, post=0.2,
  text="Porque o chão daqui é o [[c:permafrost]], terra congelada há milhares de anos. Se o calor da casa derreter o chão, a casa afunda. Iakutsk, a maior cidade do mundo construída em permafrost, tem mais de trezentos mil moradores, e a maioria dos prédios fica em estacas."),
 dict(id="b12", pre=0.1, post=0.2,
  text="E o rio vira estrada. No inverno, o gelo fica tão grosso que dá pra andar, puxar trenó e [[g:pescar por um buraco]]. O peixe congela rapidinho e vira comida pro inverno inteiro."),
 dict(id="b13", pre=0.1, post=0.3,
  text="E quando chega o verão, o sol quase não se põe. Em poucas semanas, a taiga fica verde, e a horta cresce [[g:dia e noite]]."),
 # ---------- PREÇO ----------
 dict(id="b14", pre=0.2, post=0.2,
  text="Mas a Sibéria cobra. Em Oimiakon, os termômetros já marcaram [[r:quase sessenta e oito graus negativos]]. Nesse frio, a fumaça e o vapor congelam no ar e viram neblina."),
 dict(id="b15", pre=0.1, post=0.2,
  text="No meio do inverno, o sol mal aparece. São semanas de [[c:luz azul]]. A doutora Vera inventa a hora da lâmpada: todo mundo junto, na sala mais clara da vila. E às vezes, o céu fica verde."),
 dict(id="b16", pre=0.1, post=0.3,
  text="O Seu Ademar ensina todo mundo a rachar lenha. Já a Kátia tem uma regra estranha: [[y:ninguém joga fora a cinza do fogão]]. Ninguém entende por quê."),
 # ---------- CTA MEIO ----------
 dict(id="b17", pre=0.1, post=0.4,
  text="E quase todo mundo que assiste ainda não é inscrito. Se você está curtindo a história do Tico e do Floco, aperta o [[y:inscrever]] e deixa o like. É de graça, e é isso que faz o próximo vídeo sair."),
 # ---------- O PORÉM ----------
 dict(id="b18", pre=0.2, post=0.2,
  text="Só que [[r:tem um porém]]. Na primavera, o gelo do rio derrete primeiro lá no sul, onde é mais quente. A água desce empurrando os blocos pro norte, onde o rio [[r:ainda está congelado]]."),
 dict(id="b19", pre=0.1, post=0.2,
  text="Numa curva, os blocos se empilham e viram uma [[r:barragem de gelo]]. A água atrás dela não tem pra onde ir… e sobe."),
 dict(id="b20", pre=0.1, post=0.2,
  text="Em dois mil e um, barragens de gelo no rio Lena fizeram a água subir mais de [[r:cinco metros]] acima do nível de alerta na cidade de Lensk. A maioria dos prédios ficou debaixo d'água, e umas doze mil pessoas foram retiradas de barco e de avião."),
 dict(id="b21", pre=0.1, post=0.3,
  text="No primeiro degelo, a vila tem sorte: a água para no barranco. A Kátia aponta pra uma curva logo abaixo da vila, a [[y:Curva do Urso]]. É ali que o rio vai trancar."),
 dict(id="b22", pre=0.2, post=0.2,
  text="Então chega a hora da cinza. O inverno inteiro, a vila guardou a cinza dos fogões. No fim do inverno, todo mundo desce no gelo e espalha a cinza em faixas pretas [[y:em cima da Curva do Urso]]."),
 dict(id="b23", pre=0.1, post=0.3,
  text="Gelo branco devolve o sol. Gelo escuro esquenta e [[g:derrete mais cedo]]. Isso existe de verdade: no Alasca e nos Estados Unidos, espalham pó escuro no gelo dos rios pra ele abrir antes de virar barragem."),
 # ---------- CLÍMAX ----------
 dict(id="b24", pre=0.2, post=0.2,
  text="Agora, a noite em que o rio acorda. Um estrondo. O gelo racha de uma margem à outra e começa a descer. Na Curva do Urso, os blocos [[r:começam a empilhar]]."),
 dict(id="b25", pre=0.1, post=0.2,
  text="A água sobe rápido. Passa o barranco e chega nas primeiras estacas. A vila inteira sobe [[y:pro morro]], com lanternas, crianças e cobertores."),
 dict(id="b26", pre=0.1, post=0.2,
  text="E o Tico some. Ele voltou pro curral, atrás do Floco. A água já está no joelho do Seu Ademar quando ele [[g:acha os dois]] e carrega o menino no colo."),
 dict(id="b27", pre=0.1, post=0.2,
  text="Lá do morro, a Kátia não tira o olho da curva. O gelo escurecido range, range… e [[g:cede]]. A barragem estoura, os blocos descem o rio, e a água começa a baixar."),
 dict(id="b28", pre=0.1, post=0.4,
  text="De manhã, a vila está molhada, com gelo no meio da rua… mas [[g:de pé]]. Nenhuma casa saiu das estacas. E a cinza dos fogões, a coisa mais inútil da vila, salvou todo mundo."),
 # ---------- FINAL ----------
 dict(id="b29", pre=0.2, post=0.3,
  text="Os anos passam. Todo fim de inverno, a vila faz a festa da cinza na Curva do Urso. E o Floco, agora uma rena adulta, [[y:puxa o trenó do Tico]]."),
 dict(id="b30", pre=0.3, post=0.5,
  text="A humanidade não recomeçou na Sibéria porque ela era fácil. Recomeçou quando aprendeu a [[y:ler o rio]], e descobriu que até a cinza tem o seu lugar."),
 dict(id="b31", pre=0.2, post=1.2,
  text="E você? Aguentaria um inverno de cinquenta graus negativos? Comenta aqui. Se inscreve, deixa o like, e me conta onde a humanidade deveria recomeçar no próximo episódio. Até lá!"),
]
