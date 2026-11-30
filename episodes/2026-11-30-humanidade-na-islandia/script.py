# Roteiro: "E se a humanidade tivesse que recomeçar na Islândia, a terra do fogo e do gelo?"
# Fontes: Orkustofnun / Visit Iceland / Scientific American — cerca de 9 em cada 10 casas da Islândia são aquecidas com água quente geotérmica,
#   e quase toda a eletricidade vem de hidrelétricas e usinas geotérmicas;
# estufas geotérmicas de Hveragerði, onde se cultivam tomates e até bananas (Orka náttúrunnar / Visit Iceland);
# pão de centeio assado enterrado no chão quente perto das fontes termais (hverabrauð), tradição islandesa;
# Islândia fica sobre a Dorsal Mesoatlântica (placas se afastam ~2 cm por ano) e tem cerca de 30 sistemas vulcânicos ativos;
# Laki (1783–84): a erupção e os gases mataram boa parte do gado, e a fome matou cerca de um quinto da população (Britannica; Witze, "Island on Fire");
# no inverno, Reykjavík tem só cerca de 4 a 5 horas de luz por dia;
# Heimaey (1973, vulcão Eldfell): os moradores bombearam cerca de 6 a 7 milhões de toneladas de água do mar sobre a lava e salvaram o porto (USGS, Open-File Report 97-724).
# O "fim do combustível", a Vila Brasa e os personagens são ficção.
META = dict(
    format='long',
    title='E se a humanidade tivesse que recomeçar na Islândia, a terra do fogo e do gelo?',
    description="""E se todo o combustível do mundo acabasse de uma vez, e a humanidade tivesse que recomeçar no único lugar onde o calor sai do chão: a Islândia? 🌋❄️

A Sofia estuda vulcões. O Seu Joaquim é encanador há quarenta anos. A doutora Lívia é médica. E o Lelo, de nove anos, quer ver uma aurora boreal. Lá tem água quente de graça, estufa com banana e pão assado debaixo da terra… mas o chão também pode abrir.

⏱️ CAPÍTULOS
{CHAPTERS}

📚 Fontes: Orkustofnun e Visit Iceland (cerca de 90% das casas aquecidas com energia geotérmica); estufas geotérmicas de Hveragerði (tomates e bananas); pão de centeio assado no chão quente (hverabrauð); Dorsal Mesoatlântica e sistemas vulcânicos da Islândia; erupção do Laki, 1783 (Britannica; Alexandra Witze, "Island on Fire"); erupção do Eldfell em Heimaey, 1973, quando os moradores jogaram água do mar na lava e salvaram o porto (USGS, Open-File Report 97-724). O fim do combustível, a Vila Brasa e os personagens são ficção. História ilustrativa baseada nesses fatos.

💬 E você? Moraria em cima de um vulcão em troca de água quente de graça? Comenta aí!

#ese #islandia #vulcao #historiasanimadas #curiosidades #animação""",
    tags=['e se', 'e se a humanidade recomeçasse', 'islândia', 'vulcão', 'lava', 'aurora boreal', 'energia geotérmica', 'heimaey', 'história animada', 'cenário hipotético', 'curiosidades'],
    thumb=dict(beat='b02', frac=0.7, text='A LAVA ESTÁ CHEGANDO', text2='na terra do fogo e do gelo'),
    chapters=[('b01', 'O rio de fogo'), ('b04', 'O fim do combustível'), ('b10', 'O calor que vem do chão'), ('b15', 'O preço do fogo e do gelo'), ('b19', 'O chão abre'), ('b21', 'A noite da lava'), ('b27', 'Os anos passam'), ('b29', 'O final')],
)
BEATS = [
 # ---------- GANCHO ----------
 dict(id="b01", pre=0.6, post=0.4,
  text="Essa é a Vila Brasa, no sul da [[c:Islândia]], uma ilha no meio do Atlântico Norte. Ela é a casa de [[y:quinhentas pessoas]] que fugiram do frio."),
 dict(id="b02", pre=0.2, post=0.3,
  text="E hoje à noite, o chão se abriu a três quilômetros daqui. Um [[r:rio de lava]] está descendo na direção da vila, e já passou da estrada."),
 dict(id="b03", pre=0.1, post=0.5,
  text="Se a lava chegar nas estufas, a vila perde [[r:toda a comida do inverno]]. Mas pra entender como eles vieram parar aqui, a gente precisa voltar três anos."),
 # ---------- COMEÇO ----------
 dict(id="b04", pre=0.9, post=0.2,
  text="Três anos antes, uma coisa estranha acontece no mundo inteiro: os poços de petróleo, gás e carvão começam a secar. Em poucos meses, [[r:o combustível acaba]]."),
 dict(id="b05", pre=0.1, post=0.3,
  text="Sem combustível, os carros param, as luzes apagam e, quando chega o inverno, as casas [[r:congelam]]. O problema número um vira um só: como se esquentar."),
 dict(id="b06", pre=0.2, post=0.3,
  text="Então as pessoas olham pro lugar onde o calor [[y:sai do chão]]. Na Islândia, cerca de [[g:nove em cada dez casas]] já eram aquecidas com água quente que vem de dentro da Terra."),
 dict(id="b07", pre=0.2, post=0.2,
  text="Quem chega na Vila Brasa: a Sofia, que estuda vulcões. O Seu Joaquim, encanador há quarenta anos. A doutora Lívia, médica. E o Lelo, nove anos, que quer ver [[y:uma aurora boreal]]."),
 dict(id="b08", pre=0.2, post=0.4,
  text="O primeiro choque é a paisagem. Quase não tem árvore. É pedra preta, musgo e vento. E no meio do campo tem buracos que soltam [[r:fumaça e água fervendo]]."),
 dict(id="b09", pre=0.2, post=0.3,
  text="Por isso a Sofia cria a [[y:regra número um]]: ninguém pisa fora da trilha marcada. Perto das fontes termais, o chão pode ser só uma casquinha, e embaixo a água passa de [[r:cem graus]]."),
 # ---------- VANTAGENS ----------
 dict(id="b10", pre=0.2, post=0.2,
  text="Mas esse chão quente é um presente. O Seu Joaquim liga canos nos poços, e a água quente corre pra todas as casas. [[g:Aquecimento de graça]], o ano inteiro."),
 dict(id="b11", pre=0.1, post=0.2,
  text="E tem eletricidade. Os rios que descem das geleiras giram turbinas, e o vapor do chão gira outras. Enquanto o mundo está no escuro, a Vila Brasa [[y:acende as luzes]]."),
 dict(id="b12", pre=0.1, post=0.3,
  text="A Sofia monta estufas aquecidas pelo calor da terra. Na Islândia de verdade, numa cidade chamada Hveragerði, tem estufa que cultiva tomate e até [[y:banana]], perto do Círculo Polar."),
 dict(id="b13", pre=0.1, post=0.2,
  text="E tem um truque que os islandeses fazem há muito tempo: enterrar a massa do pão no chão quente, perto da fonte termal, e esperar um dia inteiro. Sai um [[y:pão de centeio]] escurinho e docinho."),
 dict(id="b14", pre=0.1, post=0.3,
  text="Primeiro inverno: banho quente na piscina natural, com neve caindo, pão do chão e peixe fresco do porto. E o Lelo finalmente vê [[g:a aurora boreal]]."),
 # ---------- PREÇO ----------
 dict(id="b15", pre=0.2, post=0.2,
  text="Mas o lugar cobra. No inverno, o sol aparece só umas [[r:quatro ou cinco horas]] por dia. A doutora Lívia faz todo mundo sair no claro, comer peixe e não ficar trancado em casa."),
 dict(id="b16", pre=0.1, post=0.2,
  text="E o vento é tão forte que derruba gente. Ninguém sai sozinho na tempestade, e cada casa tem [[y:corda até a porta]] do vizinho."),
 dict(id="b17", pre=0.1, post=0.3,
  text="E todo dia a Sofia olha o sismógrafo. Porque a Islândia fica bem em cima do lugar onde [[y:duas placas da Terra se afastam]], alguns centímetros por ano. E onde a Terra se abre, sai fogo."),
 # ---------- CTA MEIO ----------
 dict(id="b18", pre=0.1, post=0.4,
  text="E quase todo mundo que assiste ainda não é inscrito. Se você está curtindo a história do Lelo e do Seu Joaquim, aperta o [[y:inscrever]] e deixa o like. É de graça, e é isso que faz o próximo vídeo sair."),
 # ---------- O PORÉM ----------
 dict(id="b19", pre=0.2, post=0.2,
  text="Só que [[r:tem um porém]]. A Islândia tem uns trinta sistemas de vulcões ativos. Em 1783, uma fenda chamada Laki soltou lava e gás por oito meses. O gado morreu, e a fome matou [[r:um quinto da população]]."),
 dict(id="b20", pre=0.1, post=0.3,
  text="E esse ano, o sismógrafo não para. São centenas de tremores por dia. A Sofia avisa: o chão está inchando, igual a um balão. [[r:Vai abrir]]."),
 # ---------- CLÍMAX ----------
 dict(id="b21", pre=0.2, post=0.2,
  text="Agora, aconteceu. A fenda se abre com fontes de lava mais altas que um prédio, e o rio de fogo desce na direção da vila. Bem no caminho estão [[r:as estufas]]."),
 dict(id="b22", pre=0.1, post=0.2,
  text="Cavar uma barreira? Não dá tempo. E não tem combustível pras máquinas. A lava anda devagar, mas [[r:não para]]."),
 dict(id="b23", pre=0.1, post=0.2,
  text="Aí o Lelo lembra do que viu na praia: onde a onda batia na lava, ela chiava e virava [[y:pedra preta]] na hora."),
 dict(id="b24", pre=0.1, post=0.2,
  text="A Sofia arregala os olhos. Em 1973, numa ilha chamada Heimaey, os islandeses fizeram exatamente isso: bombearam [[y:água do mar]] em cima da lava, e salvaram o porto."),
 dict(id="b25", pre=0.1, post=0.2,
  text="O Seu Joaquim liga as bombas dos barcos de pesca às mangueiras da vila. A vila inteira carrega mangueira, metro por metro, até a frente da lava. E abre [[g:a água do mar]]."),
 dict(id="b26", pre=0.1, post=0.4,
  text="A noite inteira, a água bate na lava. Sobe vapor até o céu. E de madrugada a frente da lava [[g:endurece e para]], a poucos metros das estufas. Quinhentas pessoas comemoram no meio da fumaça."),
 # ---------- FINAL ----------
 dict(id="b27", pre=0.2, post=0.3,
  text="Desde aquele dia, a vila muda. As casas novas ganham canos que puxam calor da própria lava que esfriou. E os anos passam até que, um dia, o rádio traz a notícia: o mundo aprendeu a fazer [[y:energia limpa]] em todo lugar."),
 dict(id="b28", pre=0.2, post=0.3,
  text="Muita gente volta pros continentes. Mas muita gente [[y:fica]]. E o Lelo, agora adulto, é quem olha o sismógrafo todo dia."),
 dict(id="b29", pre=0.3, post=0.5,
  text="A humanidade não recomeçou na Islândia porque era seguro. Recomeçou porque quinhentas pessoas aprenderam a [[y:viver em cima do fogo]]."),
 dict(id="b30", pre=0.2, post=1.2,
  text="E você? Moraria em cima de um vulcão em troca de água quente de graça? Comenta aqui. E deixa nos comentários onde a humanidade deveria recomeçar no próximo episódio. Se inscreve, e deixa o like. Até lá!"),
]
