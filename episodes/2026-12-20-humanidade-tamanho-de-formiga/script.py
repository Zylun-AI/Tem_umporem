# Roteiro: "E se a humanidade tivesse que recomeçar do tamanho de uma formiga?"
# Fontes:
# J. B. S. Haldane, "On Being the Right Size" (1926): camundongo cai num poço de mil jardas e sai andando; camundongo molhado carrega o próprio peso em água, mosca molhada muitas vezes o peso dela.
# Galileu, "Duas Novas Ciências" (1638), lei do quadrado-cubo: encolher 100x = peso 1.000.000x menor, força (área do músculo) 10.000x menor.
# Etruscan shrew (Wikipedia): menor mamífero em massa, ~1,8 g, come 1,5–2 vezes o próprio peso por dia. Pessoa de 70 kg encolhida 100x = 0,07 g (~25x menos).
# Dickerson et al., PNAS 2012 (mosquitos e chuva): gotas de 1–4 mm de raio caem a 6–9 m/s (até ~32 km/h).
# Smithsonian (2024): formigas começaram a cultivar fungo há 66 milhões de anos. Discover Wildlife: saúvas carregam até ~8x o próprio peso; formigueiros com milhões de operárias. San Diego Zoo Library: trilhas de feromônio.
# Embrapa Florestas, Comunicado Técnico 471 (2021): iscas para formigas-cortadeiras usam polpa de laranja como atrativo.
# Husqvarna, "No loop signal": robô cortador depende do sinal de um fio; fio rompido ou conexão solta = erro "sem sinal".
# AIP Inside Science (2018): maioria das sementes de dente-de-leão cai a até 2 m; algumas voam mais de 1 km.
# O encolhimento, a Vila Chulé, o robô, o resgate e os personagens são ficção.
META = dict(
    format='long',
    title='E se a humanidade tivesse que recomeçar do tamanho de uma formiga?',
    description="""E se a humanidade inteira acordasse com menos de dois centímetros… e tivesse que recomeçar num quintal? 🐜👟

A grama virou floresta, o anão de jardim virou o Cristo Redentor e trezentas pessoas moram dentro de um tênis velho: bem-vindo à Vila Chulé. Só tem um porém: o robô cortador de grama ainda funciona. E a única esperança é um menino de nove anos montado numa formiga que não obedece ninguém.

⏱️ CAPÍTULOS
{CHAPTERS}

📚 Fontes: J. B. S. Haldane, "On Being the Right Size", 1926 (quedas e água); Galileu, "Duas Novas Ciências", 1638 (peso e força); PNAS, 2012 (mosquitos e gotas de chuva); Smithsonian, 2024 (formigas agricultoras há 66 milhões de anos); Discover Wildlife e San Diego Zoo Library (saúvas e trilhas de cheiro); Embrapa Florestas, 2021 (polpa de laranja nas iscas); Husqvarna (robô sem sinal do fio); AIP Inside Science, 2018 (dente-de-leão); Wikipedia (musaranho-etrusco).

⚠️ Na vida real, uma pessoa desse tamanho não sobreviveria. O encolhimento, a Vila Chulé, os personagens e o resgate são ficção.

💬 Qual objeto da sua casa virava a sua casa? Comenta!

#ese #formiga #ciência #historiasanimadas #curiosidades #animação""",
    tags=['e se', 'e se a humanidade recomeçasse', 'encolher', 'tamanho de formiga', 'formiga', 'saúva', 'mundo em miniatura', 'lei do quadrado cubo', 'ciência', 'história animada', 'cenário hipotético', 'curiosidades'],
    thumb=dict(beat='b02', frac=0.2, text='1,7 CENTÍMETRO', text2='e a lâmina tá vindo'),
    chapters=[('b01', 'O barulho'), ('b04', 'A encolhida'), ('b07', 'A Vila Chulé'), ('b10', 'O preço'), ('b15', 'O Zuza e a Jurema'), ('b20', 'O robô acordou'), ('b25', 'A corrida'), ('b29', 'O conector'), ('b32', 'O final')],
)
BEATS = [
 # ---------- GANCHO ----------
 dict(id="b01", pre=0.9, post=0.3, text="Esse barulho que você tá ouvindo não é trovão. Também não é avião. É um [[r:cortador de grama.]] E ele tá indo na direção de [[y:uma cidade inteira.]]"),
 dict(id="b02", pre=0.2, post=0.4, text="São trezentas pessoas, e todas têm [[r:menos de dois centímetros.]] A única coisa entre elas e a lâmina é um menino de nove anos… [[y:montado numa formiga.]]"),
 dict(id="b03", pre=0.2, post=0.5, text="Só tem um porém. Essa formiga [[r:não obedece ninguém.]] E pra entender como a gente foi parar ali embaixo, precisa voltar [[c:um ano.]]"),
 # ---------- COMEÇO ----------
 dict(id="b04", pre=0.3, post=0.3, text="Nessa história, numa quarta-feira, a humanidade inteira acordou [[r:cem vezes menor.]] Ninguém sabe por quê. Você abre o olho, e o seu travesseiro é [[y:quase um campo de futebol.]]"),
 dict(id="b05", pre=0.2, post=0.4, text="Descer da cama parecia impossível. Só que aí veio a primeira surpresa: [[g:dava pra pular!]] Quem é muito pequeno quase não se machuca caindo. O biólogo Haldane já dizia: um camundongo despenca num poço de novecentos metros… [[y:e sai andando.]]"),
 dict(id="b06", pre=0.2, post=0.4, text="Trezentos vizinhos se encontraram num quintal. E lá, no meio da grama, acharam o lugar perfeito pra morar: um tênis velho, número quarenta e dois. Nasceu a [[y:Vila Chulé.]]"),
 dict(id="b07", pre=0.3, post=0.3, text="No começo, parecia um parque de diversão. A grama virou floresta. O anão de jardim virou o [[c:Cristo Redentor.]] E um morango só dava janta [[g:pra vila inteira.]]"),
 dict(id="b08", pre=0.2, post=0.3, text="E todo mundo ficou forte. Muito forte! Quando você encolhe cem vezes, o seu peso cai um milhão de vezes. Mas a força do músculo só cai dez mil. Resultado: a vovó [[y:levantava um dado em cima da cabeça.]]"),
 dict(id="b09", pre=0.2, post=0.3, text="Galileu já tinha sacado essa conta quase quatrocentos anos atrás. E é por causa dela que uma saúva carrega uma folha oito vezes mais pesada que ela. [[c:Não é academia. É tamanho.]]"),
 # ---------- O PREÇO ----------
 dict(id="b10", pre=0.3, post=0.3, text="Só que ser pequeno cobra caro. Primeiro preço: [[r:a fome.]] Bicho pequeno perde calor rápido demais. O mamífero mais leve do mundo tem menos de dois gramas. E come, todo dia, até [[y:o dobro do próprio peso.]]"),
 dict(id="b11", pre=0.2, post=0.3, text="E uma pessoa daquele tamanho pesaria vinte e cinco vezes menos que ele! Na Vila Chulé tinha café da manhã, segundo café, almoço, segundo almoço… [[r:quem dormia demais, acordava tonto.]]"),
 dict(id="b12", pre=0.2, post=0.3, text="Segundo preço: [[c:a água.]] Um camundongo molhado carrega o próprio peso em água. Uma mosca molhada, muito mais que isso. Ali embaixo, uma gotinha de orvalho não molha você. [[r:Ela te agarra.]]"),
 dict(id="b13", pre=0.2, post=0.3, text="E quando chovia? Tinha gota do tamanho da sua cabeça, caindo a trinta quilômetros por hora. Foi assim que a vila inventou [[y:o guarda-chuva de tampinha.]]"),
 dict(id="b14", pre=0.2, post=0.3, text="Quem segurava as pontas eram três pessoas. A Melissa, que estudava insetos. A Doutora Odete, que fazia curativo com teia de aranha. E o Seu Waldir, o jardineiro [[c:que cuidava daquele quintal.]]"),
 # ---------- ZUZA E JUREMA ----------
 dict(id="b15", pre=0.3, post=0.3, text="E tinha o Zuza, de nove anos. O Zuza sempre quis um cachorro. Só que, naquele tamanho, cachorro é… [[r:complicado.]] Então ele arrumou [[y:uma formiga.]]"),
 dict(id="b16", pre=0.2, post=0.4, text="Era uma saúva, dessas que cortam folha. O Zuza deu o nome de Jurema, e começou o treinamento. Jurema, senta! Jurema, deita! Jurema, fica! [[r:A Jurema foi embora.]]"),
 dict(id="b17", pre=0.2, post=0.3, text="A Melissa riu, e explicou: formiga não segue ordem. [[y:Formiga segue cheiro.]] Quando uma acha comida, ela deixa uma trilha de cheiro no chão. E atrás dela [[g:vêm todas as outras.]]"),
 dict(id="b18", pre=0.2, post=0.3, text="E tem um cheiro que saúva ama: [[y:laranja!]] Isso é de verdade: aquelas iscas pra formiga levam polpa de laranja. O Zuza achou um gomo caído, esfregou na mão… [[g:e a Jurema voltou correndo.]]"),
 dict(id="b19", pre=0.2, post=0.3, text="Ela até mostrou a casa dela. E aí, respeito: as formigas cultivam fungo embaixo da terra, igualzinho a uma roça. E elas começaram a fazer isso [[c:sessenta e seis milhões de anos atrás.]] A gente é que chegou depois."),
 # ---------- O ROBÔ ----------
 dict(id="b20", pre=0.3, post=0.4, text="Passou o inverno, com pouco sol. Chegou a primavera. E, numa manhã bonita, [[r:o chão começou a tremer.]] O Seu Waldir ficou branco. Ele sabia o que era. Foi ele que tinha instalado."),
 dict(id="b21", pre=0.2, post=0.3, text="Um robô cortador de grama, [[y:movido a energia solar.]] Sessenta centímetros de comprimento. Pra eles, um prédio deitado, com três lâminas girando embaixo. E ele tava indo reto [[r:pro tênis.]]"),
 dict(id="b22", pre=0.2, post=0.4, text="Fugir não dava. Tinha criança, tinha idoso, e o robô passa por tudo, [[r:várias vezes.]] Aí o Seu Waldir lembrou de uma coisa, e gritou: [[y:o fio!]]"),
 dict(id="b23", pre=0.2, post=0.3, text="É que esse tipo de robô se guia pelo sinal de um fio, em volta do gramado. Se o fio desconecta, o sinal some, [[g:e o robô se perde.]] Só que o conector ficava do outro lado do quintal. E era [[r:do tamanho de um carro.]]"),
 dict(id="b24", pre=0.2, post=0.5, text="Nem a vila inteira conseguia soltar aquilo. Mas a Melissa olhou pro Zuza. O Zuza olhou pra Jurema. E a Jurema olhou… [[y:pra laranja.]]"),
 # ---------- CLÍMAX ----------
 dict(id="b25", pre=0.4, post=0.4, text="E aí a gente volta pro começo. O Zuza montado na Jurema, arrastando um pano encharcado de laranja. E lá atrás, o robô [[r:engolindo a floresta.]]"),
 dict(id="b26", pre=0.2, post=0.4, text="A Jurema não obedecia ninguém. Mas o Zuza segurava um pedacinho de laranja na ponta de uma vara, [[y:bem na frente do nariz dela.]] E ela corria! E a trilha de cheiro ia ficando."),
 dict(id="b27", pre=0.2, post=0.5, text="Só que, no meio do caminho, tinha uma poça. A Jurema freou. [[r:O Zuza, não.]] E a água agarrou ele. Ele puxava o braço… e a água [[c:puxava de volta.]]"),
 dict(id="b28", pre=0.3, post=0.6, text="Aí, a formiga que não obedecia ninguém… voltou. Segurou a camisa dele com aquela boca que corta folha. Bem de levinho. [[g:E puxou.]]"),
 dict(id="b29", pre=0.3, post=0.6, text="Chegaram no conector! O Zuza espremeu a laranja ali em cima, e esperou. Nada. O robô já tava do lado do tênis. [[r:Nada.]] E aí, lá no fundo da trilha… [[y:o chão começou a andar.]]"),
 dict(id="b30", pre=0.3, post=0.5, text="Eram mil saúvas. Depois, cinco mil! Cada uma puxando um pedacinho. E atrás delas veio a vila inteira, agarrou no fio, e puxou junto. [[y:Um… dois… e…]]"),
 dict(id="b31", pre=0.3, post=0.7, text="[[g:Soltou!]] O robô parou. A lâmina deu mais uma voltinha, mais uma… e parou a dois dedos do tênis. Dois dedos deles, hein? Ou seja: [[r:menos de um milímetro.]]"),
 # ---------- FINAL ----------
 dict(id="b32", pre=0.4, post=0.4, text="Os anos passam. Hoje a Vila Chulé tem três tênis, uma bota, e um chinelo, que é o bairro nobre. E o robô virou a praça da cidade. [[g:A energia solar dele acende tudo.]]"),
 dict(id="b33", pre=0.2, post=0.3, text="As saúvas ganham uma laranja por semana. Em troca, elas abrem as estradas na grama. Nenhuma obedece. [[y:Mas todo mundo se entende.]]"),
 dict(id="b34", pre=0.3, post=0.4, text="E, todo ano, a vila amarra bilhetinhos nas sementes de dente-de-leão, e solta no vento. A maioria cai ali do lado. Mas algumas podem voar [[c:mais de um quilômetro.]]"),
 dict(id="b35", pre=0.3, post=1.3, text="E um dia, chegou uma semente que não era deles. Com um bilhete que não era deles. O Zuza abriu, e leu: aqui no quintal do lado também tem gente. [[y:Vocês têm laranja?]]"),
 dict(id="b36", pre=0.3, post=1.2, text="E você? Qual objeto da sua casa ia virar a sua casa? Comenta aqui! Se inscreve, deixa o like, e me conta onde a humanidade deveria recomeçar no próximo episódio. Até lá!"),
]
