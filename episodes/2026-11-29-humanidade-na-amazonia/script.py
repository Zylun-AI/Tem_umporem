# Roteiro: "E se a humanidade tivesse que recomeçar na Floresta Amazônica?"
# Fontes: ter Steege et al. (Science, 2013) — ~390 bilhões de árvores e ~16 mil espécies de árvores na Amazônia;
# terra preta de índio (Amazonian Dark Earths) — solo fértil feito por povos indígenas há séculos, com carvão, cerâmica e restos orgânicos (Eos/AGU; PNAS/NCBI 2022);
# rios voadores — a floresta devolve ao ar enormes quantidades de vapor (uma árvore grande pode transpirar centenas de litros por dia) que viram chuva em outras regiões (Antonio Nobre / INPA; FAPESP; National Geographic Brasil);
# Rio Negro em Manaus: cheia recorde de 30,02 m em 2021 (SGB/CPRM) e secas históricas em 2023 e 2024 (menor nível em mais de 120 anos);
# pirarucu (Arapaima) — um dos maiores peixes de água doce do mundo, passa de 2 m; mandioca brava tem compostos tóxicos e precisa ser espremida/cozida (Embrapa);
# malária na Amazônia transmitida por mosquitos Anopheles, que picam mais ao anoitecer (Fiocruz); flutuantes de Manaus construídos sobre toras de açacu.
# A praga dos grãos, a Vila Sumaúma e os personagens são ficção.
META = dict(
    format='long',
    title='E se a humanidade tivesse que recomeçar na Floresta Amazônica?',
    description="""E se uma praga destruísse o trigo, o arroz e o milho do mundo inteiro, e a humanidade tivesse que recomeçar no meio da Floresta Amazônica? 🌳

A Luana é bióloga. O Seu Benedito pesca nesse rio desde menino. A doutora Bruna é médica. E o Caíque, de dez anos, só quer ver um boto. A floresta tem comida, água e chuva de sobra… mas o rio manda. E esse ano, ele não para de subir.

⏱️ CAPÍTULOS
{CHAPTERS}

📚 Fontes: ter Steege et al., Science (2013) — 16 mil espécies de árvores na Amazônia; terra preta de índio (Eos/AGU e estudos publicados na PNAS); rios voadores (Antonio Nobre/INPA, Agência FAPESP, National Geographic Brasil); Serviço Geológico do Brasil (cheia recorde do Rio Negro em Manaus, 30,02 m em 2021) e as secas históricas de 2023 e 2024; Embrapa (mandioca brava); Fiocruz (malária na Amazônia); flutuantes de Manaus feitos sobre toras de açacu. A praga, a Vila Sumaúma e os personagens são ficção. História ilustrativa baseada nesses fatos.

💬 E você? Aguentaria viver no meio da Amazônia? Comenta aí!

#ese #amazonia #floresta #historiasanimadas #curiosidades #animação""",
    tags=['e se', 'e se a humanidade recomeçasse', 'amazônia', 'floresta amazônica', 'rio negro', 'ribeirinhos', 'flutuantes', 'história animada', 'cenário hipotético', 'curiosidades'],
    thumb=dict(beat='b02', frac=0.7, text='O RIO NÃO PARA DE SUBIR', text2='no meio da Amazônia'),
    chapters=[('b01', 'A cheia'), ('b04', 'A praga'), ('b10', 'O que a floresta dá'), ('b15', 'O preço da floresta'), ('b19', 'O rio manda'), ('b21', 'A noite da cheia'), ('b27', 'Os anos passam'), ('b29', 'O final')],
)
BEATS = [
 # ---------- GANCHO ----------
 dict(id="b01", pre=0.6, post=0.4,
  text="Essa é a Vila Sumaúma, na beira de um rio no meio da [[g:Floresta Amazônica]]. Ela é a casa de [[y:seiscentas pessoas]] que fugiram da fome."),
 dict(id="b02", pre=0.2, post=0.3,
  text="E hoje, o rio está subindo [[r:um palmo por hora]]. A água já passou do primeiro degrau das casas, e ainda falta uma noite inteira de chuva."),
 dict(id="b03", pre=0.1, post=0.5,
  text="Se a água chegar no galpão da farinha, a vila perde [[r:a comida do ano inteiro]]. Mas pra entender como eles vieram parar aqui, a gente precisa voltar dois anos."),
 # ---------- COMEÇO ----------
 dict(id="b04", pre=0.9, post=0.2,
  text="Dois anos antes, uma praga misteriosa aparece nas plantações. Primeiro o trigo, depois o arroz, depois o milho. Em um ano, os campos do mundo inteiro [[r:ficam cinza]]."),
 dict(id="b05", pre=0.1, post=0.3,
  text="Os mercados esvaziam. E todo mundo percebe uma coisa: a humanidade comia quase só [[y:meia dúzia de plantas]]. E a praga pegou justamente elas."),
 dict(id="b06", pre=0.2, post=0.3,
  text="Então as pessoas vão pro lugar com a maior variedade de vida do planeta. Só de árvores, os cientistas estimam que a Amazônia tem umas [[g:dezesseis mil espécies]]."),
 dict(id="b07", pre=0.2, post=0.2,
  text="Quem chega na Vila Sumaúma: a Luana, bióloga. O Seu Benedito, que pesca nesse rio desde menino. A doutora Bruna, médica. E o Caíque, dez anos, que quer ver [[y:um boto]] de qualquer jeito."),
 dict(id="b08", pre=0.2, post=0.4,
  text="O primeiro choque é a própria floresta. É quente, é úmida, é escura debaixo das árvores. E quem não conhece se perde [[r:em dez minutos]], porque toda árvore parece igual."),
 dict(id="b09", pre=0.2, post=0.3,
  text="Por isso o Seu Benedito cria a [[y:regra número um]]: ninguém entra na mata sozinho, e todo mundo marca o caminho nos troncos, com um corte de facão a cada dez passos."),
 # ---------- VANTAGENS ----------
 dict(id="b10", pre=0.2, post=0.2,
  text="Mas a floresta dá muita coisa. Tem [[g:açaí]], castanha, cupuaçu, e um rio cheio de peixe. O pirarucu, um dos maiores peixes de água doce do mundo, passa de [[y:dois metros]]."),
 dict(id="b11", pre=0.1, post=0.2,
  text="E tem a mandioca, que cresce até em terra fraca. Só que a mandioca brava tem veneno: precisa espremer e cozinhar antes de comer. O Seu Benedito ensina a vila inteira a fazer [[y:farinha]]."),
 dict(id="b12", pre=0.1, post=0.3,
  text="A Luana descobre um segredo no chão. Em alguns lugares a terra é preta e fofa: é a [[g:terra preta de índio]]. Povos indígenas fizeram esse solo fértil há séculos, com carvão e restos de comida, e até hoje ele dá colheita boa."),
 dict(id="b13", pre=0.1, post=0.2,
  text="E água nunca falta. Uma árvore grande solta centenas de litros de água por dia no ar. Juntas, elas formam os [[c:rios voadores]], que levam chuva pra boa parte do Brasil."),
 dict(id="b14", pre=0.1, post=0.3,
  text="Primeiro ano: festa na beira do rio, com peixe assado, farinha nova, açaí batido na hora, e o Caíque finalmente vê [[y:um boto cor-de-rosa]]."),
 # ---------- PREÇO ----------
 dict(id="b15", pre=0.2, post=0.2,
  text="Mas a floresta cobra. Alguns mosquitos transmitem [[r:malária]]. A doutora Bruna faz todo mundo dormir de mosquiteiro e usar manga comprida no fim da tarde, que é quando eles mais picam."),
 dict(id="b16", pre=0.1, post=0.2,
  text="E tem cobra. Ninguém anda descalço na mata, e ninguém enfia a mão em buraco de tronco. [[y:Bota e lanterna]], sempre."),
 dict(id="b17", pre=0.1, post=0.3,
  text="E todo dia o Seu Benedito olha uma régua pregada no trapiche. Porque ele sabe de uma coisa que a cidade grande esqueceu: [[y:quem manda é o rio]]."),
 # ---------- CTA MEIO ----------
 dict(id="b18", pre=0.1, post=0.4,
  text="E quase todo mundo que assiste ainda não é inscrito. Se você está curtindo a história do Caíque e do Seu Benedito, aperta o [[y:inscrever]] e deixa o like. É de graça, e é isso que faz o próximo vídeo sair."),
 # ---------- O PORÉM ----------
 dict(id="b19", pre=0.2, post=0.2,
  text="Só que [[r:tem um porém]]. Os rios da Amazônia sobem e descem muito todo ano. Em Manaus, o Rio Negro chegou a [[r:trinta metros]] na cheia de 2021, e poucos anos depois teve a pior seca da história."),
 dict(id="b20", pre=0.1, post=0.3,
  text="E esse ano a chuva não para. A régua do trapiche some debaixo d'água. O Seu Benedito avisa: as palafitas aguentam a cheia normal, mas [[r:essa não é normal]]."),
 # ---------- CLÍMAX ----------
 dict(id="b21", pre=0.2, post=0.2,
  text="Agora, aconteceu. Na noite da tempestade, o rio sobe um palmo por hora. A água entra nas casas, e o galpão da farinha é o próximo. Ali está [[r:a comida do ano inteiro]]."),
 dict(id="b22", pre=0.1, post=0.2,
  text="Carregar tudo pro alto da mata? São toneladas de farinha, e de noite, na chuva, [[r:a trilha virou lama]]. E o rio não espera ninguém."),
 dict(id="b23", pre=0.1, post=0.2,
  text="Aí o Caíque lembra do que viu na viagem pra cá: em Manaus, tem casa que não fica em cima do rio. Ela fica [[y:boiando nele]]. São os flutuantes."),
 dict(id="b24", pre=0.1, post=0.2,
  text="O Seu Benedito arregala os olhos: os flutuantes são feitos de toras de uma árvore muito leve, o [[y:açacu]]. E a vila tem uma pilha delas, cortadas pra nova escola."),
 dict(id="b25", pre=0.1, post=0.2,
  text="A vila inteira corre. Eles amarram as toras, pregam tábuas em cima e passam os sacos de farinha de mão em mão. Cada corda vai presa na [[g:sumaúma]], a árvore gigante da vila."),
 dict(id="b26", pre=0.1, post=0.4,
  text="De madrugada, a água cobre o galpão. Mas a jangada [[g:sobe junto com o rio]]. Quando o sol nasce, seiscentas pessoas comemoram em cima d'água, e a farinha está sequinha."),
 # ---------- FINAL ----------
 dict(id="b27", pre=0.2, post=0.3,
  text="Desde aquele dia, a vila muda. As casas novas são flutuantes, presas na sumaúma, subindo e descendo com o rio. Os anos passam e, um dia, o rádio traz a notícia: os cientistas criaram [[y:sementes que resistem à praga]]."),
 dict(id="b28", pre=0.2, post=0.3,
  text="Muita gente volta pras cidades e pros campos. Mas muita gente [[y:fica]]. E o Caíque, agora adulto, é quem olha a régua do trapiche todo dia."),
 dict(id="b29", pre=0.3, post=0.5,
  text="A humanidade não recomeçou na floresta porque era fácil. Recomeçou porque seiscentas pessoas aprenderam a [[y:viver no ritmo do rio]]."),
 dict(id="b30", pre=0.2, post=1.2,
  text="E você? Aguentaria viver no meio da Amazônia? Comenta aqui. E deixa nos comentários onde a humanidade deveria recomeçar no próximo episódio. Se inscreve, e deixa o like. Até lá!"),
]
