# Roteiro: "E se a humanidade tivesse que recomeçar no gelo do Polo Norte?"
# Fontes: MOSAiC, "The expedition in numbers" (mosaic-expedition.org) — 389 dias, o Polarstern derivou 3.400 km em zigue-zague, mais de 60 ursos-polares
#   avistados perto do navio, −42,3 °C em 10/03/2020. AWI, "Time to say goodbye" (31/07/2020) — depois de 300 dias com a placa, o acampamento foi
#   desmontado em 29/07/2020 e no dia seguinte a placa se partiu em vários pedaços.
#   Wikipedia, "North Pole-1" — estação aberta em 1937; operou 9 meses e a placa de gelo andou 2.850 km; em 19/02/1938 os quebra-gelos Taimyr e Murman
#   tiraram os quatro exploradores (Papanin, Shirshov, Fyodorov, Krenkel) perto da costa leste da Groenlândia.
#   Meereisportal (AWI), "Sea ice desalination" — o gelo do mar perde sal com o tempo; o gelo de vários anos é bem menos salgado que o de primeiro ano.
#   Conhecimento geral: no Polo Norte não tem terra, o oceano tem ~4 km de fundo e o gelo do mar tem uns 2–3 m; no polo são ~6 meses de sol e ~6 de noite;
#   cristas de pressão e canais de água aberta (leads) se formam quando as placas se batem ou se separam.
# O "Grande Cipó", a Vila Deriva, o navio Sabiá, a tempestade e os personagens são ficção.
META = dict(
    format='long',
    title='E se a humanidade tivesse que recomeçar no gelo do Polo Norte?',
    description="""E se toda a terra firme do planeta fosse tomada por um cipó que não para de crescer… e o único lugar livre fosse um lugar sem chão nenhum: o gelo do Polo Norte? 🧊🐻‍❄️

A Luíza estuda o gelo do mar. O Seu Reinaldo trabalhou trinta anos numa câmara fria de frigorífico. A doutora Simone cuida da saúde da vila. E o Davi, de dez anos, cuida do Pudim, um filhote de husky que tem medo do escuro.

⏱️ CAPÍTULOS
{CHAPTERS}

📚 Fontes: expedição MOSAiC / Instituto Alfred Wegener (389 dias, 3.400 km de deriva, +60 ursos-polares, −42,3 °C; a placa se partiu em 30/07/2020); estação soviética Polo Norte-1 (1937–38, 9 meses, 2.850 km, resgate pelos quebra-gelos Taimyr e Murman); Meereisportal (o gelo do mar perde sal com o tempo). O "Grande Cipó", a Vila Deriva, o navio Sabiá e os personagens são ficção.

💬 E você? Moraria numa casa em cima do mar congelado, com seis meses de noite? Comenta aí!
🔔 Me conta nos comentários onde a humanidade deveria recomeçar no próximo episódio.

#ese #polonorte #artico #ursopolar #auroraboreal #historiasanimadas #curiosidades #animação""",
    tags=['e se', 'e se a humanidade recomeçasse', 'polo norte', 'ártico', 'gelo', 'urso polar', 'aurora boreal', 'noite polar', 'história animada', 'cenário hipotético', 'curiosidades'],
    thumb=dict(beat='b22', frac=0.75, text='O CHÃO RACHOU', text2='a humanidade no Polo Norte'),
    chapters=[('b01', 'O estalo'), ('b04', 'O Grande Cipó'), ('b06', 'Um lugar sem chão'), ('b09', 'A Vila Deriva'), ('b15', 'O preço do gelo'), ('b20', 'A noite da rachadura'), ('b27', 'O final')],
)
BEATS = [
 # ---------- GANCHO ----------
 dict(id="b01", pre=0.6, post=0.4,
  text="Noite polar, no meio do Oceano Ártico. Trinta graus negativos. E um estalo, igual a um trovão, vem [[r:de debaixo dos pés.]] O chão da vila rachou no meio."),
 dict(id="b02", pre=0.2, post=0.3,
  text="Do outro lado da rachadura, o Davi, de dez anos, abraça um filhote de husky. [[r:E a água preta entre ele e a vila fica cada vez mais larga.]]"),
 dict(id="b03", pre=0.1, post=0.5,
  text="Pra entender como a humanidade foi parar em cima do mar congelado, a gente precisa voltar cinco anos."),
 # ---------- COMEÇO ----------
 dict(id="b04", pre=0.3, post=0.3,
  text="Nessa história, apareceu um cipó que crescia sem parar em toda terra firme. Foi o Grande Cipó. Ele cobriu estradas, plantações e [[r:cidades inteiras.]]"),
 dict(id="b05", pre=0.2, post=0.3,
  text="Mas cipó precisa de terra pra crescer. Então duzentos brasileiros pegaram um navio [[c:e foram pro único lugar do planeta que não tem chão.]]"),
 dict(id="b06", pre=0.3, post=0.3,
  text="Porque no Polo Norte não existe terra. É um oceano com uns quatro quilômetros de fundo, coberto por uma casca de gelo de dois ou três metros. [[y:E essa casca anda.]]"),
 dict(id="b07", pre=0.2, post=0.3,
  text="A Luíza estudava o gelo do mar. E o Seu Reinaldo trabalhou trinta anos numa câmara fria de frigorífico, em Chapecó. [[y:Era o único acostumado com vinte e cinco graus negativos.]]"),
 dict(id="b08", pre=0.2, post=0.3,
  text="A doutora Simone cuidava da saúde de todo mundo. E o Davi, de dez anos, cuidava do Pudim, [[c:um filhote de husky que tinha medo do escuro.]]"),
 # ---------- VANTAGENS ----------
 dict(id="b09", pre=0.3, post=0.3,
  text="Eles montaram a Vila Deriva em volta do navio Sabiá, que ficou preso no gelo de propósito. [[g:As casas foram construídas em cima de esquis]], pra poder ser arrastadas."),
 dict(id="b10", pre=0.2, post=0.3,
  text="A ideia não é maluca. Em dois mil e dezenove, o navio alemão Polarstern se deixou congelar no Ártico. Ele passou trezentos e oitenta e nove dias [[c:andando junto com o gelo]], por três mil e quatrocentos quilômetros em zigue-zague."),
 dict(id="b11", pre=0.2, post=0.3,
  text="E água? Ninguém bebe água do mar. Mas o gelo do mar vai soltando o sal com o tempo. [[g:O gelo velho, derretido, é bem menos salgado]], e com um filtro vira água de beber."),
 dict(id="b12", pre=0.2, post=0.3,
  text="A comida vinha de buracos no gelo, onde a vila pescava, [[g:e de uma horta com luz artificial dentro do navio.]] O Seu Reinaldo cuidava do estoque como cuidava da câmara fria."),
 dict(id="b13", pre=0.2, post=0.3,
  text="E o dia lá é estranho. No polo, são uns seis meses de sol e seis meses de noite. No verão, o sol da meia-noite [[y:dá voltas no céu sem nunca se pôr.]]"),
 dict(id="b13b", pre=0.2, post=0.3,
  text="E o frio? O recorde do Polarstern foi de quarenta e dois graus negativos. O Seu Reinaldo ensinou o segredo da câmara fria: [[g:roupa em camadas, nada de suor, e nunca pegar em metal sem luva.]]"),
 dict(id="b14", pre=0.2, post=0.3,
  text="Na noite polar, a aurora boreal dançava no céu. E como o Pudim tinha medo do escuro, [[c:o Davi fez pra ele uma coleira com luzinha.]]"),
 dict(id="b14b", pre=0.2, post=0.3,
  text="E tinha um problema engraçado. O Davi fincou uma bandeira bem em cima do Polo Norte. Mas o gelo anda, [[y:então a bandeira foi embora junto com a vila.]] Toda semana ele tinha que achar o polo de novo."),
 # ---------- PREÇO ----------
 dict(id="b15", pre=0.3, post=0.3,
  text="Mas morar em cima do mar tem um preço. O gelo se mexe o tempo todo. Onde duas placas se batem, sobem muros de gelo. [[r:E onde elas se separam, abre um rio de água preta.]]"),
 dict(id="b16", pre=0.2, post=0.3,
  text="E tem os donos do lugar. Durante a expedição do Polarstern, [[r:mais de sessenta ursos-polares]] apareceram perto do navio. Na vila, sempre tinha um vigia com sinalizador, e ninguém saía sozinho."),
 dict(id="b16b", pre=0.2, post=0.3,
  text="Um dia, um urso apareceu farejando o canil do Pudim. O vigia acendeu o sinalizador, a vila bateu panela, [[g:e ele foi embora devagar]], sem ninguém chegar perto."),
 dict(id="b17", pre=0.2, post=0.3,
  text="Em mil novecentos e trinta e sete, quatro cientistas soviéticos montaram um acampamento numa placa de gelo. Ela andou dois mil oitocentos e cinquenta quilômetros, [[r:até rachar perto da Groenlândia.]] Dois navios quebra-gelo foram buscar os quatro."),
 dict(id="b18", pre=0.2, post=0.3,
  text="Então a Luíza ensinou a regra: o gelo avisa. Primeiro ele geme, depois estala. [[y:Se a sirene do Sabiá tocar, todo mundo corre pro navio.]] O navio é o lugar mais firme da vila."),
 dict(id="b19", pre=0.2, post=0.3,
  text="E se uma rachadura chegar perto de uma casa, [[g:a vila inteira puxa a casa pelos esquis]], pra longe do perigo."),
 # ---------- CLÍMAX ----------
 dict(id="b20", pre=0.3, post=0.3,
  text="Numa noite de tempestade, no meio da noite polar, o gelo começou a gemer. A Luíza colou o ouvido no chão. [[r:E aí veio o estalo.]] A sirene do Sabiá tocou."),
 dict(id="b21", pre=0.2, post=0.3,
  text="A vila inteira correu pro navio. Lá dentro, a doutora Simone contou cabeça por cabeça. Faltava um. [[r:O Davi tinha ido buscar o Pudim no canil]], do outro lado da vila."),
 dict(id="b22", pre=0.2, post=0.3,
  text="E a rachadura passou bem no meio, entre o navio e o canil. [[r:A água preta abriu um metro. Depois dois.]]"),
 dict(id="b23", pre=0.2, post=0.3,
  text="No meio da nevasca, não dava pra ver nada. Até que apareceu um pontinho de luz: [[y:era a coleira do Pudim.]] O Davi estava ali, parado na beira do gelo."),
 dict(id="b24", pre=0.2, post=0.3,
  text="O Seu Reinaldo pegou o trenó mais comprido da vila [[c:e deitou por cima da rachadura, como uma ponte.]]"),
 dict(id="b25", pre=0.2, post=0.3,
  text="O Davi atravessou de joelhos, com o Pudim no colo, e o trenó rangendo. [[y:O Seu Reinaldo puxou os dois pelo braço.]] Um segundo depois, o trenó caiu na água."),
 dict(id="b26", pre=0.2, post=0.3,
  text="A placa do outro lado foi embora no escuro, levando o canil e duas casas vazias. A doutora Simone contou de novo. Duzentos de duzentos. [[g:Ninguém se machucou.]]"),
 # ---------- FINAL ----------
 dict(id="b27", pre=0.3, post=0.3,
  text="Uma semana depois, o mar congelou de novo. A vila foi de trenó até as duas casas e [[g:arrastou tudo de volta, pelos esquis.]]"),
 dict(id="b28", pre=0.2, post=0.3,
  text="E a placa da vila ganhou uma frase nova: [[y:aqui o chão anda. A gente anda junto.]]"),
 dict(id="b29", pre=0.2, post=0.3,
  text="E o Pudim? Perdeu o medo do escuro. Agora, quando o gelo geme, [[c:é ele o primeiro a uivar.]] E a vila inteira presta atenção."),
 dict(id="b30", pre=0.2, post=1.6,
  text="E você? Moraria numa casa em cima do mar congelado, com seis meses de noite? [[y:Comenta aí]], e me conta onde a humanidade deveria recomeçar no próximo episódio."),
]
