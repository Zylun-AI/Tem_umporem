# Roteiro: "E se a humanidade tivesse que recomeçar no Pantanal?"
# Fontes: Pantanal = maior planície alagável contínua do planeta; ~150 mil km² no Brasil (IBGE/Embrapa Pantanal), o resto na Bolívia e no Paraguai;
# o terreno desce só alguns centímetros por quilômetro, por isso a água da cheia leva meses pra atravessar a planície (Embrapa Pantanal);
# cordilheiras e capões = faixas e ilhas de terra mais alta com mata, que não alagam (Embrapa Pantanal);
# mais de 260 espécies de peixes (Embrapa Pantanal); milhões de jacarés-do-pantanal (Embrapa, Caiman yacare);
# gado criado no Pantanal há mais de 200 anos; comitivas de boiadeiros e o berrante;
# incêndios de 2020: cerca de 30% do Pantanal queimou (Agência FAPESP / LASA-UFRJ) e cerca de 17 milhões de vertebrados morreram (Tomas et al., Scientific Reports, 2021; Revista Pesquisa FAPESP);
# fogo subterrâneo na matéria orgânica do solo (turfa) no Pantanal em 2020 (imprensa e brigadistas);
# aceiro (faixa sem vegetação) e contrafogo/queima de alargamento são técnicas usadas por brigadistas (Prevfogo/Ibama).
# O "Grande Apagão", a vila e os personagens são ficção.
META = dict(
    format='long',
    title='E se a humanidade tivesse que recomeçar no Pantanal?',
    description="""E se todas as máquinas do mundo parassem, e a humanidade tivesse que recomeçar no Pantanal, onde metade do ano é água e a outra metade é capim seco? 🐊🔥

A Cris estuda onças. O Seu Abílio é peão de comitiva e toca berrante. A doutora Joana é a única médica. E a Tainá, de onze anos, nunca tinha visto um jacaré na vida. Juntos, eles vão aprender a viver no ritmo da água… até o dia em que o fogo chega.

⏱️ CAPÍTULOS
{CHAPTERS}

📚 Fontes: Embrapa Pantanal (planície alagável, cordilheiras, mais de 260 espécies de peixes, jacarés); IBGE (área do bioma no Brasil, ~150 mil km²); Agência FAPESP e LASA-UFRJ (cerca de 30% do Pantanal queimado em 2020); Tomas et al., Scientific Reports (2021), via Revista Pesquisa FAPESP (cerca de 17 milhões de animais mortos nos incêndios de 2020); Prevfogo/Ibama (aceiro e contrafogo). O "Grande Apagão", a vila e os personagens são ficção.

💬 E você? Morava numa casa de palafita no Pantanal? Comenta aí!

#ese #pantanal #historiasanimadas #curiosidades #animação""",
    tags=['e se', 'e se a humanidade recomeçasse', 'pantanal', 'jacaré', 'tuiuiú', 'onça-pintada', 'queimadas', 'cheia', 'berrante', 'história animada', 'cenário hipotético', 'curiosidades'],
    thumb=dict(beat='b01', frac=0.75, text='O FOGO ESTÁ VINDO', text2='e não tem bombeiro'),
    chapters=[('b01', 'A parede de fogo'), ('b04', 'O Grande Apagão'), ('b09', 'A água que manda'), ('b12', 'O paraíso dos bichos'), ('b16', 'O preço do Pantanal'), ('b19', 'A seca'), ('b23', 'Fogo contra fogo'), ('b28', 'O final')],
)
BEATS = [
 # ---------- GANCHO ----------
 dict(id="b01", pre=0.6, post=0.4,
  text="Já passou da meia-noite, mas o céu está [[r:laranja]]. No horizonte, uma parede de fogo de vários quilômetros avança pelo capim seco do [[y:Pantanal]]."),
 dict(id="b02", pre=0.1, post=0.3,
  text="E o vento empurra tudo direto pra uma vila de casas de madeira, onde dormem quarenta pessoas. Não tem bombeiro. Não tem avião. [[r:Não tem pra onde correr.]]"),
 dict(id="b03", pre=0.1, post=0.5,
  text="O Seu Abílio olha pro fogo e diz uma coisa que ninguém entende: [[y:a gente vai ter que acender outro fogo]]. Mas pra entender essa história, a gente precisa voltar um ano."),
 # ---------- COMEÇO ----------
 dict(id="b04", pre=0.3, post=0.3,
  text="Tudo começou com o [[r:Grande Apagão]]. Um defeito em cadeia queimou as redes de energia do mundo inteiro, de uma vez. Isso é ficção, tá?"),
 dict(id="b05", pre=0.1, post=0.3,
  text="Sem energia, as cidades pararam. Sem caminhão, a comida parou de chegar. E quem sobreviveu foi quem sabia viver [[g:sem tomada]]."),
 dict(id="b06", pre=0.1, post=0.3,
  text="E no Pantanal, tem gente que vive assim há gerações. É a [[y:maior planície alagável do planeta]]: só no Brasil, uns cento e cinquenta mil quilômetros quadrados. O resto fica na Bolívia e no Paraguai."),
 dict(id="b07", pre=0.1, post=0.3,
  text="Foi pra lá que a Cris, uma bióloga que estuda onças, levou um grupo pequeno: a doutora Joana, a única médica, e a Tainá, de onze anos, que nunca tinha visto um jacaré na vida."),
 dict(id="b08", pre=0.1, post=0.4,
  text="Eles chegaram de barco, porque estava tudo debaixo d'água. Quem recebeu foi o Seu Abílio, um velho peão de comitiva, com um berrante na mão. E a primeira lição dele foi: [[y:aqui, quem manda é a água]]."),
 # ---------- ÁGUA ----------
 dict(id="b09", pre=0.2, post=0.3,
  text="O Pantanal é tão plano que o terreno desce só [[c:alguns centímetros por quilômetro]]. Quando chove nas cabeceiras, a água chega devagar, e leva meses pra atravessar a planície."),
 dict(id="b10", pre=0.1, post=0.3,
  text="Na cheia, os campos viram um mar raso. Só ficam secas as [[g:cordilheiras]]: faixas de terra um pouquinho mais alta, com mata. É ali que ficam as casas, o gado, e a vila deles, a Vila Tuiuiú."),
 dict(id="b11", pre=0.1, post=0.4,
  text="E as casas ficam em cima de [[y:palafitas]], uns pilares de madeira. Porque tem ano em que a água sobe mais do que todo mundo esperava."),
 # ---------- VANTAGENS ----------
 dict(id="b12", pre=0.2, post=0.3,
  text="E a grande vantagem é a comida. O Pantanal tem mais de [[g:duzentas e sessenta espécies de peixe]]. Pacu, pintado, dourado. A Tainá aprendeu a pescar na primeira semana."),
 dict(id="b13", pre=0.1, post=0.3,
  text="Quando a água baixa, o capim brota de novo, verdinho, como se a planície tivesse sido adubada. E o gado pantaneiro, que vive ali há mais de [[y:duzentos anos]], engorda sozinho."),
 dict(id="b14", pre=0.1, post=0.3,
  text="Pra levar o gado de um pasto pro outro, o Seu Abílio fazia como as comitivas: na frente, o toque do [[y:berrante]]. E a boiada inteira ia atrás do som."),
 dict(id="b15", pre=0.1, post=0.4,
  text="E bicho tem pra todo lado. Capivara, tuiuiú, e jacaré aos [[g:milhões]]. A Tainá, que nunca tinha visto um, agora contava trinta numa tarde. De longe."),
 # ---------- PREÇO ----------
 dict(id="b16", pre=0.2, post=0.3,
  text="Mas o Pantanal cobra caro. No fim da tarde, vêm nuvens de [[r:mosquito]]. A doutora Joana mandou todo mundo dormir de mosquiteiro e fazer fumaça perto das casas."),
 dict(id="b17", pre=0.1, post=0.3,
  text="E a Cris tinha uma regra: [[r:ninguém anda sozinho à noite]]. Porque o Pantanal tem algumas das maiores onças-pintadas do mundo. Elas quase nunca atacam gente. Mas quase nunca não é nunca."),
 dict(id="b18", pre=0.1, post=0.4,
  text="E tinha um preço que ninguém via. Quando a água vai embora, o capim alto fica seco, seco. O Seu Abílio olhava aquilo e dizia: [[y:isso aqui é pasto, mas também é lenha]]."),
 # ---------- SECA ----------
 dict(id="b19", pre=0.2, post=0.3,
  text="No ano seguinte, a cheia [[r:não veio]]. Choveu pouco nas cabeceiras, e a planície ficou dourada, depois cinza. Os jacarés se juntaram nas poucas baías que ainda tinham água."),
 dict(id="b20", pre=0.1, post=0.3,
  text="E isso já aconteceu de verdade. Em dois mil e vinte, numa seca histórica, cerca de [[r:trinta por cento]] do Pantanal pegou fogo. Um estudo estimou que uns [[r:dezessete milhões]] de animais morreram."),
 dict(id="b21", pre=0.1, post=0.3,
  text="Naquele ano, o fogo chegou a queimar até [[r:debaixo da terra]], na camada de folhas e raízes mortas do solo. Os brigadistas apagavam a chama, e ela voltava no dia seguinte."),
 dict(id="b22", pre=0.1, post=0.4,
  text="Na Vila Tuiuiú, numa tarde de vento quente, caiu um raio no campo, longe. E em uma hora, a fumaça já [[r:cobria o sol]]."),
 # ---------- FOGO CONTRA FOGO ----------
 dict(id="b23", pre=0.2, post=0.3,
  text="O primeiro plano foi o [[y:aceiro]]: uma faixa de chão limpo, sem capim nenhum, entre o fogo e a vila. Todo mundo pegou enxada. Até a Tainá."),
 dict(id="b24", pre=0.1, post=0.3,
  text="Mas o fogo estava grande demais. As fagulhas voavam por cima de uma faixa de três metros. A doutora Joana molhava panos pra todo mundo respirar, e a fumaça [[r:ardia nos olhos]]."),
 dict(id="b25", pre=0.1, post=0.3,
  text="Foi aí que o Seu Abílio explicou o [[y:contrafogo]]. Os brigadistas usam isso: você acende um fogo pequeno, controlado, na beira do aceiro. E ele vai queimando o capim na direção do incêndio."),
 dict(id="b26", pre=0.1, post=0.3,
  text="É perigoso, e só dá certo com o vento certo. Eles esperaram. Quando o vento virou, o Seu Abílio riscou o fósforo. E o fogo pequeno começou a [[y:andar contra o fogo grande]]."),
 dict(id="b27", pre=0.1, post=0.4,
  text="Quando os dois se encontraram, não tinha mais nada pra queimar no meio. O incêndio [[g:morreu ali]], a poucos metros do aceiro. A vila estava de pé."),
 # ---------- FINAL ----------
 dict(id="b28", pre=0.2, post=0.3,
  text="Semanas depois, a chuva voltou. E aconteceu uma coisa que a Tainá não esperava: em poucos dias, a terra preta ficou [[g:verde]] de novo. O Pantanal sabe se recuperar, quando o fogo não passa da conta."),
 dict(id="b29", pre=0.3, post=0.5,
  text="A humanidade não recomeçou longe da natureza. Recomeçou no ritmo dela: subindo com a água, baixando com a água, e aprendendo a [[y:respeitar o fogo]]."),
 dict(id="b30", pre=0.2, post=1.2,
  text="E você? Moraria numa casa de palafita no Pantanal? Comenta aqui. E deixa nos comentários onde a humanidade deveria recomeçar no próximo episódio. Se inscreve, e deixa o like. Até lá!"),
]
