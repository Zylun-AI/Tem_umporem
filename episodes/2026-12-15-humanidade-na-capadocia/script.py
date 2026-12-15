# Roteiro: "E se a humanidade tivesse que recomeçar na Capadócia?"
# Fontes: NWS/NOAA (Aberdeen, SD, "Vivian hailstone"): pedra de granizo de 8 pol. (20 cm) de diâmetro e 1,9375 lb (~880 g), 23/07/2010, recorde dos EUA.
# Live Science ("Fairy Chimneys"): erupções há ~14 milhões de anos, cinza vira tufo (rocha leve e porosa), capa de basalto, vento e água esculpem; torres de até 40 m; UNESCO 1985.
# Big Think / Strange Maps ("Derinkuyu"): achada em 1963 por um homem que quebrou a parede do porão; até 18 andares e 280 pés (~85 m); espaço pra 20 mil pessoas;
#   mais de 15 mil dutos de ar, poços, prensa de vinho, animais, igrejas; pedras de rolar que fechavam a cidade por dentro.
# İmamoğlu, Korumaz & İmamoğlu (METU JFA, 2005): pombais de Gesi, região vizinha (Kayseri): esterco de pombo usado como adubo em hortas e vinhas; pombos como mensageiros.
# Guinness World Records (14/07/2026): Montgolfier 1783 — fogo de palha úmida e lã; ovelha, pato e galo voaram em Versalhes em 19/09/1783 por ~8 min.
# O "Grande Granizo", a Vila Pombal e os personagens são ficção.
META = dict(
    format='long',
    title='E se a humanidade tivesse que recomeçar na Capadócia?',
    description="""E se o único lugar seguro do planeta fosse uma cidade escondida debaixo da pedra, com uma porta que só fecha por dentro? 🎈🪨

A Olívia é arqueóloga e piloto de balão. O Seu Firmino é pedreiro e cuida da porta. A doutora Samira é a médica da vila. E o Cadu, de dez anos, cuida dos pombos. Juntos, eles vão aprender a viver na Capadócia… até a manhã em que uma parede de gelo aparece no horizonte, e o balão ainda está no céu.

⏱️ CAPÍTULOS
{CHAPTERS}

📚 Fontes: NWS/NOAA (a pedra de granizo de Vivian, Dakota do Sul, 2010 — 20 cm de diâmetro e cerca de 880 g); Live Science ("Fairy Chimneys") — erupções há cerca de 14 milhões de anos, tufo vulcânico, torres de até 40 m; Big Think ("Derinkuyu") — cidade achada em 1963, até 18 andares, mais de 80 m de profundidade, espaço para 20 mil pessoas, milhares de dutos de ar e pedras de rolar que fechavam por dentro; İmamoğlu, Korumaz e İmamoğlu (METU JFA, 2005) — pombais de pedra e adubo de pombo na região vizinha; Guinness World Records — os balões dos irmãos Montgolfier em 1783. O "Grande Granizo", a Vila Pombal e os personagens são ficção. História ilustrativa baseada nesses fatos.

⚠️ Na vida real: em tempestade de granizo, vá para dentro de uma construção, longe de janelas e telhados de vidro, e proteja a cabeça.

💬 E você? Moraria dentro da pedra? Comenta aí!
🔔 Me conta nos comentários onde a humanidade deveria recomeçar no próximo episódio.

#ese #capadocia #turquia #balão #derinkuyu #historiasanimadas #curiosidades #animação""",
    tags=['e se', 'e se a humanidade recomeçasse', 'capadócia', 'turquia', 'derinkuyu', 'cidade subterrânea', 'balão', 'chaminés de fada', 'granizo', 'história animada', 'cenário hipotético', 'curiosidades'],
    thumb=dict(beat='b28', frac=0.88, text='FALTA GENTE!', text2='a porta está fechando'),
    chapters=[('b01', 'A porta de pedra'), ('b04', 'O Grande Granizo'), ('b07', 'O vale das chaminés'), ('b10', 'A cidade escondida'), ('b15', 'A vida dentro da pedra'), ('b19', 'O preço da Capadócia'), ('b22', 'O balão de vigia'), ('b27', 'A fumaça'), ('b32', 'O final')],
)
BEATS = [
 # ---------- GANCHO ----------
 dict(id="b01", pre=0.6, post=0.4, text="Um balão no céu. Atrás dele, uma parede de gelo caindo das nuvens. E lá embaixo, uma porta de pedra… [[r:que já está se fechando.]]"),
 dict(id="b02", pre=0.2, post=0.3, text="Dentro desse balão tem um menino de dez anos que nem devia estar ali. E na frente da porta, um homem segura a pedra e grita: [[y:falta gente!]]"),
 dict(id="b03", pre=0.1, post=0.5, text="Pra entender como a humanidade foi parar aqui, dentro da pedra, a gente precisa voltar seis anos."),
 # ---------- COMEÇO ----------
 dict(id="b04", pre=0.3, post=0.3, text="Nessa história, tudo começou com o Grande Granizo: tempestades com pedras de gelo [[r:do tamanho de um melão.]] Telhados, vidros, carros, plantações… nada aguentava."),
 dict(id="b05", pre=0.2, post=0.3, text="E granizo gigante existe de verdade. Em 2010, nos Estados Unidos, caiu uma pedra de gelo com [[y:vinte centímetros de diâmetro]] e quase novecentos gramas. Foi recorde do país."),
 dict(id="b06", pre=0.2, post=0.3, text="Só que agora era toda semana, no mundo inteiro. Os sobreviventes precisavam de uma casa [[y:com teto de pedra.]] Muita pedra. E acharam no meio da Turquia."),
 dict(id="b07", pre=0.3, post=0.3, text="A Capadócia. Um vale cheio de torres de pedra com chapéu, chamadas de [[y:chaminés de fada.]] As maiores chegam a quarenta metros de altura."),
 dict(id="b08", pre=0.2, post=0.3, text="A Olívia era arqueóloga e explicou: há milhões de anos, vulcões cobriram tudo de cinza. A cinza virou uma rocha leve e macia, o tufo. [[c:E o vento e a água esculpiram o resto.]]"),
 dict(id="b09", pre=0.2, post=0.3, text="E rocha macia dá pra cavar. Povos antigos fizeram ali casas, igrejas… e [[y:cidades inteiras debaixo da terra.]]"),
 dict(id="b10", pre=0.2, post=0.3, text="A mais famosa é {Derinkuyu|Derincuiú}. Em 1963, um homem quebrou uma parede do porão de casa… e achou um túnel. Embaixo dele, uma cidade de até [[y:dezoito andares.]]"),
 dict(id="b11", pre=0.2, post=0.3, text="Mais de oitenta metros de profundidade. Espaço pra cerca de [[y:vinte mil pessoas,]] com poços, igrejas, lugar pros animais e milhares de dutos de ar."),
 dict(id="b12", pre=0.2, post=0.3, text="E as portas? Rodas de pedra enormes, que rolavam na frente do túnel e [[r:fechavam a cidade por dentro.]]"),
 dict(id="b13", pre=0.2, post=0.3, text="Quem cuidava da porta era o Seu Firmino, pedreiro mineiro. A doutora Samira montou o posto de saúde num salão escavado. E o Cadu, de dez anos, cuidava [[y:dos pombos.]]"),
 dict(id="b14", pre=0.2, post=0.3, text="Assim nasceu a Vila Pombal. Em cima, casas dentro das chaminés. Embaixo, a cidade escondida. Tocou o sino? [[y:Todo mundo desce.]]"),
 # ---------- VANTAGENS ----------
 dict(id="b15", pre=0.3, post=0.3, text="E morar na pedra tinha vantagens. A rocha grossa segura a temperatura: [[g:fresquinho no verão, abrigado no inverno.]] E quem queria mais um quarto… era só cavar."),
 dict(id="b16", pre=0.2, post=0.3, text="Os pombos também ajudavam. Naquela região, as pessoas faziam pombais na rocha há séculos, porque cocô de pombo [[g:é um adubo poderoso.]] A horta do vale explodiu de verde."),
 dict(id="b17", pre=0.2, post=0.3, text="E tinha os balões. Os primeiros, em 1783, voavam com [[y:fogo de palha e lã.]] E sabe quem foram os passageiros de um deles? Uma ovelha, um pato e um galo."),
 dict(id="b18", pre=0.2, post=0.3, text="A vila fez igual. Todo dia, ao nascer do sol, a Olívia subia num balão de palha pra [[y:vigiar o céu.]] Se o granizo viesse, ela via primeiro."),
 # ---------- O PREÇO ----------
 dict(id="b19", pre=0.3, post=0.3, text="Mas tem um porém. Balão não tem volante. [[r:Ele vai pra onde o vento manda.]] O piloto só escolhe a altura. E em cada altura, o vento pode soprar pra um lado diferente."),
 dict(id="b20", pre=0.2, post=0.3, text="E a cidade escondida também cobrava seu preço. Lá embaixo não tem sol, não tem horta, e o ar depende dos dutos. [[r:Ninguém queria ficar muito tempo.]]"),
 dict(id="b21", pre=0.2, post=0.3, text="Por isso o Seu Firmino repetia uma regra: [[y:a porta só fecha quando a última pessoa entrar.]] Todo mundo achava bonito. Ninguém imaginava quanto isso ia custar."),
 # ---------- O BALÃO DE VIGIA ----------
 dict(id="b22", pre=0.3, post=0.3, text="Numa manhã de primavera, a Olívia subiu pra vigiar. A vila já tinha [[y:trezentas pessoas.]] E só lá em cima ela ouviu um espirro… dentro do cesto."),
 dict(id="b23", pre=0.2, post=0.3, text="Era o Cadu, com o pombo Biscoito do lado. Ele só queria ver o sol nascer. Aí os dois olharam pra trás… [[r:e o horizonte tinha sumido.]]"),
 dict(id="b24", pre=0.2, post=0.3, text="Uma parede escura, branca por baixo, vinha na direção do vale. E lá embaixo, a vila dormia. [[r:Ninguém tinha visto.]]"),
 dict(id="b25", pre=0.2, post=0.3, text="Gritar não adiantava. Aí o Cadu olhou pro Biscoito. Pombo-correio sempre volta pra casa. A Olívia rasgou um pedaço de pano e escreveu: [[y:granizo. Desçam.]]"),
 dict(id="b26", pre=0.2, post=0.3, text="O Biscoito chegou no pombal em minutos. A doutora Samira leu o bilhete e [[y:tocou o sino.]] Quase trezentas pessoas correram pra dentro da pedra."),
 dict(id="b27", pre=0.2, post=0.3, text="Só faltavam dois. E o vento empurrava o balão [[r:pra longe da vila.]] Aí o Seu Firmino acendeu uma fogueira na porta. E a Olívia viu: lá embaixo, a fumaça ia pro lado contrário."),
 dict(id="b28", pre=0.2, post=0.3, text="Vento baixo, direção contrária. Ela parou de alimentar o fogo, o balão desceu… e começou a [[g:voltar pra casa.]] Com o gelo caindo logo atrás."),
 dict(id="b29", pre=0.2, post=0.3, text="O cesto bateu no chão a cinquenta metros da porta. A roda de pedra já estava quase fechada. Lá dentro, gritavam: [[r:fecha, Firmino!]] E ele: ainda não. Falta gente."),
 dict(id="b30", pre=0.2, post=0.3, text="Ele encostou o ombro na pedra… e segurou. O Cadu passou. A Olívia passou. E a porta se fechou [[y:um segundo antes do gelo.]]"),
 dict(id="b31", pre=0.2, post=0.3, text="Foram quatro horas de barulho. Quando a porta abriu, o vale estava branco, e o balão, em pedaços. Mas na contagem da doutora Samira… [[g:trezentos de trezentos.]]"),
 # ---------- FINAL ----------
 dict(id="b32", pre=0.3, post=0.3, text="Os anos passam. Hoje tem um pombo em cada balão, e quem treina todos eles [[y:é o Cadu.]] E na pedra da porta, alguém escreveu uma pergunta: falta gente?"),
 dict(id="b33", pre=0.3, post=0.5, text="A humanidade não sobreviveu na Capadócia por causa da pedra mais grossa. Sobreviveu porque, na hora de fechar a porta, [[y:alguém perguntou quem faltava.]]"),
 dict(id="b34", pre=0.2, post=1.2, text="E você? Moraria dentro da pedra? Comenta aqui. Se inscreve, deixa o like, e me conta onde a humanidade deveria recomeçar no próximo episódio. Até lá!"),
]
