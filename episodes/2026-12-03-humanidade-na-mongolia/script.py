# Roteiro: "E se a humanidade tivesse que recomeçar nas estepes da Mongólia?"
# Fontes: Mongólia ~1,56 milhão de km² (quase igual ao estado do Amazonas, ~1,56 milhão de km²) e ~3,5 milhões de habitantes;
# rebanho nacional de dezenas de milhões de animais ("cinco focinhos": cavalo, camelo, vaca/iaque, ovelha, cabra);
# dzud (zud): inverno extremo que mata o rebanho de fome; tipos branco (neve funda), preto (sem neve/água) e "de ferro" (casca de gelo) — Wikipedia "Zud", FAO;
# dzud de 2009–2010: mais de 8 milhões de animais mortos (Banco Mundial / FAO); dzud de 2023–2024: rebanho caiu cerca de 7 milhões (estatística oficial, imprensa);
# ger (yurt): treliça de madeira + varas + feltro de lã de ovelha, montado em poucas horas; porta para o sul; luz do toono como relógio de sol (National Geographic, guias culturais);
# esterco seco (argal) como combustível; airag = leite de égua fermentado; cavalos mongóis passam o inverno ao ar livre;
# cavalos cavam a neve com o casco para achar capim (comportamento conhecido de cavalos em pasto de inverno); otor = levar o rebanho para pastos distantes.
# Ulan Bator é a capital mais fria do mundo (média anual abaixo de 0 °C), com mínimas de inverno perto de −40 °C.
# A "febre das multidões", o acampamento e os personagens são ficção.
META = dict(
    format='long',
    title='E se a humanidade tivesse que recomeçar nas estepes da Mongólia?',
    description="""E se as cidades ficassem perigosas demais, e a humanidade tivesse que viver como os nômades da Mongólia: em tendas de feltro, seguindo o capim, com o rebanho como única despensa? 🐎❄️

A Yasmin é veterinária. O Seu Osvaldo é gaúcho e entende de cavalo. A doutora Rita é a única médica. O Miguel tem dez anos e morre de medo de cavalo. E a Vó Altan, uma pastora que nunca morou numa casa, vai ensinar tudo pra eles… antes que chegue o dzud.

⏱️ CAPÍTULOS
{CHAPTERS}

📚 Fontes: área da Mongólia (~1,56 milhão de km²) e do Amazonas (~1,56 milhão de km²); FAO e Banco Mundial sobre o dzud de 2009–2010 (mais de 8 milhões de animais mortos) e o de 2023–2024 (~7 milhões); Wikipedia "Zud" (dzud branco, preto e de ferro); National Geographic sobre o ger (yurt). A "febre das multidões", o acampamento e os personagens são ficção.

💬 E você? Aguentaria um inverno de 40 graus negativos numa tenda? Comenta aí!

#ese #mongolia #nomades #historiasanimadas #curiosidades #animação""",
    tags=['e se', 'e se a humanidade recomeçasse', 'mongólia', 'nômades', 'estepe', 'dzud', 'yurt', 'ger', 'cavalos', 'inverno', 'história animada', 'cenário hipotético', 'curiosidades'],
    thumb=dict(beat='b02', frac=0.7, text='O CHÃO VIROU GELO', text2='e o rebanho não come'),
    chapters=[('b01', 'Quarenta graus negativos'), ('b04', 'A febre das multidões'), ('b09', 'A casa que anda'), ('b12', 'A comida que anda sozinha'), ('b16', 'O preço da estepe'), ('b19', 'O dzud'), ('b24', 'A travessia'), ('b28', 'O final')],
)
BEATS = [
 # ---------- GANCHO ----------
 dict(id="b01", pre=0.6, post=0.4,
  text="Lá fora, faz [[c:quarenta graus negativos]]. Aqui dentro, numa tenda de feltro no meio da [[y:Mongólia]], cinco pessoas estão olhando pra mesma coisa: o rebanho parou de comer."),
 dict(id="b02", pre=0.2, post=0.3,
  text="O chão virou uma [[c:casca de gelo]]. Embaixo tem capim, mas nenhum animal consegue alcançar. Os mongóis têm um nome pra isso: [[r:dzud]]."),
 dict(id="b03", pre=0.1, post=0.5,
  text="Se o rebanho morrer, não tem leite, nem carne, nem lã pro resto do inverno. Mas pra entender como eles vieram parar aqui, a gente precisa voltar um ano."),
 # ---------- COMEÇO ----------
 dict(id="b04", pre=0.3, post=0.3,
  text="Tudo começou com uma doença que os médicos chamaram de [[r:febre das multidões]]. Ela só se espalhava onde tinha muita gente junta: metrô, escola, estádio, prédio. Isso é ficção, tá?"),
 dict(id="b05", pre=0.1, post=0.3,
  text="As cidades se esvaziaram. E quem sobreviveu percebeu uma coisa: o lugar mais seguro do mundo era onde as pessoas sempre viveram [[g:espalhadas]]."),
 dict(id="b06", pre=0.1, post=0.3,
  text="A Mongólia é quase do [[y:tamanho do Amazonas]], mas tem só três milhões e meio de habitantes. E até hoje, muitas famílias vivem como nômades, mudando de lugar várias vezes por ano."),
 dict(id="b07", pre=0.1, post=0.3,
  text="Foi pra lá que a Yasmin, uma veterinária brasileira, levou um pequeno grupo: o Seu Osvaldo, um gaúcho que entende de cavalo, a doutora Rita, e o Miguel, de dez anos."),
 dict(id="b08", pre=0.1, post=0.4,
  text="Quem recebeu eles foi a Vó Altan, uma pastora que nasceu numa tenda e nunca morou numa casa. A primeira lição dela foi: [[y:aqui, a casa vai com a gente]]."),
 # ---------- O GER ----------
 dict(id="b09", pre=0.2, post=0.3,
  text="A tenda mongol se chama [[y:ger]]. É uma treliça de madeira, varas no teto e camadas de feltro feito com lã de ovelha. Algumas pessoas montam uma inteira em poucas horas."),
 dict(id="b10", pre=0.1, post=0.3,
  text="A porta fica virada pro sul. E a luz que entra pelo buraco do teto vai andando pelo chão e pelas paredes durante o dia, como um [[y:relógio de sol]]."),
 dict(id="b11", pre=0.1, post=0.4,
  text="No meio fica o fogão. E como quase não tem árvore na estepe, o combustível é [[y:esterco seco]] de vaca e de iaque. O Miguel achou nojento. Por uma semana."),
 # ---------- VANTAGENS ----------
 dict(id="b12", pre=0.2, post=0.3,
  text="E aqui vem a grande vantagem: a comida anda sozinha. Na Mongólia vivem dezenas de milhões de animais. É [[g:muito mais bicho do que gente]]. E cada animal é leite, carne, lã, couro, e até combustível."),
 dict(id="b13", pre=0.1, post=0.3,
  text="Os mongóis falam em cinco animais: cavalo, camelo, vaca ou iaque, ovelha e cabra. A ovelha dá lã e carne. A cabra dá a lã mais fina. E a égua dá o leite do [[y:airag]], uma bebida fermentada."),
 dict(id="b14", pre=0.1, post=0.3,
  text="O Seu Osvaldo ficou de queixo caído com os cavalos. Eles são baixinhos, peludos, e passam o inverno inteiro [[c:ao ar livre]], sem estábulo. Aguentam um frio que mataria muito cavalo lá do Rio Grande do Sul."),
 dict(id="b15", pre=0.1, post=0.4,
  text="E o Miguel, que morria de medo de cavalo, descobriu que lá criança pequena já anda a cavalo. No fim do verão, ele já [[g:galopava]]."),
 # ---------- PREÇO ----------
 dict(id="b16", pre=0.2, post=0.3,
  text="Mas a estepe cobra caro. A capital, Ulan Bator, é a capital [[c:mais fria do mundo]]. No inverno, o termômetro chega perto dos quarenta graus negativos."),
 dict(id="b17", pre=0.1, post=0.3,
  text="E não tem mercado. Tudo o que vai ser comido no inverno precisa ser guardado no verão: carne seca, queijo duro, [[y:feno]] pros animais. A Vó Altan ensinou a secar a carne em tiras, no vento frio, do jeito que os mongóis fazem há séculos."),
 dict(id="b18", pre=0.1, post=0.4,
  text="E a doutora Rita tinha outro problema: o hospital mais perto ficava a [[r:dias de cavalo]]. Ela aprendeu com a Vó Altan a tratar quase tudo com o que tinha na tenda."),
 # ---------- DZUD ----------
 dict(id="b19", pre=0.2, post=0.3,
  text="O verão foi seco. O capim cresceu pouco. E a Vó Altan ficou séria: [[y:verão seco, inverno de dzud]]."),
 dict(id="b20", pre=0.1, post=0.3,
  text="Dzud é quando o inverno mata os animais de fome. No inverno de dois mil e dez, morreram mais de [[r:oito milhões]] de animais na Mongólia. Em dois mil e vinte e quatro, de novo, uns sete milhões."),
 dict(id="b21", pre=0.1, post=0.3,
  text="Em janeiro, caiu uma chuva fria, e ela congelou em cima da neve. É o pior tipo, o [[c:dzud de ferro]]: uma casca de gelo cobrindo todo o capim."),
 dict(id="b22", pre=0.1, post=0.3,
  text="As ovelhas raspavam o gelo com a boca e não conseguiam nada. O feno guardado acabou. Em três dias, as mais fracas já [[r:não levantavam]]. E a Yasmin, que era veterinária, nunca tinha se sentido tão inútil."),
 dict(id="b23", pre=0.1, post=0.4,
  text="Aí a Vó Altan apontou pra serra: [[y:lá em cima, o vento varre a neve]]. Mas pra chegar lá, eles iam ter que atravessar uma nevasca, à noite."),
 # ---------- TRAVESSIA ----------
 dict(id="b24", pre=0.2, post=0.3,
  text="O Seu Osvaldo foi na frente com os cavalos. Porque o cavalo faz uma coisa que a ovelha não faz: ele [[y:cava a neve com o casco]]."),
 dict(id="b25", pre=0.1, post=0.3,
  text="Os cavalos quebravam o gelo, e as ovelhas vinham atrás, pela trilha aberta. Mas no meio da nevasca, o Miguel [[r:sumiu de vista]]."),
 dict(id="b26", pre=0.1, post=0.3,
  text="Foi o cavalo dele que voltou sozinho, e levou o Seu Osvaldo até o menino, encolhido atrás de uma pedra. Com frio, com medo, mas [[g:vivo]]."),
 dict(id="b27", pre=0.1, post=0.4,
  text="Quando o dia nasceu, eles estavam no alto da serra, e o capim aparecia entre as pedras. Perderam onze ovelhas. Salvaram [[g:mais de duzentas]]."),
 # ---------- FINAL ----------
 dict(id="b28", pre=0.2, post=0.3,
  text="Na primavera, nasceram os cordeiros. E o Miguel ganhou o potro da égua que salvou a vida dele. O nome do potro? [[y:Dzud]]. Pra ninguém esquecer."),
 dict(id="b29", pre=0.3, post=0.5,
  text="A humanidade não recomeçou em grandes cidades. Recomeçou em tendas, espalhada pela estepe, seguindo o capim, como os nômades fazem há [[y:milhares de anos]]."),
 dict(id="b30", pre=0.2, post=1.2,
  text="E você? Aguentaria um inverno de quarenta graus negativos numa tenda? Comenta aqui. E deixa nos comentários onde a humanidade deveria recomeçar no próximo episódio. Se inscreve, e deixa o like. Até lá!"),
]
