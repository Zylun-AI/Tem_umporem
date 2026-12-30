# Roteiro: "E se a humanidade tivesse que recomeçar nos Alpes?"
# Fontes: Haegeli et al., CMAJ 2011 ("Comparison of avalanche survival patterns in Canada and Switzerland", PMC3080528) — na Suíça, a chance de
#   sobreviver fica acima de 91% nos primeiros 18 minutos debaixo da neve e cai para 34% entre 19 e 35 minutos.
#   WSL/SLF, "The avalanche winter of 1951: a disaster unfolds" — 88 horas de neve sem parar a partir de 18/01/1951, 100 a 250 cm de neve nova,
#   quase 1.000 avalanches com estragos entre 19 e 22 de janeiro; 98 mortos só na Suíça.
#   WSL, "Protection forest" — quase metade das florestas da Suíça protege contra avalanches, queda de pedras e fluxo de detritos.
#   Wikipedia, "Barry (dog)" — São Bernardo do Hospício do Grande São Bernardo (1800–1814), creditado com mais de 40 salvamentos; está no Museu de História Natural de Berna.
#   Conhecimento geral: Alpes com ~1.200 km em 8 países; Monte Branco ~4.806 m; Ötzi achado em 1991 nos Alpes de Ötztal, morreu há ~5.300 anos,
#   sapatos forrados de feno e 61 tatuagens (Museu Arqueológico do Tirol do Sul); a maioria das avalanches começa em encostas de 30 a 45 graus;
#   avalanche de neve seca pode passar de 300 km/h; a neve da avalanche endurece ao parar.
# A "Grande Fervura", a Vila Edelvais, o Corredor e os personagens são ficção.
META = dict(
    format='long',
    title='E se a humanidade tivesse que recomeçar nos Alpes?',
    description="""E se as planícies do mundo ficassem quentes demais… e o único lugar fresquinho fosse lá no alto, no meio da neve dos Alpes? 🏔️❄️

A Carolina estuda neve e avalanches. O Seu Agenor fez queijo na Serra da Canastra por quarenta anos. A doutora Marlene cuida da saúde da vila. E o Heitor, de dez anos, cuida da Polenta, uma filhote de São Bernardo.

⏱️ CAPÍTULOS
{CHAPTERS}

📚 Fontes: Haegeli e colegas, CMAJ 2011 (sobrevivência em avalanches na Suíça: acima de 91% nos primeiros 18 minutos, 34% entre 19 e 35 minutos); WSL/SLF — o inverno das avalanches de 1951 (88 horas de neve, quase mil avalanches com estragos em quatro dias); WSL — florestas de proteção (quase metade das florestas da Suíça); Museu de História Natural de Berna — o cão Barry (mais de 40 salvamentos); Museu Arqueológico do Tirol do Sul — Ötzi. A "Grande Fervura", a Vila Edelvais e os personagens são ficção.

💬 E você? Moraria numa casinha de madeira no meio da neve? Comenta aí!
🔔 Me conta nos comentários onde a humanidade deveria recomeçar no próximo episódio.

#ese #alpes #avalanche #saobernardo #neve #historiasanimadas #curiosidades #animação""",
    tags=['e se', 'e se a humanidade recomeçasse', 'alpes', 'avalanche', 'neve', 'são bernardo', 'suíça', 'ötzi', 'montanha', 'história animada', 'cenário hipotético', 'curiosidades'],
    thumb=dict(beat='b22', frac=0.5, text='UM RIO DE NEVE', text2='a humanidade nos Alpes'),
    chapters=[('b01', 'Um estalo na montanha'), ('b04', 'A Grande Fervura'), ('b06', 'Os Alpes'), ('b10', 'A Vila Edelvais'), ('b15', 'O preço da neve'), ('b20', 'A noite do Corredor'), ('b28', 'O final')],
)
BEATS = [
 # ---------- GANCHO ----------
 dict(id="b01", pre=0.6, post=0.4,
  text="Noite de nevasca nos Alpes. Lá no alto da montanha, a neve dá um estalo… [[r:e um rio branco começa a descer.]]"),
 dict(id="b02", pre=0.2, post=0.3,
  text="Lá embaixo, o Heitor, de dez anos, está sozinho no escuro, procurando a sua cachorrinha. [[y:E a neve desce mais rápido que um carro na estrada.]]"),
 dict(id="b03", pre=0.1, post=0.5,
  text="Pra entender como a humanidade foi parar no meio da neve, a gente precisa voltar cinco anos."),
 # ---------- COMEÇO ----------
 dict(id="b04", pre=0.3, post=0.3,
  text="Nessa história, o planeta esquentou de repente. Foi a Grande Fervura. Nas planícies, [[r:o verão passava de cinquenta graus]], e as plantações cozinhavam no pé."),
 dict(id="b05", pre=0.2, post=0.3,
  text="Mas quanto mais alto, mais frio. Então um grupo de duzentos brasileiros [[c:subiu pras montanhas dos Alpes]], onde o ar continuava fresquinho."),
 dict(id="b06", pre=0.3, post=0.3,
  text="Os Alpes são uma muralha de montanhas com uns mil e duzentos quilômetros, passando por oito países. O pico mais alto, o Monte Branco, tem [[y:mais de quatro mil e oitocentos metros de altura.]] E quanto mais você sobe, mais esfria: uns seis graus a menos a cada mil metros."),
 dict(id="b07", pre=0.2, post=0.3,
  text="E o gelo dos Alpes guarda segredos. Em mil novecentos e noventa e um, dois alpinistas acharam um homem congelado: era o {Ötzi|Étzi}, [[c:que morreu ali há cinco mil e trezentos anos.]] Ele usava sapato forrado de feno e tinha sessenta e uma tatuagens."),
 dict(id="b08", pre=0.2, post=0.3,
  text="A Carolina estudava neve e avalanches. E o Seu Agenor [[y:fez queijo na Serra da Canastra por quarenta anos]], lá em Minas Gerais."),
 dict(id="b09", pre=0.2, post=0.3,
  text="A doutora Marlene cuidava da saúde de todo mundo. E o Heitor, de dez anos, cuidava da Polenta, [[c:uma filhote de São Bernardo]] que cabia inteira no colo dele."),
 # ---------- VANTAGENS ----------
 dict(id="b10", pre=0.3, post=0.3,
  text="Eles construíram a Vila Edelvais num vale, com casinhas de madeira e telhado bem inclinado, [[g:pra neve escorregar e não afundar a casa.]] E a neve que fica em cima vira um cobertor, que segura o calor lá dentro."),
 dict(id="b11", pre=0.2, post=0.3,
  text="No verão, o vale fica verde, e as vacas sobem pros pastos lá no alto, com um sino no pescoço. E o Seu Agenor fez [[g:o primeiro queijo da vila]], igualzinho ao da Canastra."),
 dict(id="b12", pre=0.2, post=0.3,
  text="A neve que derrete desce limpinha da montanha. A vila bebe essa água, e ainda montou uma roda d'água no riacho, [[g:que acende as luzes de todas as casas.]]"),
 dict(id="b13", pre=0.2, post=0.3,
  text="E a Polenta era da raça mais famosa dos Alpes. Há duzentos anos, um São Bernardo chamado Barry [[y:salvou mais de quarenta pessoas perdidas na neve.]] Hoje ele está num museu, na Suíça."),
 dict(id="b14", pre=0.2, post=0.3,
  text="Então o Heitor treinava a Polenta. Ele se escondia num buraco na neve, e ela farejava até achar. [[c:Toda vez, em menos de um minuto.]]"),
 # ---------- PREÇO ----------
 dict(id="b15", pre=0.3, post=0.3,
  text="Mas tem um preço. No inverno, a neve cai sem parar. E numa encosta bem inclinada, ela pode se soltar toda de uma vez: [[r:é a avalanche.]]"),
 dict(id="b16", pre=0.2, post=0.3,
  text="Uma avalanche de neve fofa pode passar de [[r:trezentos quilômetros por hora.]] E quando ela para, a neve endurece quase como cimento."),
 dict(id="b17", pre=0.2, post=0.3,
  text="Em mil novecentos e cinquenta e um, nevou oitenta e oito horas sem parar na Suíça. Em quatro dias, [[r:quase mil avalanches]] desceram as montanhas."),
 dict(id="b18", pre=0.2, post=0.3,
  text="Mas a montanha também ensina. Quase metade das florestas da Suíça existe pra proteger as vilas. [[g:Onde tem árvore, a neve fica presa e não escorrega.]] Os troncos seguram a neve como uma cerca, e as raízes seguram o chão."),
 dict(id="b19", pre=0.3, post=0.3,
  text="Na encosta da vila tinha uma faixa sem árvore nenhuma, por onde a neve sempre descia: o Corredor. Por isso a regra da vila era: [[y:ninguém chega perto do Corredor na nevasca.]]"),
 # ---------- CLÍMAX ----------
 dict(id="b20", pre=0.3, post=0.3,
  text="Num inverno, nevou três dias seguidos. A Carolina enfiou a vara na neve e mediu: [[r:dois metros de neve nova.]] Ela tocou o sino, e a vila inteira foi dormir na igreja de pedra."),
 dict(id="b21", pre=0.2, post=0.3,
  text="Lá dentro, a doutora Marlene contou cabeça por cabeça. Mas na contagem, faltavam dois. A Polenta tinha fugido pro pé do Corredor, [[r:e o Heitor foi atrás dela.]]"),
 dict(id="b22", pre=0.2, post=0.3,
  text="Lá no alto, a neve estalou. E o rio branco desceu, levando tudo pelo caminho."),
 dict(id="b23", pre=0.2, post=0.3,
  text="O Heitor lembrou do que a Carolina ensinou: [[c:pôs os braços na frente do rosto]], pra guardar um bolsinho de ar. E a neve cobriu tudo."),
 dict(id="b24", pre=0.2, post=0.3,
  text="Quando parou, não tinha mais Heitor. Só um campo branco. E a Carolina sabia: quem é achado nos primeiros dezoito minutos [[y:tem mais de noventa por cento de chance de sobreviver.]] Depois disso, a chance despenca."),
 dict(id="b25", pre=0.2, post=0.3,
  text="Aí, um latido. A Polenta tinha escapado pela beirada, [[y:e estava cavando num ponto do campo branco.]]"),
 dict(id="b26", pre=0.2, post=0.3,
  text="O Seu Agenor puxou a fila. Todo mundo foi furando a neve com as varas, até que uma vara [[g:bateu em alguma coisa macia.]] E a vila cavou com pá, com panela e com as mãos."),
 dict(id="b27", pre=0.2, post=0.3,
  text="No minuto doze, apareceu uma luva. E depois, uma voz fraquinha: [[g:a Polenta tá bem?]] A doutora Marlene embrulhou o Heitor em cobertor, e de manhã ele já pedia chocolate quente."),
 # ---------- FINAL ----------
 dict(id="b28", pre=0.3, post=0.3,
  text="Naquela primavera, a vila plantou mil pinheirinhos no Corredor. E a placa da regra ganhou uma frase nova: [[g:quem planta árvore, segura a montanha.]]"),
 dict(id="b29", pre=0.2, post=0.3,
  text="E a Polenta virou a primeira cachorra de resgate da Vila Edelvais. [[y:Até hoje, ela acha qualquer um em menos de um minuto.]]"),
 dict(id="b30", pre=0.2, post=1.6,
  text="E você? Moraria numa casinha de madeira no meio da neve dos Alpes? [[y:Comenta aí]], e me conta onde a humanidade deveria recomeçar no próximo episódio."),
]
