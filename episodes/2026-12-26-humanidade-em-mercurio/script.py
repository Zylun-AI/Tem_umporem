# Roteiro: "E se a humanidade tivesse que recomeçar em Mercúrio?"
# Fontes: NASA Science, "Mercury Facts" — dia solar de 176 dias terrestres, ano de 88 dias, até 430 °C de dia e −180 °C à noite,
#   Sol mais de 3x maior e até 7x mais brilhante, possível gelo de água em crateras sempre na sombra nos polos, exosfera no lugar de atmosfera;
#   ESA, "Meet Mercury" — gravidade 38% da Terra; em certos pontos o Sol nasce, volta um pouco e nasce de novo;
#   Smithsonian (2016) — Enterprise Rupes, ~1.000 km de comprimento e mais de 3 km de altura; DLR (dez/2026) — Mercúrio encolheu pelo menos ~6,9 km de raio;
#   DLR (dez/2026) — BepiColombo, lançada em 20/10/2018, entrou na órbita de Mercúrio em 21/11/2026.
#   Velocidade da linha do amanhecer no equador: circunferência ~15.300 km / 176 dias (4.224 h) ≈ 3,6 km/h (conta nossa).
#   Canários nas minas de carvão britânicas até 1986 (fato histórico conhecido).
# A "Grande Sombra", a Vila Girassol, a cidade sobre trilhos e os personagens são ficção (a ideia de uma cidade sobre trilhos em Mercúrio aparece no livro "2312", de Kim Stanley Robinson).
META = dict(
    format='long',
    title='E se a humanidade tivesse que recomeçar em Mercúrio?',
    description="""E se a humanidade tivesse que recomeçar no planeta mais perto do Sol… numa cidade que nunca pode parar? ☀️🚂

A Estela é engenheira de trilhos. O Seu Belmiro foi maquinista de trem de minério no Pará. A doutora Regina cuida da saúde da vila. E o Pietro, de dez anos, cuida do Pingo, um canário que canta o dia inteiro.

⏱️ CAPÍTULOS
{CHAPTERS}

📚 Fontes: NASA Science — fatos de Mercúrio (dia de 176 dias terrestres, 430 °C de dia e −180 °C à noite, Sol mais de três vezes maior, gelo nas crateras dos polos); ESA — "Meet Mercury" (gravidade de 38% e o Sol que nasce duas vezes); Smithsonian — o penhasco Enterprise Rupes, com uns 1.000 km de comprimento e mais de 3 km de altura; DLR — a sonda BepiColombo, que chegou a Mercúrio em novembro de 2026, e o encolhimento do planeta. A conta da velocidade do amanhecer (cerca de 3,6 km/h) é nossa. A "Grande Sombra", a Vila Girassol e os personagens são ficção — a ideia de uma cidade sobre trilhos em Mercúrio vem do livro "2312", de Kim Stanley Robinson.

💬 E você? Teria coragem de morar numa cidade que foge do Sol? Comenta aí!
🔔 Me conta nos comentários onde a humanidade deveria recomeçar no próximo episódio.

#ese #mercurio #espaco #sistemasolar #historiasanimadas #curiosidades #animação""",
    tags=['e se', 'e se a humanidade recomeçasse', 'mercúrio', 'planeta mercúrio', 'espaço', 'sistema solar', 'sol', 'bepicolombo', 'história animada', 'cenário hipotético', 'curiosidades'],
    thumb=dict(beat='b25', frac=0.6, text='O SOL ESTÁ VINDO', text2='a humanidade em Mercúrio'),
    chapters=[('b01', 'A cidade parou'), ('b04', 'A Grande Sombra'), ('b06', 'Mercúrio'), ('b13', 'A Vila Girassol'), ('b18', 'O preço de fugir do Sol'), ('b21', 'A regra número um'), ('b22', 'O dia em que a cidade parou'), ('b30', 'O final')],
)
BEATS = [
 # ---------- GANCHO ----------
 dict(id="b01", pre=0.6, post=0.4,
  text="Mercúrio, o planeta mais perto do Sol. Uma cidade inteira anda em cima de trilhos, sem parar nunca. [[r:Mas hoje, ela parou.]]"),
 dict(id="b02", pre=0.2, post=0.3,
  text="Atrás dela, o horizonte está ficando laranja. O Sol vai nascer. E quando a luz encostar na cidade, o chão vai passar de [[y:quatrocentos graus.]] Eles têm quarenta minutos."),
 dict(id="b03", pre=0.1, post=0.5,
  text="Pra entender como a humanidade foi parar em Mercúrio, a gente precisa voltar seis anos."),
 # ---------- COMEÇO ----------
 dict(id="b04", pre=0.3, post=0.3,
  text="Nessa história, uma nuvem de poeira do espaço parou entre a Terra e o Sol. Foi a Grande Sombra. [[c:A Terra foi esfriando, esfriando…]] e as plantações pararam de crescer."),
 dict(id="b05", pre=0.2, post=0.3,
  text="A humanidade precisava de um lugar com muito sol. E um grupo de trezentos brasileiros foi pro lugar [[y:com mais sol de todo o sistema solar.]]"),
 dict(id="b06", pre=0.3, post=0.3,
  text="Mercúrio é o menor planeta e o mais perto do Sol. Lá, o Sol parece [[y:mais de três vezes maior]] do que aqui, e a luz chega até sete vezes mais forte."),
 dict(id="b07", pre=0.2, post=0.3,
  text="Um ano em Mercúrio dura só oitenta e oito dias. Mas o dia é esquisito: do nascer do Sol até o próximo nascer, [[c:passam cento e setenta e seis dias da Terra.]]"),
 dict(id="b08", pre=0.2, post=0.3,
  text="E como não tem ar pra segurar o calor, a diferença é absurda. De dia, [[r:quatrocentos e trinta graus.]] De noite, [[c:cento e oitenta graus abaixo de zero.]]"),
 dict(id="b09", pre=0.2, post=0.3,
  text="Sem ar, o céu é preto até de dia, cheio de estrelas. E a gravidade é só trinta e oito por cento da nossa. [[g:Quem pesa cem quilos, lá pesa trinta e oito.]]"),
 dict(id="b10", pre=0.2, post=0.3,
  text="A Estela era engenheira de trilhos. [[y:Ela tinha uma ideia maluca:]] se o dia demora tanto pra chegar, a gente não precisa enfrentar o Sol. É só fugir dele."),
 dict(id="b11", pre=0.2, post=0.3,
  text="O Seu Belmiro foi maquinista de trem de minério no Pará a vida inteira, com trens de mais de três quilômetros. [[g:Ele conhecia trilho só pelo barulho.]]"),
 dict(id="b12", pre=0.2, post=0.3,
  text="A doutora Regina cuidava da saúde da vila. E o Pietro, de dez anos, cuidava do Pingo, [[c:um canário que cantava o dia inteiro.]] Nas minas antigas, o canário avisava quando o ar ficava ruim."),
 # ---------- VANTAGENS ----------
 dict(id="b13", pre=0.3, post=0.3,
  text="Assim nasceu a Vila Girassol: uma cidade em cima de trilhos que dão a volta no planeta. Ela anda sempre do lado escuro, [[y:logo na frente do amanhecer.]]"),
 dict(id="b14", pre=0.2, post=0.3,
  text="E aqui vem o detalhe mais incrível. No meio de Mercúrio, a linha do amanhecer anda mais ou menos três vírgula seis quilômetros por hora. [[g:A velocidade de uma pessoa caminhando.]]"),
 dict(id="b15", pre=0.2, post=0.3,
  text="Então a cidade nunca para, mas também nunca corre. E um mastro bem alto fica com os painéis lá em cima, [[y:pegando o sol que já bate no horizonte.]] Energia que nunca acaba."),
 dict(id="b16", pre=0.2, post=0.3,
  text="Água vem dos polos. Lá, no fundo de crateras onde o Sol nunca bate, [[c:pode haver gelo.]] Caminhões vão buscar e trazem pra cidade num vagão-tanque."),
 dict(id="b17", pre=0.2, post=0.3,
  text="E Mercúrio tem um truque estranho. Em alguns lugares, o Sol nasce até a metade, [[c:volta um pouquinho pra trás]], e depois nasce de novo. Dois nasceres do Sol no mesmo dia."),
 # ---------- PREÇO ----------
 dict(id="b18", pre=0.3, post=0.3,
  text="Mas tem um preço. A cidade [[r:nunca pode parar.]] Nem de noite, nem no Natal, nem se alguém ficar doente. Uma volta inteira no planeta a cada cento e setenta e seis dias."),
 dict(id="b19", pre=0.2, post=0.3,
  text="E Mercúrio não é liso. O planeta foi encolhendo e o chão enrugou. Tem penhascos como o Enterprise Rupes, com uns mil quilômetros de comprimento e [[y:mais de três quilômetros de altura.]]"),
 dict(id="b20", pre=0.2, post=0.3,
  text="Às vezes, o Pietro olhava pro céu preto e procurava um pontinho azul. [[c:Era a Terra.]] E o Pingo cantava baixinho, como se também tivesse saudade."),
 dict(id="b21", pre=0.3, post=0.3,
  text="Por isso, a Vila Girassol tinha uma regra número um, pintada em todas as portas: [[y:a cidade nunca para. Se parar, todo mundo ajuda.]]"),
 # ---------- CLÍMAX ----------
 dict(id="b22", pre=0.3, post=0.3,
  text="Até que, num dia comum, o chão tremeu. Pedras despencaram do penhasco, bem na frente da cidade. [[r:E o trilho entortou.]]"),
 dict(id="b23", pre=0.2, post=0.3,
  text="O Seu Belmiro puxou o freio a tempo. A cidade parou, inteira. Mas parada. E lá atrás, [[y:os picos das montanhas já estavam pegando sol.]]"),
 dict(id="b24", pre=0.2, post=0.3,
  text="Dentro do depósito, o Pingo parou de cantar. O Pietro sabia o que aquilo queria dizer. [[r:Tinha um vazamento de ar.]] Ele fechou a porta do depósito e correu pra avisar."),
 dict(id="b25", pre=0.2, post=0.3,
  text="Lá fora, a Estela fez a conta: [[y:trinta e cinco minutos.]] Tirar as pedras, arrancar o trilho torto, colocar um novo. Os trilhos reserva estavam lá no fim da cidade."),
 dict(id="b26", pre=0.2, post=0.3,
  text="E aí a regra número um funcionou. Todo mundo vestiu o traje e saiu. Com a gravidade fraca, [[g:quatro pessoas carregavam um trilho que na Terra precisaria de dez.]]"),
 dict(id="b27", pre=0.2, post=0.3,
  text="O Pietro ficou no rádio, contando o tempo em voz alta pra todo mundo ouvir. [[y:Vinte minutos. Quinze. Dez.]] E a luz laranja vinha subindo pelo chão, lá atrás, devagarinho."),
 dict(id="b28", pre=0.2, post=0.3,
  text="Uma fila de gente passou o trilho de mão em mão, de trás pra frente da cidade. O Seu Belmiro ouviu o trilho novo encaixar e gritou: [[y:pode ir!]]"),
 dict(id="b29", pre=0.2, post=0.3,
  text="A cidade voltou a andar com três minutos de sobra. E a luz do Sol encostou nos trilhos [[c:exatamente onde ela tinha parado.]] Ninguém se machucou."),
 # ---------- FINAL ----------
 dict(id="b30", pre=0.3, post=0.3,
  text="Hoje, já são três cidades andando em fila na frente do amanhecer. E o depósito ganhou um aviso novo: [[g:se o canário parar de cantar, escuta ele.]]"),
 dict(id="b31", pre=0.2, post=0.3,
  text="Aliás, isso não é tão longe assim. Em novembro de dois mil e vinte e seis, a sonda {BepiColombo|Bepi Colombo} [[y:chegou à órbita de Mercúrio]], depois de oito anos de viagem. A gente ainda está só começando a conhecer esse planeta."),
 dict(id="b32", pre=0.2, post=1.6,
  text="E você? Teria coragem de morar numa cidade que foge do Sol? [[y:Comenta aí]], e me conta onde a humanidade deveria recomeçar no próximo episódio."),
]
