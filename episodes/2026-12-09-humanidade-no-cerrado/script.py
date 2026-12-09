# Roteiro: "E se a humanidade tivesse que recomeçar no Cerrado?"
# Fontes: Agência Brasil (11/09/2023, "Desmatamento do Cerrado ameaça segurança hídrica no Brasil"): nascentes de 8 das 12 bacias hidrográficas mais importantes do país;
#   aquíferos Guarani e Urucuia; ~70% da água do Rio São Francisco; raízes que chegam a 15 m ("floresta invertida"); vazão de 81 bacias caiu em média 15,4% (1985–2022).
# National Geographic Brasil (dez/2023): ~23,3% do território (IBGE); chuvas de outubro a março (média ~1.500 mm); estiagem mais forte em agosto e setembro; quase 13 mil espécies de plantas nativas.
# Agência Brasil (29/03/2023): Buriticupu (MA) — mais de 20 voçorocas, até 70 m de profundidade, cerca de 220 famílias a realocar, calamidade pública.
# Embrapa Milho e Sorgo (Sete Lagoas, MG), "Barraginhas para captação de água de chuvas": cada barraginha enche 10 a 15 vezes por ano e infiltra 800 a 1.200 m³ por ano no lençol.
# A "Maré Salgada", a Vila Buriti e os personagens são ficção.
META = dict(
    format='long',
    title='E se a humanidade tivesse que recomeçar no Cerrado?',
    description="""E se o mar invadisse os rios do litoral e a água doce do mundo ficasse salgada? O último lugar com água boa seria o planalto onde os rios nascem: o Cerrado. 🌾💧

A Dora estuda nascentes. O Seu Joviano é raizeiro e conhece um remédio pra cada planta. A doutora Elisa é a médica da vila. E o Nando, de dez anos, fez amizade com um lobo-guará chamado Ruivo. Juntos, eles vão aprender a viver na savana mais rica do mundo… até a noite em que um buraco no chão começa a andar em direção às casas.

⏱️ CAPÍTULOS
{CHAPTERS}

📚 Fontes: Agência Brasil (2023) — nascentes de 8 das 12 principais bacias, aquíferos Guarani e Urucuia, cerca de 70% da água do São Francisco, raízes de até 15 m, queda de vazão em 81 bacias; National Geographic Brasil (2023) — cerca de 23% do território, estações de chuva e seca, quase 13 mil espécies de plantas; Agência Brasil (2023) — voçorocas de Buriticupu (MA); Embrapa Milho e Sorgo — barraginhas para captação de água de chuva. A "Maré Salgada", a Vila Buriti e os personagens são ficção. História ilustrativa baseada nesses fatos.

💬 E você? Moraria numa vila no Cerrado? Comenta aí!
🔔 Me conta nos comentários onde a humanidade deveria recomeçar no próximo episódio.

#ese #cerrado #loboguara #historiasanimadas #curiosidades #animação""",
    tags=['e se', 'e se a humanidade recomeçasse', 'cerrado', 'lobo-guará', 'voçoroca', 'berço das águas', 'história animada', 'cenário hipotético', 'curiosidades'],
    thumb=dict(beat='b21', frac=0.6, text='O CHÃO ESTÁ ANDANDO', text2='e a vila está no caminho'),
    chapters=[('b01', 'O buraco que anda'), ('b04', 'A Maré Salgada'), ('b09', 'A floresta de cabeça pra baixo'), ('b13', 'O preço do Cerrado'), ('b18', 'O ponto fraco'), ('b21', 'A noite da enxurrada'), ('b26', 'As barraginhas'), ('b28', 'O final')],
)
BEATS = [
 # ---------- GANCHO ----------
 dict(id="b01", pre=0.6, post=0.4,
  text="Essa é a Vila Buriti, no Cerrado, bem no meio do Brasil. Duzentas pessoas moram aqui. E esta noite está caindo [[r:a maior chuva em dez anos]]."),
 dict(id="b02", pre=0.2, post=0.3,
  text="Atrás das casas tem um buraco que começou do tamanho de uma panela. Hoje ele tem quarenta metros de comprimento. E a cada chuva, ele [[r:anda em direção à vila]]."),
 dict(id="b03", pre=0.1, post=0.5,
  text="A beirada já está a poucos passos da primeira casa. Mas pra entender como eles vieram parar aqui, a gente precisa voltar seis anos."),
 # ---------- COMEÇO ----------
 dict(id="b04", pre=0.9, post=0.2,
  text="Seis anos antes, começa a Maré Salgada. O mar avança pelos rios do litoral, e a água doce de cidades inteiras [[r:fica salgada]]."),
 dict(id="b05", pre=0.1, post=0.3,
  text="Então todo mundo olha pro mesmo lugar: o planalto no meio do país, longe do mar, onde os rios nascem. O Cerrado guarda as nascentes de [[c:oito das doze]] bacias hidrográficas mais importantes do Brasil."),
 dict(id="b06", pre=0.2, post=0.3,
  text="Ele cobre quase um quarto do país. E embaixo dele ficam aquíferos gigantes, como o Guarani e o Urucuia. É ali, do lado de uma vereda de buritis, que duzentas pessoas fundam a [[g:Vila Buriti]]."),
 dict(id="b07", pre=0.1, post=0.2,
  text="Tem a Dora, trinta anos, hidróloga, que estuda nascentes. O Seu Joviano, raizeiro, que conhece um remédio pra cada planta. A doutora Elisa, médica. E o Nando, de dez anos."),
 dict(id="b08", pre=0.1, post=0.3,
  text="Na primeira noite, aparece uma visita: um [[y:lobo-guará]]. Pernas compridas, orelhas enormes, e muito tímido. Ele come bichinhos e muita fruta, principalmente a lobeira, a fruta-do-lobo. O Nando chama ele de Ruivo."),
 # ---------- VANTAGENS ----------
 dict(id="b09", pre=0.2, post=0.2,
  text="O Cerrado parece seco, mas é uma [[c:floresta de cabeça pra baixo]]. As árvores são baixas e tortas, mas as raízes podem descer até quinze metros atrás de água."),
 dict(id="b10", pre=0.1, post=0.2,
  text="Quando chove, a terra funciona como uma esponja: a água entra, desce devagar e enche os aquíferos. Por isso a vereda corre até no fim da seca. Só o Cerrado manda uns [[c:setenta por cento]] da água do Rio São Francisco."),
 dict(id="b11", pre=0.1, post=0.2,
  text="E tem comida: pequi, baru, cagaita, mangaba, buriti. São quase [[g:treze mil]] espécies de plantas nativas. E o Seu Joviano faz chá, xarope e pomada com metade delas."),
 dict(id="b12", pre=0.1, post=0.3,
  text="Primeiro ano: arroz com pequi na festa da colheita. Na seca, os ipês ficam [[y:amarelos]] de uma ponta à outra do vale. E toda noite, o Ruivo passa pra comer as lobeiras do quintal do Nando."),
 # ---------- PREÇO ----------
 dict(id="b13", pre=0.2, post=0.2,
  text="Mas o Cerrado cobra. A chuva vem de outubro a março. Depois, meses quase sem uma gota. O capim fica dourado, o ar fica seco, e às vezes vem o [[r:fogo]]."),
 dict(id="b14", pre=0.1, post=0.2,
  text="Só que muita planta daqui tem casca grossa, quase uma cortiça, e as raízes guardadas embaixo da terra. Duas semanas depois da queimada, o chão preto [[g:já está brotando]]."),
 dict(id="b15", pre=0.1, post=0.2,
  text="A vila cresce. No terceiro ano, eles derrubam o cerrado da encosta da chapada pra fazer [[y:roça]], e abrem uma estrada morro acima pra buscar lenha."),
 dict(id="b16", pre=0.1, post=0.3,
  text="A Dora avisa: sem as raízes, a chuva não entra na terra. Ela escorre. Mas a roça dá comida pra todo mundo. E por um tempo, [[g:dá tudo certo]]."),
 # ---------- CTA MEIO ----------
 dict(id="b17", pre=0.1, post=0.4,
  text="E quase todo mundo que assiste ainda não é inscrito. Se você está curtindo a história do Nando e do Ruivo, aperta o [[y:inscrever]] e deixa o like. É de graça, e é isso que faz o próximo vídeo sair."),
 # ---------- O PORÉM ----------
 dict(id="b18", pre=0.2, post=0.2,
  text="Só que [[r:tem um porém]]. Água que escorre ganha força e cava. Primeiro um risco no chão, depois uma valeta, depois uma [[r:voçoroca]]: uma ferida aberta na terra, que cresce a cada chuva."),
 dict(id="b19", pre=0.1, post=0.2,
  text="Em Buriticupu, no Maranhão, em dois mil e vinte e três, eram mais de vinte voçorocas, algumas com até [[r:setenta metros]] de fundura. A cidade decretou calamidade, e umas duzentas e vinte famílias tiveram que sair de casa."),
 dict(id="b20", pre=0.1, post=0.3,
  text="E na Vila Buriti, mais um problema: com a chuva escorrendo em vez de entrar na terra, a vereda [[r:começa a secar]]. Os buritis amarelam. E o Ruivo para de aparecer."),
 # ---------- CLÍMAX ----------
 dict(id="b21", pre=0.2, post=0.2,
  text="Agora, a maior chuva em dez anos. A enxurrada desce a estrada da chapada, atravessa a vila e cai direto na voçoroca. E a beirada [[r:começa a desmoronar]]."),
 dict(id="b22", pre=0.1, post=0.2,
  text="A Dora entende: não adianta segurar o buraco. Tem que parar a água [[y:lá em cima]], antes dela chegar aqui."),
 dict(id="b23", pre=0.1, post=0.2,
  text="Todo mundo de enxada. Na chuva, no escuro, eles abrem valetas atravessadas na estrada, pra desviar a enxurrada [[g:pro cerrado que sobrou]], onde a terra ainda bebe."),
 dict(id="b24", pre=0.1, post=0.2,
  text="A Dora corre de volta pra ver o buraco. Ela chega perto demais. O chão embaixo dela [[r:cede]]. E o Seu Joviano puxa ela pelo braço um segundo antes."),
 dict(id="b25", pre=0.1, post=0.4,
  text="Às quatro da manhã, a chuva para. A voçoroca parou a três passos da primeira casa. E naquela noite, [[g:ela não andou mais nenhum metro]]."),
 dict(id="b26", pre=0.2, post=0.3,
  text="Na seca seguinte, a vila faz [[y:barraginhas]]: bacias redondas e rasas na encosta, que seguram a enxurrada. A ideia é da Embrapa, em Minas Gerais. Cada uma enche de dez a quinze vezes por ano e manda uns [[c:mil metros cúbicos]] de água pra dentro da terra."),
 dict(id="b27", pre=0.1, post=0.3,
  text="E a encosta volta a ser cerrado: mudas de pequi, baru e ipê. O Seu Joviano diz que a gente não planta árvore aqui. A gente [[g:planta água]]."),
 # ---------- FINAL ----------
 dict(id="b28", pre=0.2, post=0.3,
  text="Os anos passam. A voçoroca vira um vale de mato. A vereda volta a correr, e os buritis ficam verdes. E numa noite, o Ruivo volta… [[y:com dois filhotes]]."),
 dict(id="b29", pre=0.3, post=0.5,
  text="A humanidade não recomeçou no Cerrado porque ele era fácil. Recomeçou quando entendeu que a água mais importante [[y:é a que a gente não vê]]: a que entra na terra."),
 dict(id="b30", pre=0.2, post=1.2,
  text="E você? Moraria numa vila no Cerrado? Comenta aqui. Se inscreve, deixa o like, e me conta onde a humanidade deveria recomeçar no próximo episódio. Até lá!"),
]
