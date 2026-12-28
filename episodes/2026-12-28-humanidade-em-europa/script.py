# Roteiro: "E se a humanidade tivesse que recomeçar numa lua de gelo?" (Europa, lua de Júpiter)
# Fontes: NASA Science, "Europa Facts" — ~90% do tamanho da nossa Lua (3.100 km), casca de gelo de provavelmente 15 a 25 km,
#   oceano de 60 a 150 km de profundidade com talvez o dobro da água dos oceanos da Terra, volta em Júpiter a cada 3,5 dias,
#   ~671 mil km de Júpiter, marés de Júpiter racham a superfície, superfície de 40 a 90 milhões de anos, possíveis plumas de água (Hubble 2013).
#   NASA/JPL (2018, Nordheim) — a radiação de Júpiter entra de 10 a 20 cm no gelo nas zonas mais fortes e menos de 1 cm nas latitudes médias.
#   NASA, "Europa Clipper mission timeline" — lançada em 14/10/2024, chega a Júpiter em abril de 2030, cerca de 50 passagens por Europa.
#   IceCube (Polo Sul) — buracos de 2,5 km no gelo feitos com água quente (fato conhecido do observatório).
#   Conhecimento geral: Galileu descobriu Europa em 1610; superfície em torno de −160 °C; gravidade ~13% da Terra; luz do Sol ~25x mais fraca em Júpiter.
#   Tamanho de Júpiter no céu (~12°, umas 24 Luas cheias lado a lado) = conta nossa (raio 71.492 km a 671 mil km).
# A "Grande Sede", a Vila Cristal, o poço de 20 km, o elevador e os personagens são ficção.
META = dict(
    format='long',
    title='E se a humanidade tivesse que recomeçar numa lua de gelo?',
    description="""E se a chuva parasse no mundo inteiro… e o único lugar com água sobrando fosse uma lua de gelo perto de Júpiter? 🧊🪐

A Priscila é engenheira de perfuração. O Seu Adelino foi encanador de plataforma de petróleo em Macaé. A doutora Valéria cuida da saúde da vila. E o Raul, de dez anos, cuida do Guaraná, um axolote que veio da Terra num aquário.

⏱️ CAPÍTULOS
{CHAPTERS}

📚 Fontes: NASA Science — fatos de Europa (90% do tamanho da nossa Lua, casca de gelo de 15 a 25 km, oceano com talvez o dobro da água da Terra, volta em Júpiter a cada 3,5 dias, superfície de 40 a 90 milhões de anos); NASA/JPL (2018) — mapas de radiação de Europa (a radiação entra de 10 a 20 cm no gelo); NASA — linha do tempo da Europa Clipper (lançada em outubro de 2024, chega a Júpiter em 2030); IceCube — buracos de 2,5 km no gelo da Antártida feitos com água quente. O tamanho de Júpiter no céu é conta nossa. A "Grande Sede", a Vila Cristal, o poço de 20 km e os personagens são ficção.

💬 E você? Teria coragem de descer 20 km dentro do gelo? Comenta aí!
🔔 Me conta nos comentários onde a humanidade deveria recomeçar no próximo episódio.

#ese #europa #jupiter #espaco #sistemasolar #historiasanimadas #curiosidades #animação""",
    tags=['e se', 'e se a humanidade recomeçasse', 'europa', 'lua de júpiter', 'júpiter', 'espaço', 'sistema solar', 'europa clipper', 'oceano', 'história animada', 'cenário hipotético', 'curiosidades'],
    thumb=dict(beat='b02', frac=0.2, text='PRESOS NO GELO', text2='a humanidade numa lua de Júpiter'),
    chapters=[('b01', 'Presos a 12 km'), ('b04', 'A Grande Sede'), ('b06', 'Europa'), ('b12', 'A Vila Cristal'), ('b17', 'O preço do gelo'), ('b20', 'A regra da maré'), ('b21', 'O aniversário do Raul'), ('b29', 'O final')],
)
BEATS = [
 # ---------- GANCHO ----------
 dict(id="b01", pre=0.6, post=0.4,
  text="Uma lua de gelo, com Júpiter enorme no céu. Debaixo do chão, um elevador desce por um tubo de vinte quilômetros. [[r:Mas hoje, ele travou.]]"),
 dict(id="b02", pre=0.2, post=0.3,
  text="Lá dentro, a doze quilômetros de profundidade, estão um menino e a médica da vila. E o gelo em volta do tubo [[y:está fechando, devagarinho.]]"),
 dict(id="b03", pre=0.1, post=0.5,
  text="Pra entender como a humanidade foi parar numa lua de Júpiter, a gente precisa voltar sete anos."),
 # ---------- COMEÇO ----------
 dict(id="b04", pre=0.3, post=0.3,
  text="Nessa história, a chuva parou. No mundo inteiro. Foi a Grande Sede. [[c:Os rios secaram, os açudes viraram chão rachado]], e a água ficou mais cara que ouro."),
 dict(id="b05", pre=0.2, post=0.3,
  text="Então um grupo de duzentos brasileiros foi atrás do lugar com mais água do sistema solar. E esse lugar [[y:não fica na Terra.]]"),
 dict(id="b06", pre=0.3, post=0.3,
  text="Europa é uma lua de Júpiter, descoberta por Galileu em mil seiscentos e dez. Ela tem uns noventa por cento do tamanho da nossa Lua, e é toda coberta de gelo."),
 dict(id="b07", pre=0.2, post=0.3,
  text="Mas debaixo desse gelo tem um oceano. De sessenta a cento e cinquenta quilômetros de fundura. Os cientistas acham que ele tem [[y:o dobro da água de todos os oceanos da Terra.]]"),
 dict(id="b08", pre=0.2, post=0.3,
  text="Só que esse oceano fica escondido debaixo de uma casca de gelo de quinze a vinte e cinco quilômetros. E lá em cima faz uns [[c:cento e sessenta graus abaixo de zero.]]"),
 dict(id="b09", pre=0.2, post=0.3,
  text="E o céu é inesquecível. Júpiter fica sempre parado no mesmo lugar, [[y:do tamanho de umas vinte e quatro Luas cheias lado a lado.]] O Sol, lá longe, é só uma estrela forte."),
 dict(id="b10", pre=0.2, post=0.3,
  text="A Priscila era engenheira de perfuração, e tinha um plano: [[y:cavar um poço até o oceano.]] O Seu Adelino trabalhou trinta anos como encanador de plataforma de petróleo em Macaé."),
 dict(id="b11", pre=0.2, post=0.3,
  text="A doutora Valéria cuidava da saúde de todo mundo. E o Raul, de dez anos, cuidava do Guaraná, [[c:um axolote que veio da Terra dentro de um aquário.]]"),
 # ---------- VANTAGENS ----------
 dict(id="b12", pre=0.3, post=0.3,
  text="Assim nasceu a Vila Cristal. Não em cima do gelo, mas dentro dele: [[y:túneis cavados três metros abaixo da superfície.]] Cada família tinha a sua casa no gelo, com luz amarela e cheiro de café."),
 dict(id="b13", pre=0.2, post=0.3,
  text="E isso tem um motivo. Júpiter solta uma radiação fortíssima, que lá fora seria mortal. Mas a NASA calculou que ela só entra [[g:de dez a vinte centímetros no gelo.]] Três metros de gelo viram um escudo."),
 dict(id="b14", pre=0.2, post=0.3,
  text="A água não acaba nunca: é só derreter a parede. E como a luz do Sol chega umas vinte e cinco vezes mais fraca, [[g:as hortas crescem com lâmpadas, dentro do gelo.]] E até o ar vem do gelo: é só separar a água."),
 dict(id="b15", pre=0.2, post=0.3,
  text="Com a gravidade de só treze por cento da Terra, [[y:as crianças pulam três metros de altura.]] E o Raul juntava gelo pra fazer bonecos que nunca derretiam."),
 dict(id="b16", pre=0.2, post=0.3,
  text="Depois de três anos, a Priscila terminou o poço: um tubo de vinte quilômetros, com um elevador. E lá embaixo, uma estação [[c:dentro do oceano de Europa.]] O Raul contava os dias pra poder descer."),
 # ---------- PREÇO ----------
 dict(id="b17", pre=0.3, post=0.3,
  text="Mas tem um preço. Europa dá uma volta em Júpiter a cada três dias e meio. E nessa volta, Júpiter puxa e aperta a lua, [[r:como quem espreme uma bolinha.]]"),
 dict(id="b18", pre=0.2, post=0.3,
  text="São as marés de Júpiter. Elas racham o gelo, e é por isso que Europa é cheia de riscos marrons. [[y:A superfície inteira tem só uns quarenta a noventa milhões de anos.]]"),
 dict(id="b19", pre=0.2, post=0.3,
  text="Às vezes, o Raul subia até a janela de vidro e procurava um pontinho azul perto do Sol. [[c:Era a Terra.]] O Guaraná ficava parado no aquário, como se também estivesse olhando."),
 dict(id="b20", pre=0.3, post=0.3,
  text="Por isso, a Vila Cristal tinha uma regra, pintada na porta do poço: [[y:na maré grande, ninguém desce.]]"),
 # ---------- CLÍMAX ----------
 dict(id="b21", pre=0.3, post=0.3,
  text="No aniversário de dez anos, o Raul ganhou o presente que mais queria: [[g:descer e ver o oceano.]] A maré estava calma. A doutora Valéria foi junto, e o Guaraná também."),
 dict(id="b22", pre=0.2, post=0.3,
  text="Mas no quilômetro doze, o tubo inteiro tremeu. [[r:A maré chegou mais cedo.]] O gelo se mexeu, apertou o tubo, e o elevador parou."),
 dict(id="b23", pre=0.2, post=0.3,
  text="Lá em cima, a Priscila tentou puxar o cabo. Não subia. E o gelo [[r:estava fechando o tubo, centímetro por centímetro.]]"),
 dict(id="b24", pre=0.2, post=0.3,
  text="Aí o Seu Adelino lembrou de uma coisa. Na Antártida, os cientistas do IceCube furaram buracos de dois quilômetros e meio no gelo [[y:usando só água quente.]] Água quente derrete gelo muito mais rápido que qualquer broca."),
 dict(id="b25", pre=0.2, post=0.3,
  text="A vila inteira juntou as mangueiras das hortas. O calor do reator esquentou a água, e o Seu Adelino foi descendo a mangueira pelo tubo, [[c:metro por metro.]]"),
 dict(id="b26", pre=0.2, post=0.3,
  text="Lá embaixo, a doutora Valéria segurava o Raul e contava da primeira vez que viu o mar, pra ele não ter medo. Até que o vidro do elevador [[y:ficou embaçado de vapor.]] A mangueira tinha chegado."),
 dict(id="b27", pre=0.2, post=0.3,
  text="O gelo em volta derreteu. A Priscila puxou o cabo de novo… [[g:e o elevador subiu.]]"),
 dict(id="b28", pre=0.2, post=0.3,
  text="Doze quilômetros depois, a porta abriu. O Raul saiu abraçado no aquário, e todo mundo aplaudiu. [[g:Ninguém se machucou.]] E o Guaraná continuava nadando, tranquilo, como se nada tivesse acontecido."),
 # ---------- FINAL ----------
 dict(id="b29", pre=0.3, post=0.3,
  text="Na maré calma seguinte, a vila inteira desceu junto, e o Raul viu o oceano pela primeira vez. E a porta do poço ganhou uma frase nova: [[g:o gelo avisa. Escuta ele.]]"),
 dict(id="b30", pre=0.2, post=0.3,
  text="Aliás, isso não é tão longe assim. A sonda {Europa Clipper|Europa Clíper} foi lançada em outubro de dois mil e vinte e quatro, e [[y:chega a Júpiter em dois mil e trinta]], pra passar perto de Europa umas cinquenta vezes."),
 dict(id="b31", pre=0.2, post=1.6,
  text="E você? Teria coragem de descer vinte quilômetros dentro do gelo? [[y:Comenta aí]], e me conta onde a humanidade deveria recomeçar no próximo episódio."),
]
