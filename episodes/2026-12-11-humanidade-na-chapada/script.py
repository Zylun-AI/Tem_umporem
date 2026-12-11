# Roteiro: "E se a humanidade tivesse que recomeçar na Chapada Diamantina?"
# Fontes: Correio Braziliense (14/07/2026, "Com 152 mil hectares e três biomas…"): Parque Nacional da Chapada Diamantina, 152.142 ha, criado em 17/09/1985 (Decreto 91.655),
#   Caatinga, Cerrado e Mata Atlântica; a área do parque drena pra bacia do Paraguaçu, que nasce ali e abastece cidades como Salvador; Morro do Pai Inácio 1.120 m.
# Estado de Minas/UAI (18/04/2026, "A antiga capital mundial do diamante…"): Lençóis nasce em 1845 com a descoberta de diamantes; segundo o IPHAN, entre 1845 e 1871 foi a maior
#   produtora mundial da pedra; o nome veio das barracas brancas dos garimpeiros, que vistas de cima pareciam lençóis estendidos; Cachoeira da Fumaça com 340 m de queda livre,
#   a água vira "fumaça" antes de chegar ao chão; Poço Encantado iluminado pelo sol entre abril e setembro.
# eCycle ("Entenda o que é cabeça d'água"): aumento rápido e repentino do nível do rio quando chove muito nas partes altas; principalmente no verão;
#   sinais segundo a Defesa Civil: folhas na superfície, aumento do volume da cachoeira e mudança na cor do rio.
# A "Grande Ventania", a Vila Sempre-Viva, o Morro do Vigia e os personagens são ficção.
META = dict(
    format='long',
    title='E se a humanidade tivesse que recomeçar na Chapada Diamantina?',
    description="""E se o litoral ficasse impossível de viver, e a humanidade tivesse que subir pro coração da Bahia, onde a água nasce? 💎🌊

A Vitória é condutora de trilhas. O Seu Durval foi garimpeiro a vida inteira. A doutora Sônia é a médica da vila. E o Bino, de dez anos, mora mais dentro do rio do que em casa. Juntos, eles vão aprender a viver na Chapada Diamantina… até o dia de sol em que o rio muda de cor.

⏱️ CAPÍTULOS
{CHAPTERS}

📚 Fontes: Correio Braziliense (2026) — Parque Nacional da Chapada Diamantina: 152 mil hectares, criado em 1985, três biomas, nascentes do Paraguaçu que abastecem Salvador, Morro do Pai Inácio; Estado de Minas/UAI (2026) com dados do IPHAN — os diamantes de Lençóis (1845–1871), as barracas brancas que deram nome à cidade, a Cachoeira da Fumaça e o Poço Encantado; eCycle e Defesa Civil — o que é cabeça d'água e os sinais de alerta (folhas na água, cachoeira mais forte, rio mudando de cor). A "Grande Ventania", a Vila Sempre-Viva e os personagens são ficção. História ilustrativa baseada nesses fatos.

⚠️ Na vida real: viu o rio mudar de cor, encher de folhas ou a cachoeira engrossar? Saia da água e suba pro alto na hora.

💬 E você? Moraria na Chapada? Comenta aí!
🔔 Me conta nos comentários onde a humanidade deveria recomeçar no próximo episódio.

#ese #chapadadiamantina #bahia #historiasanimadas #curiosidades #animação""",
    tags=['e se', 'e se a humanidade recomeçasse', 'chapada diamantina', 'bahia', 'cabeça d\'água', 'cachoeira da fumaça', 'garimpo', 'história animada', 'cenário hipotético', 'curiosidades'],
    thumb=dict(beat='b24', frac=0.6, text='O RIO MUDOU DE COR', text2='e ninguém tinha visto chuva'),
    chapters=[('b01', 'O rio que muda de cor'), ('b04', 'A Grande Ventania'), ('b09', 'Onde a água nasce'), ('b14', 'O preço da Chapada'), ('b18', 'A cabeça d\'água'), ('b21', 'O Morro do Vigia'), ('b23', 'O dia de sol'), ('b29', 'O final')],
)
BEATS = [
 # ---------- GANCHO ----------
 dict(id="b01", pre=0.6, post=0.4,
  text="Essa é a Vila Sempre-Viva, no coração da Bahia. O céu está azul, as crianças estão no rio… e não caiu [[y:uma gota de chuva]] o dia inteiro."),
 dict(id="b02", pre=0.2, post=0.3,
  text="Mas lá em cima, no Morro do Vigia, a Vitória acabou de ver uma coisa. O rio [[r:mudou de cor]]. E ela tem poucos minutos pra avisar todo mundo."),
 dict(id="b03", pre=0.1, post=0.5,
  text="Pra entender por que um rio pode ser perigoso num dia de sol, a gente precisa voltar seis anos."),
 # ---------- COMEÇO ----------
 dict(id="b04", pre=0.9, post=0.2,
  text="Seis anos antes, começa a Grande Ventania. Nessa história, furacões passam a bater no litoral do Brasil [[r:o ano inteiro]], e as cidades da costa ficam impossíveis de viver."),
 dict(id="b05", pre=0.1, post=0.3,
  text="As pessoas sobem pro interior, procurando um lugar alto, protegido, e com água. E um grupo chega à [[g:Chapada Diamantina]]."),
 dict(id="b06", pre=0.2, post=0.3,
  text="Num vale entre paredões de pedra, na beira de um rio, trezentas pessoas fundam a Vila Sempre-Viva. O nome vem de uma flor da região, que [[y:não murcha]] nem depois de colhida."),
 dict(id="b07", pre=0.1, post=0.2,
  text="Tem a Vitória, trinta anos, condutora de trilhas. O Seu Durval, setenta anos, garimpeiro a vida inteira. A doutora Sônia, médica. E o Bino, de dez anos."),
 dict(id="b08", pre=0.1, post=0.3,
  text="O Bino passa mais tempo dentro do rio do que em casa. O lugar preferido dele é uma pedra no meio da água, que ele chama de [[y:Pedra do Bino]]."),
 # ---------- VANTAGENS ----------
 dict(id="b09", pre=0.2, post=0.2,
  text="Primeira vantagem: água. O Parque Nacional da Chapada Diamantina tem mais de [[c:cento e cinquenta mil hectares]], e é ali que nasce o Paraguaçu, o rio que abastece Salvador."),
 dict(id="b10", pre=0.1, post=0.2,
  text="E a água daqui é cor de chá. Parece suja, mas é limpinha. Tem cachoeira pra todo lado. A mais famosa, a da Fumaça, tem uns [[c:trezentos e quarenta metros]] de queda livre. Com vento, a água vira névoa antes de chegar no chão."),
 dict(id="b11", pre=0.1, post=0.2,
  text="O parque junta três biomas: Caatinga, Cerrado e Mata Atlântica. Na vila, a horta sobe o morro [[g:em terraços]], e as casas são feitas da própria pedra da Chapada."),
 dict(id="b12", pre=0.1, post=0.2,
  text="O Seu Durval conta como a região nasceu. Em mil oitocentos e quarenta e cinco, acharam [[y:diamantes]] aqui. Por umas duas décadas, Lençóis foi a maior produtora de diamantes do mundo."),
 dict(id="b13", pre=0.1, post=0.3,
  text="Os garimpeiros dormiam em barracas brancas. Vistas de cima, pareciam lençóis estendidos. Por isso o nome da cidade. Hoje, o Seu Durval ri: [[y:diamante não se come]]."),
 # ---------- PREÇO ----------
 dict(id="b14", pre=0.2, post=0.2,
  text="Mas a Chapada cobra. O chão é pedra e areia, e quase nada cresce sem muito trabalho. Na seca, o capim fica dourado, e um descuido [[r:vira incêndio]]."),
 dict(id="b15", pre=0.1, post=0.2,
  text="Tem lugar que só dá pra chegar a pé, por trilha. E as grutas são tão bonitas quanto perigosas. No Poço Encantado, entre abril e setembro, o sol entra pelo teto e [[c:acende a água de azul]]."),
 dict(id="b16", pre=0.1, post=0.3,
  text="A vila cresce rápido. E as casas mais novas vão parar onde é mais fácil: [[y:na prainha]], bem na beira do rio. O Seu Durval balança a cabeça. Ninguém escuta."),
 # ---------- CTA MEIO ----------
 dict(id="b17", pre=0.1, post=0.4,
  text="E quase todo mundo que assiste ainda não é inscrito. Se você está curtindo a história do Bino e do Seu Durval, aperta o [[y:inscrever]] e deixa o like. É de graça, e é isso que faz o próximo vídeo sair."),
 # ---------- O PORÉM ----------
 dict(id="b18", pre=0.2, post=0.2,
  text="Só que [[r:tem um porém]]. Esses rios nascem lá no alto da serra. Quando cai uma chuva forte lá em cima, a água desce o vale de uma vez. Isso tem nome: [[r:cabeça d'água]]."),
 dict(id="b19", pre=0.1, post=0.2,
  text="É uma subida rápida e repentina do rio. Acontece principalmente no verão. E o pior: pode chegar [[r:num dia de sol]], porque a chuva caiu longe, onde ninguém viu."),
 dict(id="b20", pre=0.1, post=0.3,
  text="O Seu Durval ensina os sinais, os mesmos que a Defesa Civil ensina: [[y:folhas boiando]], a cachoeira ficando mais forte, e o rio mudando de cor. Viu qualquer um deles? Sai da água e sobe."),
 dict(id="b21", pre=0.2, post=0.2,
  text="Mas quem está dentro do rio nem sempre vê a tempo. Então a vila faz o Morro do Vigia. Lá do alto dá pra enxergar o rio chegando, e lá tem um sino e [[y:um rojão]]."),
 dict(id="b22", pre=0.1, post=0.3,
  text="A regra é simples: no verão, sempre tem alguém de vigia. Se o sino tocar ou o rojão estourar, todo mundo sai do rio e [[y:sobe pro Alto]], sem perguntar nada."),
 # ---------- CLÍMAX ----------
 dict(id="b23", pre=0.2, post=0.2,
  text="Agora, o dia de sol. Lá longe, atrás da serra, tem uma nuvem preta. Na vila, ninguém liga. O Bino está na pedra dele, no meio do rio, com os amigos."),
 dict(id="b24", pre=0.1, post=0.2,
  text="Lá no morro, a Vitória vê folhas descendo. A cachoeira engrossa. E a água cor de chá [[r:fica cor de barro]]. Ela não pensa duas vezes. Ela solta o rojão."),
 dict(id="b25", pre=0.1, post=0.2,
  text="O estrondo ecoa no vale. O sino não para. As crianças correm pra areia, e as famílias da prainha [[y:sobem pro Alto]]. Mas o Bino está longe da margem, e a água já está subindo em volta da pedra."),
 dict(id="b26", pre=0.1, post=0.2,
  text="O Seu Durval entra no rio com uma corda, até a água bater na cintura. Joga a corda. Na segunda vez, [[g:o Bino segura]]. E vem, puxado, contra a correnteza."),
 dict(id="b27", pre=0.1, post=0.2,
  text="Eles chegam na areia segundos antes. E aí vem o barulho. Uma parede de água barrenta, cheia de galhos, [[r:cobre a Pedra do Bino]] e entra nas casas da prainha."),
 dict(id="b28", pre=0.1, post=0.4,
  text="Em uma hora, o rio volta a baixar. As casas da beira ficam cheias de lama… mas [[g:ninguém se machuca]]. Porque alguém estava olhando, e todo mundo correu sem perguntar."),
 # ---------- FINAL ----------
 dict(id="b29", pre=0.2, post=0.3,
  text="Os anos passam. As casas da prainha sobem pro Alto. A areia virou lugar de brincar, não de morar. E no Morro do Vigia, quem toma conta do rio agora [[y:é o Bino]]."),
 dict(id="b30", pre=0.3, post=0.5,
  text="A humanidade não recomeçou na Chapada porque achou diamante. Recomeçou quando aprendeu que o rio [[y:sempre avisa]]. É só ter alguém olhando."),
 dict(id="b31", pre=0.2, post=1.2,
  text="E você? Já viu uma cabeça d'água, ou conhece os sinais? Comenta aqui. Se inscreve, deixa o like, e me conta onde a humanidade deveria recomeçar no próximo episódio. Até lá!"),
]
