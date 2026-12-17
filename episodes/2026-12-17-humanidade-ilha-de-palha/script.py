# Roteiro: "E se a humanidade tivesse que recomeçar numa ilha feita de palha?"
# Fontes:
# Wikipedia, "Uru people": base de raízes (khili) de 1 a 2 m de grossura amarradas com corda e cobertas de camadas de totora; presas com cordas a estacas de eucalipto no fundo;
#   junco novo a cada ~2 semanas a 3 meses; ilha dura ~25 anos; fogão sobre pedras; parte branca da totora é comida; torres de vigia; painéis solares; em 1986 uma grande tempestade devastou as ilhas; serras de 1,5 m.
# Field Study of the World, "Uros Floating Islands of Lake Titicaca": camadas em direções alternadas; palha nova a cada ~2 semanas; 60 a 70 ilhas.
# Discover Magazine (2023), "Visit the Artificial Islands Floating on Lake Titicaca": quando duas famílias brigam, podem cortar o seu pedaço da ilha e prender em outro lugar; incêndios.
# Smithsonian Magazine (2015): tempestade de 1986; ilhas podem ser levadas pelo lago.
# Kon-Tiki Museum, "Ra (1969) / Ra II (1970)": barco de papiro feito por quatro aimarás do lago Titicaca; Marrocos–Barbados, 6.100 km em 57 dias.
# Victor M. Ponce (SDSU), "Lake Titicaca": ~3.810 m de altitude, ~8.500 km²; ar sobre o lago entre 0 °C e 16 °C. São Paulo (IBGE) ~1.521 km² → mais de 5 vezes.
# A "Grande Soneca", a Vila Balaio e os personagens são ficção.
META = dict(
    format='long',
    title='E se a humanidade tivesse que recomeçar numa ilha feita de palha?',
    description="""E se a humanidade tivesse que morar numa ilha sem terra nenhuma, toda trançada à mão, flutuando num lago a 3.800 metros de altura? 🌾🏝️

A Malu constrói barcos. O Seu Eurico fez balaio a vida inteira. A Dona Nayra nasceu numa ilha dessas. A Lila tem nove anos. E o Sargento é um galo que canta às três da manhã… todo santo dia. Uma briga boba vai cortar a ilha deles ao meio, com serrote e tudo. E aí vem a tempestade.

⏱️ CAPÍTULOS
{CHAPTERS}

📚 Fontes: Wikipedia (Uru people); Discover Magazine (2023); Smithsonian Magazine (2015); Field Study of the World; Museu Kon-Tiki (expedição Ra II, 1970); Victor M. Ponce, SDSU (Lake Titicaca).

⚠️ A Grande Soneca, a Vila Balaio e os personagens são ficção. As ilhas flutuantes de totora existem de verdade: são obra do povo Uros, no Peru.

💬 Você cortava a ilha ou aguentava o galo? Comenta!

#ese #titicaca #uros #ilhaflutuante #historiasanimadas #curiosidades #animação""",
    tags=['e se', 'e se a humanidade recomeçasse', 'ilha de palha', 'ilha flutuante', 'uros', 'lago titicaca', 'totora', 'peru', 'bolívia', 'andes', 'história animada', 'cenário hipotético', 'curiosidades'],
    thumb=dict(beat='b23', frac=0.45, text='CORTARAM A ILHA', text2='por causa de um galo'),
    chapters=[('b01', 'A ilha de palha'), ('b04', 'A Grande Soneca'), ('b08', 'O segredo dos Uros'), ('b12', 'A Vila Balaio'), ('b14', 'A vida na palha'), ('b17', 'O preço'), ('b20', 'A briga do galo'), ('b25', 'A tempestade'), ('b30', 'Cocoricó'), ('b36', 'O final')],
)
BEATS = [
 # ---------- GANCHO ----------
 dict(id="b01", pre=0.6, post=0.4, text="Essa ilha não tem terra. Não tem pedra, não tem areia. O chão, as casas, os barcos… é tudo feito [[y:de palha.]]"),
 dict(id="b02", pre=0.2, post=0.3, text="E nessa noite, no meio da pior tempestade, metade da ilha sumiu no escuro. Porque três dias antes, os moradores brigaram… [[r:e cortaram a ilha ao meio.]] Com um serrote."),
 dict(id="b03", pre=0.1, post=0.5, text="E o pior: a briga foi por causa [[y:de um galo.]] Pra entender essa história, a gente precisa voltar cinco anos."),
 # ---------- COMEÇO ----------
 dict(id="b04", pre=0.3, post=0.3, text="Nessa história, tudo começou com a Grande Soneca. Uma planta nova espalhou no vento um pólen que dava sono. [[r:Muito sono.]] Gente dormia na fila, no ponto de ônibus, no meio da rua… e só acordava semanas depois."),
 dict(id="b05", pre=0.2, post=0.3, text="O pólen cobriu campo, cidade, floresta. Só tinha um jeito de escapar: ir pro meio de uma água tão grande… [[c:que o pólen caía antes de chegar.]]"),
 dict(id="b06", pre=0.2, post=0.3, text="Os sobreviventes subiram os Andes até o lago Titicaca, entre o Peru e a Bolívia. Ele fica a [[y:três mil e oitocentos metros de altura.]] E é mais de cinco vezes maior que a cidade de São Paulo."),
 dict(id="b07", pre=0.2, post=0.3, text="Só tem um porém. No meio do lago [[r:não existe terra]] pra construir nada. Só um junco comprido, que nasce dentro da água. A totora."),
 dict(id="b08", pre=0.2, post=0.3, text="Mas tem um povo que resolveu esse problema faz séculos. Os Uros. Eles constroem [[g:a própria ilha]], de totora. E a Dona Nayra, que nasceu numa dessas, ensinou todo mundo."),
 dict(id="b09", pre=0.2, post=0.3, text="A receita é assim. Primeiro, blocos enormes de raiz de totora, com até dois metros de grossura. Raiz boia igual [[y:a uma rolha.]] Aí é só amarrar um bloco no outro."),
 dict(id="b10", pre=0.2, post=0.3, text="Depois vem a palha. Uma camada deitada pra um lado, outra camada pro outro, até ficar firme e fofo. Andar ali é igual [[c:andar num colchão.]]"),
 dict(id="b11", pre=0.2, post=0.3, text="E por último, a parte mais importante: estacas no fundo do lago, e corda. Muita corda. Porque ilha que boia… [[r:também vai embora.]]"),
 dict(id="b12", pre=0.2, post=0.3, text="Assim nasceu a Vila Balaio, com cento e vinte pessoas. Quem cuidava das cordas era a Malu, que construía barcos. E quem trançava as casas era o Seu Eurico, que fez balaio [[y:a vida inteira.]]"),
 dict(id="b13", pre=0.2, post=0.3, text="Tinha também a Lila, de nove anos. E o Sargento. O Sargento era o galo do Seu Eurico… [[y:e tinha certeza de que mandava na ilha.]]"),
 # ---------- VANTAGENS ----------
 dict(id="b14", pre=0.3, post=0.3, text="E viver em cima da palha tinha vantagens. A totora vira parede, telhado, cama, barco… e até lanche. A pontinha branca [[g:dá pra comer.]]"),
 dict(id="b15", pre=0.2, post=0.3, text="E os barcos são bons de verdade. Em 1970, quatro construtores desse lago fizeram um barco de papiro que [[y:atravessou o oceano Atlântico.]] Seis mil e cem quilômetros, em cinquenta e sete dias."),
 dict(id="b16", pre=0.2, post=0.3, text="A família cresceu? É só amarrar mais um bloco no quintal. Enjoou da vista? [[c:Muda a ilha de lugar.]] E com Sol forte o dia inteiro, os painéis davam luz pra todo mundo."),
 # ---------- O PREÇO ----------
 dict(id="b17", pre=0.3, post=0.3, text="Só que uma ilha dessas nunca fica pronta. Embaixo, a água vai apodrecendo a palha. Então, a cada duas semanas, tem que pôr [[y:uma camada nova]] por cima. Parou de cuidar… [[r:afundou.]]"),
 dict(id="b18", pre=0.2, post=0.3, text="E fogo em cima de palha? Qualquer faísca era um perigo. Por isso o fogão ficava em cima de pedra, com [[c:um balde de água]] sempre do lado."),
 dict(id="b19", pre=0.2, post=0.2, text="E ainda tinha o frio. De noite, a temperatura chegava perto de zero. Todo mundo dormia mal… e acordava pior. Porque às três da manhã, [[r:em ponto…]]"),
 # ---------- A BRIGA ----------
 dict(id="b20", pre=0.9, post=0.3, text="O Sargento cantava. [[y:Toda santa noite.]] A Malu reclamou. O Seu Eurico disse que galo é assim mesmo. E a Malu respondeu: [[r:ou o galo, ou eu.]]"),
 dict(id="b21", pre=0.2, post=0.3, text="Em uma semana, a vila inteira tinha escolhido um lado. Quem era do galo não falava com quem era do sono. [[r:E ninguém pedia desculpa.]]"),
 dict(id="b22", pre=0.2, post=0.3, text="Aí alguém lembrou de uma coisa que os Uros fazem de verdade. Quando duas famílias brigam feio, uma delas pode [[y:cortar o seu pedaço da ilha]] e ir morar em outro canto."),
 dict(id="b23", pre=0.2, post=0.3, text="Então pegaram o serrote. A Malu puxava de um lado, o Seu Eurico puxava do outro. Foi um dia inteiro serrando. E foi [[r:a última coisa que eles fizeram juntos.]]"),
 dict(id="b24", pre=0.2, post=0.4, text="De tardinha, a ilha eram duas. A Lila ficou de um lado. O Sargento, do outro. A Dona Nayra olhou praquilo e só disse: [[y:cortar é a parte fácil.]]"),
 # ---------- A TEMPESTADE ----------
 dict(id="b25", pre=0.3, post=0.3, text="Três dias depois, o céu ficou preto. O Titicaca parece calmo, mas é quase um mar. Em 1986, uma tempestade de verdade [[r:arrasou as ilhas dos Uros.]]"),
 dict(id="b26", pre=0.2, post=0.3, text="E meia ilha não é igual a uma ilha inteira. É metade do peso, metade das cordas, metade dos braços. Do lado do Seu Eurico, uma corda arrebentou. Depois outra. [[r:Depois todas.]]"),
 dict(id="b27", pre=0.2, post=0.3, text="A Malu viu as luzes do outro lado indo embora… ficando pequenas… até sumir. Do lado dela, tudo firme. Ela podia ficar quieta, [[c:e dormir sem galo pra sempre.]]"),
 dict(id="b28", pre=0.4, post=0.3, text="Ela olhou pro escuro. E gritou: [[g:pega todas as cordas!]] Vinte pessoas pularam nos barcos. E ninguém perguntou de que lado era."),
 dict(id="b29", pre=0.2, post=0.3, text="Só que no meio do lago, de noite, com chuva na cara, não dá pra ver nem a ponta do remo. [[r:Pra que lado?]] Eles podiam passar do lado da ilha e nem perceber."),
 dict(id="b30", pre=0.2, post=0.4, text="Aí, bem longe, no meio do vento… [[y:cocoricó!]] Eram três da manhã. [[g:Em ponto.]]"),
 dict(id="b31", pre=0.2, post=0.3, text="Nunca um galo foi tão bonito. O Sargento cantava, eles viravam. Cantava de novo, eles remavam mais forte. Até que uma luz [[g:apareceu na chuva.]]"),
 dict(id="b32", pre=0.2, post=0.3, text="A metade do Seu Eurico estava se desmanchando, com sessenta pessoas em cima. Ele segurava a beirada com as próprias mãos. A Malu jogou a corda e gritou: [[y:desculpa pelo galo!]]"),
 dict(id="b33", pre=0.2, post=0.3, text="Amarraram os barcos na ilha e remaram contra o vento. Quem tinha ficado em casa puxava a corda. Metro por metro, braço por braço… [[g:até as duas metades se encostarem.]]"),
 dict(id="b34", pre=0.2, post=0.3, text="E aí veio a parte difícil: costurar uma ilha. O Seu Eurico ensinou o ponto do balaio, [[y:o mesmo que aprendeu com a mãe.]] Cento e vinte pessoas costurando, até o Sol nascer."),
 dict(id="b35", pre=0.8, post=0.6, text="De manhã, o Sargento subiu no telhado e cantou. [[g:Ninguém reclamou.]]"),
 # ---------- FINAL ----------
 dict(id="b36", pre=0.3, post=0.3, text="Os anos passam. Hoje são quase vinte ilhas, com escola, horta e até um campinho de futebol que boia. A Lila cresceu, e é ela que [[y:ensina a dar os nós.]]"),
 dict(id="b37", pre=0.2, post=0.3, text="E no meio da primeira ilha ainda dá pra ver a costura, torta, de ponta a ponta. O serrote ficou pendurado ali do lado, com uma placa: [[y:só depois do café.]]"),
 dict(id="b38", pre=0.3, post=0.5, text="A humanidade não sobreviveu no lago porque a palha era forte. Um fio de palha sozinho arrebenta com dois dedos. [[y:O que segura é o trançado.]]"),
 dict(id="b39", pre=0.2, post=1.2, text="E você? Cortava a ilha, ou aguentava o galo? Comenta aqui. Se inscreve, deixa o like, e me conta onde a humanidade deveria recomeçar no próximo episódio. Até lá!"),
]
