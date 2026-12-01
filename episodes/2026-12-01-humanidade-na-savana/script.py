# Roteiro: "E se a humanidade tivesse que recomeçar na savana africana, onde tudo começou?"
# Fontes: Hublin et al., Nature 2017 — fósseis de Jebel Irhoud (Marrocos), ~300 mil anos, os mais antigos do Homo sapiens;
# migração de cerca de 1,5 milhão de gnus no ecossistema Serengeti–Masai Mara;
# elefante africano macho pode passar de 6 toneladas;
# sorgo e milheto foram domesticados na África e toleram calor e seca;
# Eastgate Centre (Harare, Zimbábue, arquiteto Mick Pearce, 1996): ventilação inspirada nos cupinzeiros, usa bem menos energia que prédios com ar-condicionado;
# baobá (Adansonia digitata): tronco guarda milhares de litros de água; polpa do fruto rica em vitamina C;
# povo San (Kalahari): cascas de ovo de avestruz usadas como cantis, às vezes enterradas;
# boma: cerca de galhos de espinho dos povos pastores do leste da África (ex.: Maasai) contra leões;
# Foley, Pettorelli & Foley, Biology Letters 2008 — seca de 1993 no Parque Tarangire (Tanzânia): manadas com matriarcas mais velhas, que viveram a seca de 1958,
#   saíram do parque atrás de água e perderam bem menos filhotes;
# elefantes cavam no leito seco dos rios até achar água, e outros animais usam esses buracos; no sertão do Brasil, esse buraco tem nome: cacimba;
# barragens de areia (sand dams) no Quênia guardam água dentro da areia do rio.
# O "frio do norte", a Vila Baobá, a elefanta Vó Nana e os personagens são ficção.
META = dict(
    format='long',
    title='E se a humanidade tivesse que recomeçar na savana africana, onde tudo começou?',
    description="""E se o norte do planeta congelasse, e a humanidade tivesse que recomeçar no lugar onde ela nasceu: a savana africana? 🐘🌳

A Thaís estuda elefantes. O Seu Amaro é agricultor do sertão e já viu muita seca. A doutora Mirela é médica. E o Zico, de dez anos, nunca viu uma girafa de perto. Lá tem baobá que guarda água, casa que copia cupinzeiro e grão que não morre na seca… mas às vezes a chuva simplesmente não vem.

⏱️ CAPÍTULOS
{CHAPTERS}

📚 Fontes: Hublin et al., Nature (2017), fósseis de Jebel Irhoud, ~300 mil anos; migração dos gnus no Serengeti–Masai Mara; sorgo e milheto domesticados na África; Eastgate Centre, Harare (Mick Pearce), prédio ventilado como um cupinzeiro; baobá (Adansonia digitata); cantis de ovo de avestruz do povo San; bomas de espinho do leste da África; Foley et al., Biology Letters (2008), as matriarcas na seca de 1993 no Parque Tarangire; elefantes que cavam água no leito seco dos rios; barragens de areia no Quênia. O frio do norte, a Vila Baobá e os personagens são ficção. História ilustrativa baseada nesses fatos.

💬 E você? Encararia morar na savana, entre elefantes e leões? Comenta aí!

#ese #savana #africa #elefantes #historiasanimadas #curiosidades #animação""",
    tags=['e se', 'e se a humanidade recomeçasse', 'savana', 'áfrica', 'elefantes', 'baobá', 'seca', 'cacimba', 'história animada', 'cenário hipotético', 'curiosidades'],
    thumb=dict(beat='b23', frac=0.8, text='ELA ACHOU ÁGUA', text2='na savana africana'),
    chapters=[('b01', 'Três dias de água'), ('b04', 'O norte congela'), ('b10', 'A savana generosa'), ('b15', 'O preço da savana'), ('b19', 'A chuva não vem'), ('b22', 'A memória da elefanta'), ('b27', 'Os anos passam'), ('b29', 'O final')],
)
BEATS = [
 # ---------- GANCHO ----------
 dict(id="b01", pre=0.6, post=0.4,
  text="Essa é a Vila Baobá, numa savana no leste da [[c:África]]. Aqui vivem [[y:trezentas pessoas]], em volta de uma árvore gigante."),
 dict(id="b02", pre=0.2, post=0.3,
  text="E faz oito meses que não chove. O rio virou areia, o poço da vila secou, e a água que sobrou dá pra [[r:só mais três dias]]."),
 dict(id="b03", pre=0.1, post=0.5,
  text="A única esperança é uma manada de elefantes andando pro rio seco. Mas pra entender como eles vieram parar aqui, a gente precisa voltar dois anos."),
 # ---------- COMEÇO ----------
 dict(id="b04", pre=0.9, post=0.2,
  text="Dois anos antes, o norte do planeta começa a esfriar rápido. Em poucos invernos, a neve [[r:não derrete mais]] em boa parte da Europa, da Ásia e da América do Norte."),
 dict(id="b05", pre=0.1, post=0.3,
  text="As plantações congelam, e milhões de pessoas descem rumo ao equador, onde é quente o ano inteiro. E muita gente escolhe o lugar onde a humanidade [[y:nasceu]]."),
 dict(id="b06", pre=0.2, post=0.3,
  text="Os fósseis mais antigos da nossa espécie, achados em Jebel Irhoud, no Marrocos, têm uns [[g:trezentos mil anos]]. E por muito tempo, os nossos ancestrais viveram em savanas como essa."),
 dict(id="b07", pre=0.2, post=0.2,
  text="Quem chega na Vila Baobá: a Thaís, que estuda elefantes. O Seu Amaro, agricultor do sertão, que já viu muita seca. A doutora Mirela, médica. E o Zico, dez anos, que nunca viu [[y:uma girafa]] de perto."),
 dict(id="b08", pre=0.2, post=0.4,
  text="O primeiro choque é o tamanho de tudo. Capim até a cintura, árvores de espinho e, no horizonte, [[y:milhares de animais]]. Todo ano, mais de um milhão de gnus atravessam essas planícies."),
 dict(id="b09", pre=0.2, post=0.3,
  text="Por isso a Thaís cria a [[y:regra número um]]: ninguém anda sozinho no capim alto, e ninguém chega perto de um elefante. Um macho adulto pode pesar [[r:seis toneladas]]."),
 # ---------- VANTAGENS ----------
 dict(id="b10", pre=0.2, post=0.2,
  text="Mas a savana é generosa. O Seu Amaro planta sorgo e milheto, grãos que nasceram aqui na África e aguentam sol forte e pouca chuva. [[g:Comida que não morre na seca]]."),
 dict(id="b11", pre=0.1, post=0.2,
  text="As casas copiam os cupins. Os cupinzeiros têm túneis que deixam o ar quente subir e sair. Em Harare, no Zimbábue, um prédio copiou essa ideia e se refresca quase sem ar-condicionado. A vila faz o mesmo, com [[y:chaminés de barro]]."),
 dict(id="b12", pre=0.1, post=0.3,
  text="E o baobá é um tesouro. O tronco guarda [[y:milhares de litros de água]], as folhas viram comida, e o fruto tem um pó azedinho, cheio de vitamina C."),
 dict(id="b13", pre=0.1, post=0.2,
  text="O Zico aprende um truque do povo San, do deserto do Kalahari: guardar água dentro de [[y:cascas de ovo de avestruz]], enterradas na areia, pra achar depois."),
 dict(id="b14", pre=0.1, post=0.3,
  text="Primeiro ano: o sol nasce vermelho na planície, a vila come pão de sorgo em volta da fogueira, e o Zico finalmente vê uma girafa de perto. Ela é [[g:mais alta que a casa]]."),
 # ---------- PREÇO ----------
 dict(id="b15", pre=0.2, post=0.2,
  text="Mas a savana cobra. A doutora Mirela briga com os mosquitos, porque aqui a [[r:malária]] é perigo de verdade. Todo mundo dorme de mosquiteiro, e água parada é proibida."),
 dict(id="b16", pre=0.1, post=0.2,
  text="E à noite, a savana tem outro dono: os leões caçam no escuro. A vila ergue uma [[y:cerca de galhos de espinho]], igual às que os povos daqui fazem há séculos."),
 dict(id="b17", pre=0.1, post=0.3,
  text="E o ano aqui não tem inverno nem verão. Tem a estação das chuvas e a estação da seca. O Seu Amaro sabe que o inimigo de verdade é a seca, e guarda água em [[y:tudo que pode]]."),
 # ---------- CTA MEIO ----------
 dict(id="b18", pre=0.1, post=0.4,
  text="E quase todo mundo que assiste ainda não é inscrito. Se você está curtindo a história do Zico e do Seu Amaro, aperta o [[y:inscrever]] e deixa o like. É de graça, e é isso que faz o próximo vídeo sair."),
 # ---------- O PORÉM ----------
 dict(id="b19", pre=0.2, post=0.2,
  text="Só que [[r:tem um porém]]. Às vezes, a chuva simplesmente não vem. E no segundo ano, a estação das chuvas passa inteira [[r:sem uma gota]]."),
 dict(id="b20", pre=0.1, post=0.3,
  text="O rio vira areia rachada. O sorgo seca no pé. O poço da vila dá a última água barrenta. E sobra [[r:água pra três dias]]."),
 dict(id="b21", pre=0.1, post=0.2,
  text="O Seu Amaro cava o poço mais fundo. Oito metros. Dez. [[r:Só terra seca]]. E todo dia mais gente olha pro céu, procurando uma nuvem que não aparece."),
 # ---------- CLÍMAX ----------
 dict(id="b22", pre=0.2, post=0.2,
  text="Aí o Zico vê a manada, puxada pela elefanta mais velha, que a Thaís chama de [[y:Vó Nana]]. Ela anda decidida, direto pro leito seco do rio."),
 dict(id="b23", pre=0.1, post=0.2,
  text="No meio da areia, a Vó Nana para, cava com a pata e com a tromba. E alguns minutos depois, no fundo do buraco, brota [[g:água]]."),
 dict(id="b24", pre=0.1, post=0.2,
  text="A Thaís explica: em 1993, numa seca na Tanzânia, as manadas guiadas pelas elefantas mais velhas, que lembravam de uma seca de trinta e cinco anos antes, acharam água e [[g:perderam bem menos filhotes]]."),
 dict(id="b25", pre=0.1, post=0.2,
  text="E o Seu Amaro ri. No sertão, isso tem nome: [[y:cacimba]]. Debaixo da areia de um rio seco, a água continua correndo, escondida. E a areia ainda filtra a água."),
 dict(id="b26", pre=0.1, post=0.4,
  text="A vila espera a manada beber e ir embora. Depois cava as suas cacimbas, rio abaixo, e faz uma fila de baldes até a vila. Três dias depois, o céu escurece, e cai a [[g:primeira chuva]]."),
 # ---------- FINAL ----------
 dict(id="b27", pre=0.2, post=0.3,
  text="Desde aquele dia, a vila muda. Faz barragens de areia no rio, como no Quênia, pra guardar água pra próxima seca. E ganha uma regra nova: [[y:a manada bebe primeiro]]."),
 dict(id="b28", pre=0.2, post=0.3,
  text="Os anos passam, e o rádio traz a notícia: o gelo do norte começou a derreter. Muita gente volta. Mas muita gente [[y:fica]]. E o Zico, agora adulto, é quem acompanha a manada da Vó Nana."),
 dict(id="b29", pre=0.3, post=0.5,
  text="A humanidade não recomeçou na savana porque era fácil. Recomeçou porque aprendeu a [[y:escutar quem já vivia lá]]."),
 dict(id="b30", pre=0.2, post=1.2,
  text="E você? Encararia morar na savana, entre elefantes e leões? Comenta aqui. E deixa nos comentários onde a humanidade deveria recomeçar no próximo episódio. Se inscreve, e deixa o like. Até lá!"),
]
