# Roteiro: "E se a humanidade tivesse que recomeçar na Mata Atlântica?"
# Fontes: Agência Senado (12/01/2024, "Bioma mais devastado, Mata Atlântica luta para manter biodiversidade"): área original ~1,1 milhão de km² no Brasil;
#   ~70% dos brasileiros (~145 milhões) vivem no bioma; só ~12% de florestas bem preservadas e maduras; ~21,2 mil espécies de flora e fungos catalogadas (JBRJ).
# Associação Mico-Leão-Dourado (censo 2023): ~200 animais na natureza nos anos 1970; ~4.800 em 2023; a febre amarela (2016–2018) matou ~32% deles.
# WWF Brasil (via Jornal Grande Bahia, 2017): ~450 espécies de árvores em um único hectare em Una (sul da Bahia).
# Chuva orográfica: o ar úmido do mar sobe a Serra do Mar, esfria e chove — a serra está entre os lugares mais chuvosos do Brasil.
# Deslizamentos: na Serra do Mar há uma camada fina de solo sobre rocha; encharcada, escorrega. Região Serrana do RJ, jan/2011: mais de 900 mortes.
# Sinais de risco (cartilhas da Defesa Civil): trincas no chão e nas paredes, portas e janelas emperrando, árvores e postes inclinados,
#   água barrenta em nascentes/córregos, estalos e barulhos no terreno.
# A "Grande Estiagem", a Vila Jequitibá e os personagens são ficção.
META = dict(
    format='long',
    title='E se a humanidade tivesse que recomeçar na Mata Atlântica?',
    description="""E se a chuva sumisse de quase todo o planeta, e o último lugar onde ainda chove fosse a serra coberta de floresta do litoral brasileiro? 🌳🐒

A Júlia é geóloga e estuda encostas. O Seu Lourenço é mateiro e conhece cada árvore pelo cheiro. A doutora Beatriz é a médica da vila. E o Lipe, de nove anos, adotou um mico-leão-dourado chamado Faísca. Juntos, eles vão aprender a viver dentro da floresta mais rica do mundo… até a noite em que o morro atrás da vila começa a se mexer.

⏱️ CAPÍTULOS
{CHAPTERS}

📚 Fontes: Agência Senado (2024) — área original, 70% dos brasileiros vivem no bioma, cerca de 12% de mata bem preservada, 21 mil espécies de flora e fungos (Jardim Botânico do Rio de Janeiro); Associação Mico-Leão-Dourado (censo de 2023 e efeito da febre amarela em 2016–2018); WWF Brasil (cerca de 450 espécies de árvores num hectare em Una, BA); cartilhas da Defesa Civil sobre sinais de risco de deslizamento; tragédia da Região Serrana do Rio (2011). A "Grande Estiagem", a Vila Jequitibá e os personagens são ficção. História ilustrativa baseada nesses fatos.

💬 E você? Moraria numa vila no meio da mata? Comenta aí!
🔔 Me conta nos comentários onde a humanidade deveria recomeçar no próximo episódio.

#ese #mataatlantica #micoleaodourado #historiasanimadas #curiosidades #animação""",
    tags=['e se', 'e se a humanidade recomeçasse', 'mata atlântica', 'mico-leão-dourado', 'deslizamento', 'serra do mar', 'história animada', 'cenário hipotético', 'curiosidades'],
    thumb=dict(beat='b24', frac=0.75, text='O MORRO DESCEU', text2='e faltava uma pessoa'),
    chapters=[('b01', 'A chuva que não para'), ('b04', 'A Grande Estiagem'), ('b09', 'A floresta mais rica do mundo'), ('b14', 'O preço da mata'), ('b18', 'O ponto fraco'), ('b20', 'A noite do sino'), ('b27', 'Os anos passam'), ('b29', 'O final')],
)
BEATS = [
 # ---------- GANCHO ----------
 dict(id="b01", pre=0.6, post=0.4,
  text="Essa é uma vila escondida num vale da Mata Atlântica, entre a serra e o mar. Cento e cinquenta pessoas moram aqui. E faz três dias que [[r:não para de chover]]."),
 dict(id="b02", pre=0.2, post=0.3,
  text="São duas da manhã. O córrego atrás da vila, que sempre foi transparente, ficou [[r:cor de barro]]. E no chão do morro, apareceu uma rachadura."),
 dict(id="b03", pre=0.1, post=0.5,
  text="A geóloga da vila sabe o que isso quer dizer: o morro pode descer a qualquer momento. Mas pra entender como eles vieram parar aqui, a gente precisa voltar cinco anos."),
 # ---------- COMEÇO ----------
 dict(id="b04", pre=0.9, post=0.2,
  text="Cinco anos antes, o mundo entra na Grande Estiagem. Os rios baixam, as represas secam, e a chuva [[r:some]] de quase todos os continentes."),
 dict(id="b05", pre=0.1, post=0.3,
  text="Mas sobra uma faixa onde ainda chove: a serra do litoral brasileiro. O vento úmido do mar bate na montanha, sobe, esfria… e vira [[c:chuva]]. Bem em cima da Mata Atlântica."),
 dict(id="b06", pre=0.2, post=0.3,
  text="Ela já foi gigante: mais de um milhão de quilômetros quadrados no Brasil. Hoje, só uns [[y:doze por cento]] são de mata bem preservada. E é num desses pedaços que cento e cinquenta pessoas fundam a [[g:Vila Jequitibá]]."),
 dict(id="b07", pre=0.1, post=0.2,
  text="Tem a Júlia, trinta e dois anos, geóloga, que estuda encostas. O Seu Lourenço, mateiro, que conhece cada árvore pelo cheiro. A doutora Beatriz, médica. E o Lipe, nove anos, que adotou um [[y:mico-leão-dourado]]."),
 dict(id="b08", pre=0.1, post=0.3,
  text="O nome dele é Faísca. E o mico-leão-dourado é uma história de recomeço: nos anos setenta, sobravam uns [[r:duzentos]] na natureza. Em dois mil e vinte e três, o censo contou uns [[g:quatro mil e oitocentos]]."),
 # ---------- VANTAGENS ----------
 dict(id="b09", pre=0.2, post=0.2,
  text="E a mata é generosa. Só de plantas e fungos, são umas vinte e uma mil espécies catalogadas. No sul da Bahia, contaram cerca de [[g:quatrocentas e cinquenta]] espécies de árvore num único hectare."),
 dict(id="b10", pre=0.1, post=0.2,
  text="Tem palmito-juçara, que dá um fruto roxo parecido com açaí. Tem banana, mandioca, e peixe no rio. O Seu Lourenço ensina: [[y:a mata é a despensa]]."),
 dict(id="b11", pre=0.1, post=0.2,
  text="E tem água. É nesse bioma que vivem uns setenta por cento dos brasileiros. E as nascentes da vila brotam [[c:debaixo das árvores]]."),
 dict(id="b12", pre=0.1, post=0.3,
  text="As raízes fazem uma rede que segura a terra do morro. E a floresta funciona como uma [[c:esponja]]: guarda a chuva e solta a água devagar. Por isso o córrego nunca seca."),
 dict(id="b13", pre=0.1, post=0.3,
  text="Primeiro ano: festa junina no meio da mata. Canjica, fogueira, e as quaresmeiras florindo roxo na serra. E o Faísca rouba [[y:banana]] da mesa de todo mundo."),
 # ---------- PREÇO ----------
 dict(id="b14", pre=0.2, post=0.2,
  text="Mas a Mata Atlântica cobra. Umidade o tempo todo: roupa que não seca, mofo na parede, e [[r:mosquito]]. Entre dois mil e dezesseis e dois mil e dezoito, a febre amarela matou cerca de um terço dos micos-leões. Então a doutora Beatriz [[g:vacina]] a vila inteira."),
 dict(id="b15", pre=0.1, post=0.2,
  text="E o vale é apertado. A vila cresce, e falta lugar pra plantar. Então, no terceiro ano, eles decidem derrubar a mata do morro atrás das casas, pra fazer um [[y:bananal]]."),
 dict(id="b16", pre=0.1, post=0.3,
  text="A Júlia avisa: morro sem árvore é morro sem raiz. Mas o bananal dá comida pra todo mundo. E por dois anos, [[g:nada acontece]]."),
 # ---------- CTA MEIO ----------
 dict(id="b17", pre=0.1, post=0.4,
  text="E quase todo mundo que assiste ainda não é inscrito. Se você está curtindo a história do Lipe e do Faísca, aperta o [[y:inscrever]] e deixa o like. É de graça, e é isso que faz o próximo vídeo sair."),
 # ---------- O PORÉM ----------
 dict(id="b18", pre=0.2, post=0.2,
  text="Só que [[r:tem um porém]]. Na serra, a terra é uma camada fina em cima da rocha lisa. Quando chove demais, ela encharca, fica pesada, e escorrega. Foi assim na Região Serrana do Rio, em dois mil e onze: [[r:mais de novecentas mortes]]."),
 dict(id="b19", pre=0.1, post=0.3,
  text="Por isso a Júlia ensina a vila a ler os sinais: trinca no chão e na parede, porta que emperra, árvore e poste entortando, e água barrenta onde era limpa. E combina: se o morro der sinal, [[y:o sino da capela toca]]."),
 # ---------- CLÍMAX ----------
 dict(id="b20", pre=0.2, post=0.2,
  text="Agora, aconteceu. Terceiro dia de chuva. O córrego fica barrento… e de repente, [[r:para de correr]]. O Seu Lourenço sabe: lá em cima, a terra represou a água."),
 dict(id="b21", pre=0.1, post=0.2,
  text="A Júlia sobe com a lanterna. A trinca no bananal está maior. O poste da encosta [[r:entortou]]. E dá pra ouvir estalos dentro do morro."),
 dict(id="b22", pre=0.1, post=0.2,
  text="Ela corre até a capela e toca o sino. Duas da manhã. [[y:Todo mundo pra capela do morro de pedra]]."),
 dict(id="b23", pre=0.1, post=0.2,
  text="A doutora Beatriz conta as pessoas na porta. O Lipe ajuda os mais velhos a subir. Cento e quarenta e nove… falta [[r:um]]. O Seu Lourenço voltou pra buscar o Faísca."),
 dict(id="b24", pre=0.1, post=0.3,
  text="Ele sai de casa com o mico no ombro. E atrás dele, o morro [[r:desce]]. Lama, pedra e tronco de bananeira."),
 dict(id="b25", pre=0.1, post=0.4,
  text="A lama engole três casas da fileira de trás e para no meio da rua. Quando o barulho acaba, a doutora conta de novo: cento e cinquenta. [[g:Ninguém ficou pra trás]]."),
 dict(id="b26", pre=0.2, post=0.3,
  text="Na semana seguinte, a vila inteira sobe o morro com mudas: juçara, ingá, jequitibá. A Júlia explica: a gente não vai brigar com a mata. A gente vai [[g:plantar ela de volta]]."),
 # ---------- FINAL ----------
 dict(id="b27", pre=0.2, post=0.3,
  text="Os anos passam. As árvores crescem e seguram a encosta. O córrego volta transparente. A chuva forte ainda vem, todo verão… mas agora o morro [[g:fica parado]]."),
 dict(id="b28", pre=0.2, post=0.3,
  text="Um dia, o rádio traz a notícia: a chuva voltou pros continentes. Dá pra ir embora. Mas quase ninguém vai. E o Lipe, agora adulto, cuida de um [[y:bando inteiro de micos]]."),
 dict(id="b29", pre=0.3, post=0.5,
  text="A humanidade não recomeçou na Mata Atlântica porque era fácil. Recomeçou quando entendeu que a floresta não é o mato em volta da vila. [[y:É o que segura a vila de pé]]."),
 dict(id="b30", pre=0.2, post=1.2,
  text="E você? Moraria numa vila no meio da mata? Comenta aqui. Se inscreve, deixa o like, e me conta onde a humanidade deveria recomeçar no próximo episódio. Até lá!"),
]
