# Roteiro: "E se a humanidade tivesse que recomeçar abaixo do nível do mar?"
# Fontes: cerca de 26% da Holanda fica abaixo do nível do mar; ponto mais baixo no Zuidplaspolder, perto de Roterdã, ~6,7 m abaixo (Geography of the Netherlands / Laagste punt van Nederland);
# pôlder = terra tirada de lago ou mar, cercada de diques, drenada por bombas/moinhos;
# conselhos da água (waterschappen) cuidam dos diques desde a Idade Média (século XIII);
# moinhos de Kinderdijk: 19 moinhos de drenagem construídos por volta de 1738–1740, Patrimônio da UNESCO;
# Flevolândia: província feita de terra tirada do mar no século XX (província desde 1986);
# terps (terpen): morros de terra dos frísios, construídos desde uns 500 a.C., para ficar seco nas marés altas;
# subsidência: o solo drenado (turfa/argila) seca, encolhe e afunda, exigindo mais bombeamento;
# enchente de 1953 (Watersnoodramp): tempestade de noroeste + maré de sizígia no Mar do Norte, 1.836 mortos na Holanda; depois vieram as Obras do Delta;
# "Hans Brinker, ou os patins de prata" (1865), da americana Mary Mapes Dodge: a história do menino que tapa o dique com o dedo é de um livro americano;
# fervedouro (sand boil) e o anel de sacos de areia em volta dele: técnica de combate a enchentes (manuais do Corpo de Engenheiros dos EUA e do Departamento de Água da Califórnia).
# O mar subindo dois metros em poucos anos, a Vila Moinho e os personagens são ficção.
META = dict(
    format='long',
    title='E se a humanidade tivesse que recomeçar abaixo do nível do mar?',
    description="""E se o mar subisse, e em vez de fugir, a humanidade fizesse como os holandeses: morar abaixo do nível do mar, protegida por diques e moinhos? 🌊🌷

A Marina é engenheira de diques. O Seu Henk cuida de um moinho, como o avô dele cuidava. A doutora Paula é médica. E o Guto, de nove anos, acha que todo moinho é de fazer farinha. Lá a terra é fértil, os canais viram pista de patins no inverno… mas o mar nunca para de empurrar.

⏱️ CAPÍTULOS
{CHAPTERS}

📚 Fontes: cerca de 26% da Holanda fica abaixo do nível do mar, e o ponto mais baixo, no Zuidplaspolder, fica quase 7 metros abaixo; conselhos da água (waterschappen), desde a Idade Média; moinhos de drenagem de Kinderdijk (~1740, UNESCO); Flevolândia, província tirada do mar no século XX; terps dos frísios; afundamento do solo drenado nos pôlderes; enchente de 1953 no Mar do Norte (1.836 mortos na Holanda) e as Obras do Delta; "Hans Brinker" (1865), de Mary Mapes Dodge; fervedouros e o anel de sacos de areia, dos manuais de combate a enchentes. O mar subindo dois metros, a Vila Moinho e os personagens são ficção. História ilustrativa baseada nesses fatos.

💬 E você? Teria coragem de morar cinco metros abaixo do mar? Comenta aí!

#ese #holanda #moinhos #diques #historiasanimadas #curiosidades #animação""",
    tags=['e se', 'e se a humanidade recomeçasse', 'holanda', 'abaixo do nível do mar', 'moinhos', 'diques', 'pôlder', 'enchente', 'história animada', 'cenário hipotético', 'curiosidades'],
    thumb=dict(beat='b02', frac=0.75, text='O CHÃO BORBULHOU', text2='5 metros abaixo do mar'),
    chapters=[('b01', 'Cinco metros abaixo do mar'), ('b04', 'O mar sobe'), ('b10', 'A terra tirada do mar'), ('b15', 'A dívida com o mar'), ('b19', 'A noite da maré alta'), ('b22', 'O fervedouro'), ('b27', 'Os anos passam'), ('b29', 'O final')],
)
BEATS = [
 # ---------- GANCHO ----------
 dict(id="b01", pre=0.6, post=0.4,
  text="Essa é a Vila Moinho, na [[c:Holanda]]. Aqui vivem [[y:duzentas pessoas]], e todo mundo mora [[r:cinco metros abaixo do mar]]."),
 dict(id="b02", pre=0.2, post=0.3,
  text="Do outro lado desse dique, o mar está subindo com a maior tempestade em setenta anos. E aqui atrás, no meio do pasto, a água começou a [[r:borbulhar do chão]]."),
 dict(id="b03", pre=0.1, post=0.5,
  text="Se o dique cair, a vila inteira vira lago em minutos. Mas pra entender como eles vieram parar aqui, a gente precisa voltar três anos."),
 # ---------- COMEÇO ----------
 dict(id="b04", pre=0.9, post=0.2,
  text="Três anos antes, o gelo da Groenlândia derrete muito mais rápido do que qualquer previsão, e o mar sobe [[r:dois metros]] em poucos anos. As cidades da costa do mundo inteiro começam a alagar."),
 dict(id="b05", pre=0.1, post=0.3,
  text="Muita gente foge pro alto. Mas um grupo decide fazer o contrário: aprender com o povo que vive abaixo do mar há [[y:centenas de anos]]. Os holandeses."),
 dict(id="b06", pre=0.2, post=0.3,
  text="Cerca de [[y:um quarto da Holanda]] fica abaixo do nível do mar. O ponto mais baixo, perto de Roterdã, fica quase [[y:sete metros]] abaixo. E mesmo assim, é um dos países mais ricos do mundo."),
 dict(id="b07", pre=0.2, post=0.2,
  text="Quem chega na Vila Moinho: a Marina, engenheira de diques. O Seu Henk, um holandês que cuida do moinho, como o avô dele cuidava. A doutora Paula, médica. E o Guto, nove anos, que acha que todo moinho é de [[y:fazer farinha]]."),
 dict(id="b08", pre=0.2, post=0.4,
  text="O Seu Henk explica: isso aqui é um [[y:pôlder]]. Um pedaço de terra que já foi fundo de lago, cercado por diques. Tiraram a água, e onde era lago, [[g:virou pasto]]."),
 dict(id="b09", pre=0.2, post=0.3,
  text="E a [[y:regra número um]] da vila: o dique é de todo mundo. Todo dia, alguém anda nele procurando rachadura, toca de bicho ou água vazando. Na Holanda, os conselhos da água cuidam dos diques desde a [[y:Idade Média]]."),
 # ---------- VANTAGENS ----------
 dict(id="b10", pre=0.2, post=0.2,
  text="E o Guto descobre o segredo dos moinhos. Eles não moem trigo: eles [[y:bombeiam água]]. Giram com o vento e jogam a água do pôlder pro canal, que fica mais alto. Em Kinderdijk, dezenove moinhos fazem isso desde mil setecentos e quarenta."),
 dict(id="b11", pre=0.1, post=0.2,
  text="E a terra do pôlder é fértil, porque era fundo de lago. A vila planta batata e couve, e cria vacas que dão leite pro [[g:queijo]]. Uma província inteira da Holanda, a Flevolândia, foi tirada do mar no século vinte."),
 dict(id="b12", pre=0.1, post=0.3,
  text="As casas ficam em cima de um morro de terra, o [[y:terp]]. Há mais de dois mil anos, o povo frísio já fazia esses morros pra ficar seco quando o mar subia. Na vila, o terp é o lugar seguro de todo mundo."),
 dict(id="b13", pre=0.1, post=0.2,
  text="E os canais viram estrada. No verão, de barco. E no inverno, quando a água congela, [[y:de patins]]."),
 dict(id="b14", pre=0.1, post=0.3,
  text="Primeiro ano: as tulipas florescem em fileiras coloridas, os moinhos giram no pôr do sol, e o Guto aprende a andar de patins no canal. Ele cai [[g:umas mil vezes]]."),
 # ---------- PREÇO ----------
 dict(id="b15", pre=0.2, post=0.2,
  text="Mas morar abaixo do mar tem um preço: a água [[r:nunca para de chegar]]. Chove, o chão encharca, e se o vento some por uma semana, os moinhos param e o pasto vira lago."),
 dict(id="b16", pre=0.1, post=0.2,
  text="E o chão do pôlder afunda. Quando a água sai, a terra seca e encolhe. Quanto mais você bombeia, mais fundo fica, e mais você precisa bombear. O Seu Henk chama isso de [[y:a dívida com o mar]]."),
 dict(id="b17", pre=0.1, post=0.3,
  text="E ele conta a noite que nenhum holandês esquece. Em mil novecentos e cinquenta e três, uma tempestade no Mar do Norte, junto com a maré alta, rompeu os diques. Mais de [[r:mil e oitocentas pessoas]] morreram. Depois disso, a Holanda ergueu algumas das maiores barreiras contra o mar do mundo."),
 # ---------- CTA MEIO ----------
 dict(id="b18", pre=0.1, post=0.4,
  text="E quase todo mundo que assiste ainda não é inscrito. Se você está curtindo a história do Guto e do Seu Henk, aperta o [[y:inscrever]] e deixa o like. É de graça, e é isso que faz o próximo vídeo sair."),
 # ---------- O PORÉM ----------
 dict(id="b19", pre=0.2, post=0.2,
  text="Só que [[r:tem um porém]]. No terceiro inverno, chega uma tempestade igual à de cinquenta e três: vento forte empurrando o mar, bem na noite da [[r:maré mais alta do ano]]."),
 dict(id="b20", pre=0.1, post=0.3,
  text="A vila inteira sobe no dique com sacos de areia. As ondas batem a um palmo do topo. E o dique [[g:aguenta]]. Mas aí, o Guto grita lá de baixo."),
 dict(id="b21", pre=0.1, post=0.2,
  text="No meio do pasto, atrás do dique, a terra está [[r:borbulhando]]. Um olho d'água, cuspindo água barrenta, cheia de areia."),
 # ---------- CLÍMAX ----------
 dict(id="b22", pre=0.2, post=0.2,
  text="O Guto lembra da história do menino que tapou o buraco do dique com o dedo. Mas o Seu Henk segura ele: isso é [[y:história de livro americano]]. E esse buraco é muito pior."),
 dict(id="b23", pre=0.1, post=0.2,
  text="A Marina explica: é um [[r:fervedouro]]. A água do mar passa por baixo do dique e sai aqui, levando a areia junto. Se a areia continuar saindo, o dique fica oco por baixo, e [[r:desaba]]."),
 dict(id="b24", pre=0.1, post=0.2,
  text="E não dá pra tapar: a água ia achar outro caminho. O truque que o avô do Seu Henk usava é outro: fazer um [[y:anel de sacos de areia]] em volta do buraco."),
 dict(id="b25", pre=0.1, post=0.2,
  text="A água sobe dentro do anel e empurra pra baixo, contra a água que vem do mar. A força quase empata. A água continua saindo, mas devagar, e [[g:limpa, sem areia]]. O dique para de perder chão."),
 dict(id="b26", pre=0.1, post=0.4,
  text="A vila faz uma corrente humana, saco por saco, a noite inteira. E a mesma tempestade que ameaça a vila gira os moinhos mais rápido do que nunca, jogando a água de volta pro mar. Quando o dia nasce, o anel está firme, e o dique, [[g:de pé]]."),
 # ---------- FINAL ----------
 dict(id="b27", pre=0.2, post=0.3,
  text="Desde aquela noite, o Guto é o vigia mais novo do dique. E a vila ganha uma regra nova: [[y:na noite da maré alta, ninguém vigia sozinho]]."),
 dict(id="b28", pre=0.2, post=0.3,
  text="Os anos passam. O mar para de subir. Muita gente volta pras cidades. Mas a Vila Moinho fica, com mais casas, mais moinhos, e um dique [[y:mais alto e mais largo]]."),
 dict(id="b29", pre=0.3, post=0.5,
  text="A humanidade não recomeçou abaixo do mar porque era seguro. Recomeçou porque entendeu que um dique não é só um muro: [[y:é um combinado de todo mundo]]."),
 dict(id="b30", pre=0.2, post=1.2,
  text="E você? Teria coragem de morar cinco metros abaixo do mar? Comenta aqui. E deixa nos comentários onde a humanidade deveria recomeçar no próximo episódio. Se inscreve, e deixa o like. Até lá!"),
]
