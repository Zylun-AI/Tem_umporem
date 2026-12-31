# Roteiro: "E se a humanidade tivesse que recomeçar na Ilha de Páscoa?"
# Fontes: DiNapoli, Lipo e colegas, Science Advances, 21/06/2024 (doi 10.1126/sciadv.ado1459; Universidade do Arizona, "Study challenges popular idea
#   that Easter Islanders committed 'ecocide'") — jardins de pedra (lithic mulch) cobriam ~188 acres (< 0,5% da ilha) e sustentavam ~3.000 pessoas,
#   ~3.000 moradores no contato com os europeus; as pedras cortam o vento, seguram a umidade, suavizam a temperatura e soltam nutrientes.
#   Lipo e Hunt, "The walking moai hypothesis", Journal of Archaeological Science 183 (2025) 106383 (ScienceDaily, 08/10/2025) — réplica de 4,35 t,
#   18 pessoas, 3 cordas, 100 metros em ~40 minutos; quase mil moais estudados.
#   Wikipedia, "Ahu Tongariki" — 15 moais; o tsunami do terremoto do Chile de 1960 varreu o ahu terra adentro; restaurado nos anos 1990 num projeto
#   de 5 anos com a fabricante japonesa de guindastes Tadano, a Universidade do Chile e o governo chileno.
#   Conhecimento geral: Rapa Nui tem ~164 km², fica a ~3.500 km do Chile; terremoto de Valdivia (22/05/1960), magnitude 9,5, o maior já medido;
#   a maioria dos moais fica de costas para o mar, olhando para o interior; mar recuando de repente é sinal de tsunami.
# O "Grande Pó", a Vila Moai, o Morro do Vigia, o tsunami da história e os personagens são ficção.
META = dict(
    format='long',
    title='E se a humanidade tivesse que recomeçar na Ilha de Páscoa?',
    description="""E se os continentes ficassem cobertos por um pó cinza… e o único lugar limpo fosse a ilha mais isolada do mundo, cheia de gigantes de pedra? 🗿🌊

A Isadora estuda ondas gigantes. O Seu Galdino pescou a vida inteira em Fernando de Noronha. A doutora Tereza cuida da saúde da vila. E o Theo, de dez anos, cuida da Farofa, uma galinha que acha que é cachorro.

⏱️ CAPÍTULOS
{CHAPTERS}

📚 Fontes: DiNapoli, Lipo e colegas, Science Advances 2024 (jardins de pedra e população de ~3 mil pessoas, sem colapso); Lipo e Hunt, Journal of Archaeological Science 2025 ("The walking moai hypothesis": réplica de 4,35 t, 18 pessoas, 100 m em ~40 min); Ahu Tongariki (tsunami de 1960 e restauração nos anos 1990 com a Tadano e a Universidade do Chile); terremoto de Valdivia, 1960, magnitude 9,5. O "Grande Pó", a Vila Moai e os personagens são ficção.

💬 E você? Moraria numa ilha cercada de gigantes de pedra no meio do Pacífico? Comenta aí!
🔔 Me conta nos comentários onde a humanidade deveria recomeçar no próximo episódio.

#ese #ilhadepascoa #rapanui #moai #tsunami #historiasanimadas #curiosidades #animação""",
    tags=['e se', 'e se a humanidade recomeçasse', 'ilha de páscoa', 'rapa nui', 'moai', 'tsunami', 'oceano pacífico', 'ilha', 'história animada', 'cenário hipotético', 'curiosidades'],
    thumb=dict(beat='b24', frac=0.8, text='UMA PAREDE DE ÁGUA', text2='a humanidade na Ilha de Páscoa'),
    chapters=[('b01', 'O mar foi embora'), ('b04', 'O Grande Pó'), ('b06', 'Rapa Nui'), ('b10', 'A Vila Moai'), ('b15', 'O preço do mar'), ('b20', 'A manhã do sino'), ('b27', 'O final')],
)
BEATS = [
 # ---------- GANCHO ----------
 dict(id="b01", pre=0.6, post=0.4,
  text="Manhã de sol na Ilha de Páscoa. Não ventou, a terra não tremeu… [[r:mas o mar começou a ir embora.]]"),
 dict(id="b02", pre=0.2, post=0.3,
  text="Na praia, o Theo, de dez anos, corre atrás da galinha dele, que foi ciscar no coral que ficou de fora. [[y:E lá no horizonte, uma parede de água vem vindo.]]"),
 dict(id="b03", pre=0.1, post=0.5,
  text="Pra entender como a humanidade foi parar na ilha mais isolada do mundo, a gente precisa voltar cinco anos."),
 # ---------- COMEÇO ----------
 dict(id="b04", pre=0.3, post=0.3,
  text="Nessa história, um fungo cinza se espalhou pelo ar dos continentes. Foi o Grande Pó. As plantações ficaram cinzentas, [[r:e respirar na rua virou perigoso.]]"),
 dict(id="b05", pre=0.2, post=0.3,
  text="Mas o pó não atravessava o oceano. Então trezentos brasileiros pegaram um navio [[c:e foram pro lugar mais longe de tudo.]]"),
 dict(id="b06", pre=0.3, post=0.3,
  text="A Ilha de Páscoa, que o seu povo chama de Rapa Nui, é um triângulo de terra no meio do Oceano Pacífico, com uns cento e sessenta quilômetros quadrados. A cidade mais perto fica [[y:a uns três mil e quinhentos quilômetros, no Chile.]]"),
 dict(id="b07", pre=0.2, post=0.3,
  text="E ela é famosa por eles: os moais. Quase mil gigantes de pedra, esculpidos pelo povo rapanui. [[c:E quase todos ficam de costas pro mar, olhando pra terra]], como se cuidassem de quem mora ali."),
 dict(id="b07b", pre=0.2, post=0.3,
  text="Os rapanui também inventaram uma escrita só deles, o rongorongo, gravada em tábuas de madeira. [[c:E até hoje ninguém no mundo conseguiu ler.]]"),
 dict(id="b08", pre=0.2, post=0.3,
  text="A Isadora estudava ondas gigantes. E o Seu Galdino [[y:pescou a vida inteira em Fernando de Noronha.]]"),
 dict(id="b09", pre=0.2, post=0.3,
  text="A doutora Tereza cuidava da saúde de todo mundo. E o Theo, de dez anos, cuidava da Farofa, [[c:uma galinha que achava que era cachorro.]] Ela seguia o Theo pra todo lado."),
 # ---------- VANTAGENS ----------
 dict(id="b10", pre=0.3, post=0.3,
  text="Eles construíram a Vila Moai perto de uma baía, ao lado de uma fileira de quinze moais. As casas tinham forma de barco virado, [[g:e o mar dava peixe todo dia.]] O Seu Galdino ensinou a vila inteira a pescar."),
 dict(id="b11", pre=0.2, post=0.3,
  text="Mas a ilha venta muito e quase não tem rio. Então eles copiaram um truque antigo dos rapanui: [[g:o jardim de pedra.]] As pedras no chão cortam o vento, seguram a umidade e soltam nutrientes. E a batata-doce cresce no meio delas."),
 dict(id="b12", pre=0.2, post=0.3,
  text="Muita gente diz que o povo da ilha destruiu tudo sozinho. Mas um estudo de dois mil e vinte e quatro mostrou que [[y:a ilha sustentava umas três mil pessoas]], vivendo dos jardins de pedra, sem colapso nenhum."),
 dict(id="b13", pre=0.2, post=0.3,
  text="E como alguém leva uma estátua de toneladas sem caminhão? Os rapanui contam que [[c:os moais andavam.]] Cientistas testaram: dezoito pessoas com três cordas balançaram uma réplica de quatro toneladas, e ela andou cem metros em uns quarenta minutos."),
 dict(id="b14", pre=0.2, post=0.3,
  text="E o Theo e a Farofa adoravam a praia. Quando a maré baixava, [[c:ela ciscava bichinho nas poças do coral]], e ele ficava contando caranguejo."),
 dict(id="b14b", pre=0.2, post=0.3,
  text="E a Farofa ganhou uma casa de rei. É que os rapanui faziam galinheiros de pedra, [[g:os hare moa]], pra proteger as galinhas do vento e dos ladrões de ovo. A vila fez um igualzinho."),
 # ---------- PREÇO ----------
 dict(id="b15", pre=0.3, post=0.3,
  text="Mas tem um preço. A ilha fica no meio do maior oceano do planeta, rodeado de terremotos. [[r:E de lá pode vir um tsunami.]]"),
 dict(id="b16", pre=0.2, post=0.3,
  text="Em mil novecentos e sessenta, aconteceu no Chile o maior terremoto já medido: [[r:nove vírgula cinco.]] E a onda atravessou o oceano até a Ilha de Páscoa."),
 dict(id="b17", pre=0.2, post=0.3,
  text="Ela derrubou os quinze moais de Tongariki e [[r:arrastou as estátuas terra adentro.]] Eles só ficaram de pé de novo nos anos noventa, com a ajuda de um guindaste do Japão."),
 dict(id="b18", pre=0.2, post=0.3,
  text="Então a Isadora ensinou a regra mais importante: um terremoto lá longe, a gente nem sente aqui. Mas o mar avisa. [[y:Se o mar recuar de repente, corre pro morro.]] Não pega nada. Não volta. Corre."),
 dict(id="b19", pre=0.2, post=0.3,
  text="E a vila combinou: quem vir o mar indo embora [[y:toca o sino da praia]], e todo mundo sobe pro Morro do Vigia."),
 # ---------- CLÍMAX ----------
 dict(id="b20", pre=0.3, post=0.3,
  text="Numa manhã de sol, o Seu Galdino estava no barco quando sentiu: a água em volta [[r:começou a puxar pra fora.]] O mar estava indo embora."),
 dict(id="b21", pre=0.2, post=0.3,
  text="Ele remou com toda a força e tocou o sino. E a vila inteira largou tudo [[y:e subiu correndo o Morro do Vigia.]]"),
 dict(id="b22", pre=0.2, post=0.3,
  text="Lá em cima, a doutora Tereza contou cabeça por cabeça. Faltava um. [[r:O Theo tinha ido buscar a Farofa]], que foi ciscar no coral que ficou de fora."),
 dict(id="b23", pre=0.2, post=0.3,
  text="O Seu Galdino desceu o morro correndo, pegou o Theo de um lado e a Farofa do outro… [[r:e no horizonte apareceu a parede de água.]]"),
 dict(id="b24", pre=0.2, post=0.3,
  text="Eles subiram o morro com a vila inteira gritando: corre! E a onda entrou na baía, [[r:mais alta que os moais.]]"),
 dict(id="b25", pre=0.2, post=0.3,
  text="A água passou por cima da vila e levou barcos, redes e as casas da praia. [[y:E os quinze moais caíram, um por um.]]"),
 dict(id="b26", pre=0.2, post=0.3,
  text="Quando o mar voltou pro lugar, a doutora Tereza contou de novo. Trezentos de trezentos. [[g:Ninguém se machucou.]] E a Farofa botou um ovo ali mesmo, no alto do morro."),
 # ---------- FINAL ----------
 dict(id="b27", pre=0.3, post=0.3,
  text="A vila reconstruiu as casas lá no alto, longe da praia. E pra levantar os moais, fez do jeito antigo: [[g:com cordas e muita gente, balançando cada estátua.]]"),
 dict(id="b28", pre=0.2, post=0.3,
  text="No dia em que o último moai ficou de pé, de costas pro mar e olhando pra vila, a placa da praia ganhou uma frase nova: [[y:o mar avisa. Quem corre, fica.]]"),
 dict(id="b29", pre=0.2, post=0.3,
  text="E a Farofa? Agora, toda vez que a maré baixa, [[c:ela é a primeira a correr pro morro.]] E a vila inteira vai rindo atrás."),
 dict(id="b30", pre=0.2, post=1.6,
  text="E você? Moraria numa ilha cercada de gigantes de pedra no meio do Pacífico? [[y:Comenta aí]], e me conta onde a humanidade deveria recomeçar no próximo episódio."),
]
