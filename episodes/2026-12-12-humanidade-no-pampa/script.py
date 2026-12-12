# Roteiro: "E se a humanidade tivesse que recomeçar no Pampa?"
# Fontes: SEMIL-SP (Prateleira Ambiental, "Pampa"): ~194 mil km², só no Rio Grande do Sul; campos e pampas ~750 mil km² entre Brasil, Uruguai e Argentina;
#   ~3 mil espécies de plantas, ~500 aves, +100 mamíferos; "pampa" em quíchua = planície.
# National Geographic Brasil ("Pampa"): único bioma restrito a um só estado, 2,3% do território; 56 espécies de gramíneas em 1 m² perto de Quaraí (RS); ema, a maior ave das Américas.
# Revista Pesquisa FAPESP (fev/2024, dados MapBiomas): o Pampa perdeu ~30% da vegetação nativa de 1985 a 2022 (campos de 9,3 para 6,5 milhões de ha); soja e silvicultura (pinus e eucalipto, +1.667%).
# Diário do Turismo / Brasil de Fato: gado introduzido em 1634 pelo jesuíta Cristóvão de Mendoza (Vacaria del Mar); erva-mate cultivada/coletada pelos guaranis.
# Wikipedia ("Stampede"): raio e trovão podem disparar a boiada; os vaqueiros viram os bois da frente pra boiada correr em roda ("milling"), em círculos cada vez menores; cantavam pra acalmar o gado à noite.
# O "Grande Bafo", a Vila Querência e os personagens são ficção.
META = dict(
    format='long',
    title='E se a humanidade tivesse que recomeçar no Pampa?',
    description="""E se o calor deixasse o resto do Brasil impossível de viver, e a humanidade tivesse que descer até o fim do mapa, onde o país vira campo? 🐂🌾

A Gabi estuda os campos nativos. O Seu Tibúrcio foi peão de estância a vida inteira. A doutora Cláudia é a médica da vila. E o Joca, de dez anos, cuida de uma terneirinha chamada Pitanga. Juntos, eles vão aprender a viver no Pampa… até a noite em que o céu começa a trovejar e mil bois disparam rumo à vila.

⏱️ CAPÍTULOS
{CHAPTERS}

📚 Fontes: SEMIL-SP — Pampa: ~194 mil km², só no Rio Grande do Sul, campos que seguem pelo Uruguai e pela Argentina, ~3 mil espécies de plantas, ~500 aves; National Geographic Brasil — 2,3% do território, 56 espécies de gramíneas num metro quadrado perto de Quaraí, a ema; Revista Pesquisa FAPESP com dados do MapBiomas — perda de ~30% da vegetação nativa entre 1985 e 2022 (soja, pinus e eucalipto); Diário do Turismo e Brasil de Fato — o gado chega ao RS com os jesuítas em 1634, a erva-mate dos guaranis; Wikipedia ("Stampede") — o que dispara um estouro de boiada e como os tropeiros faziam a boiada correr em roda. O "Grande Bafo", a Vila Querência e os personagens são ficção. História ilustrativa baseada nesses fatos.

⚠️ Na vida real: em temporal com raios, fique longe de árvores isoladas no campo, de cercas de arame e de gado assustado.

💬 E você? Aguentaria o minuano? Comenta aí!
🔔 Me conta nos comentários onde a humanidade deveria recomeçar no próximo episódio.

#ese #pampa #riograndedosul #gaucho #historiasanimadas #curiosidades #animação""",
    tags=['e se', 'e se a humanidade recomeçasse', 'pampa', 'rio grande do sul', 'gaúcho', 'estouro da boiada', 'quero-quero', 'chimarrão', 'história animada', 'cenário hipotético', 'curiosidades'],
    thumb=dict(beat='b20', frac=0.6, text='MIL BOIS DISPARARAM', text2='direto pra vila'),
    chapters=[('b01', 'A noite do temporal'), ('b04', 'O Grande Bafo'), ('b06', 'O fim do mapa'), ('b13', 'A vida no campo'), ('b16', 'O preço do Pampa'), ('b19', 'O estouro'), ('b24', 'A roda'), ('b28', 'O final')],
)
BEATS = [
 # ---------- GANCHO ----------
 dict(id="b01", pre=0.6, post=0.4,
  text="Meia-noite. Um raio cai na coxilha… e [[r:mil bois]] disparam no escuro, direto pra uma vila de gente dormindo."),
 dict(id="b02", pre=0.2, post=0.3,
  text="Na frente deles, só tem um velho peão a cavalo, o Seu Tibúrcio. E ele sabe que [[y:não dá pra parar mil bois de frente.]]"),
 dict(id="b03", pre=0.1, post=0.5,
  text="Pra entender como a humanidade foi parar aqui, no meio do campo, a gente precisa voltar cinco anos."),
 # ---------- COMEÇO ----------
 dict(id="b04", pre=0.3, post=0.3,
  text="Nessa história, tudo começou com o Grande Bafo: um calor úmido que não ia embora. No Norte, no Nordeste, no Sudeste, ficar ao ar livre virou [[r:perigo de vida.]] As cidades foram esvaziando, uma por uma."),
 dict(id="b05", pre=0.2, post=0.3,
  text="E os sobreviventes começaram a descer. Pro sul. Semanas de estrada, procurando um lugar onde o vento ainda fosse fresco. Até onde o mapa do Brasil termina [[y:em campo aberto.]]"),
 dict(id="b06", pre=0.3, post=0.3,
  text="O Pampa. A palavra vem do quíchua e quer dizer planície. É o [[y:único bioma brasileiro que fica num estado só,]] o Rio Grande do Sul: uns 2,3% do país."),
 dict(id="b07", pre=0.2, post=0.3,
  text="Mas o campo não para na fronteira. Ele segue pelo Uruguai e pela Argentina: são uns [[y:750 mil quilômetros quadrados]] de campos e pampas."),
 dict(id="b08", pre=0.2, post=0.3,
  text="A Gabi estudava os campos nativos. E ela sabia uma coisa que quase ninguém sabe: [[g:isso aqui não é só capim.]]"),
 dict(id="b09", pre=0.2, post=0.3,
  text="O Pampa tem cerca de três mil espécies de plantas. Perto de Quaraí, cientistas contaram [[y:56 tipos de grama num único metro quadrado.]] E no meio disso tudo corre a ema, a maior ave das Américas."),
 dict(id="b10", pre=0.2, post=0.3,
  text="O Seu Tibúrcio nasceu numa estância. Lê o céu como quem lê jornal, e diz que [[c:o gado sente o temporal antes de todo mundo.]]"),
 dict(id="b11", pre=0.2, post=0.3,
  text="A doutora Cláudia montou o posto de saúde no galpão. E o Joca, de dez anos, adotou uma terneirinha órfã: [[y:a Pitanga.]]"),
 dict(id="b12", pre=0.2, post=0.3,
  text="Eles fundaram a Vila Querência, em volta de uma figueira enorme. Casa branca, telhado vermelho, e no galpão, [[y:o fogo de chão nunca apagava.]] Era ali que a vila jantava, contava causo e decidia tudo."),
 # ---------- VANTAGENS ----------
 dict(id="b13", pre=0.3, post=0.3,
  text="E o Pampa tinha uma vantagem enorme: [[g:o pasto já estava pronto.]] O gado chegou aqui com os jesuítas, em 1634, e desde então vive solto nesses campos."),
 dict(id="b14", pre=0.2, post=0.3,
  text="A erva-mate, que os guaranis já usavam, virou o chimarrão da roda no fim da tarde. E o céu é tão aberto que [[c:dá pra ver a chuva chegando de longe.]] E os butiazeiros davam um coquinho amarelo e docinho, que o Joca comia direto do pé."),
 dict(id="b15", pre=0.2, post=0.3,
  text="Tinha também o quero-quero, a sentinela dos pampas. Ele faz o ninho no chão e [[y:grita quando qualquer coisa chega perto.]] O Joca achava ele chato demais."),
 # ---------- O PREÇO ----------
 dict(id="b16", pre=0.3, post=0.3,
  text="Mas tem um porém. O inverno do Pampa é de verdade: o vento minuano corta, e [[c:a geada amanhece branca no campo.]] Quem veio do Nordeste nunca tinha sentido um frio daqueles. O chimarrão virou questão de sobrevivência."),
 dict(id="b17", pre=0.2, post=0.3,
  text="E o campo nativo é frágil. Entre 1985 e 2022, o Pampa perdeu cerca de [[r:30% da vegetação nativa]] pra lavoura de soja e plantações de pinus e eucalipto."),
 dict(id="b18", pre=0.2, post=0.3,
  text="Na vila, todo mundo queria arar tudo. O Seu Tibúrcio só dizia: [[y:campo arado não volta a ser campo.]] Então eles plantaram só uma parte, e deixaram o resto pro gado, que come o capim e deixa o campo vivo."),
 # ---------- O ESTOURO ----------
 dict(id="b19", pre=0.3, post=0.3,
  text="A vila deu certo. Em cinco anos, a tropa passou de [[y:mil cabeças.]] E o Seu Tibúrcio avisava: boi demais, numa noite de raio, vira perigo. Um trovão, um clarão, e a boiada estoura."),
 dict(id="b20", pre=0.2, post=0.3,
  text="Numa noite abafada de verão, as nuvens se empilharam no horizonte, e o Seu Tibúrcio não quis dormir. Passou a noite olhando a tropa. À meia-noite, o primeiro raio caiu na coxilha. E [[r:mil bois dispararam rumo à vila.]]"),
 dict(id="b21", pre=0.2, post=0.3,
  text="Quem acordou todo mundo foram os quero-queros, [[y:gritando no escuro.]] As famílias correram pro galpão."),
 dict(id="b22", pre=0.2, post=0.3,
  text="Mas o Joca não estava na cama. [[r:Ele tinha ido ao curral buscar a Pitanga.]] A terneirinha morria de medo de trovão, e ele não quis deixar ela sozinha. E o curral ficava bem no caminho da boiada."),
 dict(id="b23", pre=0.2, post=0.3,
  text="O Seu Tibúrcio montou no cavalo e galopou pro lado da boiada. O Tordilho conhecia aquele campo de olhos fechados. E o Seu Tibúrcio não foi pra frente da boiada. [[y:Foi pro lado.]]"),
 # ---------- A RODA ----------
 dict(id="b24", pre=0.3, post=0.3,
  text="É o truque dos tropeiros antigos: alcançar os bois da ponta e fazer eles virarem. A boiada vira, vira de novo… e começa a [[y:correr em roda.]]"),
 dict(id="b25", pre=0.2, post=0.3,
  text="Enquanto isso, a Gabi achou o Joca abraçado na Pitanga e correu com os dois [[c:pra trás da figueira.]] A cerca do curral foi pro chão."),
 dict(id="b26", pre=0.2, post=0.3,
  text="Cada volta da roda ficava menor. Até que os bois foram parando. E o Seu Tibúrcio, encharcado, começou a [[g:cantar baixinho pra tropa,]] como os tropeiros faziam pra acalmar o gado."),
 dict(id="b27", pre=0.2, post=0.3,
  text="Ninguém se machucou. A doutora Cláudia só enfaixou o pulso do Seu Tibúrcio. E o Joca nunca mais [[y:reclamou dos quero-queros.]] No dia seguinte, a vila inteira ajudou a levantar a cerca de novo."),
 # ---------- FINAL ----------
 dict(id="b28", pre=0.3, post=0.3,
  text="Os anos passam. A Vila Querência cresce, o campo nativo continua de pé, e a Pitanga virou vaca. E quem aprende a fazer a roda agora [[y:é o Joca.]]"),
 dict(id="b29", pre=0.3, post=0.5,
  text="A humanidade não recomeçou no Pampa porque achou pasto. Recomeçou quando aprendeu a [[y:escutar o campo:]] o gado, o céu, e um passarinho chato que grita no escuro."),
 dict(id="b30", pre=0.2, post=1.2,
  text="E você? Aguentaria o minuano? Comenta aqui. Se inscreve, deixa o like, e me conta onde a humanidade deveria recomeçar no próximo episódio. Até lá!"),
]
