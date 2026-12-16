# Roteiro: "E se a humanidade tivesse que recomeçar nas nuvens de Vênus?"
# Fontes:
# NASA Science, "Venus: Facts" (science.nasa.gov/venus/facts): solo ~467 °C; pressão 93x a da Terra, igual a ~930 m de mar; a ~50 km de altura, 30 a 70 °C e pressão parecida com a da Terra;
#   nuvens de ácido sulfúrico; gira ao contrário (Sol nasce no oeste); de um nascer do sol até o pôr/outro nascer: 117 dias terrestres; chega a ~38 milhões de km da Terra.
# Geoffrey A. Landis (NASA Glenn), "Colonization of Venus", 2003 (ntrs.nasa.gov/citations/20030022668): a ~50 km, 1 bar; gravidade 90%; ar respirável é gás de flutuação (~metade do hélio na Terra);
#   balão de 1 km de diâmetro levantaria 700.000 t; sem diferença de pressão um rasgo vaza devagar; painéis solares virados pra baixo produzem quase o mesmo; ventos dão a volta em ~4 dias.
# IEEE Spectrum, "NASA Study Proposes Airships, Cloud Cities for Venus Exploration" (HAVOC): 40% mais energia solar que a Terra; teflon contra o ácido; volta em ~110 h no equador.
# Wikipedia, "Vega program": dois balões em 1985, a ~54 km, 3,54 m de diâmetro, cobertos de PTFE (teflon), mais de 46 horas de operação.
# Space.com, "Venera 13": pousou em 01/03/1982 e funcionou por 127 minutos.
# "~8 graus por km" = (467 − ~50) / 50 km. O "Grande Tremor", a Vila Pipa e os personagens são ficção.
META = dict(
    format='long',
    title='E se a humanidade tivesse que recomeçar nas nuvens de Vênus?',
    description="""E se a humanidade tivesse que morar numa cidade sem chão, dentro de um balão, flutuando nas nuvens de outro planeta? ☁️🎈

A Lorena é engenheira de balões. O Seu Genival costurou lona de circo a vida inteira. A doutora Noêmia é a médica da vila. E o Nilo, de dez anos, vive soprando bolha de sabão. Juntos, eles vão aprender a viver em Vênus… até a noite em que a cidade começa a afundar.

⏱️ CAPÍTULOS
{CHAPTERS}

📚 Fontes: NASA Science (Venus: Facts); Geoffrey A. Landis, NASA Glenn, "Colonization of Venus" (2003); IEEE Spectrum (estudo HAVOC, da NASA); Vega program (balões de 1985); Space.com (Venera 13).

⚠️ O Grande Tremor, a Vila Pipa e os personagens são ficção. Os dados sobre Vênus são reais.

💬 Você moraria numa cidade sem chão? Comenta!

#ese #venus #espaço #nasa #balão #historiasanimadas #curiosidades #animação""",
    tags=['e se', 'e se a humanidade recomeçasse', 'vênus', 'nuvens de vênus', 'cidade flutuante', 'balão', 'nasa', 'havoc', 'planetas', 'espaço', 'história animada', 'cenário hipotético', 'curiosidades'],
    thumb=dict(beat='b02', frac=0.3, text='SEM CHÃO!', text2='a cidade está afundando'),
    chapters=[('b01', 'A cidade sem chão'), ('b04', 'O Grande Tremor'), ('b07', 'A pior ideia do mundo'), ('b09', 'O ar que flutua'), ('b12', 'A Vila Pipa'), ('b15', 'A vida nas nuvens'), ('b19', 'O preço de Vênus'), ('b22', 'A noite da queda'), ('b26', 'As bolhas'), ('b32', 'O final')],
)
BEATS = [
 # ---------- GANCHO ----------
 dict(id="b01", pre=0.6, post=0.4, text="Essa cidade não tem chão. Embaixo dela, só nuvem. E embaixo da nuvem, um lugar quente o bastante pra [[r:derreter chumbo.]]"),
 dict(id="b02", pre=0.2, post=0.3, text="E nessa noite, a cidade inteira está afundando. Quem pode salvar todo mundo é um menino de dez anos… [[y:com um potinho de bolha de sabão.]]"),
 dict(id="b03", pre=0.1, post=0.5, text="Pra entender como a humanidade foi parar nas nuvens de outro planeta, a gente precisa voltar sete anos."),
 # ---------- COMEÇO ----------
 dict(id="b04", pre=0.3, post=0.3, text="Nessa história, tudo começou com o Grande Tremor. O chão da Terra inteira começou a balançar… [[r:e não parou mais.]] Nenhum prédio ficava de pé."),
 dict(id="b05", pre=0.2, post=0.3, text="Os sobreviventes precisavam de um lugar onde terremoto não existe. E o único jeito de nunca mais ter medo do chão… [[y:é não ter chão.]]"),
 dict(id="b06", pre=0.2, post=0.3, text="Aí alguém apontou pro céu. Praquele pontinho que brilha mais que qualquer estrela. [[y:Vênus.]] O planeta que chega mais perto da Terra."),
 dict(id="b07", pre=0.2, post=0.3, text="Só que Vênus parece uma péssima ideia. No solo faz [[r:quatrocentos e sessenta graus.]] O ar aperta igual a novecentos metros de mar. Em 1982, uma sonda soviética pousou lá… e aguentou cento e vinte e sete minutos."),
 dict(id="b08", pre=0.2, post=0.3, text="Mas tem um porém. E dessa vez, um porém bom. Suba cinquenta quilômetros… e a pressão fica [[g:parecida com a da Terra.]] A temperatura cai pra uns trinta, até setenta graus. E a gravidade é noventa por cento da nossa."),
 dict(id="b09", pre=0.2, post=0.3, text="E lá em cima acontece uma coisa linda. O ar de Vênus é quase todo gás carbônico, que é pesado. Então o ar que a gente respira, lá… [[c:flutua.]] Igual ao gás de um balão de festa."),
 dict(id="b10", pre=0.2, post=0.3, text="Entendeu? Você enche um balão gigante de ar normal… e mora [[y:dentro dele.]] Um cientista da NASA fez essa conta em 2003: um balão de um quilômetro levantaria setecentas mil toneladas."),
 dict(id="b11", pre=0.2, post=0.3, text="E balão em Vênus não é só conta. Em 1985, dois balões de verdade [[y:voaram naquelas nuvens]] por mais de quarenta e seis horas."),
 dict(id="b12", pre=0.2, post=0.3, text="Assim nasceu a Vila Pipa. Um balão enorme e transparente, com casas, horta e [[y:duzentas pessoas]] lá dentro. Quem cuidava da altura era a Lorena, engenheira de balões."),
 dict(id="b13", pre=0.2, post=0.3, text="O Seu Genival, que a vida inteira costurou lona de circo, cuidava do tecido. A doutora Noêmia cuidava das pessoas. E o Nilo, de dez anos… [[y:cuidava das bolhas.]]"),
 dict(id="b14", pre=0.2, post=0.3, text="Ele soprava bolha de sabão o dia inteiro. Dizia que a vila era igualzinha: uma casca bem fininha, [[c:segurando o ar de todo mundo.]]"),
 # ---------- VANTAGENS ----------
 dict(id="b15", pre=0.3, post=0.3, text="E morar nas nuvens tinha vantagens. Vênus recebe quarenta por cento mais energia do Sol que a Terra. E a luz bate nas nuvens e volta. Então tinha painel solar [[g:até virado pra baixo.]]"),
 dict(id="b16", pre=0.2, post=0.3, text="A horta virou uma floresta. Planta se alimenta de gás carbônico, e lá fora [[g:é quase só isso que tem.]] Era só abrir a torneira."),
 dict(id="b17", pre=0.2, post=0.3, text="E o vento levava a vila pra passear. No chão de Vênus, o Sol demora cento e dezessete dias pra nascer de novo. Na vila, uma volta inteira no planeta levava [[y:uns quatro dias.]] E o Sol nascia no oeste."),
 dict(id="b18", pre=0.2, post=0.3, text="E pra sair na varanda? Nada daquele traje de astronauta. Como a pressão lá fora é parecida com a de dentro, bastava uma máscara de ar… [[y:e uma capa de chuva.]]"),
 # ---------- O PREÇO ----------
 dict(id="b19", pre=0.3, post=0.3, text="Só que a capa de chuva tinha um motivo. As nuvens de Vênus são feitas de [[r:ácido sulfúrico.]] Gotinhas que vão comendo pano, metal, borracha… bem devagar."),
 dict(id="b20", pre=0.2, post=0.3, text="Por isso o tecido do balão era coberto de teflon, o mesmo da frigideira. Os balões de 1985 também eram. O teflon aguenta. [[r:O problema é a costura.]] Todo dia, o Seu Genival subia pra conferir."),
 dict(id="b21", pre=0.2, post=0.3, text="E tinha outra regra: tudo era pesado antes de entrar. Se a vila pesa demais, ela desce. E a cada quilômetro pra baixo, fica uns [[r:oito graus mais quente.]]"),
 # ---------- A NOITE DA QUEDA ----------
 dict(id="b22", pre=0.3, post=0.3, text="Numa noite de ventania, a Lorena acordou com o ouvido estalando. Correu pro painel. Cinquenta quilômetros… quarenta e nove e meio… [[r:quarenta e nove.]]"),
 dict(id="b23", pre=0.2, post=0.3, text="Em algum lugar, a costura tinha aberto. O ar estava escapando. E sem ar, [[r:a vila não flutua.]] A doutora Noêmia olhou o termômetro: quarenta e oito graus… e subindo."),
 dict(id="b24", pre=0.2, post=0.3, text="O rasgo podia estar em qualquer canto de um balão maior que um estádio. No escuro. Com o vento gritando. [[r:Ninguém achava nada.]]"),
 dict(id="b25", pre=0.2, post=0.3, text="Pra ganhar tempo, a Lorena gritou: joga fora tudo que pesa! Foi cama, geladeira, sofá… foi até [[y:o piano da escola.]] A queda ficou mais lenta. Mas não parou."),
 dict(id="b26", pre=0.3, post=0.3, text="Aí o Nilo reparou numa coisa. As bolhas dele sempre voavam cada uma pra um lado. Naquela noite… [[c:todas iam pro mesmo canto.]]"),
 dict(id="b27", pre=0.2, post=0.3, text="O ar que fugia estava puxando as bolhas! O menino saiu soprando, e a vila inteira correu atrás. Elas subiram, subiram… até um risco escuro lá no alto. [[g:Achou!]]"),
 dict(id="b28", pre=0.2, post=0.3, text="Só que remendo precisa de pano. E os rolos de tecido tinham ido embora, junto com o resto. Então o Seu Genival abriu um baú velho. Dentro, [[y:o último pedaço da lona do circo dele.]]"),
 dict(id="b29", pre=0.2, post=0.3, text="Ele cobriu a lona com teflon, botou a máscara e subiu por fora, amarrado numa corda, no meio do vento. Quarenta e sete quilômetros. Lá fora, [[r:sessenta e quatro graus.]]"),
 dict(id="b30", pre=0.2, post=0.3, text="Ponto por ponto, com a mão tremendo, ele costurou. Quando fechou o último… lá embaixo, o Nilo soprou mais uma. E a bolha [[g:ficou parada no ar.]]"),
 dict(id="b31", pre=0.2, post=0.3, text="Todo mundo olhou pro painel. Quarenta e sete. Quarenta e sete. Quarenta e sete… [[g:quarenta e oito!]] A vila estava subindo."),
 # ---------- FINAL ----------
 dict(id="b32", pre=0.3, post=0.3, text="Os anos passam. Hoje são mais de dez balões, amarrados um no outro, dando a volta em Vênus. E o chefe dos caçadores de furo, com um potinho na mão, [[y:é o Nilo.]]"),
 dict(id="b33", pre=0.2, post=0.3, text="E lá no alto do primeiro balão, ainda dá pra ver um remendo listrado, vermelho e branco. [[y:Ninguém nunca quis trocar.]]"),
 dict(id="b34", pre=0.3, post=0.5, text="A humanidade não sobreviveu em Vênus por causa do balão mais forte. Sobreviveu porque, na hora da queda, [[y:cada um soltou o que era seu pra segurar todo mundo.]]"),
 dict(id="b35", pre=0.2, post=1.2, text="E você? Moraria numa cidade sem chão? O que você jogaria fora primeiro? Comenta aqui. Se inscreve, deixa o like, e me conta onde a humanidade deveria recomeçar no próximo episódio. Até lá!"),
]
