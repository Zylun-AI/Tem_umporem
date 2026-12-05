# Roteiro: "E se a humanidade tivesse que recomeçar no sertão?"
# Fontes: Caatinga = único grande bioma exclusivamente brasileiro, cerca de 860 mil km² (~10% do território) (IBGE; MMA);
# nome de origem tupi, "mata branca" (MMA); plantas caducifólias que perdem as folhas na seca e rebrotam com a chuva (Embrapa Semiárido);
# umbuzeiro guarda água e reservas nas túberas/xilopódios das raízes (Embrapa Semiárido); Euclides da Cunha, "Os Sertões" (1902):
# "árvore sagrada do sertão" (umbuzeiro) e "o sertanejo é, antes de tudo, um forte"; palma forrageira usada como alimento de rebanhos no semiárido (Embrapa);
# cisterna de placas de 16 mil litros, água de beber e cozinhar para uma família na estiagem (Programa Cisternas/MDS; ASA Brasil);
# Grande Seca de 1877–1879: estimativa de cerca de 500 mil mortos (Agência Senado);
# barragens de terra costumam romper por galgamento (água passando por cima), e o sangradouro/vertedouro existe para evitar isso (manuais de pequenas barragens / DNOCS).
# A "Ferrugem Cinza", a vila e os personagens são ficção.
META = dict(
    format='long',
    title='E se a humanidade tivesse que recomeçar no sertão?',
    description="""E se um fungo destruísse as plantações de quase todo o planeta, e o lugar mais seco do Brasil virasse o último lugar seguro pra plantar? 🌵💧

A Cícera é agrônoma e cearense. O Seu Damião é vaqueiro de gibão de couro. A doutora Helô é a única médica. E o Tonim, de dez anos, nunca tinha visto um mandacaru. Juntos, eles vão aprender a guardar cada gota de água… até a noite em que chove demais.

⏱️ CAPÍTULOS
{CHAPTERS}

📚 Fontes: IBGE e Ministério do Meio Ambiente (Caatinga, único bioma exclusivamente brasileiro, cerca de 860 mil km²; nome tupi "mata branca"); Embrapa Semiárido (umbuzeiro e suas túberas, plantas que perdem as folhas na seca, palma forrageira); Euclides da Cunha, "Os Sertões" (1902); Programa Cisternas (MDS) e ASA Brasil (cisterna de placas de 16 mil litros); Agência Senado (Grande Seca de 1877–1879, cerca de 500 mil mortos); manuais de pequenas barragens de terra (galgamento e sangradouro). A "Ferrugem Cinza", a vila e os personagens são ficção.

💬 E você? Aguentaria a vida no sertão? Comenta aí!

#ese #sertao #caatinga #nordeste #historiasanimadas #curiosidades #animação""",
    tags=['e se', 'e se a humanidade recomeçasse', 'sertão', 'caatinga', 'nordeste', 'seca', 'açude', 'cisterna', 'mandacaru', 'umbuzeiro', 'história animada', 'cenário hipotético', 'curiosidades'],
    thumb=dict(beat='b02', frac=0.7, text='O AÇUDE VAI ESTOURAR', text2='depois de 2 anos sem chuva'),
    chapters=[('b01', 'A noite da chuva'), ('b04', 'A Ferrugem Cinza'), ('b10', 'A mata branca'), ('b13', 'A sabedoria do sertão'), ('b16', 'O preço do sertão'), ('b19', 'A seca'), ('b23', 'O açude vai estourar'), ('b28', 'O final')],
)
BEATS = [
 # ---------- GANCHO ----------
 dict(id="b01", pre=0.6, post=0.4,
  text="Faz [[r:dois anos]] que não chove. E hoje, às onze da noite, o céu do [[y:sertão]] desabou de uma vez. Em poucas horas, caiu mais água do que nos dois anos inteiros."),
 dict(id="b02", pre=0.1, post=0.3,
  text="Toda essa água corre pro açude da vila, que estava quase seco. E agora ele está [[r:enchendo rápido demais]]. Se a parede de terra estourar, a enxurrada desce de uma vez em cima de oitenta casas."),
 dict(id="b03", pre=0.1, post=0.5,
  text="E o único lugar por onde o excesso podia sair, o sangradouro, está [[r:entupido]]. Mas pra entender essa noite, a gente precisa voltar três anos."),
 # ---------- COMEÇO ----------
 dict(id="b04", pre=0.3, post=0.3,
  text="Tudo começou com a [[r:Ferrugem Cinza]]. Um fungo que se espalhava com a umidade e cobria as plantações de um pó cinzento. Isso é ficção, tá?"),
 dict(id="b05", pre=0.1, post=0.3,
  text="Em poucos anos, o arroz, o trigo e o milho das regiões úmidas do mundo apodreceram no pé. Até que os cientistas perceberam uma coisa: o fungo [[y:não aguentava sol forte e ar seco]]."),
 dict(id="b06", pre=0.1, post=0.3,
  text="Ou seja: o lugar mais seco virou o lugar mais seguro pra plantar. E no Brasil, esse lugar tem nome: o [[y:sertão]], o semiárido nordestino."),
 dict(id="b07", pre=0.1, post=0.3,
  text="Ele é coberto pela [[g:Caatinga]], o único grande bioma que existe só no Brasil. São uns [[y:oitocentos e sessenta mil quilômetros quadrados]]. Mais ou menos um décimo do país."),
 dict(id="b08", pre=0.1, post=0.3,
  text="Foi pra lá que a Cícera, uma agrônoma cearense, levou um grupo da cidade. Com ela, a doutora Helô, a única médica, e o Tonim, de dez anos, que nunca tinha visto um mandacaru."),
 dict(id="b09", pre=0.1, post=0.4,
  text="Quem recebeu foi o Seu Damião, um vaqueiro de gibão de couro. Ele olhou pra cara assustada deles e disse: [[y:aqui ninguém morre de sede, se souber guardar água]]."),
 # ---------- MATA BRANCA ----------
 dict(id="b10", pre=0.2, post=0.3,
  text="Eles chegaram no fim da seca, e a primeira impressão foi de que estava tudo morto. Árvore sem folha, galho cinza, chão rachado. O nome Caatinga vem do tupi e quer dizer [[c:mata branca]]."),
 dict(id="b11", pre=0.1, post=0.3,
  text="Mas o Seu Damião quebrou um galhinho e mostrou: por dentro, [[g:verde]]. As plantas da Caatinga não morrem na seca. Elas derrubam as folhas pra não perder água, e ficam esperando."),
 dict(id="b12", pre=0.1, post=0.4,
  text="E quando a chuva chega, em poucos dias, o cinza vira [[g:verde]]. Como se alguém tivesse ligado a mata na tomada."),
 # ---------- SABEDORIA ----------
 dict(id="b13", pre=0.2, post=0.3,
  text="O Tonim descobriu o [[y:umbuzeiro]]. Ele guarda água e comida em umas batatas nas raízes, e dá fruta até perto do fim da seca. Euclides da Cunha chamou ele de [[g:a árvore sagrada do sertão]]."),
 dict(id="b14", pre=0.1, post=0.3,
  text="O mandacaru virou relógio: quando ele floresce, o povo diz que a chuva vem aí. E a palma, um cacto quase sem espinho, virou comida pras [[y:cabras]], que aguentam a seca bem melhor que as vacas."),
 dict(id="b15", pre=0.1, post=0.4,
  text="Mas a maior invenção não era planta. Era a [[c:cisterna de placa]]. Uma caixa redonda de cimento, do lado de cada casa, que guarda a chuva do telhado. São [[y:dezesseis mil litros]]: água de beber e cozinhar pra uma família atravessar a estiagem."),
 # ---------- O PREÇO ----------
 dict(id="b16", pre=0.2, post=0.3,
  text="Só que o sertão cobra caro. Chove pouco, e quase tudo em [[r:três ou quatro meses]]. No resto do ano, o sol é tão forte que a água dos açudes vai sumindo, evaporando."),
 dict(id="b17", pre=0.1, post=0.3,
  text="E tem ano em que a chuva simplesmente não vem. Na [[r:Grande Seca]] de mil oitocentos e setenta e sete, estima-se que umas [[r:quinhentas mil pessoas]] morreram no Nordeste."),
 dict(id="b18", pre=0.1, post=0.4,
  text="Por isso o Seu Damião repetia: [[y:no sertão, a gente não planta só feijão. A gente planta água.]] Toda gota que cai tem que ser guardada."),
 # ---------- A SECA ----------
 dict(id="b19", pre=0.2, post=0.3,
  text="E veio o primeiro ano bom. Milho, feijão, umbu. A [[g:Vila Mandacaru]] chegou a oitenta casas, cada uma com sua cisterna, e um açude grande, com uma parede de terra, pras cabras e pra roça."),
 dict(id="b20", pre=0.1, post=0.3,
  text="Aí a chuva parou. Um ano. Dois anos. As cisternas aguentaram, mas o açude foi baixando, baixando, até virar [[r:barro rachado]]."),
 dict(id="b21", pre=0.1, post=0.3,
  text="E na seca, o pessoal fez uma coisa que parecia inofensiva: jogou galho, pedra e entulho no [[y:sangradouro]], o canal do lado da parede por onde o açude transborda. [[r:Pra que sangradouro, se não chove?]]"),
 dict(id="b22", pre=0.1, post=0.4,
  text="Até que o mandacaru floresceu. O Seu Damião sentiu o cheiro de terra molhada no vento e disse: [[y:ela vem. E vem brava.]]"),
 # ---------- O AÇUDE ----------
 dict(id="b23", pre=0.2, post=0.3,
  text="E é aqui que a gente volta pra aquela noite. A chuva não para, e o açude sobe [[r:meio metro por hora]]. Já tem água [[r:minando]] pela parede de terra."),
 dict(id="b24", pre=0.1, post=0.3,
  text="A Cícera explica o perigo: barragem de terra quase sempre rompe quando a água [[r:passa por cima]]. A enxurrada come a terra de cima pra baixo, e em minutos abre um buraco."),
 dict(id="b25", pre=0.1, post=0.3,
  text="O Seu Damião junta os homens com enxada e pá, e eles correm no escuro até o sangradouro. Galho, pedra, entulho: [[y:tudo tem que sair]]. Na lama, debaixo de raio."),
 dict(id="b26", pre=0.1, post=0.3,
  text="Enquanto isso, a doutora Helô e o Tonim acordam as famílias da parte de baixo, e levam todo mundo pra [[g:igrejinha]], que fica no alto."),
 dict(id="b27", pre=0.1, post=0.4,
  text="A água já está a [[r:um palmo]] do topo da parede quando a última pedra sai. E o açude, finalmente, começa a [[g:sangrar]] pelo canal, do jeito certo."),
 # ---------- FINAL ----------
 dict(id="b28", pre=0.2, post=0.3,
  text="A parede aguentou. E no sertão, açude sangrando não é tragédia, é [[g:festa]]. Na manhã seguinte, a vila inteira foi ver a água descendo pelo riacho."),
 dict(id="b29", pre=0.1, post=0.3,
  text="Três dias depois, a mata branca acordou [[g:verde]]. O umbuzeiro floresceu, as cisternas estavam cheias, e o Tonim plantou o primeiro pé de feijão dele."),
 dict(id="b30", pre=0.1, post=0.4,
  text="E a Cícera escreveu no caderno uma frase de Euclides da Cunha, que agora fazia todo sentido: [[y:o sertanejo é, antes de tudo, um forte.]]"),
 dict(id="b31", pre=0.2, post=0.8,
  text="E você? Aguentaria a vida no sertão? Escreve aqui nos comentários onde a humanidade deveria recomeçar no próximo vídeo. E se inscreve, porque tem muito [[y:e se]] vindo por aí."),
]
