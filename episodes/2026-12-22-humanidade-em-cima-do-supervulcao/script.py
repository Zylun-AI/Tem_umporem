# Roteiro: "E se a humanidade tivesse que recomeçar em cima de um supervulcão?"
# Fontes: NPS (nps.gov/yell): +10 mil feições hidrotermais e +500 gêiseres; caldeira de 30 x 45 milhas (~48 x 72 km); Old Faithful a cada 60–110 min, 32–56 m;
#   Grand Prismatic: cores vêm de micróbios termófilos; Thermus aquaticus (Brock, anos 1960, "Mushroom Pool") → Taq polimerase do PCR (NSF);
#   Fishing Cone: no século 19, pescadores cozinhavam o peixe no anzol dentro da fonte (hoje proibido); bisões: 23 em 1902, quase 5.300 em 2025,
#   no inverno ficam nas áreas termais; "fique nas passarelas": o chão pode ser só uma casca fina sobre água superaquecida.
#   USGS (YVO): última supererupção ~631 mil anos (Lava Creek); "Yellowstone não está atrasado"; cerca de 20 mortes ligadas às áreas termais desde o fim do século 19;
#   explosão hidrotermal em Biscuit Basin, 23/07/2024 (pluma ~180 m, passarela destruída, ninguém ferido, sem sinais prévios nos instrumentos);
#   Porkchop Geyser (05/09/1989): esguichou sem parar por anos, cada vez mais alto e mais quente, e explodiu.
# O "Inverno Sem Fim", a Vila Vapor e os personagens são ficção.
META = dict(
    format='long',
    title='E se a humanidade tivesse que recomeçar em cima de um supervulcão?',
    description="""E se o mundo inteiro congelasse… e o único lugar quente do planeta fosse em cima de um supervulcão? 🌋♨️

A Patrícia é microbiologista e estuda os bichinhos que vivem na água fervendo. O Seu Severino foi foguista de caldeira numa usina de açúcar por quarenta anos. A doutora Mônica cuida da saúde da vila. E o Gael, de dez anos, é amigo de um corvo que rouba tudo que brilha. Juntos, eles vão aprender a viver em Yellowstone… até o dia em que a fonte onde a vila cozinhava começa a esguichar sem parar.

⏱️ CAPÍTULOS
{CHAPTERS}

📚 Fontes: Serviço Nacional de Parques dos EUA (NPS, Yellowstone) — mais de 10 mil fontes termais e mais de 500 gêiseres, caldeira de cerca de 48 x 72 km, Old Faithful a cada 60 a 110 minutos, cores do Grand Prismatic feitas por micróbios, Fishing Cone (peixe cozido no anzol no século 19), 23 bisões em 1902 e quase 5.300 em 2025, regra de ficar nas passarelas; USGS (Observatório Vulcânico de Yellowstone) — última supererupção há cerca de 631 mil anos, Yellowstone não está "atrasado" para entrar em erupção, cerca de 20 mortes ligadas às áreas termais, explosão hidrotermal de Biscuit Basin (23/07/2024), explosão do gêiser Porkchop (1989); NSF — Thermus aquaticus e a enzima do PCR. O "Inverno Sem Fim", a Vila Vapor e os personagens são ficção.

⚠️ Na vida real: em áreas termais, nunca saia das passarelas e trilhas marcadas. O chão pode ser uma casca fina em cima de água fervendo.

💬 E você? Moraria em cima de um supervulcão pra nunca mais sentir frio? Comenta aí!
🔔 Me conta nos comentários onde a humanidade deveria recomeçar no próximo episódio.

#ese #yellowstone #supervulcao #geiser #vulcao #historiasanimadas #curiosidades #animação""",
    tags=['e se', 'e se a humanidade recomeçasse', 'yellowstone', 'supervulcão', 'gêiser', 'vulcão', 'fontes termais', 'bisão', 'história animada', 'cenário hipotético', 'curiosidades'],
    thumb=dict(beat='b26', frac=0.35, text='O CHÃO EXPLODIU', text2='em cima de um supervulcão'),
    chapters=[('b01', 'A explosão'), ('b04', 'O Inverno Sem Fim'), ('b06', 'O supervulcão'), ('b13', 'A vida no vapor'), ('b16', 'O preço do calor'), ('b20', 'A fonte que esguicha'), ('b23', 'Fora da passarela'), ('b28', 'O final')],
)
BEATS = [
 # ---------- GANCHO ----------
 dict(id="b01", pre=0.6, post=0.4,
  text="Uma explosão de água fervendo. Lama e pedras voando pra todo lado. E um menino de dez anos [[r:deitado num chão que pode desabar a qualquer momento.]]"),
 dict(id="b02", pre=0.2, post=0.3,
  text="Embaixo dele, a poucos centímetros, tem água fervendo. E embaixo da água… [[r:um dos maiores vulcões do planeta.]]"),
 dict(id="b03", pre=0.1, post=0.5,
  text="Pra entender como a humanidade foi parar em cima de um supervulcão, a gente precisa voltar seis anos."),
 # ---------- COMEÇO ----------
 dict(id="b04", pre=0.3, post=0.3,
  text="Nessa história, a Terra atravessou uma nuvem de poeira no espaço. A luz do Sol caiu quase pela metade, e começou o Inverno Sem Fim. [[r:Rios congelados, plantações mortas, o mundo inteiro branco.]]"),
 dict(id="b05", pre=0.2, post=0.3,
  text="Os sobreviventes foram atrás do único tipo de lugar que não depende do Sol pra ser quente: [[y:um lugar onde o calor vem de baixo da terra.]]"),
 dict(id="b06", pre=0.3, post=0.3,
  text="O Parque de Yellowstone, nos Estados Unidos. Ele fica em cima de uma caldeira vulcânica de [[y:uns setenta por cinquenta quilômetros.]] A última supererupção foi há uns seiscentos e trinta mil anos."),
 dict(id="b07", pre=0.2, post=0.3,
  text="E o vulcão continua vivo. O calor lá de baixo esquenta a água da chuva e da neve, e ela volta pra cima fervendo. São [[c:mais de dez mil fontes termais]], e mais de quinhentos gêiseres: [[y:quase metade dos gêiseres do mundo.]]"),
 dict(id="b08", pre=0.2, post=0.3,
  text="A Patrícia era microbiologista. Ela estudava os bichinhos que vivem na água quente. Essas cores das fontes, azul, verde, amarelo e laranja, [[y:são bilhões de micróbios]] que adoram calor."),
 dict(id="b09", pre=0.2, post=0.3,
  text="E um desses micróbios, achado aqui nos anos sessenta, mudou a ciência: dele veio a enzima usada no [[c:exame de PCR]], aquele do cotonete no nariz."),
 dict(id="b10", pre=0.2, post=0.3,
  text="O Seu Severino tinha sido foguista de caldeira numa usina de açúcar em Pernambuco por quarenta anos. Ele olhou aquele vapor todo e riu: [[g:isso aqui é uma caldeira do tamanho do mundo.]]"),
 dict(id="b11", pre=0.2, post=0.3,
  text="A doutora Mônica cuidava da saúde da vila. E o Gael, de dez anos, fez amizade com um corvo que roubava tudo que brilhava. [[y:O nome dele era Carvão.]]"),
 dict(id="b12", pre=0.2, post=0.3,
  text="Eles fundaram a Vila Vapor, do lado de um gêiser que jorrava mais ou menos a cada hora e meia, igual ao famoso Old Faithful, que jorra a cada sessenta a cento e dez minutos. [[y:Era o relógio da vila.]]"),
 # ---------- VANTAGENS ----------
 dict(id="b13", pre=0.3, post=0.3,
  text="E o calor era de graça. Canos levavam água quente pra dentro das casas. O chão perto das fontes não congelava, [[g:e a horta crescia no meio do inverno.]]"),
 dict(id="b14", pre=0.2, post=0.3,
  text="A cozinha era a própria terra. No século dezenove, pescadores de Yellowstone cozinhavam o peixe [[y:ainda no anzol, dentro de uma fonte fervendo.]] A vila fez igual, numa fonte que eles chamaram de Panela."),
 dict(id="b15", pre=0.2, post=0.3,
  text="E tinha os bisões. Em mil novecentos e dois, sobravam só vinte e três bisões selvagens no parque. Hoje são mais de cinco mil. E no inverno, eles ficam perto das áreas quentes, [[c:onde a neve derrete e ainda tem capim.]]"),
 # ---------- O PREÇO ----------
 dict(id="b16", pre=0.3, post=0.3,
  text="Mas tem um porém. O chão perto das fontes parece firme, mas às vezes é [[r:só uma casquinha fina em cima de água fervendo.]] Desde o século dezenove, umas vinte pessoas morreram assim em Yellowstone."),
 dict(id="b17", pre=0.2, post=0.3,
  text="Por isso a vila construiu passarelas de madeira por cima de tudo. E a regra número um ficava escrita na entrada: [[y:nunca saia da passarela.]]"),
 dict(id="b18", pre=0.2, post=0.3,
  text="E tinha um perigo mais raro: as explosões de vapor. Em dois mil e vinte e quatro, uma fonte de Yellowstone explodiu de repente e [[r:jogou pedras e lama a quase duzentos metros de altura.]] Por sorte, ninguém se machucou."),
 dict(id="b19", pre=0.2, post=0.3,
  text="Os cientistas ainda não conseguem prever essas explosões. Mas o Seu Severino sempre dizia: [[c:caldeira avisa. O problema é quem não escuta.]]"),
 # ---------- A FONTE QUE ESGUICHA ----------
 dict(id="b20", pre=0.3, post=0.3,
  text="No quinto inverno, a Panela começou a mudar. A água esquentou. E a fontezinha do lado, que só borbulhava, [[r:começou a esguichar sem parar.]]"),
 dict(id="b21", pre=0.2, post=0.3,
  text="E a cada dia, o esguicho subia mais. O Seu Severino ficou sério. Em mil novecentos e oitenta e nove, um gêiser de Yellowstone chamado {Porkchop|Pórk-tchóp} fez exatamente isso: [[r:esguichou sem parar, cada vez mais alto… e explodiu.]]"),
 dict(id="b22", pre=0.2, post=0.3,
  text="Numa manhã, o chão em volta começou a chiar, igual panela de pressão. O Seu Severino gritou: [[y:todo mundo longe da Panela, agora!]] E a vila correu pela passarela."),
 # ---------- FORA DA PASSARELA ----------
 dict(id="b23", pre=0.3, post=0.3,
  text="Mas faltava um. O Carvão tinha roubado o apito do Gael e pousado perto da fonte. E o Gael, sem pensar, [[r:pulou pra fora da passarela.]]"),
 dict(id="b24", pre=0.2, post=0.3,
  text="No terceiro passo, o chão estalou debaixo do pé dele. Ele congelou. E lembrou do que o Seu Severino dizia sobre gelo fino: [[y:deita, pra espalhar o peso.]]"),
 dict(id="b25", pre=0.2, post=0.3,
  text="O Seu Severino deitou na passarela, esticou um cabo de vassoura e falou bem baixinho: [[g:segura aqui.]] E puxou o Gael pelo chão, devagarinho, até a madeira."),
 dict(id="b26", pre=0.2, post=0.3,
  text="Eles correram. E poucos segundos depois, a Panela explodiu. [[r:Água fervendo, lama e pedra pra todo lado.]] O pedaço de chão onde o Gael estava virou um buraco fumegando."),
 dict(id="b27", pre=0.2, post=0.3,
  text="Quando o vapor baixou, a doutora Mônica contou todo mundo. [[g:Ninguém se machucou.]] E em cima de um pinheiro, lá estava o Carvão… com o apito no bico."),
 # ---------- FINAL ----------
 dict(id="b28", pre=0.3, post=0.3,
  text="A vila mudou a cozinha pra longe das fontes, e a Patrícia passou a medir a água todo dia, como um termômetro da terra. E a placa da entrada ganhou uma segunda linha: [[y:a terra avisa. Escuta ela.]]"),
 dict(id="b29", pre=0.3, post=0.5,
  text="A humanidade não sobreviveu em cima do supervulcão por causa do calor. Sobreviveu porque [[y:aprendeu a ouvir quando a terra estava avisando.]]"),
 dict(id="b30", pre=0.2, post=1.2,
  text="E você? Moraria em cima de um supervulcão pra nunca mais sentir frio? Comenta aqui. Se inscreve, deixa o like, e me conta onde a humanidade deveria recomeçar no próximo episódio. Até lá!"),
]
