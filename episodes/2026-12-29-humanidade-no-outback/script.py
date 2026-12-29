# Roteiro: "E se a humanidade tivesse que recomeçar no deserto da Austrália?" (Outback)
# Fontes: Smithsonian Magazine, "Unearthing Coober Pedy, Australia's Hidden City" — cerca de metade da população vive em dugouts (casas cavadas),
#   que ficam a uns 24 °C (75 °F) o ano todo; no verão, até 45 °C (113 °F) na sombra; cidade ligada a cerca de 70% da produção de opala do mundo.
#   Wikipedia, "Royal Flying Doctor Service" — criado em 15/05/1928 pelo reverendo John Flynn; primeiro voo em 17/05/1928, de Cloncurry a Julia Creek.
#   Wikipedia, "School of the Air" — primeiras aulas oficiais em 08/06/1951, da base dos médicos voadores em Alice Springs, por rádio de ondas curtas.
#   CSIRO, "Birth of the red kangaroo" (1965) — o filhote recém-nascido sobe sozinho pelo pelo até a bolsa.
#   Conhecimento geral: Uluru tem 348 m de altura e é sagrado para os povos Anangu; povos aborígenes vivem na Austrália há dezenas de milhares de anos;
#   Austrália ~7,7 milhões de km² (Brasil ~8,5) e a maior parte da população vive no litoral; o Outback tem algumas das cobras mais venenosas do mundo (cobra-marrom).
# A "Grande Neblina", a Vila Opala, o hospital a 300 km, a pista iluminada com faróis e os personagens são ficção.
META = dict(
    format='long',
    title='E se a humanidade tivesse que recomeçar no deserto da Austrália?',
    description="""E se uma neblina cinza cobrisse o mundo inteiro… e o único lugar com sol de sobra fosse o meio do deserto da Austrália? 🦘☀️

A Camila pilotava aviãozinho no Pantanal. O Seu Zezinho dirigiu treminhão por trinta anos no Mato Grosso. A doutora Carmen cuida da saúde da vila. E o Kauã, de dez anos, cuida do Quindim, um filhote de canguru.

⏱️ CAPÍTULOS
{CHAPTERS}

📚 Fontes: Smithsonian Magazine — Coober Pedy (cerca de metade dos moradores vive em casas cavadas que ficam a uns 24 °C o ano todo; verão de até 45 °C na sombra; cerca de 70% da opala do mundo); Royal Flying Doctor Service (criado em 1928 por John Flynn, primeiro voo saindo de Cloncurry); School of the Air (primeiras aulas por rádio em 1951, em Alice Springs); CSIRO — nascimento do canguru-vermelho. A "Grande Neblina", a Vila Opala e os personagens são ficção.

💬 E você? Moraria numa casa cavada dentro de um morro? Comenta aí!
🔔 Me conta nos comentários onde a humanidade deveria recomeçar no próximo episódio.

#ese #australia #outback #canguru #deserto #historiasanimadas #curiosidades #animação""",
    tags=['e se', 'e se a humanidade recomeçasse', 'austrália', 'outback', 'deserto', 'canguru', 'coober pedy', 'uluru', 'médicos voadores', 'história animada', 'cenário hipotético', 'curiosidades'],
    thumb=dict(beat='b26', frac=0.45, text='UMA PISTA DE FARÓIS', text2='a humanidade no deserto da Austrália'),
    chapters=[('b01', 'Uma pista no escuro'), ('b04', 'A Grande Neblina'), ('b06', 'O Outback'), ('b11', 'A Vila Opala'), ('b17', 'O preço da distância'), ('b20', 'A noite da cobra'), ('b28', 'O final')],
)
BEATS = [
 # ---------- GANCHO ----------
 dict(id="b01", pre=0.6, post=0.4,
  text="Noite no meio do deserto. Um aviãozinho volta pra casa, carregando o único remédio que pode salvar um menino. [[r:Mas lá embaixo, a pista não tem nenhuma luz.]]"),
 dict(id="b02", pre=0.2, post=0.3,
  text="No chão, o Kauã, de dez anos, foi picado por uma cobra. E a Camila, a piloto, tem combustível pra tentar pousar [[y:uma vez só.]]"),
 dict(id="b03", pre=0.1, post=0.5,
  text="Pra entender como a humanidade foi parar no meio do deserto da Austrália, a gente precisa voltar seis anos."),
 # ---------- COMEÇO ----------
 dict(id="b04", pre=0.3, post=0.3,
  text="Nessa história, uma neblina cinza cobriu o mundo e nunca mais foi embora. Foi a Grande Neblina. Sem sol, [[c:as plantações pararam de crescer]], e os painéis solares pararam de funcionar."),
 dict(id="b05", pre=0.2, post=0.3,
  text="Mas teve um lugar onde o céu continuou azul: o meio da Austrália, longe de todos os mares. Então um grupo de trezentos brasileiros [[y:foi atrás do sol.]]"),
 dict(id="b06", pre=0.3, post=0.3,
  text="O interior da Austrália se chama Outback. É um mundo de terra vermelha, quase sem gente. E a terra é vermelha por causa do ferro, que enferruja no sol, igualzinho a um prego velho. A Austrália é [[y:quase do tamanho do Brasil]], mas a maior parte do povo mora no litoral."),
 dict(id="b07", pre=0.2, post=0.3,
  text="No meio do deserto fica Uluru, uma pedra gigante de trezentos e quarenta e oito metros de altura. Ela é sagrada para os povos aborígenes, [[c:que vivem nessa terra há dezenas de milhares de anos.]]"),
 dict(id="b08", pre=0.2, post=0.3,
  text="De dia, o calor pode passar de [[r:quarenta e cinco graus na sombra.]] E de noite, o céu é tão limpo que dá pra ver a Via Láctea inteira, de um lado ao outro."),
 dict(id="b09", pre=0.2, post=0.3,
  text="A Camila pilotava aviãozinho no Pantanal, levando gente e remédio pras fazendas. E o Seu Zezinho [[y:dirigiu treminhão de soja por trinta anos]], no Mato Grosso. Ele conhecia cada estrada de terra do Brasil."),
 dict(id="b10", pre=0.2, post=0.3,
  text="A doutora Carmen cuidava da saúde de todo mundo. E o Kauã, de dez anos, cuidava do Quindim, [[c:um filhote de canguru que ele achou sozinho na estrada.]]"),
 # ---------- VANTAGENS ----------
 dict(id="b11", pre=0.3, post=0.3,
  text="Eles se inspiraram numa cidade de verdade: {Coober Pedy|Cúber Pédi}, a cidade da opala. Lá, cerca de metade dos moradores vive [[y:em casas cavadas dentro do morro.]] E é de lá que sai a maior parte das opalas do mundo."),
 dict(id="b12", pre=0.2, post=0.3,
  text="E isso tem um motivo. Dentro da pedra, a temperatura fica em uns vinte e quatro graus o ano inteiro. Lá fora, quarenta e cinco. [[g:Na sala, um friozinho bom.]] Assim nasceu a Vila Opala."),
 dict(id="b13", pre=0.2, post=0.3,
  text="E sol é o que não falta. Com centenas de painéis solares, [[g:a vila tinha energia de sobra.]] A água vinha de um poço fundo, puxada por um moinho, e as hortas cresciam debaixo de telas de sombra."),
 dict(id="b14", pre=0.2, post=0.3,
  text="E o Quindim? Canguru nasce do tamanho de uma jujuba e sobe sozinho até a bolsa da mãe. Como o Quindim não tinha mãe, o Kauã costurou uma bolsa de pano, [[c:e levava ele pra todo lado.]] O Quindim só deixava a cabeça e as orelhas pra fora, e dormia o dia inteiro."),
 dict(id="b15", pre=0.2, post=0.3,
  text="Na Austrália, existe escola pelo rádio desde mil novecentos e cinquenta e um: a Escola do Ar, em {Alice Springs|Álice Springs}. Na vila, o Kauã estudava assim, [[y:conversando com crianças de outras vilas.]]"),
 dict(id="b16", pre=0.2, post=0.3,
  text="E desde mil novecentos e vinte e oito, existem os médicos voadores, que atendem quem mora longe de tudo. Na Vila Opala, [[g:a Camila virou a piloto da doutora Carmen.]]"),
 # ---------- PREÇO ----------
 dict(id="b17", pre=0.3, post=0.3,
  text="Mas tem um preço. Tudo fica longe. O hospital mais perto ficava em outra vila, a trezentos quilômetros. [[r:De carro, um dia inteiro. De avião, uma hora.]]"),
 dict(id="b18", pre=0.2, post=0.3,
  text="E o Outback tem algumas das cobras mais venenosas do mundo, como a cobra-marrom. [[r:Elas se escondem do calor debaixo de lenha, de pedra e de lata velha.]] E nos dias mais quentes, saem quando a noite esfria."),
 dict(id="b19", pre=0.3, post=0.3,
  text="Por isso, a Vila Opala tinha uma regra, pintada na porta de cada casa: [[y:de noite, ninguém mexe na lenha sem lanterna.]]"),
 # ---------- CLÍMAX ----------
 dict(id="b20", pre=0.3, post=0.3,
  text="Numa noite, o Quindim pulou da bolsa e se escondeu atrás da pilha de lenha. E o Kauã correu atrás dele, [[r:sem lanterna.]]"),
 dict(id="b21", pre=0.2, post=0.3,
  text="Aí, um grito. Uma cobra-marrom tinha picado o tornozelo dele."),
 dict(id="b22", pre=0.2, post=0.3,
  text="A doutora Carmen chegou correndo, fez os primeiros socorros e não deixou o Kauã se mexer. Mas avisou: [[r:o soro contra o veneno só tem no hospital, a trezentos quilômetros.]]"),
 dict(id="b23", pre=0.2, post=0.3,
  text="A Camila não pensou duas vezes. Decolou no escuro. Uma hora pra ir, uma hora pra voltar. [[y:Mas a pista da vila não tinha nenhuma luz.]]"),
 dict(id="b24", pre=0.2, post=0.3,
  text="Aí o Seu Zezinho lembrou de uma coisa do Mato Grosso. Uma vez, numa fazenda, ele viu um avião pousar de noite [[y:numa pista iluminada com farol de caminhão.]]"),
 dict(id="b25", pre=0.2, post=0.3,
  text="Ele chamou a vila inteira. Jipes, caminhonetes e até o treminhão foram enfileirados dos dois lados da pista, [[c:com os faróis ligados.]]"),
 dict(id="b26", pre=0.2, post=0.3,
  text="Lá de cima, no meio do deserto escuro, a Camila viu [[g:um corredor de luz.]] Os faróis mostravam onde a pista começava e onde terminava. Ela desceu devagar… e pousou na primeira tentativa."),
 dict(id="b27", pre=0.2, post=0.3,
  text="A doutora aplicou o soro. Foi uma noite comprida… [[g:mas de manhã, o Kauã acordou pedindo café.]] E o Quindim dormia encolhido na bolsa de pano, do lado da cama."),
 # ---------- FINAL ----------
 dict(id="b28", pre=0.3, post=0.3,
  text="Depois daquela noite, a pista ganhou luzinhas de verdade. E a regra da porta ganhou uma frase nova: [[g:no deserto, ninguém fica no escuro sozinho.]]"),
 dict(id="b29", pre=0.2, post=0.3,
  text="E até hoje, toda vez que um avião chega de noite, a Vila Opala inteira acende os faróis, [[y:só pra dizer: bem-vindo.]]"),
 dict(id="b30", pre=0.2, post=1.6,
  text="E você? Moraria numa casa cavada dentro de um morro, no meio do deserto? [[y:Comenta aí]], e me conta onde a humanidade deveria recomeçar no próximo episódio."),
]
