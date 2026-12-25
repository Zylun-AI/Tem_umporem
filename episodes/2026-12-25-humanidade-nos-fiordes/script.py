# Roteiro: "E se a humanidade tivesse que recomeçar nos fiordes da Noruega?"
# Fontes: fjords.com (Christer Hoel) e Wikipedia "Tafjord" — 7 de abril de 1934, ~2 a 3 milhões de m³ de rocha caíram de ~700 m no Tafjorden,
#   onda de até ~62 m perto do deslizamento, ~16–17 m em Tafjord, ~40 mortos (Tafjord + Fjørå);
#   National Geographic (out/2023) — Åkernes: rachadura cresce até ~9 cm por ano, monitorada por lasers dia e noite (centro em Stranda, 2004);
#   um modelo prevê onda de até ~100 m; plano de evacuação na primeira aceleração;
#   Fjord Tours / Fjord Norway — Sognefjord, o mais longo da Noruega, ~205 km e ~1.300 m de profundidade;
#   Governo da Noruega (nov/2024) — o Brasil é o 2º maior mercado do bacalhau norueguês (só perde pra Portugal), comércio desde os anos 1800 (bacalhau por café).
# A "Fumaça Sem Fim", a Vila Cascata, a Pedra do Corvo, os sinos das cabras e os personagens são ficção.
META = dict(
    format='long',
    title='E se a humanidade tivesse que recomeçar nos fiordes da Noruega?',
    description="""E se a humanidade tivesse que recomeçar num lugar onde a montanha cai direto no mar? 🏔️🌊

A Marta é geóloga e mede rachaduras em montanhas. O Seu Arnaldo foi pescador a vida inteira em Laguna, Santa Catarina. A doutora Fabiana cuida da saúde da vila. E o Lucca, de dez anos, cuida das cabras… principalmente da Brigadeiro, a mais teimosa de todas.

⏱️ CAPÍTULOS
{CHAPTERS}

📚 Fontes: fjords.com e Wikipedia — o deslizamento de Tafjord, em 7 de abril de 1934, com milhões de metros cúbicos de rocha, ondas de até cerca de 62 m e cerca de 40 mortos; National Geographic (2023) — a rachadura de Åkernes, que cresce até uns 9 cm por ano e é vigiada por lasers dia e noite; Fjord Norway / Fjord Tours — o Sognefjord, com cerca de 205 km e mais de 1.300 m de profundidade; Governo da Noruega (2024) — o Brasil é o segundo maior comprador de bacalhau da Noruega. A "Fumaça Sem Fim", a Vila Cascata, a Pedra do Corvo e os personagens são ficção.

💬 E você? Teria coragem de morar num fiorde? Comenta aí!
🔔 Me conta nos comentários onde a humanidade deveria recomeçar no próximo episódio.

#ese #noruega #fiordes #tsunami #bacalhau #historiasanimadas #curiosidades #animação""",
    tags=['e se', 'e se a humanidade recomeçasse', 'noruega', 'fiordes', 'fiorde', 'tsunami', 'deslizamento', 'bacalhau', 'história animada', 'cenário hipotético', 'curiosidades'],
    thumb=dict(beat='b26', frac=0.8, text='A MONTANHA CAIU', text2='a humanidade nos fiordes'),
    chapters=[('b01', 'O sino'), ('b04', 'A Fumaça Sem Fim'), ('b06', 'Os fiordes'), ('b13', 'A Vila Cascata'), ('b17', 'O preço da montanha'), ('b20', 'A regra dos dez minutos'), ('b22', 'A noite da Pedra do Corvo'), ('b28', 'O final')],
)
BEATS = [
 # ---------- GANCHO ----------
 dict(id="b01", pre=0.6, post=0.4,
  text="Uma noite de tempestade num fiorde da Noruega. A luz da vila acabou de apagar. E do outro lado da água, a montanha começou a fazer um barulho que ninguém nunca tinha ouvido. [[r:Um estalo. Bem lá no alto.]]"),
 dict(id="b02", pre=0.2, post=0.3,
  text="Se aquela pedra cair no fiorde, ela vai levantar uma onda gigante. A vila inteira tem [[y:dez minutos pra subir o morro.]] No escuro. Na chuva."),
 dict(id="b03", pre=0.1, post=0.5,
  text="Pra entender como a humanidade foi parar nos fiordes, a gente precisa voltar seis anos."),
 # ---------- COMEÇO ----------
 dict(id="b04", pre=0.3, post=0.3,
  text="Nessa história, o mundo ficou tão quente e seco que os incêndios não paravam mais. Foi a Fumaça Sem Fim. [[r:Em metade do planeta, o céu ficou cinza o ano inteiro.]]"),
 dict(id="b05", pre=0.2, post=0.3,
  text="Os lugares frios e cheios de água viraram a última esperança. E um grupo de duzentos brasileiros foi parar [[y:num fiorde no oeste da Noruega.]]"),
 dict(id="b06", pre=0.3, post=0.3,
  text="Um fiorde é um vale que uma geleira gigante cavou há milhares de anos. Quando o gelo derreteu, [[c:o mar entrou.]] E ficou essa paisagem: montanha de pedra caindo direto dentro da água."),
 dict(id="b07", pre=0.2, post=0.3,
  text="O maior fiorde da Noruega, o Sognefjord, tem uns [[y:duzentos quilômetros de comprimento]] e, em alguns pontos, mais de mil e trezentos metros de profundidade."),
 dict(id="b08", pre=0.2, post=0.3,
  text="E apesar de ficar lá no norte, a costa da Noruega é bem menos gelada do que devia. Uma corrente quente do oceano passa ali do lado. [[g:O mar quase nunca congela.]]"),
 dict(id="b09", pre=0.2, post=0.3,
  text="A Marta era geóloga. O trabalho dela era um só: [[y:medir rachaduras em montanhas]] e descobrir quais delas podiam cair."),
 dict(id="b10", pre=0.2, post=0.3,
  text="O Seu Arnaldo tinha sido pescador a vida inteira em Laguna, Santa Catarina. [[g:Ele lia o mar só de olhar.]]"),
 dict(id="b11", pre=0.2, post=0.3,
  text="A doutora Fabiana cuidava da saúde da vila. E o Lucca, de dez anos, cuidava das cabras. [[c:Principalmente da Brigadeiro]], a mais teimosa de todas, que vivia subindo onde não devia."),
 dict(id="b12", pre=0.2, post=0.3,
  text="Cada cabra tinha um sininho no pescoço. Era só seguir o barulho [[y:que o Lucca achava todas]], até no meio da neblina."),
 # ---------- VANTAGENS ----------
 dict(id="b13", pre=0.3, post=0.3,
  text="Assim nasceu a Vila Cascata, do lado de uma cachoeira que despencava da montanha. [[g:Água limpa nunca faltou.]] E a força da água virou energia pra vila inteira."),
 dict(id="b14", pre=0.2, post=0.3,
  text="As casas ganharam telhado de grama, como as casas antigas da Noruega. A terra e a grama seguram o calor dentro de casa. [[c:É um cobertor em cima do telhado.]]"),
 dict(id="b15", pre=0.2, post=0.3,
  text="E o fiorde era cheio de peixe. O Seu Arnaldo ensinou a vila a pendurar o bacalhau pra secar no vento, [[y:do jeitinho que os noruegueses fazem há mil anos.]]"),
 dict(id="b16", pre=0.2, post=0.3,
  text="E sabe pra onde vai muito desse bacalhau hoje, na vida real? Pro Brasil. O Brasil é [[g:o segundo maior comprador de bacalhau da Noruega.]] Só perde pra Portugal."),
 # ---------- O PREÇO ----------
 dict(id="b17", pre=0.3, post=0.3,
  text="Mas tem um porém. Aquelas paredes de pedra parecem eternas. [[r:Não são.]] Água entra nas rachaduras, congela, aumenta, e vai abrindo a pedra devagarinho, ano após ano."),
 dict(id="b18", pre=0.2, post=0.3,
  text="Em 1934, num fiorde chamado Tafjord, milhões de metros cúbicos de pedra caíram de uns setecentos metros de altura [[r:direto dentro da água.]]"),
 dict(id="b19", pre=0.2, post=0.3,
  text="Perto da queda, a onda chegou a uns sessenta metros. Ela atravessou o fiorde e entrou nas vilas no meio da noite. [[r:Cerca de quarenta pessoas morreram.]]"),
 # ---------- A REGRA ----------
 dict(id="b20", pre=0.3, post=0.3,
  text="Hoje, na vida real, a Noruega vigia montanhas assim dia e noite. Numa delas, Åkernes, a rachadura cresce [[y:até uns nove centímetros por ano]], e lasers medem cada milímetro."),
 dict(id="b21", pre=0.2, post=0.3,
  text="A Marta achou uma rachadura parecida na montanha do outro lado: a Pedra do Corvo. Ela pôs sensores lá em cima e criou a regra da vila: [[y:tocou a sirene, todo mundo pro Morro da Igreja.]] Em dez minutos."),
 # ---------- A NOITE ----------
 dict(id="b22", pre=0.3, post=0.3,
  text="No sexto outono veio a maior tempestade que a vila já tinha visto. Um raio caiu na linha de energia. [[r:A vila apagou. E a sirene também.]]"),
 dict(id="b23", pre=0.2, post=0.3,
  text="Mas o tablet da Marta ainda tinha bateria. E os sensores lá em cima [[r:começaram a disparar.]] A rachadura estava andando centímetros por minuto."),
 dict(id="b24", pre=0.2, post=0.3,
  text="Sem sirene, o Seu Arnaldo correu até a igrejinha [[y:e tocou o sino com toda a força.]] Só que no escuro, ninguém achava a trilha do morro."),
 dict(id="b25", pre=0.2, post=0.3,
  text="Foi aí que o Lucca soltou as cabras. A Brigadeiro saiu na frente, subindo a trilha que ela conhecia de cor. [[g:E a vila inteira subiu seguindo o barulho dos sininhos.]]"),
 dict(id="b26", pre=0.2, post=0.3,
  text="Oito minutos depois, o último morador chegou lá em cima. E a Pedra do Corvo [[r:desabou dentro do fiorde.]]"),
 dict(id="b27", pre=0.2, post=0.3,
  text="A onda atravessou a água e varreu a beira da vila. Levou barcos, o cais e as casas de baixo. [[g:Mas não levou ninguém.]] Duzentos de duzentos."),
 # ---------- FINAL ----------
 dict(id="b28", pre=0.3, post=0.3,
  text="A vila foi reconstruída lá no alto, onde nenhuma onda chega. E na torre da igrejinha, do lado do sino, [[y:ficou pendurado o sininho da Brigadeiro.]]"),
 dict(id="b29", pre=0.2, post=0.3,
  text="Na vida real, a Noruega tem milhares de pessoas morando perto de montanhas assim. E elas confiam em três coisas: [[c:ciência, sirene e um plano que todo mundo conhece.]]"),
 dict(id="b30", pre=0.2, post=0.4,
  text="Porque a natureza quase sempre avisa antes. [[g:O segredo é ter alguém escutando.]]"),
 dict(id="b31", pre=0.3, post=1.2,
  text="E você? Teria coragem de morar num fiorde? Comenta aí. Se inscreve no canal pra não perder o próximo. E me conta onde a humanidade deveria recomeçar no próximo episódio."),
]
