# Roteiro: "E se a humanidade tivesse que recomeçar no topo do Monte Roraima?"
# Fontes: Wikipedia ("Mount Roraima"): ponto mais alto 2.810 m; tríplice fronteira Brasil–Venezuela–Guiana no platô (marco a 2.734 m);
#   paredões de 400 a 1.000 m; arenito de 1,7 a 2 bilhões de anos; "Roroi" = azul-esverdeado e "ma" = grande, na língua pemon;
#   chuva acima de 1.500 mm/ano (até 3.000 mm na estação chuvosa, abril a novembro); umidade 75–85%, muita nebulosidade;
#   primeira subida registrada em 1884 (Everard im Thurn e Harry Perkins, com guias indígenas); plantas endêmicas como Heliamphora (planta carnívora);
#   subida hoje leva de 3 a 5 dias. Wikipedia ("Monte Roraima National Park"): parque criado em 28/06/1989, ~116,7 mil ha, ICMBio, dentro da Terra Indígena Raposa Serra do Sol.
# McDiarmid & Gorzula (Copeia, 1989): os sapinhos Oreophrynella do topo dos tepuis (2 cm) não pulam nem nadam direito; quando ameaçados,
#   viram uma bolinha e "rolam morro abaixo como uma pedrinha".
# Arthur Conan Doyle, "O Mundo Perdido" (1912): romance sobre um platô isolado na América do Sul, associado aos tepuis como o Roraima.
# O "Grande Enxame", a Vila Neblina e os personagens são ficção.
META = dict(
    format='long',
    title='E se a humanidade tivesse que recomeçar no topo do Monte Roraima?',
    description="""E se a única terra segura do planeta ficasse no topo de uma montanha cercada de paredões, acima das nuvens? ⛰️☁️

A Rebeca é geóloga e estuda os tepuis. O Seu Valdo foi guia de trilha a vida inteira. A doutora Aline é a médica da vila. E o Ravi, de dez anos, adota um sapinho que não sabe pular. Juntos, eles vão aprender a viver no Monte Roraima… até a noite em que a neblina engole o platô e o Ravi some no labirinto de pedra.

⏱️ CAPÍTULOS
{CHAPTERS}

📚 Fontes: Wikipedia ("Mount Roraima") — 2.810 m, tríplice fronteira Brasil, Venezuela e Guiana, paredões de 400 a 1.000 m, rochas de 1,7 a 2 bilhões de anos, nome pemon ("grande azul-esverdeado"), chuva acima de 1.500 mm por ano, primeira subida registrada em 1884, plantas carnívoras endêmicas; Wikipedia ("Monte Roraima National Park") — parque de 1989, dentro da Terra Indígena Raposa Serra do Sol; McDiarmid & Gorzula (Copeia, 1989) — os sapinhos dos tepuis que não pulam e rolam como pedrinhas; Arthur Conan Doyle, "O Mundo Perdido" (1912). O "Grande Enxame", a Vila Neblina e os personagens são ficção. História ilustrativa baseada nesses fatos.

⚠️ Na vida real: em trilha com neblina, não saia da trilha marcada; se se perder, fique parado e faça barulho. Em tempestade de raios, saia de lugares altos e abertos e de perto da água.

💬 E você? Moraria acima das nuvens? Comenta aí!
🔔 Me conta nos comentários onde a humanidade deveria recomeçar no próximo episódio.

#ese #monteroraima #roraima #tepui #mundoperdido #historiasanimadas #curiosidades #animação""",
    tags=['e se', 'e se a humanidade recomeçasse', 'monte roraima', 'roraima', 'tepui', 'mundo perdido', 'neblina', 'planta carnívora', 'história animada', 'cenário hipotético', 'curiosidades'],
    thumb=dict(beat='b20', frac=0.55, text='PERDIDO NA NEBLINA', text2='a 2.800 metros'),
    chapters=[('b01', 'A noite da neblina'), ('b04', 'O Grande Enxame'), ('b06', 'O mundo perdido'), ('b13', 'A vida acima das nuvens'), ('b16', 'O preço do Roraima'), ('b19', 'O labirinto'), ('b24', 'O apito'), ('b28', 'O final')],
)
BEATS = [
 # ---------- GANCHO ----------
 dict(id="b01", pre=0.6, post=0.4,
  text="Dois mil e oitocentos metros de altura. Raios caindo em volta… e uma neblina tão grossa que [[r:não dá pra ver a própria mão.]]"),
 dict(id="b02", pre=0.2, post=0.3,
  text="Em algum lugar desse labirinto de pedra, um menino de dez anos está perdido. E a poucos passos dele, [[r:o chão acaba num paredão de quatrocentos metros.]]"),
 dict(id="b03", pre=0.1, post=0.5,
  text="Pra entender como a humanidade foi parar aqui, em cima das nuvens, a gente precisa voltar cinco anos."),
 # ---------- COMEÇO ----------
 dict(id="b04", pre=0.3, post=0.3,
  text="Nessa história, tudo começou com o Grande Enxame: nuvens de insetos que devoravam qualquer plantação em minutos. Fazendas, florestas, cidades… [[r:nada nas terras baixas ficava de pé.]]"),
 dict(id="b05", pre=0.2, post=0.3,
  text="Mas os enxames tinham um ponto fraco: não aguentavam frio, vento e altura. Então os sobreviventes começaram a procurar um lugar [[y:alto, frio e isolado.]] E acharam no extremo norte do Brasil."),
 dict(id="b06", pre=0.3, post=0.3,
  text="O Monte Roraima. Uma montanha com o topo achatado, como uma mesa gigante. No ponto mais alto, são [[y:2.810 metros.]] E lá em cima se encontram três países: Brasil, Venezuela e Guiana."),
 dict(id="b07", pre=0.2, post=0.3,
  text="Esse tipo de montanha se chama tepui. Em volta, paredões de [[y:quatrocentos a mil metros]] de altura. Na língua do povo pemon, Roroi-ma quer dizer algo como grande azul-esverdeado."),
 dict(id="b08", pre=0.2, post=0.3,
  text="A Rebeca era geóloga e estudava os tepuis. E ela sabia que aquelas pedras pretas são [[g:das mais antigas da Terra:]] arenito formado há quase dois bilhões de anos."),
 dict(id="b09", pre=0.2, post=0.3,
  text="Em 1912, um escritor inglês, Arthur {Conan Doyle|Cônan Dóil}, escreveu sobre um platô isolado na América do Sul onde o tempo tinha parado. O nome do livro? [[y:O Mundo Perdido.]]"),
 dict(id="b10", pre=0.2, post=0.3,
  text="Quem levou todo mundo lá pra cima foi o Seu Valdo, guia de trilha a vida inteira. A subida pela rampa leva [[c:de três a cinco dias.]] E ele sempre dizia: a montanha é quem manda."),
 dict(id="b11", pre=0.2, post=0.3,
  text="A doutora Aline montou o posto de saúde numa gruta seca. E o Ravi, de dez anos, achou um bichinho que virou seu melhor amigo: [[y:um sapinho preto, do tamanho de uma moeda.]] Ele chamou de Pedrinha."),
 dict(id="b12", pre=0.2, post=0.3,
  text="Eles fundaram a Vila Neblina, numa parte plana do topo. Casinhas de pedra empilhada, teto de lona, e no meio, uma fogueira que [[y:nunca podia apagar.]]"),
 # ---------- VANTAGENS ----------
 dict(id="b13", pre=0.3, post=0.3,
  text="E o topo tinha uma vantagem enorme: [[g:água nunca faltava.]] Chove mais de 1.500 milímetros por ano, e na estação chuvosa, bem mais. A chuva enche piscinas naturais de água limpinha no meio das pedras."),
 dict(id="b14", pre=0.2, post=0.3,
  text="E lá em cima vivem plantas que não existem em nenhum outro lugar. Como uma planta carnívora em forma de jarro, que [[c:come insetos pra sobreviver.]] O Ravi chamava ela de guarda-costas contra o enxame."),
 dict(id="b15", pre=0.2, post=0.3,
  text="E o Pedrinha? Ele é de um grupo de sapinhos dos tepuis que [[y:não sabem pular nem nadar direito.]] Quando sentem perigo, viram uma bolinha e rolam pedra abaixo, como uma pedrinha mesmo."),
 # ---------- O PREÇO ----------
 dict(id="b16", pre=0.3, post=0.3,
  text="Mas tem um porém. O topo do Roraima é quase só pedra. [[r:Não tem terra pra plantar.]] Cada saco de terra da horta foi carregado nas costas, lá de baixo, pela rampa."),
 dict(id="b17", pre=0.2, post=0.3,
  text="E nada seca. A umidade fica quase sempre acima de 75%. A roupa não seca, a lenha não pega, e as nuvens passam [[c:no meio da vila.]] Quem veio do calor nunca tinha sentido um frio tão molhado."),
 dict(id="b18", pre=0.2, post=0.3,
  text="E quando a neblina desce, o platô vira um labirinto. Por isso o Seu Valdo criou três regras. Nunca sair sem apito. Seguir os montinhos de pedra. E a mais importante: [[y:se se perder, fica parado e apita.]]"),
 # ---------- O LABIRINTO ----------
 dict(id="b19", pre=0.3, post=0.3,
  text="A vila deu certo. Em cinco anos, eram [[y:cento e vinte pessoas]] morando acima das nuvens. Até a tarde em que o céu ficou roxo, e a primeira tempestade da estação chuvosa chegou."),
 dict(id="b20", pre=0.2, post=0.3,
  text="O Pedrinha tinha escapado do potinho. E o Ravi foi atrás dele, entre as pedras. Um passo, mais um… e quando olhou pra trás, [[r:a vila tinha sumido na neblina.]]"),
 dict(id="b21", pre=0.2, post=0.3,
  text="Na vila, a doutora Aline deu falta dele. E aí começaram os raios. Num lugar plano e alto, [[r:quem fica de pé vira o ponto mais alto.]]"),
 dict(id="b22", pre=0.2, post=0.3,
  text="A Rebeca e o Seu Valdo saíram com uma corda amarrada na cintura, um no outro. Mas com aquela neblina, [[c:não dava pra ver três metros.]]"),
 dict(id="b23", pre=0.2, post=0.3,
  text="Aí o Seu Valdo parou. Fechou os olhos. E disse: [[y:nessa montanha, a gente não procura com o olho. Procura com o ouvido.]]"),
 # ---------- O APITO ----------
 dict(id="b24", pre=0.3, post=0.3,
  text="E o Ravi? Ele lembrou da regra. Sentou agachado, abraçou os joelhos… e [[y:apitou. Três vezes. E de novo.]]"),
 dict(id="b25", pre=0.2, post=0.3,
  text="Os dois foram seguindo o som, de pedra em pedra. Até que acharam o Ravi encolhido do lado de um montinho de pedra. Mais dez passos pra frente, [[r:e era o paredão.]]"),
 dict(id="b26", pre=0.2, post=0.3,
  text="Um raio caiu ali perto. Os três se agacharam juntos, longe das poças, e esperaram passar. Depois voltaram pela corda, [[g:montinho por montinho, até a fogueira.]]"),
 dict(id="b27", pre=0.2, post=0.3,
  text="No dia seguinte, a neblina abriu e o sol nasceu em cima de um mar de nuvens. E sabe quem estava esperando na porta da casa do Ravi? [[y:O Pedrinha.]]"),
 # ---------- FINAL ----------
 dict(id="b28", pre=0.3, post=0.3,
  text="Os anos passam. A vila espalha montinhos de pedra por todo o platô, e a horta cresce um saco de terra por vez. E quem ensina as três regras pros novos agora [[y:é o Ravi.]]"),
 dict(id="b29", pre=0.3, post=0.5,
  text="A humanidade não sobreviveu no Roraima por estar acima das nuvens. Sobreviveu quando aprendeu que, quando não dá pra enxergar, [[y:é preciso escutar.]]"),
 dict(id="b30", pre=0.2, post=1.2,
  text="E você? Moraria acima das nuvens? Comenta aqui. Se inscreve, deixa o like, e me conta onde a humanidade deveria recomeçar no próximo episódio. Até lá!"),
]
