# Roteiro: "E se a humanidade tivesse que recomeçar numa lua onde dá pra voar?" (Titã, lua de Saturno)
# Fontes:
# NASA Science, "Titan: Facts": maior que Mercúrio; −179 °C; dia de 15 dias e 22 h; ano de ~29 anos; estações de +7 anos; tempestades de metano; dunas como pó de café; lagos de metano/etano.
# The Planetary Society, "What would it be like to stand on the surface of Titan?": pressão ~1,5x; gravidade 14% da Terra; céu alaranjado; a névoa esconde Saturno; precisa de roupa muito bem isolada.
# xkcd What If nº 30 (Randall Munroe, físico): em Titã humanos voariam com a força dos músculos; o frio é o problema.
# Astronomy (2015), gotas de chuva em Titã: quase 1 cm, caem a ~1,6 m/s. Astronomy, "What does Titan smell like?": amêndoa amarga, gasolina, peixe em decomposição.
# Scientific American, "How to surf on Saturn's moon Titan": metano com ~metade da densidade da água, uma pessoa afundaria; ondas altas com vento.
# Wikipedia, Climate of Titan (tempestades perto do equinócio, a cada ~15 anos) e Colonization of Titan (centenas de vezes mais hidrocarbonetos líquidos que as reservas de petróleo e gás da Terra).
# NASA (2024), missão Dragonfly: lançamento previsto pra julho de 2028, chegada em 2034, oito rotores.
# Lorenz, Lunine e McKay (1997), "Titan under a red giant sun": o Sol gigante vermelho e Titã daqui a bilhões de anos.
# O inchaço adiantado do Sol, a Vila Passarinho, a Libélula reencontrada (e a câmera consertada) e os personagens são ficção.
META = dict(
    format='long',
    title='E se a humanidade tivesse que recomeçar numa lua onde dá pra voar?',
    description="""E se o último lugar da humanidade fosse uma lua onde qualquer pessoa consegue voar… batendo os braços? 🪽🪐

A Bianca pulava de parapente em Minas. O Seu Osório costurou asa de anjo pra escola de samba por vinte anos, e agora as asas dele funcionam de verdade. A vila inteira voa, menos um menino de dez anos que morre de medo de altura. O nome dele? Ícaro.

⏱️ CAPÍTULOS
{CHAPTERS}

📚 Fontes: NASA Science (Titan: Facts; missão Dragonfly); The Planetary Society (como seria ficar de pé em Titã); What If / xkcd (voar em Titã com a força dos músculos); revista Astronomy (chuva e cheiro de Titã); Scientific American (por que você afundaria num lago de Titã); Lorenz, Lunine e McKay, 1997 (Titã e o Sol gigante vermelho); Wikipedia (clima e colonização de Titã).

⚠️ Na vida real o Sol só vai inchar daqui a uns cinco bilhões de anos. O resto da história (a Vila Passarinho, os personagens e a Libélula perdida) é ficção.

💬 Você teria coragem de pular? Comenta!

#ese #titã #saturno #espaço #historiasanimadas #curiosidades #animação""",
    tags=['e se', 'e se a humanidade recomeçasse', 'titã', 'lua de saturno', 'saturno', 'voar', 'espaço', 'dragonfly nasa', 'história animada', 'cenário hipotético', 'curiosidades', 'astronomia'],
    thumb=dict(beat='b14', frac=0.975, text='AQUI VOCÊ VOA', text2='e isso é ciência'),
    chapters=[('b01', 'O salto'), ('b04', 'O Sol inchou'), ('b07', 'Bem-vindo a Titã'), ('b13', 'Aqui você voa'), ('b17', 'O menino que andava'), ('b19', 'O olho na areia'), ('b22', 'A regra'), ('b25', 'A tempestade'), ('b30', 'Sorria e acene'), ('b34', 'O final')],
)
BEATS = [
 # ---------- GANCHO ----------
 dict(id="b01", pre=0.8, post=0.3, text="Um menino de dez anos tá correndo no escuro, na direção de um precipício. Ele não tem paraquedas. Não tem avião. Ele só tem [[y:um par de asas costuradas à mão.]]"),
 dict(id="b02", pre=0.2, post=0.4, text="Lá embaixo, um lago onde [[r:ninguém consegue nadar.]] Na frente, uma tempestade que só aparece de quinze em quinze anos. E o nome dele, pra piorar… [[y:é Ícaro.]]"),
 dict(id="b03", pre=0.2, post=0.5, text="Só tem um porém. O Ícaro [[r:morre de medo de altura.]] E pra entender por que ele vai pular mesmo assim, a gente precisa voltar uns anos… e ir pra [[c:bem longe daqui.]]"),
 # ---------- COMEÇO ----------
 dict(id="b04", pre=0.3, post=0.3, text="Nessa história, o problema foi o Sol. Ele começou a inchar, igual bolo no forno. Na vida real, isso só vai acontecer daqui a uns cinco bilhões de anos. [[r:Aqui, foi numa terça-feira.]]"),
 dict(id="b05", pre=0.2, post=0.3, text="A Terra virou uma chapa de pastel. A humanidade precisava de um lugar longe do Sol. Muito longe. Aí alguém apontou pra Saturno e perguntou: [[y:e aquela bolinha laranja ali?]]"),
 dict(id="b06", pre=0.2, post=0.4, text="Era Titã, a maior lua de Saturno. Ela é maior que o planeta Mercúrio. E tem uma coisa que nenhuma outra lua tem: [[c:um ar grosso de verdade.]] Duzentas pessoas toparam."),
 dict(id="b07", pre=0.4, post=0.3, text="Primeira boa notícia: a pressão do ar lá é só uma vez e meia a da Terra. Então ninguém precisa daquela roupa inflada de astronauta. Só de uma máscara de oxigênio… [[y:e um casaco.]]"),
 dict(id="b08", pre=0.2, post=0.3, text="Um casaco [[c:muito]] bom. Porque lá fora faz cento e setenta e nove graus [[c:abaixo de zero.]] O chão é de gelo, duro igual pedra. E se a sua casa esquentar demais… [[r:ela afunda.]] Por isso toda casa tem pernas."),
 dict(id="b09", pre=0.2, post=0.3, text="O céu é laranja o dia inteiro. Aliás, o dia dura quase dezesseis dos nossos. E cada estação dura mais de sete anos. Tinha criança na vila que [[g:nunca tinha visto uma primavera.]]"),
 dict(id="b10", pre=0.2, post=0.3, text="E lá também chove! Só que não é água. É metano: o gás encanado do fogão, só que líquido. Cada gota tem quase um centímetro, e cai tão devagar… [[y:que dá pra desviar andando.]]"),
 dict(id="b11", pre=0.2, post=0.3, text="Tem rio, tem praia, tem lago. Tudo combustível. São centenas de vezes mais do que todo o petróleo e gás da Terra. E sabe quanto vale o litro? [[r:Nada.]] Sem oxigênio no ar, nem fósforo acende."),
 dict(id="b12", pre=0.2, post=0.3, text="E tem o cheiro. Os cientistas já calcularam: uma mistura de amêndoa amarga, gasolina… e [[r:peixe podre.]] Toda vez que alguém chegava em casa, vinha o grito: [[y:deixa esse casaco lá fora!]]"),
 # ---------- VOAR ----------
 dict(id="b13", pre=0.3, post=0.4, text="Mas a Vila Passarinho tinha uma coisa que pagava tudo isso. Em Titã, você pesa sete vezes menos. E o ar é bem mais grosso. Junta as duas coisas, amarra um par de asas no braço… [[y:e você voa.]]"),
 dict(id="b14", pre=0.2, post=0.4, text="Voa de verdade! Batendo o braço, igual passarinho. Isso não é invenção nossa, não. Os físicos já fizeram essa conta: em Titã, [[g:a força do músculo dá.]]"),
 dict(id="b15", pre=0.2, post=0.3, text="Quem ensinava era a Bianca, que pulava de parapente em Minas Gerais. E quem fazia as asas era o Seu Osório. Foram vinte anos de carnaval, costurando asa de anjo pra escola de samba. [[y:Só que agora elas funcionavam.]]"),
 dict(id="b16", pre=0.2, post=0.3, text="Em um ano, ninguém mais andava. Criança voava pra escola. Carteiro voava. E a Doutora Amália fazia consulta em casa… [[c:pela janela.]]"),
 # ---------- O MENINO ----------
 dict(id="b17", pre=0.3, post=0.3, text="Todo mundo voava, menos dois. O Seu Osório, que dizia que já tava velho pra essas coisas. E o Ícaro. E com esse nome… [[r:imagina as piadas.]]"),
 dict(id="b18", pre=0.2, post=0.3, text="Ele tinha asa, sim. O Seu Osório fez uma só pra ele: amarela, cheia de lantejoula. Mas ela ficava na parede, [[r:novinha, sem uso.]] Era só olhar pra baixo, e a perna do Ícaro virava gelatina."),
 dict(id="b19", pre=0.2, post=0.4, text="Então ele andava. E foi andando sozinho, lá no meio das dunas, que ele viu uma coisa enterrada na areia. [[y:Era um olho. Olhando pra ele.]]"),
 dict(id="b20", pre=0.2, post=0.3, text="Era um drone velho, do tamanho de um carro, com oito hélices. A NASA tá construindo um desses de verdade, pra chegar em Titã em dois mil e trinta e quatro. Ele se chama Dragonfly. [[c:Em português: libélula.]]"),
 dict(id="b21", pre=0.2, post=0.3, text="O Ícaro limpou a areia, trocou um fio… e a Libélula acordou! A bateria dela era velha. Ela voava um pouquinho, e dormia três dias. Mas seguia o menino pra todo canto, [[g:igual cachorro. Com hélice.]]"),
 # ---------- O PREÇO ----------
 dict(id="b22", pre=0.3, post=0.3, text="Só que voar era tão fácil que a vila foi perdendo o medo. E tinha uma regra, escrita bem grande no Poleiro, de onde todo mundo pulava: [[r:choveu, não voa.]] Asa molhada pesa."),
 dict(id="b23", pre=0.2, post=0.3, text="E cair no lago era o pior. O metano líquido é bem mais leve que a água. Você não boia. [[r:Você afunda igual pedra.]] Por isso, pra atravessar o lago, [[y:só de barco.]] E a vila só tinha um."),
 dict(id="b24", pre=0.2, post=0.3, text="Aí, um dia, chegou a primavera. A primeira que a vila via! Teve festa, teve bolo. E a Bianca pegou o barco, com mais cinco pessoas, pra buscar gelo limpinho do outro lado do lago. [[r:E o céu começou a escurecer.]]"),
 # ---------- CLÍMAX ----------
 dict(id="b25", pre=0.3, post=0.3, text="É que em Titã é justo nessa virada de estação que vêm as grandes tempestades. E vento, num ar grosso daquele, [[r:empurra igual caminhão.]] O motor do barco apagou. E o rádio também."),
 dict(id="b26", pre=0.2, post=0.4, text="Da praia, só dava pra ver uma luzinha, indo embora. Alguém precisava levar uma corda até lá. Outro barco, não tinha. Nadando, impossível. E voando… [[r:as asas da vila inteira tavam encharcadas.]]"),
 dict(id="b27", pre=0.3, post=0.6, text="Todas… menos uma. Amarela, cheia de lantejoula… [[y:pendurada na parede.]]"),
 dict(id="b28", pre=0.2, post=0.5, text="Era tamanho de criança. Não servia em mais ninguém. O Ícaro olhou pra asa, olhou pra tempestade, e falou bem baixinho: Seu Osório… [[r:eu não consigo.]]"),
 dict(id="b29", pre=0.2, post=0.5, text="E o Seu Osório contou um segredo: eu desfilei vinte anos em cima de carro alegórico. Doze metros de altura. Morrendo de medo, [[r:em todos eles.]] Sabe o que eu fazia? [[y:Eu sorria… e acenava.]]"),
 dict(id="b30", pre=0.4, post=0.5, text="E aí a gente volta pro começo. O menino. O precipício. A corda amarrada na cintura. A Libélula gastou o finzinho da bateria pra voar na frente, e [[c:acendeu o farol.]] E o Ícaro… [[y:pulou.]]"),
 dict(id="b31", pre=0.4, post=0.4, text="Ele caiu um metro. Cinco metros. Dez. Aí ele abriu os braços… e o ar grosso de Titã fez o que faz com todo mundo. [[g:Segurou.]]"),
 dict(id="b32", pre=0.3, post=0.5, text="Lá no barco, ninguém enxergava mais nada. Aí, no meio da névoa, apareceu uma luz. E atrás da luz, um menino todo torto, batendo asa, com um sorriso congelado na cara… [[y:e acenando.]]"),
 dict(id="b33", pre=0.2, post=0.5, text="Amarraram a corda. E na praia a vila inteira puxou. Só que em Titã ninguém pesa quase nada, e todo mundo escorregava. Então um segurou no outro, fincou o pé no gelo… [[g:e os seis voltaram pra casa.]]"),
 # ---------- FINAL ----------
 dict(id="b34", pre=0.3, post=0.5, text="A Libélula pousou na praia, e o farol apagou. O Ícaro sentou do lado dela, e esperou. Um dia. Dois dias. No terceiro… [[g:o olho abriu.]]"),
 dict(id="b35", pre=0.3, post=0.3, text="Os anos passam. Agora são três vilas, com torre de pouso e um galpão enorme, só pra secar asa. E no Poleiro tem uma placa nova. [[y:Tá com medo? Sorria e acene.]]"),
 dict(id="b36", pre=0.2, post=0.6, text="Só faltava uma pessoa. Um dia o Ícaro entrou na oficina com um par de asas que ele mesmo costurou. Todo torto. E tamanho de adulto. O Seu Osório subiu no Poleiro, olhou pra baixo, engoliu seco… [[g:sorriu. E acenou.]]"),
 dict(id="b37", pre=0.3, post=1.2, text="Ah, e só mais um porém. Em Titã, a névoa esconde Saturno. Ninguém da vila nunca tinha visto. Mas a câmera da Libélula enxergava através dela. E uma noite, ela mostrou pro Ícaro o que tava ali em cima… [[c:o tempo todo.]]"),
 dict(id="b38", pre=0.3, post=1.2, text="E você? Teria coragem de pular? Comenta aqui. Se inscreve, deixa o like, e me conta onde a humanidade deveria recomeçar no próximo episódio. Até lá!"),
]
