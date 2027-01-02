# Roteiro: "E se a humanidade tivesse que recomeçar nas Ilhas Galápagos?"
# Fontes: National Geographic, "Galápagos tortoise" — nome vem de "galápago" (marinheiros espanhóis, 1535), passam de 100 anos, a mais velha
#   registrada viveu 175, até ~260 kg, aguentam até um ano sem comer nem beber, de ~250 mil para ~15 mil na natureza.
#   IFAW, "Galápagos giant tortoises" — baleeiros e caçadores levaram de 100 mil a 200 mil tartarugas entre os séculos 17 e 19.
#   PNUMA/UNEP (19/06/2020), "Diego, key to saving his species, returns home" — Española tinha só 15 tartarugas; Diego teve pelo menos 800 filhotes;
#   hoje ~2.300; devolvido à ilha em 2020.
#   ScienceDaily (10/01/2000) / Wikelski & Thom, Nature (2000) — iguanas-marinhas encolhem até 20% do comprimento nas fomes do El Niño.
#   Mental Floss, "11 naturally selected facts about Galápagos" — Darwin chegou em 15/09/1835; ~600 milhas (~1.000 km) do Equador; iguana-marinha é o
#   único lagarto marinho; pinguim-de-galápagos é o único pinguim nativo ao norte do Equador.
#   Wikipedia, "Cerro Azul (Ecuador volcano)" — na erupção de 1998, o parque teve que tirar as tartarugas por terra e de helicóptero.
# A "Grande Tosse", a Vila Galápago, a erupção de 2031 e os personagens são ficção.
META = dict(
    format='long',
    title='E se a humanidade tivesse que recomeçar nas Ilhas Galápagos?',
    description="""E se uma doença tomasse os continentes… e o lugar mais seguro fosse um arquipélago de vulcões no meio do Pacífico, cheio de tartarugas gigantes? 🐢🌋

A Rafaela estuda tartarugas. O Seu Aristides passou trinta anos carregando mudança em São Paulo. A doutora Graça cuida da saúde da vila. E o Lorenzo, de dez anos, cuida da Cocada, uma tartaruguinha do tamanho de uma mão.

⏱️ CAPÍTULOS
{CHAPTERS}

📚 Fontes: National Geographic (tartaruga-gigante: 100+ anos, recorde de 175, ~1 ano sem comer nem beber, de 250 mil para 15 mil); IFAW (100 a 200 mil tartarugas levadas por navios); PNUMA/Parque Nacional Galápagos (Diego: 15 tartarugas em Española, 800+ filhotes, ~2.300 hoje, volta em 2020); Wikelski & Thom, Nature 2000 (iguanas-marinhas encolhem até 20%); Mental Floss (Darwin em 15/09/1835, único lagarto marinho, único pinguim ao norte do Equador); erupção do Cerro Azul em 1998 (tartarugas levadas por terra e de helicóptero). A "Grande Tosse", a Vila Galápago e os personagens são ficção.

💬 E você? Moraria numa ilha onde a tartaruga tem prioridade? Comenta aí!
🔔 Me conta nos comentários onde a humanidade deveria recomeçar no próximo episódio.

#ese #galapagos #tartaruga #vulcao #darwin #historiasanimadas #curiosidades #animação""",
    tags=['e se', 'e se a humanidade recomeçasse', 'galápagos', 'tartaruga gigante', 'vulcão', 'darwin', 'iguana marinha', 'atobá de pé azul', 'história animada', 'cenário hipotético', 'curiosidades'],
    thumb=dict(beat='b01', frac=0.8, text='A LAVA TÁ VINDO', text2='a humanidade em Galápagos'),
    chapters=[('b01', 'A noite do vulcão'), ('b04', 'A Grande Tosse'), ('b06', 'As ilhas das tartarugas'), ('b09', 'A Vila Galápago'), ('b16', 'O preço dos vulcões'), ('b21', 'A noite da lava'), ('b28', 'O final')],
)
BEATS = [
 # ---------- GANCHO ----------
 dict(id="b01", pre=0.6, post=0.4,
  text="Meia-noite, numa ilha no meio do Oceano Pacífico. O chão treme, o céu fica laranja, [[r:e um rio de lava começa a descer o vulcão.]]"),
 dict(id="b02", pre=0.2, post=0.3,
  text="E lá embaixo, bem no caminho da lava, está o berçário das tartarugas. [[r:Com um menino de dez anos lá dentro.]]"),
 dict(id="b03", pre=0.1, post=0.5,
  text="Pra entender como a humanidade foi parar no meio dos vulcões, a gente precisa voltar cinco anos."),
 # ---------- COMEÇO ----------
 dict(id="b04", pre=0.3, post=0.3,
  text="Nessa história, uma doença nova se espalhou pelos continentes. Foi a Grande Tosse. [[r:As cidades foram esvaziando]], e quem estava longe de tudo, ficou bem."),
 dict(id="b05", pre=0.2, post=0.3,
  text="Então trezentos brasileiros pegaram um navio e foram pro lugar mais isolado que conseguiram: [[c:as Ilhas Galápagos]], a quase mil quilômetros da costa do Equador."),
 dict(id="b06", pre=0.3, post=0.3,
  text="O nome vem dos marinheiros espanhóis, em mil quinhentos e trinta e cinco. Galápago era o nome de um tipo de tartaruga. [[y:Porque as ilhas estavam cheias delas.]]"),
 dict(id="b07", pre=0.2, post=0.3,
  text="A Rafaela estudava tartarugas. E o Seu Aristides passou trinta anos carregando mudança em São Paulo. [[y:Geladeira, sofá, piano, escada de prédio. Ele carregava de tudo.]]"),
 dict(id="b08", pre=0.2, post=0.3,
  text="A doutora Graça cuidava da saúde da vila. E o Lorenzo, de dez anos, cuidava da Cocada, [[c:uma tartaruguinha do tamanho da mão dele.]]"),
 # ---------- VANTAGENS ----------
 dict(id="b09", pre=0.3, post=0.3,
  text="Eles construíram a Vila Galápago numa baía, com casas de madeira e telhado de zinco. [[g:E os vizinhos eram diferentes de tudo.]]"),
 dict(id="b10", pre=0.2, post=0.3,
  text="Na praia, leões-marinhos dormiam do lado das crianças. Nas pedras, iguanas pretas tomavam sol. [[y:É o único lagarto do mundo que mergulha no mar]] pra comer alga."),
 dict(id="b11", pre=0.2, post=0.3,
  text="E elas têm um truque incrível. Nos anos de fome, quando a comida do mar some, [[c:as iguanas-marinhas encolhem até vinte por cento do tamanho.]] Até os ossos diminuem."),
 dict(id="b12", pre=0.2, post=0.3,
  text="Tinha pinguim, bem pertinho da linha do Equador. [[y:É o único pinguim que vive no norte do planeta.]] E tinha o atobá, um pássaro que dança mostrando o pé azul."),
 dict(id="b13", pre=0.2, post=0.3,
  text="Aqui, foi em mil oitocentos e trinta e cinco que um jovem chamado Charles {Darwin|Dárvin} desembarcou. [[c:O que ele viu nessas ilhas ajudou a mudar a ciência.]]"),
 dict(id="b14", pre=0.2, post=0.3,
  text="Mas as rainhas da ilha eram elas. As tartarugas-gigantes passam de cem anos, e podem pesar [[y:mais de duzentos e cinquenta quilos.]] A mais velha registrada viveu cento e setenta e cinco."),
 dict(id="b14b", pre=0.2, post=0.3,
  text="Na vila, a mais famosa era a Vó Filó, uma tartaruga de uns cento e cinquenta anos. [[g:Ela passava todo dia na porta da escola]], e as crianças contavam até ela atravessar."),
 dict(id="b15", pre=0.2, post=0.3,
  text="A comida vinha do alto da ilha, onde uma garoa fininha deixa a terra sempre molhada. [[g:Lá em cima a vila plantou banana, mandioca e feijão.]] E a regra do parque virou regra da vila: nada de tocar nos bichos."),
 # ---------- PREÇO ----------
 dict(id="b16", pre=0.3, post=0.3,
  text="Mas as tartarugas quase sumiram. Elas aguentam até um ano sem comer nem beber. Então os navios antigos levavam tartaruga viva, como despensa. [[r:Foram de cem mil a duzentas mil.]]"),
 dict(id="b17", pre=0.2, post=0.3,
  text="Numa das ilhas, sobraram só quinze. Aí um macho chamado Diego foi levado pra um programa de reprodução. [[g:Ele teve mais de oitocentos filhotes]], e hoje a ilha tem umas duas mil e trezentas tartarugas."),
 dict(id="b18", pre=0.2, post=0.3,
  text="Por isso a vila montou um berçário, pra proteger os filhotes. E o outro preço era o chão. [[r:Cada ilha de Galápagos é a ponta de um vulcão.]] E alguns ainda estão acordados."),
 dict(id="b19", pre=0.2, post=0.3,
  text="Em mil novecentos e noventa e oito, um vulcão chamado Cerro Azul entrou em erupção. [[r:O parque teve que tirar as tartarugas por terra e até de helicóptero.]]"),
 dict(id="b20", pre=0.2, post=0.3,
  text="Então a vila criou a regra: se o vulcão acordar, as tartarugas saem primeiro. E o Seu Aristides ensinou todo mundo a carregar peso [[y:com maca de lona, oito pessoas e contando até três.]]"),
 # ---------- CLÍMAX ----------
 dict(id="b21", pre=0.3, post=0.3,
  text="Numa noite sem lua, o chão começou a tremer. A Rafaela olhou pro vulcão [[r:e viu o céu ficar laranja.]] A sirene tocou."),
 dict(id="b22", pre=0.2, post=0.3,
  text="A lava desceu por um vale antigo, [[r:direto pro berçário.]] Lá dentro tinha quarenta filhotes e doze tartarugas-gigantes."),
 dict(id="b23", pre=0.2, post=0.3,
  text="A vila fez uma fila até o Morro Verde. Os filhotes iam de mão em mão, em cestos. [[y:E as gigantes, de maca, oito pessoas em cada uma.]]"),
 dict(id="b24", pre=0.2, post=0.3,
  text="A doutora Graça contou as tartarugas e as pessoas. Faltava uma de cada. [[r:A Vó Filó e o Lorenzo]], que tinha voltado pra buscar a Cocada."),
 dict(id="b25", pre=0.2, post=0.3,
  text="A Vó Filó tinha se escondido dentro do casco, e a Cocada, embaixo dela. [[r:A lava já estava a cem metros.]]"),
 dict(id="b26", pre=0.2, post=0.3,
  text="O Seu Aristides chegou com a última maca e mais sete. Ele gritou: [[y:é geladeira de quinto andar! No três!]] Eles levantaram a Vó Filó e correram."),
 dict(id="b27", pre=0.2, post=0.3,
  text="Um minuto depois, a lava passou por cima do berçário. No alto do morro, a doutora Graça contou de novo. [[g:Trezentas pessoas, cinquenta e duas tartarugas, e a Cocada.]]"),
 # ---------- FINAL ----------
 dict(id="b28", pre=0.3, post=0.3,
  text="A lava esfriou e virou chão novo, preto. [[g:A ilha ficou um pouquinho maior.]] Alguns meses depois, nasceu o primeiro cacto em cima dela."),
 dict(id="b29", pre=0.2, post=0.3,
  text="O novo berçário foi construído lá no Morro Verde. E a placa da vila ganhou uma frase nova: [[y:aqui, quem tem casco sai primeiro.]]"),
 dict(id="b30", pre=0.2, post=0.3,
  text="E a Vó Filó? Voltou a passar na porta da escola todo dia. [[c:Agora com a Cocada atrás.]] E a vila inteira espera as duas atravessarem."),
 dict(id="b31", pre=0.2, post=1.6,
  text="E você? Moraria numa ilha onde a tartaruga tem prioridade? [[y:Comenta aí]], e me conta onde a humanidade deveria recomeçar no próximo episódio."),
]
