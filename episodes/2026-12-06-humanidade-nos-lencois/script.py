# Roteiro: "E se a humanidade tivesse que recomeçar nos Lençóis Maranhenses?"
# Fontes: IUCN World Heritage Outlook (Parque Nacional dos Lençóis Maranhenses: 156.562 ha, ~90 mil ha de dunas e lagoas,
#   parque nacional desde 1981, Patrimônio Mundial da UNESCO em 2024, 49 espécies de peixes, mais de 850 espécies);
# NASA Earth Observatory via Olhar Digital (05/08/2026): campo de dunas de ~900 km², dunas de até ~30 m, ~1.250 mm de chuva por ano,
#   lagoas no auge em junho/julho e muitas somem até dezembro, ventos de nordeste acima de 50 km/h empurram as dunas 4 a 25 m por ano
#   (algumas andaram ~500 m em 40 anos); a traíra sobrevive à seca dormente na lama úmida debaixo da areia;
# Farol de Preguiças (Wikipedia / Marinha): 35 m de altura, aceso em 1940, vila de Mandacaru, lente de Fresnel, alcance 43 milhas náuticas (~80 km),
#   um lampejo branco a cada 3 segundos; lentes de Fresnel (Augustin Fresnel, década de 1820) fizeram chamas de óleo serem vistas a dezenas de km.
# A "Água Verde", a vila e os personagens são ficção.
META = dict(
    format='long',
    title='E se a humanidade tivesse que recomeçar nos Lençóis Maranhenses?',
    description="""E se a água dos rios do mundo ficasse verde e venenosa, e o lugar mais seguro pra beber fosse um "deserto" no Maranhão? 🏜️💧

A Paloma estuda dunas. O Seu Nonato é pescador de jangada. A doutora Celeste é a única médica. E o Juninho, de doze anos, quer ser jangadeiro igual ao avô. Juntos, eles vão aprender a viver num lugar onde a areia anda… até a noite em que o mar não deixa a jangada voltar.

⏱️ CAPÍTULOS
{CHAPTERS}

📚 Fontes: IUCN World Heritage Outlook (Parque Nacional dos Lençóis Maranhenses, 156 mil hectares, Patrimônio Mundial da UNESCO em 2024); NASA Earth Observatory (via Olhar Digital, 2026): dunas de até ~30 m, ~1.250 mm de chuva por ano, lagoas que somem na seca, dunas que andam de 4 a 25 m por ano, traíra que dorme na lama; Marinha do Brasil / Wikipedia (Farol de Preguiças, 35 m, aceso em 1940, alcance de 43 milhas náuticas). A "Água Verde", a vila e os personagens são ficção.

💬 E você? Subiria no farol ou iria na jangada? Comenta aí!

#ese #lencoismaranhenses #maranhao #historiasanimadas #curiosidades #animação""",
    tags=['e se', 'e se a humanidade recomeçasse', 'lençóis maranhenses', 'maranhão', 'dunas', 'lagoas', 'farol', 'jangada', 'traíra', 'história animada', 'cenário hipotético', 'curiosidades'],
    thumb=dict(beat='b23', frac=0.55, text='SÓ ESSA LUZ', text2='pode trazer eles de volta'),
    chapters=[('b01', 'A noite do farol'), ('b04', 'A Água Verde'), ('b07', 'O deserto que chove'), ('b10', 'A areia que anda'), ('b15', 'O farol de 1940'), ('b18', 'A tempestade'), ('b25', 'A chuva volta'), ('b27', 'O final')],
)
BEATS = [
 # ---------- GANCHO ----------
 dict(id="b01", pre=0.6, post=0.4,
  text="Noite de tempestade no litoral do Maranhão. Lá no mar, uma jangada pequena, com um pescador velho e um menino de doze anos, [[r:não sabe mais pra que lado fica a terra.]]"),
 dict(id="b02", pre=0.1, post=0.3,
  text="Na praia, só existe uma coisa alta o bastante pra ser vista de lá. Um farol de trinta e cinco metros. E ele está [[r:apagado]] há muito tempo."),
 dict(id="b03", pre=0.1, post=0.5,
  text="A Paloma tem uma lamparina, uma garrafa de óleo e muitos degraus pela frente. Mas pra entender como eles foram parar ali, a gente precisa voltar um ano."),
 # ---------- COMEÇO ----------
 dict(id="b04", pre=0.9, post=0.2,
  text="Um ano antes, a água dos rios começa a ficar [[g:verde]]. Uma alga nova, que ninguém conhecia, toma conta de rios e represas do mundo inteiro. E quem bebe, adoece."),
 dict(id="b05", pre=0.1, post=0.2,
  text="A Paloma, trinta e dois anos, estuda dunas. E ela lembra de um lugar onde a água não vem de rio nenhum: vem do céu, e a areia filtra. Os [[y:Lençóis Maranhenses.]]"),
 dict(id="b06", pre=0.2, post=0.4,
  text="Ela chega com oitenta pessoas. A doutora Celeste, a única médica. O Seu Nonato, pescador de jangada a vida inteira. E o neto dele, o Juninho, que nunca tinha visto o mar. [[y:Regra número um]]: daqui ninguém sai sem a água ir junto."),
 # ---------- VANTAGENS ----------
 dict(id="b07", pre=0.2, post=0.2,
  text="E o lugar parece um deserto. São uns [[y:noventa mil hectares]] de dunas brancas, algumas com quase trinta metros de altura. Só que é o deserto mais estranho do mundo: [[c:aqui chove.]]"),
 dict(id="b08", pre=0.1, post=0.2,
  text="São mais de mil e duzentos milímetros de chuva por ano. A água enche o vão entre as dunas e vira milhares de lagoas azuis, de água doce e transparente. Junho e julho, tudo cheio."),
 dict(id="b09", pre=0.1, post=0.3,
  text="E tem peixe dentro delas. Lagoa que apareceu do nada, cheia de peixe. Na praia, o Seu Nonato ensina o Juninho a puxar a rede, ler o vento e voltar pra casa [[g:olhando as estrelas.]]"),
 # ---------- PREÇO ----------
 dict(id="b10", pre=0.2, post=0.2,
  text="Mas aí vem agosto. A chuva para, e o vento de nordeste começa a soprar forte, mais de cinquenta quilômetros por hora, todo santo dia."),
 dict(id="b11", pre=0.1, post=0.2,
  text="Tem areia na comida, areia na rede, areia no olho. E uma manhã, a Paloma mede a duna atrás da vila e não acredita. As dunas daqui [[r:andam]]. De quatro a vinte e cinco metros por ano."),
 dict(id="b12", pre=0.1, post=0.2,
  text="A duna engole a primeira casa, devagarinho, como uma onda em câmera lenta. Eles desmontam tudo e reconstroem mais longe. E as lagoas começam a encolher, uma por uma."),
 dict(id="b13", pre=0.1, post=0.3,
  text="Em dezembro, muitas já sumiram. E os peixes? O Juninho cava a areia úmida de uma lagoa seca e acha uma traíra [[y:dormindo na lama]], esperando a chuva voltar."),
 # ---------- CTA MEIO ----------
 dict(id="b14", pre=0.1, post=0.4,
  text="E quase todo mundo que assiste ainda não é inscrito. Se você está curtindo a história da Paloma, aperta o [[y:inscrever]] e deixa o like. É de graça, e é isso que faz o próximo vídeo sair."),
 # ---------- O FAROL ----------
 dict(id="b15", pre=0.2, post=0.2,
  text="Sem lagoa, a comida agora vem do mar. Toda madrugada, o Seu Nonato e o Juninho saem de jangada. E toda tarde, na volta, eles procuram a mesma coisa no horizonte: o [[y:farol de Preguiças.]]"),
 dict(id="b16", pre=0.1, post=0.2,
  text="Ele tem trinta e cinco metros e foi aceso em mil novecentos e quarenta. Lá em cima tem uma lente de vidro gigante, a [[c:lente de Fresnel]]. Ela junta a luz numa faixa só e joga ela longe."),
 dict(id="b17", pre=0.1, post=0.3,
  text="Com energia, a luz dele chegava a quarenta e três milhas náuticas, uns oitenta quilômetros. Mas sem energia, [[r:ele é só uma torre no escuro.]] A Paloma anota no caderno: um dia, eu acendo isso."),
 # ---------- CLÍMAX ----------
 dict(id="b18", pre=0.2, post=0.2,
  text="Janeiro. O peixe some da beira, e a jangada precisa ir cada vez mais longe. Numa tarde, o céu escurece rápido demais. E a jangada [[r:ainda não voltou.]]"),
 dict(id="b19", pre=0.1, post=0.2,
  text="No mar, a chuva apaga as estrelas. As ondas jogam a jangada de um lado pro outro. O Seu Nonato segura o leme e grita: segura firme, Juninho! Mas pra onde fica a terra?"),
 dict(id="b20", pre=0.1, post=0.2,
  text="Na praia, a vila inteira olha pro escuro. A Paloma olha pro farol. Antigamente, antes da eletricidade, os faróis queimavam [[y:óleo]]. E a lente fazia uma chama pequena virar uma luz enorme."),
 dict(id="b21", pre=0.1, post=0.2,
  text="Ela pega a lamparina, a garrafa de óleo de cozinha, e sobe. Degrau por degrau, com o vento uivando na torre. A doutora Celeste sobe atrás com fósforos no bolso, embrulhados num saco plástico."),
 dict(id="b22", pre=0.1, post=0.2,
  text="Lá em cima, o vento quase derruba as duas. A primeira chama apaga. A segunda também. Na terceira, a Paloma protege o fogo com o corpo, e a lamparina [[y:pega]]."),
 dict(id="b23", pre=0.1, post=0.2,
  text="Ela põe a chama no meio da lente, e a luz sai da torre como uma faixa branca no meio da chuva. Pra parecer o farol de verdade, as duas giram a lente na mão. [[c:Um lampejo a cada três segundos.]]"),
 dict(id="b24", pre=0.1, post=0.4,
  text="No mar, o Juninho vê primeiro. Vô! Ali! O Seu Nonato vira a jangada na direção da luz. Uma hora depois, a quilha [[g:raspa na areia da praia.]] E a vila inteira corre pra água."),
 # ---------- FINAL ----------
 dict(id="b25", pre=0.2, post=0.2,
  text="Naquela semana, a chuva volta de verdade. As lagoas enchem de novo, e as traíras acordam da lama como se nada tivesse acontecido. O deserto fica azul outra vez."),
 dict(id="b26", pre=0.1, post=0.3,
  text="E o farol ganha uma regra nova. Toda noite de mar ruim, alguém sobe e acende. O primeiro nome na lista de faroleiros é o do Juninho."),
 dict(id="b27", pre=0.2, post=0.3,
  text="Anos depois, a vila tem cem casas, que mudam de lugar quando a duna pede. A humanidade não recomeçou lutando contra a areia. Recomeçou [[y:andando junto com ela]], e deixando sempre uma luz acesa pra quem está no mar."),
 dict(id="b28", pre=0.2, post=1.2,
  text="E você? Subiria no farol ou iria na jangada? Comenta aqui. Se inscreve, deixa o like, e me conta onde a humanidade deveria recomeçar no próximo episódio. Até lá!"),
]
