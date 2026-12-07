# Roteiro: "E se a humanidade tivesse que recomeçar no mangue?"
# Fontes: ICMBio, Atlas dos Manguezais do Brasil (2018): cerca de 1,4 milhão de hectares de manguezais, do Amapá a Santa Catarina,
#   uma das maiores áreas de mangue do planeta; mapeamento mais recente (2024/2025) aponta ~1,2 milhão de ha.
# Biologia do mangue (Revista Pesquisa FAPESP "A vida na lama"; ICMBio/CEPSUL sobre o caranguejo-uçá): mangue-vermelho (Rhizophora) com raízes-escora,
#   propágulos ("canetas") que caem já germinados e boiam; mangue-branco/siriúba (Avicennia) solta sal pelas folhas e respira por pneumatóforos;
#   caranguejo-uçá e a "andada" (saída reprodutiva no verão, nas luas cheia e nova; período de defeso); ostras nas raízes; berçário de peixes.
# Marés: no Maranhão a amplitude chega a ~7 m (São Luís); marés de sizígia (lua cheia e nova) são as mais altas.
# Proteção contra ondas: Danielsen et al., Science (2005), tsunami de 2004 em Cuddalore (Índia): vilas atrás do mangue tiveram muito menos dano
#   (Science News, Mongabay, EurekAlert). Carbono: Donato et al., Nature Geoscience (2011), manguezais guardam até ~4x mais carbono por hectare que florestas tropicais.
# A "Poeira Vermelha", a vila e os personagens são ficção.
META = dict(
    format='long',
    title='E se a humanidade tivesse que recomeçar no mangue?',
    description="""E se uma poeira vermelha matasse as plantações longe do mar, e o lugar com mais comida fosse… a lama do mangue? 🦀🌳

A Bel estuda manguezais. O Seu Chico pega caranguejo há cinquenta anos. A doutora Laís é a única médica. E o Pedrinho, de dez anos, conhece cada canalzinho do mangue. Juntos, eles vão aprender a viver numa floresta que mora dentro do mar… até a noite em que o mar entra pelo buraco que eles mesmos abriram.

⏱️ CAPÍTULOS
{CHAPTERS}

📚 Fontes: ICMBio, Atlas dos Manguezais do Brasil (cerca de 1,4 milhão de hectares de mangue); Revista Pesquisa FAPESP ("A vida na lama"); ICMBio/CEPSUL (caranguejo-uçá e a andada); Danielsen et al., Science (2005), mangues e o tsunami de 2004 na Índia; Donato et al., Nature Geoscience (2011), carbono nos manguezais. A "Poeira Vermelha", a vila e os personagens são ficção.

💬 E você? Cortaria o mangue pra ver o mar? Comenta aí!

#ese #mangue #manguezal #caranguejo #historiasanimadas #curiosidades #animação""",
    tags=['e se', 'e se a humanidade recomeçasse', 'mangue', 'manguezal', 'caranguejo', 'caranguejo-uçá', 'palafitas', 'maré', 'história animada', 'cenário hipotético', 'curiosidades'],
    thumb=dict(beat='b20', frac=0.55, text='O MAR ENTROU', text2='pelo buraco que eles abriram'),
    chapters=[('b01', 'A noite da maré'), ('b04', 'A Poeira Vermelha'), ('b07', 'A floresta dentro do mar'), ('b10', 'O preço da lama'), ('b15', 'A andada'), ('b18', 'A maré grande'), ('b25', 'As canetinhas'), ('b27', 'O final')],
)
BEATS = [
 # ---------- GANCHO ----------
 dict(id="b01", pre=0.6, post=0.4,
  text="Noite de lua cheia, com temporal. A maré está subindo mais do que nunca. E as ondas estão batendo direto num posto de saúde em cima de palafitas, [[r:com a médica lá dentro.]]"),
 dict(id="b02", pre=0.1, post=0.3,
  text="O resto da vila está quieto, protegido por uma floresta que mora dentro da água. Só esse pedaço está apanhando do mar. E o pior: [[r:o buraco por onde a onda entra foi a própria vila que abriu.]]"),
 dict(id="b03", pre=0.1, post=0.5,
  text="O Pedrinho, de dez anos, é o único que sabe um caminho pelo escuro. Mas pra entender como eles foram parar ali, a gente precisa voltar um ano."),
 # ---------- COMEÇO ----------
 dict(id="b04", pre=0.9, post=0.2,
  text="Um ano antes, uma [[r:poeira vermelha]] começa a cair do céu. Ela cobre as plantações longe do mar, e nada mais cresce. Só no litoral a brisa do oceano empurra a poeira de volta."),
 dict(id="b05", pre=0.1, post=0.2,
  text="A Bel, trinta anos, estuda manguezais. E ela tem uma ideia que todo mundo acha maluca: ir pra um lugar onde a comida nasce sozinha, sem ninguém plantar. [[y:O mangue.]]"),
 dict(id="b06", pre=0.2, post=0.4,
  text="Ela chega com oitenta pessoas. A doutora Laís, a única médica. O Seu Chico, que pega caranguejo há cinquenta anos. E o neto dele, o Pedrinho. [[y:Regra número um]]: ninguém entra no mangue sozinho, e nunca com a maré enchendo."),
 # ---------- VANTAGENS ----------
 dict(id="b07", pre=0.2, post=0.2,
  text="E o Brasil tem um dos maiores manguezais do planeta: cerca de [[y:um milhão e quatrocentos mil hectares]], do Amapá até Santa Catarina. É uma floresta que vive com o pé na água salgada."),
 dict(id="b08", pre=0.1, post=0.2,
  text="O mangue-vermelho fica em pé em cima de raízes que parecem pernas. O mangue-branco joga o sal pra fora pelas folhas. E da lama saem raizinhas pontudas, que funcionam como [[c:canudos pra respirar.]]"),
 dict(id="b09", pre=0.1, post=0.3,
  text="E comida? Tem caranguejo na lama, ostra grudada nas raízes, e muito peixe, porque o mangue é o [[g:berçário do mar.]] Um monte de peixe e camarão nasce aqui antes de ir pro oceano."),
 # ---------- PREÇO ----------
 dict(id="b10", pre=0.2, post=0.2,
  text="Mas o mangue cobra caro. Duas vezes por dia, a maré sobe e desce. No Maranhão, ela chega a subir uns [[r:sete metros]]. Por isso eles constroem tudo em cima de palafitas."),
 dict(id="b11", pre=0.1, post=0.2,
  text="A lama vai até o joelho, e prende o pé. Tem mosquito, tem cheiro forte, e um dia o Pedrinho quase fica preso com a maré enchendo. O Seu Chico puxa ele [[y:pela gola da camisa.]]"),
 dict(id="b12", pre=0.1, post=0.2,
  text="E tem a lenha. Pra cozinhar e pra construir, a vila começa a cortar as árvores da frente. Assim fica mais perto, e ainda dá pra ver o mar da varanda."),
 dict(id="b13", pre=0.1, post=0.3,
  text="A Bel avisa: esse mangue é a parede da vila. Mas a madeira está ali, fácil. Em poucos meses, abrem uma [[r:clareira enorme]] bem na frente do posto de saúde."),
 # ---------- CTA MEIO ----------
 dict(id="b14", pre=0.1, post=0.4,
  text="E quase todo mundo que assiste ainda não é inscrito. Se você está curtindo a história da Bel, aperta o [[y:inscrever]] e deixa o like. É de graça, e é isso que faz o próximo vídeo sair."),
 # ---------- A ANDADA ----------
 dict(id="b15", pre=0.2, post=0.2,
  text="No verão, numa noite de lua cheia, o mangue inteiro começa a se mexer. Milhares de caranguejos saem das tocas ao mesmo tempo. É a [[y:andada]], a hora em que eles se reproduzem."),
 dict(id="b16", pre=0.1, post=0.2,
  text="O Seu Chico faz uma regra: na andada, ninguém pega caranguejo. Se a gente comer a mãe hoje, amanhã não tem filho. E o Pedrinho decora cada canalzinho do mangue, que eles chamam de [[c:gamboa.]]"),
 dict(id="b17", pre=0.1, post=0.3,
  text="A Bel anota no caderno: lua cheia e lua nova trazem as marés mais altas do mês, as [[y:marés de sizígia]]. Se um temporal cair num dia desses, [[r:a água vai subir muito.]]"),
 # ---------- CLÍMAX ----------
 dict(id="b18", pre=0.2, post=0.2,
  text="Março. Lua cheia. E à tarde, o céu fica preto. A maré grande e o temporal chegam juntos, e a água começa a subir pelas pernas das palafitas."),
 dict(id="b19", pre=0.1, post=0.2,
  text="Dentro do mangue, as ondas batem nas raízes e morrem em poucos metros. É como se a floresta fosse uma esponja. Mas na clareira, não tem raiz nenhuma. A onda [[r:passa direto.]]"),
 dict(id="b20", pre=0.1, post=0.2,
  text="E do outro lado da clareira está o posto de saúde, com todos os remédios da vila. As pernas de madeira começam a balançar. A doutora Laís está lá dentro, [[r:guardando as caixas.]]"),
 dict(id="b21", pre=0.1, post=0.2,
  text="O Seu Chico grita: corda! Eles amarram o posto nas árvores grossas do mangue de trás. Se tem uma coisa que segura firme na lama, [[y:é raiz de mangue.]]"),
 dict(id="b22", pre=0.1, post=0.2,
  text="Mas os remédios precisam sair, e a passarela da frente está debaixo das ondas. Aí o Pedrinho pega a canoa e a lanterna. Pela [[c:gamboa de trás]], por dentro do mangue, a água está calma."),
 dict(id="b23", pre=0.1, post=0.2,
  text="Ele leva a canoa pelos canais no escuro, curva por curva, até os fundos do posto. Caixa por caixa, a doutora passa os remédios. Na última viagem, uma onda arranca a varanda da frente. [[y:Mas as cordas seguram.]]"),
 dict(id="b24", pre=0.1, post=0.4,
  text="De manhã, a vila conta o estrago. Todas as casas atrás do mangue estão de pé. Só sofreu quem estava na clareira. Em dois mil e quatro, no tsunami da Ásia, cientistas viram a mesma coisa: [[g:vilas atrás do mangue sofreram muito menos.]]"),
 # ---------- FINAL ----------
 dict(id="b25", pre=0.2, post=0.2,
  text="Naquela semana, o Pedrinho junta uns galhinhos verdes que caem do mangue-vermelho. São as [[g:canetinhas]], sementes que já nascem brotando, e boiam até achar lama. A vila inteira planta a clareira."),
 dict(id="b26", pre=0.1, post=0.3,
  text="E a regra nova é escrita na porta do posto: o mangue da frente ninguém corta. A lenha agora vem da terra firme. E o mangue ainda guarda até quatro vezes mais carbono que uma floresta tropical."),
 dict(id="b27", pre=0.2, post=0.3,
  text="Anos depois, a clareira virou floresta de novo, e o Pedrinho virou o guarda do mangue. A humanidade não recomeçou derrubando a parede verde. Recomeçou [[y:morando atrás dela.]]"),
 dict(id="b28", pre=0.2, post=1.2,
  text="E você? Cortaria o mangue pra ver o mar? Comenta aqui. Se inscreve, deixa o like, e me conta onde a humanidade deveria recomeçar no próximo episódio. Até lá!"),
]
