# Roteiro: "E se a humanidade tivesse que recomeçar no tempo dos dinossauros?"
# Fontes:
# AGU (2020), "Ancient shell shows days were half-hour shorter 70 million years ago": dia de 23h30, ano de 372 dias (concha de rudista).
# Smithsonian Magazine (Riley Black, 2024), "No, Dinosaurs Did Not Trudge Through Thick Rainforests": paisagem aberta, pisoteada e comida pelos dinossauros grandes; coníferas.
# USDA Forest Service FS-1224 (2023), "Last of the Dinosaurs" (Hell Creek): clima quente e úmido; samambaia, sequoia, palmeira, magnólia; a maioria dos mamíferos menor que um coelho.
# National Geographic (2017), pterossauros: quetzalcoatlo quase da altura de uma girafa, 35 pés (10,7 m) de envergadura.
# University of Manchester (Sellers et al., PeerJ 2017): T. rex não corria, os ossos das pernas não aguentariam. HowStuffWorks: 12 m, ~7,7 t, mordida ~6,5 t, ~12 mph (19 km/h) andando.
# Mental Floss / Gizmodo (Stevens 2006): T. rex enxergava muito bem, não só o que se mexe; bulbo olfativo grande = olfato comparável ao de um urubu.
# Utrecht University / Naturalis (2024): 5 tricerátops que viveram e morreram juntos, no Wyoming. NHM Dino Directory: tricerátops de 9 m, ~5,5 t.
# National Geographic (2022): asteroide de ~10 km, 66 milhões de anos atrás, +75% das espécies.
# O "Grande Freezer", a Porta, a Vila Samambaia e os personagens são ficção. A defesa em parede dos tricerátops é imaginação da história.
META = dict(
    format='long',
    title='E se a humanidade tivesse que recomeçar no tempo dos dinossauros?',
    description="""E se o único lugar quente que sobrou pra humanidade fosse… o passado? 🦖🌋

A Alice passou a vida estudando osso, e agora os ossos têm pele. O Seu Jacinto cuidou de elefante por trinta anos. O Tuca tem dez anos, e achou um ovo. E a Bolota é uma tricerátops que come a horta inteira… duas vezes. Um dia a vila vota pra mandar ela embora. Aí alguém acende uma churrasqueira de noite.

⏱️ CAPÍTULOS
{CHAPTERS}

📚 Fontes: AGU (2020, duração do dia no Cretáceo); Smithsonian Magazine (2024); USDA Forest Service, Last of the Dinosaurs (2023); National Geographic (2017 e 2022); Universidade de Manchester (Sellers et al., PeerJ 2017); Mental Floss (visão do T. rex, Stevens 2006); Universidade de Utrecht / Naturalis (2024); Museu de História Natural de Londres.

⚠️ O Grande Freezer, a Porta, a Vila Samambaia e os personagens são ficção. Ninguém sabe se os tricerátops se defendiam em grupo: isso é imaginação da nossa história.

💬 Você votava pra Bolota ficar ou ir embora? Comenta!

#ese #dinossauros #trex #triceratops #historiasanimadas #curiosidades #animação""",
    tags=['e se', 'e se a humanidade recomeçasse', 'dinossauros', 'tempo dos dinossauros', 'tiranossauro rex', 't rex', 'tricerátops', 'cretáceo', 'viagem no tempo', 'história animada', 'cenário hipotético', 'curiosidades'],
    thumb=dict(beat='b02', frac=0.5, text='NÃO SE MEXE?!', text2='humanos x dinossauros'),
    chapters=[('b01', 'Duas da manhã'), ('b04', 'O Grande Freezer'), ('b07', 'O Cretáceo'), ('b10', 'A Vila Samambaia'), ('b15', 'O ovo'), ('b18', 'O preço'), ('b22', 'A votação'), ('b25', 'O cheiro'), ('b29', 'A panela'), ('b33', 'O final')],
)
BEATS = [
 # ---------- GANCHO ----------
 dict(id="b01", pre=0.8, post=0.3, text="Duas da manhã. A cerca da vila acabou de quebrar. E quem tá entrando tem doze metros, mais de sete toneladas… [[r:e muita fome.]]"),
 dict(id="b02", pre=0.2, post=0.4, text="E o Tuca, de dez anos, tá parado bem na frente dele. Sem piscar. Porque ele ouviu dizer que, se você não se mexer, [[y:o tiranossauro não te vê.]]"),
 dict(id="b03", pre=0.2, post=0.5, text="Só tem um porém. [[r:Isso é mentira.]] E pra entender essa noite, a gente precisa voltar três anos. Ou melhor… avançar [[c:uns sessenta e tantos milhões.]]"),
 # ---------- COMEÇO ----------
 dict(id="b04", pre=0.3, post=0.3, text="Nessa história, tudo começou com o Grande Freezer. O Sol foi enfraquecendo, igual lâmpada velha. Nevou em Cuiabá. O mar congelou. E o frio [[r:não ia mais embora.]]"),
 dict(id="b05", pre=0.2, post=0.3, text="Sobrou uma saída: uma máquina que acabou de ser inventada, [[c:a Porta.]] Ela não levava pra outro lugar. Levava pra [[y:outro tempo.]] E era só de ida."),
 dict(id="b06", pre=0.2, post=0.4, text="Os cientistas pediram uma época quente, com muita água e muita planta. A Porta obedeceu direitinho. Duzentas pessoas atravessaram… [[r:e deram de cara com isso.]]"),
 dict(id="b07", pre=0.5, post=0.4, text="O finalzinho do período Cretáceo. Nenhuma estrada. Nenhuma cidade. Nenhum ser humano no planeta. E [[y:dinossauro pra todo lado.]]"),
 dict(id="b08", pre=0.2, post=0.3, text="Primeira surpresa: o relógio. Naquela época a Terra girava mais rápido. O dia tinha vinte e três horas e meia, e o ano, [[y:trezentos e setenta e dois dias.]] Uma semana a mais pra esperar o aniversário."),
 dict(id="b09", pre=0.2, post=0.3, text="Segunda surpresa: a mata era aberta. Os bichos gigantes passavam pisando e comendo tudo, e a floresta [[g:não conseguia fechar.]] Tinha samambaia, sequoia, palmeira… e até flor de magnólia."),
 # ---------- VILA ----------
 dict(id="b10", pre=0.2, post=0.3, text="Assim nasceu a Vila Samambaia, com uma cerca de troncos em volta. Quem guiava todo mundo era a Alice, paleontóloga. Ela passou a vida estudando osso. [[y:E agora os ossos tinham pele.]]"),
 dict(id="b11", pre=0.2, post=0.3, text="O Seu Jacinto tratou de elefante no zoológico por trinta anos. A regra dele era uma só: [[c:bicho grande não gosta de susto.]] E a Doutora Olga cuidava de quem levava o susto."),
 dict(id="b12", pre=0.2, post=0.3, text="E tinha coisa boa? Tinha. Nada de inverno: era quente e úmido o ano inteiro. Peixe enorme no rio, e uma terra onde ninguém nunca tinha plantado. [[g:Tudo crescia.]]"),
 dict(id="b13", pre=0.2, post=0.3, text="Mamífero também tinha, mas quase todos eram [[y:menores que um coelho.]] De noite eles roubavam biscoito da cozinha. E ninguém podia reclamar… porque um deles podia ser [[c:o seu tataravô.]]"),
 dict(id="b14", pre=0.2, post=0.3, text="E no céu passava o quetzalcoatlo: quase da altura de uma girafa, com mais de dez metros de asa a asa. O primeiro varal da vila [[r:durou dois dias.]]"),
 # ---------- O OVO ----------
 dict(id="b15", pre=0.3, post=0.3, text="Um dia o Tuca achou um ovo na beira do rio. Sozinho, no barro, longe de qualquer ninho. Ele levou pra vila e deixou do lado do forno de pão. Um mês depois… [[y:o ovo mexeu.]]"),
 dict(id="b16", pre=0.2, post=0.3, text="Nasceu uma tricerátops! Do tamanho de um cachorro, com uns carocinhos no lugar dos chifres. Ela olhou pro Tuca, cheirou o Tuca, e decidiu: [[g:é minha mãe.]] Ele deu o nome de Bolota."),
 dict(id="b17", pre=0.2, post=0.3, text="A Bolota seguia o Tuca pra todo canto. E toda tarde, na hora da comida, ele batia numa panela: [[y:tém, tém, tém!]] Podia estar onde fosse. [[g:Ela vinha correndo.]]"),
 # ---------- O PREÇO ----------
 dict(id="b18", pre=0.3, post=0.3, text="Só que tricerátops cresce. Um adulto tem nove metros, e pesa igual a um elefante. Com dois anos, a Bolota já era maior que uma vaca… [[r:e comeu a horta inteira.]] Duas vezes."),
 dict(id="b19", pre=0.2, post=0.3, text="E ela nem era o problema. O problema era o tiranossauro. Uma mordida de [[r:seis toneladas e meia.]] Um olho melhor que o seu. E um nariz que os cientistas comparam com o de um urubu."),
 dict(id="b20", pre=0.2, post=0.3, text="Por isso a vila tinha três regras. Um: portão sempre fechado. Dois: ninguém sai de noite. E três, a mais difícil pra um brasileiro: [[r:churrasco depois do pôr do Sol, nunca.]]"),
 dict(id="b21", pre=0.2, post=0.3, text="A boa notícia é que ele não corre. Ele é tão pesado que, se corresse, [[y:quebrava as próprias pernas.]] A má notícia é que, andando, ele já chega perto de vinte por hora. [[r:Mais rápido que você.]]"),
 # ---------- A VOTAÇÃO ----------
 dict(id="b22", pre=0.3, post=0.3, text="Depois da segunda horta, a vila votou. A comida não dava pra todo mundo, e a Bolota ia embora. O Tuca gritou que não. Mas ele tinha dez anos, [[r:e voto de criança não contava.]]"),
 dict(id="b23", pre=0.2, post=0.5, text="O Seu Jacinto foi com ele até o vale, onde passava uma manada. A Bolota foi andando… parou… e olhou pra trás. E o Tuca fez a coisa mais difícil da vida dele: [[c:virou as costas.]]"),
 dict(id="b24", pre=0.2, post=0.3, text="Sem a Bolota, a horta deu como nunca. Teve festa da colheita, com música e tudo. E no meio da alegria, alguém esqueceu a regra número três. [[r:Peixe na brasa. De noite.]]"),
 # ---------- CLÍMAX ----------
 dict(id="b25", pre=0.2, post=0.4, text="O vento pegou aquele cheirinho bom e levou vale abaixo. Um quilômetro. Dois quilômetros. E lá longe, no escuro, uma cabeça enorme… [[r:levantou.]]"),
 dict(id="b26", pre=0.4, post=0.3, text="Primeiro vieram os passos. Depois, um silêncio horrível. E aí a cerca, que levou três meses pra ficar pronta, [[r:durou três segundos.]]"),
 dict(id="b27", pre=0.2, post=0.3, text="Todo mundo correu pro celeiro de pedra. Só o Tuca travou. Ele ficou parado, igual estátua, até ouvir a Alice gritar: [[y:isso é coisa de filme! Ele tá te vendo! Corre!]]"),
 dict(id="b28", pre=0.2, post=0.3, text="Não dava mais tempo. O Seu Jacinto pulou na frente do menino com o que tinha na mão: uma colher e uma panela. E bateu com toda a força. [[y:Tém! Tém! Tém!]] O bicho recuou um passo. [[r:Só um.]]"),
 dict(id="b29", pre=0.3, post=0.4, text="E aí o chão tremeu de novo. Só que dessa vez… [[c:do outro lado.]] E não era um bicho só."),
 dict(id="b30", pre=0.2, post=0.3, text="Era a Bolota! Na frente da manada inteira! Ela ouviu a panela lá do vale. E pra ela, panela só queria dizer uma coisa: [[g:o Tuca tá me chamando.]]"),
 dict(id="b31", pre=0.2, post=0.4, text="Onze tricerátops fizeram uma parede na frente do Tuca. [[y:Trinta e três chifres]], todos virados pro mesmo lado. O tiranossauro olhou. Pensou. [[g:E foi jantar em outro lugar.]]"),
 dict(id="b32", pre=0.3, post=0.4, text="A Bolota cheirou o cabelo do Tuca, bem devagar. Depois foi direto pra horta… e comeu tudo. [[y:Pela terceira vez.]] Ninguém reclamou."),
 # ---------- FINAL ----------
 dict(id="b33", pre=0.3, post=0.3, text="No dia seguinte teve outra votação. Dessa vez, com as crianças. E ganhou de lavada: agora a vila planta [[g:duas hortas.]] Uma pra gente, e uma pra manada, que dorme em volta da cerca."),
 dict(id="b34", pre=0.2, post=0.3, text="Os anos passam. Já são três vilas, com escola, ponte e padaria. O Tuca cresceu. A Bolota cresceu [[y:bem mais.]] E virou o ônibus escolar."),
 dict(id="b35", pre=0.2, post=0.4, text="Só tem mais um porém. A Alice sabe como essa época termina: com um asteroide de dez quilômetros. Quando? Ninguém sabe. Pode ser amanhã… [[c:ou pode ser daqui a um milhão de anos.]]"),
 dict(id="b36", pre=0.2, post=0.5, text="Um dia o Tuca perguntou: então pra que construir tudo isso? E o Seu Jacinto respondeu: [[y:ué… e lá no nosso tempo, a gente sabia?]]"),
 dict(id="b37", pre=0.3, post=0.5, text="E no barro da beira do rio ficaram as pegadas dos dois, lado a lado. O barro vai secar, vai virar pedra. E daqui a milhões de anos, alguém vai cavar bem ali… [[c:e não vai entender nada.]]"),
 dict(id="b38", pre=0.3, post=1.2, text="E você? Votava pra Bolota ficar, ou pra ir embora? Comenta aqui. Se inscreve, deixa o like, e me conta onde a humanidade deveria recomeçar no próximo episódio. Até lá!"),
]
