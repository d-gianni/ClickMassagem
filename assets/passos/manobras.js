/* Passo a passo de cada manobra, na mesma ordem das listas do index.html.
   [nome, {v: onde o terapeuta fica, rc: recorte, ok: sinal de que está certo, no: erro a evitar}, [passos]]
   Os campos de cada passo estão explicados em desenhos.js, em "Movimentos". */
const PASSOS={
rosto:[
['Deslizamento da testa',{no:'Não estique a pele para baixo, em direção aos olhos.'},[
 {k:'g',h:'polegar',a:180,m:1,p:'188,150 150,148 112,178',t:'Do centro às têmporas, rente ao cabelo',n:'Sente-se atrás da cabeça e apoie os dedos nas laterais do rosto. Junte os polegares no centro da testa, logo abaixo do cabelo, e afaste os dois ao mesmo tempo até as têmporas.'},
 {k:'g',h:'polegar',a:180,m:1,p:'188,168 150,167 110,194',t:'Repita no meio da testa',n:'Levante os polegares nas têmporas, volte ao centro sem tocar a pele e deslize de novo, um dedo abaixo da primeira linha.'},
 {k:'g',h:'polegar',a:180,m:1,p:'190,186 152,182 110,206',t:'Termine acima das sobrancelhas',n:'Faça a última linha rente às sobrancelhas. Ao chegar às têmporas, pare um segundo e solte devagar.'}]],
['Círculos nas têmporas',{ok:'A pele se move junto com os seus dedos, sem atrito.'},[
 {k:'c',h:'dedos',a:180,m:1,p:'100,206',r:7,t:'Encaixe os dedos nas têmporas',n:'Apoie as polpas de dois ou três dedos na parte macia entre o fim da sobrancelha e a orelha, uma mão de cada lado. Faça círculos lentos, para trás, movendo a pele sobre o músculo.'},
 {k:'c',h:'dedos',a:180,m:1,p:'100,206 104,160',r:6,t:'Suba até a linha do cabelo',n:'Sem parar os círculos, suba aos poucos até a linha do cabelo e volte. Dê 3 círculos em cada altura antes de avançar.'}]],
['Massagem do couro cabeludo',{no:'Não arraste os dedos pelo cabelo: isso puxa os fios e incomoda.',rc:'perfil'},[
 {k:'c',h:'garra',a:120,p:'560,110',r:9,t:'Fixe as polpas no topo da cabeça',n:'Abra os dedos em garra e encoste só as polpas. Sem escorregar, mova o couro cabeludo em círculos sobre o osso, 5 vezes no mesmo lugar.'},
 {k:'c',h:'garra',a:110,p:'520,130 400,300',r:8,t:'Desça pela lateral até acima da orelha',n:'Levante os dedos, apoie um pouco mais abaixo e repita os círculos. Avance assim até acima das orelhas, com a outra mão fazendo o mesmo do outro lado.'},
 {k:'c',h:'garra',a:80,p:'330,330 260,480',r:8,t:'Termine atrás da cabeça',n:'Siga para a parte de trás, até a base do crânio. Aqui a pressão pode aumentar um pouco, porque o músculo é mais grosso.'}]],
['Fricção do masseter',{rc:'perfil',ok:'Você sente uma faixa firme que endurece quando o cliente aperta os dentes.'},[
 {k:'h',h:'dedos',a:200,p:'650,690',t:'Encontre o músculo',n:'Peça para o cliente apertar os dentes: o masseter salta entre a bochecha e o ângulo da mandíbula. Apoie dois ou três dedos ali e peça para ele soltar a boca.'},
 {k:'c',h:'dedos',a:200,p:'670,620 640,790',r:7,t:'Círculos da bochecha à mandíbula',n:'Faça círculos pequenos e firmes, descendo do osso da bochecha até o ângulo da mandíbula. Pare por mais tempo no ponto mais duro. As duas mãos trabalham juntas, uma de cada lado.'}]],
['Pressão nos pontos da sobrancelha',{no:'Nunca escorregue para dentro da órbita nem pressione o olho.'},[
 {k:'h',h:'polegar',a:180,m:1,p:'178,200',t:'Comece no início da sobrancelha',n:'Apoie os polegares no osso, no canto de dentro de cada sobrancelha. Pressione para cima, contra o osso, por 3 a 5 segundos e solte.'},
 {k:'h',h:'polegar',a:180,m:1,p:'178,200 149,193 122,202',t:'Caminhe até o fim da sobrancelha',n:'Avance um dedo de cada vez: início, meio e fim. Em cada ponto, pressione na expiração e solte na inspiração.'}]],
['Percussão de pontas dos dedos',{rc:'perfil',ok:'O som é quase nenhum: parece chuva fina.'},[
 {k:'t',h:'dedos',a:130,p:'600,100 420,230',t:'Tamborile no topo da cabeça',n:'Com os punhos soltos, alterne toques rápidos das polpas dos dedos, uma mão depois da outra, por todo o topo da cabeça.'},
 {k:'t',h:'dedos',a:120,p:'420,230 300,400',t:'Desça pelas laterais',n:'Continue o mesmo ritmo até acima das orelhas e volte ao topo. Diminua a velocidade aos poucos para terminar.'}]],
['Deslizamento geral da face (do queixo à testa)',{},[
 {k:'g',h:'palma',a:165,a2:172,m:1,p:'172,384 122,330 104,262',t:'Do queixo às bochechas',n:'Com as mãos quase sem peso, envolva o queixo e suba pelas laterais do rosto, com a palma inteira em contato.'},
 {k:'g',h:'palma',a:172,a2:165,m:1,p:'104,262 106,200 150,154',t:'Das bochechas à testa',n:'Passe por fora dos olhos, pelas têmporas, e feche o movimento com as duas mãos no centro da testa. Espere uma respiração e recomece no queixo.'}]],
['Deslizamento em torno dos olhos',{no:'Não passe sobre as pálpebras: fique sempre no osso.'},[
 {k:'g',h:'dedos',a:180,m:1,p:'180,204 148,193 108,210',w:16,t:'Por cima: siga a sobrancelha',n:'Com a polpa do dedo médio ou anelar, saia do canto de dentro do olho e siga o osso da sobrancelha até a têmpora.'},
 {k:'g',h:'dedos',a:180,m:1,p:'176,246 148,258 112,240',w:16,t:'Por baixo: siga o osso da bochecha',n:'Volte ao canto de dentro e faça o contorno por baixo, sobre o osso e nunca na pele mole da olheira. Termine também na têmpora.'}]],
['Deslizamento nas laterais do nariz',{no:'Não aperte as narinas: o cliente precisa respirar à vontade.'},[
 {k:'g',h:'dedos',a:180,m:1,p:'184,222 180,254 176,288',w:14,t:'Do canto do olho até a narina',n:'Apoie um dedo de cada lado do nariz, junto ao canto de dentro dos olhos. Desça pelas laterais do nariz até as narinas.'},
 {k:'g',h:'dedos',a:180,m:1,p:'176,290 152,298 118,286',w:16,t:'Abra para as bochechas',n:'Ao chegar às narinas, continue por baixo do osso da bochecha, em direção às orelhas. Levante os dedos e recomece no alto.'}]],
['Amassamento das maçãs do rosto',{no:'Não belisque só a pele: pegue uma porção macia, com pouca força.'},[
 {k:'m',h:'pinca',a:160,m:1,um:1,p:'142,290',t:'Pegue e solte perto do nariz',n:'Com o polegar e o indicador de cada mão, pegue a parte macia da bochecha, role de leve entre os dedos e solte.'},
 {k:'m',h:'pinca',a:160,m:1,um:1,p:'146,292 108,262',t:'Avance em direção às orelhas',n:'Repita em 3 ou 4 lugares, saindo do nariz em direção às orelhas, com as duas mãos ao mesmo tempo.'}]],
['Amassamento das mandíbulas',{},[
 {k:'m',h:'pinca',a:180,m:1,um:1,p:'172,396',t:'Pegue a borda do queixo',n:'Coloque os polegares em cima e os indicadores por baixo do osso do queixo, como quem segura a borda de um prato.'},
 {k:'m',h:'pinca',a:160,m:1,um:1,p:'172,396 138,362 106,300',t:'Siga a mandíbula até a orelha',n:'Aperte e solte em passos curtos, seguindo o osso até o ângulo da mandíbula, perto da orelha. Volte ao queixo com um deslizar leve.'}]],
['Toques rápidos nas maçãs do rosto',{ok:'O rosto fica levemente corado e o toque nunca faz barulho.'},[
 {k:'g',h:'dedos',a:180,m:1,alt:1,dur:.5,p:'150,326 126,292 108,248',t:'Varra a bochecha de baixo para cima',n:'Com as polpas dos dedos, faça passadas curtas e rápidas do canto da boca em direção à têmpora. Quando uma mão termina, a outra já começa.'}]],
['Fricção em torno das orelhas',{rc:'perfil',ok:'O cliente costuma suspirar aqui: é uma área muito relaxante.'},[
 {k:'c',h:'dedos',a:170,p:'590,600 600,420',r:4,hs:3,t:'Pela frente da orelha',n:'Com dois dedos, faça círculos pequenos na frente da orelha, da altura do lóbulo até o topo.'},
 {k:'c',h:'dedos',a:110,p:'560,380 460,380 420,470',r:4,hs:3,t:'Por cima da orelha',n:'Contorne a parte de cima da orelha, com círculos sobre o músculo que fica junto ao cabelo.'},
 {k:'c',h:'dedos',a:80,p:'410,500 440,640',r:4,hs:3,t:'Por trás, até o lóbulo',n:'Desça por trás da orelha, no osso, até o lóbulo. Refaça o contorno 3 vezes.'}]],
['Fricção nas orelhas',{rc:'perfil',no:'Peça para o cliente tirar os brincos antes.'},[
 {k:'m',h:'pinca',a:90,um:1,hs:3,p:'470,420 440,520 510,610',t:'Role a borda da orelha',n:'Segure a orelha entre o polegar e o indicador e role a cartilagem em círculos pequenos, da parte de cima até o lóbulo.'},
 {k:'x',h:'pinca',a:60,hs:3,p:'515,600 500,690',t:'Puxe o lóbulo',n:'No lóbulo, puxe de leve para baixo, segure 2 segundos e deixe escapar entre os dedos. Faça nas duas orelhas ao mesmo tempo.'}]],
['Vibração de todo o rosto',{ok:'A bochecha treme junto com a sua mão, sem que ela escorregue.'},[
 {k:'v',h:'palma',a:170,m:1,p:'112,262',t:'Apoie as mãos e faça o tremor',n:'Envolva as laterais do rosto com as mãos leves e os dedos na direção do queixo. Contraia de leve os antebraços para criar um tremor fino e rápido.'},
 {k:'v',h:'palma',a:180,m:1,p:'112,262 138,176',t:'Suba tremendo até a testa',n:'Sem parar o tremor, leve as mãos aos poucos até a testa. Pare, respire uma vez com o cliente e retire as mãos devagar.'}]]],

cervical:[
['Deslizamento da nuca em concha',{rc:'deitado',ok:'A cabeça pesa inteira nas suas mãos: o cliente não está ajudando.'},[
 {k:'g',h:'concha',a:92,p:'960,1080 780,948 600,1000',t:'Da base do pescoço ao crânio',n:'Sente-se atrás da cabeça e passe as mãos em concha por baixo da nuca, palmas para cima, uma de cada lado da coluna. Puxe as duas na sua direção, da base do pescoço até o crânio.'},
 {k:'g',h:'dedos',a:80,p:'600,1000 520,880 470,790',t:'Abra atrás das orelhas',n:'Ao encontrar o osso do crânio, abra os dedos para os lados e termine atrás das orelhas. Volte à base do pescoço sem levantar a cabeça.'}]],
['Amassamento da nuca',{rc:'nuca',v:'lat',no:'Não aperte os lados do pescoço para a frente: ali passam vasos importantes.'},[
 {k:'m',h:'pinca',a:90,um:1,hs:1.9,p:'610,350',t:'Pegue a nuca em C',n:'Cliente de bruços, testa apoiada. Coloque o polegar de um lado do pescoço e os dedos do outro, atrás das orelhas, sem tocar a garganta.'},
 {k:'m',h:'pinca',a:90,um:1,hs:1.9,p:'610,385 615,265',t:'Aperte, levante e suba',n:'Aperte o músculo, levante um pouco e solte. Suba um dedo de cada vez, da base do pescoço até o crânio, e desça do mesmo jeito.'}]],
['Liberação suboccipital',{rc:'deitado',ok:'O peso da cabeça aumenta aos poucos na sua mão: é o sinal de que o músculo soltou.'},[
 {k:'h',h:'dedos',a:84,p:'590,1000',t:'Encaixe os dedos sob o crânio',n:'Com o dorso das mãos na maca, dobre os dedos para cima e encaixe as polpas na base do crânio, onde o osso termina e o músculo começa. Uma mão de cada lado da coluna.'},
 {k:'x',h:'dedos',a:84,p:'590,1000 545,1002',t:'Espere o peso soltar',n:'Não empurre: deixe a cabeça afundar sobre os seus dedos por 60 a 90 segundos. No fim, puxe 1 centímetro na sua direção e solte devagar.'}]],
['Pontos-gatilho do esternocleidomastóideo',{rc:'deitado',no:'Se sentir uma pulsação debaixo dos dedos, solte na hora e mude de lugar.'},[
 {k:'h',h:'pinca',a:60,hs:2.6,p:'940,655',t:'Pince o músculo perto da clavícula',n:'Gire um pouco a cabeça do cliente para o lado oposto: o músculo aparece como uma corda. Segure essa corda entre o polegar e o indicador, sem afundar os dedos no pescoço.'},
 {k:'h',h:'pinca',a:60,hs:2.6,p:'940,655 790,705 650,752',t:'Suba em direção à orelha',n:'Segure cada ponto sensível de 15 a 30 segundos, com pressão leve, até a dor diminuir. Suba até o osso atrás da orelha e depois troque de lado.'}]],
['Tração cervical suave',{rc:'deitado',no:'Nada de trancos nem de girar a cabeça durante a tração.'},[
 {k:'h',h:'palma',a:88,p:'540,1010',t:'Apoie o crânio nas duas mãos',n:'Encaixe os dedos na base do crânio e deixe a cabeça repousar inteira nas palmas. Mantenha o queixo do cliente neutro, sem apontar para o teto.'},
 {k:'x',h:'palma',a:88,p:'540,1010 420,1010',t:'Incline o seu corpo para trás',n:'Com os braços retos, incline o tronco para trás bem devagar. A força é a do seu peso, não a dos braços. Segure de 10 a 20 segundos e volte no mesmo ritmo.'}]],
['Alongamento lateral passivo',{v:'cab',ok:'O cliente sente a lateral do pescoço esticar, sem dor no ombro nem formigamento.'},[
 {k:'s',cena:'cabecaLado',t:'Incline a cabeça e segure o ombro',n:'Uma mão apoia a lateral da cabeça e a outra prende o ombro do lado oposto na maca. Leve a orelha em direção ao ombro até sentir o primeiro limite, segure de 20 a 30 segundos e volte devagar.'}]],
['Deslizamento alternado na cervical com pontas dos dedos',{rc:'deitado'},[
 {k:'g',h:'dedos',a:90,alt:1,p:'940,1062 770,940 600,1000',t:'Uma mão depois da outra',n:'Com as palmas para cima sob a nuca, puxe as pontas dos dedos da base do pescoço até o crânio. Quando a primeira mão chega, a segunda já está subindo.'}]],
['Fricção da cervical (um lado de cada vez)',{rc:'deitado',ok:'Os círculos movem o músculo, não só a pele.'},[
 {k:'c',h:'dedos',a:80,p:'900,955 760,890',r:6,t:'Gire a cabeça e comece embaixo',n:'Uma mão sustenta a cabeça levemente girada. Com as pontas dos dedos da outra, faça círculos na base do pescoço, ao lado da coluna.'},
 {k:'c',h:'dedos',a:80,p:'760,890 600,900',r:6,t:'Suba até o crânio e troque de lado',n:'Avance em círculos até a base do crânio, com 3 voltas em cada altura. Gire a cabeça para o outro lado e repita.'}]],
['Deslizamento final de polegar (um lado de cada vez)',{rc:'deitado',no:'Fique na lateral e atrás do pescoço, nunca na frente.'},[
 {k:'g',h:'polegar',a:100,p:'600,850 760,850 920,900',t:'Do crânio à base do pescoço',n:'Com a cabeça girada para o lado oposto, apoie o polegar logo abaixo do osso atrás da orelha e deslize firme pela lateral do pescoço.'},
 {k:'g',h:'polegar',a:100,p:'920,900 1020,980 1130,1040',t:'Continue até o ombro',n:'Sem levantar o polegar, siga pelo alto do trapézio até perto do ombro. Alivie a pressão no fim, faça 3 vezes e troque de lado.'}]],
['Movimentação da cervical',{v:'cab',no:'Pare antes do fim do movimento: aqui não se força nem se estala.'},[
 {k:'s',cena:'cabecaFlexao',t:'Flexão: queixo em direção ao peito',n:'Com as mãos sob o crânio, eleve a cabeça devagar, levando o queixo em direção ao peito. Segure 3 segundos e desça com o mesmo cuidado.'},
 {k:'s',cena:'cabecaGira',t:'Rotação: olhar para cada lado',n:'Com uma mão em cada lateral da cabeça, gire o rosto para a direita, volte ao centro e gire para a esquerda. A cabeça roda na maca, sem levantar.'},
 {k:'s',cena:'cabecaLado',t:'Inclinação: orelha em direção ao ombro',n:'Leve a orelha em direção ao ombro, com a outra mão segurando o ombro oposto. Volte ao centro e repita do outro lado.'}]],
['Deslizamento do esterno até a testa',{rc:'corpoF',cr:'130 -10 800 800',no:'Passe pelos lados do pescoço, nunca pela frente da garganta.'},[
 {k:'g',h:'palma',a:180,m:1,p:'500,270 500,400 470,540',t:'Desça pelo centro do peito',n:'Em pé atrás da cabeça, apoie as mãos juntas no alto do esterno e desça pelo centro até o abdômen.'},
 {k:'g',h:'palma',a:200,a2:205,m:1,p:'460,545 405,520 400,420 372,300',t:'Suba pelas laterais',n:'Abra as mãos para os lados da cintura e traga-as de volta pelas laterais do tronco, até os ombros.'},
 {k:'g',h:'palma',a:215,a2:180,m:1,p:'350,290 345,245 420,222 474,180',t:'Contorne os ombros até a nuca',n:'Envolva os ombros por fora, passe para trás e deslize pela nuca em direção ao crânio.'},
 {k:'g',h:'dedos',a:180,m:1,p:'474,170 455,100 505,45',w:28,t:'Termine na testa',n:'Siga por trás das orelhas, suba pelas têmporas e junte os dedos no centro da testa. Descanse as mãos por uma respiração.'}]]],

trapezio:[
['Amassamento do trapézio superior',{v:'cab',no:'Não aperte com a ponta do polegar: isso belisca.'},[
 {k:'m',h:'pinca',a:180,m:1,um:1,p:'500,440',t:'Pegue a faixa entre pescoço e ombro',n:'Em pé atrás da cabeça, segure o trapézio com o polegar por trás e os dedos pela frente. Encha a mão de músculo, sem tocar a clavícula.'},
 {k:'m',h:'pinca',a:180,m:1,um:1,p:'540,430 440,458 370,488',t:'Amasse até a ponta do ombro',n:'Aperte, levante e solte, uma mão de cada vez, como quem sova uma massa. Vá do pescoço até a ponta do ombro e volte.'}]],
['Ponto-gatilho do trapézio',{v:'cab',ok:'A dor cai de 7 para 3 ou menos, numa escala de 0 a 10, em até 90 segundos.'},[
 {k:'h',h:'polegar',a:180,p:'470,470',t:'Encontre o nódulo e pressione',n:'Deslize o polegar pela faixa do trapézio até achar um caroço dolorido. Pressione devagar até um incômodo suportável e fique parado de 30 a 90 segundos.'},
 {k:'g',h:'polegar',a:180,p:'540,436 470,466 390,492',t:'Alise a faixa',n:'Quando a dor diminuir, solte aos poucos e deslize o polegar pela mesma faixa, do pescoço ao ombro, 3 vezes.'},
 {k:'s',cena:'cabecaLado',t:'Alongue o músculo',n:'Incline a cabeça para o lado oposto ao ponto, com a outra mão no ombro. Segure 20 segundos e volte devagar. Repita tudo do outro lado.'}]],
['Deslizamento com antebraço',{v:'cab',no:'Mantenha a ponta do cotovelo longe da coluna.'},[
 {k:'g',h:'antebraco',a:150,p:'545,470 460,480 370,520',f:'e',t:'Do pescoço à ponta do ombro',n:'Apoie a parte carnuda do antebraço ao lado do pescoço. Transfira o peso do corpo e deslize para fora, até a ponta do ombro, numa passada larga e lenta.'},
 {k:'r',h:'palma',a:200,p:'340,560 440,540 550,510',t:'Volte com a mão aberta',n:'Sem perder o contato, vire a mão e volte com a palma leve até o pescoço. Faça de 4 a 6 vezes e troque de lado.'}]],
['Fricção no levantador da escápula',{v:'cab',ok:'Sob o polegar, você sente uma corda que salta de leve.'},[
 {k:'h',h:'polegar',a:180,p:'540,515',t:'Ache o canto de cima da escápula',n:'Siga a borda interna da escápula para cima até o canto. O músculo se prende ali e sobe para o pescoço: costuma ser um ponto dolorido.'},
 {k:'z',h:'polegar',a:180,p:'540,520 556,440',d:0,nz:3,r:7,t:'Friccione atravessado',n:'Com o polegar firme, vá e volte de um lado para o outro, cruzando a corda do músculo. Movimentos curtos, de 30 a 60 segundos, sem escorregar na pele.'}]],
['Percussão em concha',{v:'cab',no:'Nunca bata sobre a coluna ou o pescoço.'},[
 {k:'t',h:'concha',a:180,p:'440,500 380,540',t:'Bata em um ombro',n:'Feche os dedos e arqueie a palma. Alterne as mãos em batidas leves e ocas sobre o músculo, do lado do pescoço até o ombro, por 20 a 30 segundos.'},
 {k:'t',h:'concha',a:180,p:'860,500 920,540',t:'Passe para o outro ombro',n:'Troque de lado sem quebrar o ritmo. O punho fica solto: quem bate é o peso da mão.'}]],
['Compressão rítmica com palmas',{v:'cab'},[
 {k:'h',h:'palma',a:180,m:1,p:'520,470',t:'Apoie e incline o corpo',n:'Coloque a base das palmas no alto dos ombros, perto do pescoço. Com os braços esticados, incline o corpo para a frente até sentir o músculo ceder.'},
 {k:'h',h:'palma',a:180,m:1,p:'520,470 440,500 360,540',t:'Caminhe para fora',n:'Volte o corpo, mova as mãos meio palmo para fora e comprima de novo. São 3 paradas até a ponta do ombro, num balanço contínuo de ida e volta.'}]],
['Amassamento do deltoide e trapézio',{v:'lat'},[
 {k:'m',h:'pinca',a:90,p:'560,420 400,480',f:'d',t:'Amasse o trapézio',n:'Fique ao lado do ombro. Com as duas mãos, pegue e solte o trapézio, da base do pescoço em direção ao ombro.'},
 {k:'m',h:'pinca',a:80,rc:'ombro',p:'290,520 262,690',t:'Siga pelo deltoide',n:'Sem parar, envolva a ponta do ombro e continue amassando o deltoide até o meio do braço. Volte pelo mesmo caminho e depois troque de lado.'}]]],

deltoides:[
['Amassamento circular do deltoide',{v:'ombro',ok:'O músculo gira junto com a sua palma.'},[
 {k:'c',h:'palma',a:100,p:'300,620',r:14,t:'Envolva o ombro e gire',n:'Apoie a palma sobre a ponta do ombro, com os dedos envolvendo o músculo. Faça círculos lentos com pressão, movendo o músculo sobre o osso.'},
 {k:'c',h:'palma',a:100,p:'360,560 285,570 262,700',r:11,t:'Cubra frente, meio e trás',n:'Mude a mão de lugar e repita: primeiro a parte de trás do ombro, depois o topo e por fim a frente. Dê 8 voltas em cada parte.'}]],
['Deslizamento em oito',{rc:'ombroF',v:'ombro',ok:'O movimento não tem começo nem fim: a mão nunca sai da pele.'},[
 {k:'g',h:'palma',a:20,p:'362,300 330,262 306,300 330,345 362,372 372,420 340,446 312,410 330,350 362,300',w:26,dur:1.7,t:'Desenhe um oito no ombro',n:'Comece na frente do ombro, passe por cima, contorne por trás e cruze no meio do músculo. Faça a segunda volta do oito ao redor do braço e volte ao começo.'}]],
['Fricção no manguito rotador',{v:'ombro',no:'Se houver dor aguda no ombro, pare e oriente avaliação.'},[
 {k:'h',h:'polegar',a:60,p:'470,650',t:'Encontre o músculo abaixo da crista',n:'Sinta a crista de osso que atravessa a escápula. Logo abaixo dela fica o infraespinal, uma área em forma de triângulo que costuma ser sensível.'},
 {k:'z',h:'polegar',a:60,p:'490,640 370,690',d:70,nz:3,r:7,t:'Friccione atravessando as fibras',n:'Com o polegar firme, faça movimentos curtos para cima e para baixo. Avance da borda interna da escápula em direção ao ombro, 30 segundos em cada ponto.'}]],
['Liberação miofascial do deltoide',{v:'ombro',no:'Sem óleo: se a mão escorrega, a fáscia não estica.'},[
 {k:'x',h:'palma',a:-45,p:'290,560 286,500',p2:'270,690 262,760',a3:225,t:'Estique a pele em sentidos opostos',n:'Coloque uma mão no topo do ombro e a outra no meio do braço. Pressione de leve e afaste as duas, só até a pele parar de ceder. Mantenha de 60 a 90 segundos.'},
 {k:'h',h:'palma',a:-45,p:'290,500',p2:'262,760',a3:225,t:'Espere ceder e avance',n:'Quando sentir o tecido amolecer, acompanhe esse milímetro a mais e espere de novo. Solte bem devagar.'}]],
['Rotação passiva do ombro',{v:'ombro',ok:'O braço pesa: o cliente deixa você fazer todo o movimento.'},[
 {k:'s',cena:'ombroRoda',t:'Faça círculos com o braço',n:'Uma mão estabiliza o ombro e a outra segura o antebraço, com o cotovelo dobrado. Desenhe círculos lentos no ar, começando pequenos e aumentando até o limite confortável. Faça 5 para cada lado.'}]],
['Percussão pré-treino',{v:'ombro',no:'Evite bater na ponta óssea do ombro.'},[
 {k:'t',h:'borda',a:90,p:'310,560 262,720',t:'Bata com a borda das mãos',n:'Mãos de lado, dedos soltos. Alterne batidas rápidas e leves no músculo, da parte de cima do ombro até o meio do braço, por 20 a 30 segundos. Faça nos dois lados.'}]],
['Deslizamento sobre o redondo menor',{v:'ombro',rc:'ombro'},[
 {k:'h',h:'dedos',a:60,p:'445,735',t:'Passe a mão por baixo do ombro',n:'Cliente de barriga para cima. Deslize a mão por baixo do ombro até sentir a borda de fora da escápula. O desenho mostra essa área vista por trás.'},
 {k:'g',h:'dedos',a:30,p:'455,740 410,700 350,660',t:'Deslize até a axila',n:'Com as polpas dos dedos voltadas para cima, siga a borda do osso em direção à axila. O peso do cliente já faz a pressão.'}]]],

peitoral:[
['Deslizamento em leque',{v:'cab',no:'Em mulheres, trabalhe só acima do tecido mamário.'},[
 {k:'g',h:'palma',a:180,a2:235,m:1,p:'590,190 440,130 270,120',t:'Abra em direção aos ombros',n:'Em pé atrás da cabeça, apoie as mãos juntas no alto do esterno. Quando o cliente soltar o ar, deslize logo abaixo das clavículas até os ombros.'},
 {k:'g',h:'palma',a:180,a2:225,m:1,p:'590,270 440,235 260,260',t:'Abra em direção às axilas',n:'Volte ao centro com as mãos leves e repita um pouco mais abaixo, terminando na frente das axilas. É como abrir as varetas de um leque.'}]],
['Amassamento na borda da axila',{v:'lat',no:'Não afunde os dedos no meio da axila: há nervos ali.'},[
 {k:'m',h:'pinca',a:60,p:'270,330',um:1,t:'Pegue a dobra da frente da axila',n:'O peitoral forma uma dobra grossa na frente da axila. Segure essa dobra com o polegar por cima e os dedos por baixo.'},
 {k:'m',h:'pinca',a:60,um:1,p:'250,330 340,280 430,250',t:'Amasse em direção ao peito',n:'Aperte, levante e solte, avançando da axila em direção ao centro do peito. Volte e repita por 1 minuto de cada lado.'}]],
['Liberação do peitoral menor',{v:'lat',ok:'O ombro desce em direção à maca quando o músculo solta.'},[
 {k:'h',h:'dedos',a:-30,p:'330,200',f:'d',t:'Encontre o ponto abaixo da clavícula',n:'Apoie as polpas dos dedos três dedos abaixo da clavícula, perto do ombro. Afunde devagar enquanto o cliente solta o ar.'},
 {k:'x',h:'dedos',a:-40,p:'340,210 270,150',f:'d',t:'Empurre em direção ao ombro',n:'Mantendo a profundidade, leve a pressão para cima e para fora, em direção ao ombro. Segure de 30 a 60 segundos e troque de lado.'}]],
['Abertura de tórax',{v:'sent',no:'Não deixe a lombar arquear: peça para o cliente manter a barriga firme.'},[
 {k:'s',cena:'abreTorax',t:'Leve os cotovelos para trás',n:'Cliente sentado, com as mãos atrás da cabeça, e você em pé atrás. Segure os cotovelos por dentro e, quando ele soltar o ar, traga-os para trás até o peito abrir. Segure de 20 a 30 segundos.'}]],
['Pressão palmar com respiração',{v:'cab',no:'Em mulheres, apoie só na parte alta do peito.'},[
 {k:'h',h:'palma',a:180,m:1,p:'400,150',dur:1.6,t:'Pressione quando ele soltar o ar',n:'Apoie as palmas no alto do peito, logo abaixo das clavículas, com os braços esticados. Na expiração, incline o corpo e acompanhe o peito descendo.'},
 {k:'h',h:'palma',a:180,m:1,p:'400,150 300,190',dur:1.3,t:'Alivie quando ele puxar o ar',n:'Na inspiração, volte o corpo e deixe o peito subir, sem tirar as mãos. Depois mude as palmas para mais perto dos ombros e repita por 5 respirações.'}]],
['Pata de tigre no arco das costelas',{v:'lat',cr:'136 300 1000 900',no:'Fique na borda das costelas, sem afundar no abdômen.'},[
 {k:'g',h:'garra',a:-70,alt:1,f:'e',p:'800,560 900,650 975,740',w:46,t:'Puxe ao longo das costelas',n:'Com os dedos em garra macia, siga a borda das costelas do centro para a lateral, puxando na sua direção. Uma mão começa quando a outra termina.'},
 {k:'g',h:'garra',a:70,alt:1,p:'472,560 372,650 297,740',w:46,t:'Repita do outro lado',n:'Dê a volta na maca e faça o mesmo na outra borda. São de 6 a 8 puxadas lentas de cada lado.'}]],
['Amassamento do peitoral',{v:'lat',no:'Indicado somente para clientes homens.'},[
 {k:'m',h:'pinca',a:90,p:'540,290 330,240',gap:58,t:'Do esterno em direção à axila',n:'Com as duas mãos, pegue porções largas do músculo, apertando com uma enquanto a outra solta. Avance do centro do peito até a axila.'},
 {k:'m',h:'pinca',a:90,p:'540,360 320,340',gap:58,t:'Repita na faixa de baixo',n:'Volte ao centro e trabalhe a metade de baixo do peitoral, do mesmo jeito. Depois troque de lado.'}]],
['Fricção do esterno',{v:'cab',no:'O esterno tem pouca proteção: a pressão é sempre leve.'},[
 {k:'c',h:'dedos',a:180,p:'636,100 636,400',r:6,t:'Círculos do alto do peito até o fim do osso',n:'Com as polpas de três dedos, faça círculos pequenos sobre o osso do centro do peito. Desça aos poucos, da base do pescoço até o fim do esterno, e volte.'}]],
['Deslizamento da clavícula ao pescoço',{rc:'colo',v:'cab',no:'Na frente do pescoço, a mão só encosta, sem pressão.'},[
 {k:'g',h:'palma',a:200,a2:225,f:'d',p:'510,270 430,258 350,256',w:30,t:'Siga a clavícula até o ombro',n:'Apoie a mão no centro do peito e deslize logo abaixo da clavícula até a ponta do ombro.'},
 {k:'g',h:'palma',a:225,a2:180,f:'d',p:'335,262 330,236 400,226 470,180',w:30,t:'Contorne o ombro e suba pela nuca',n:'Envolva o deltoide, passe a mão por trás do ombro e suba pela lateral do pescoço até a nuca.'},
 {k:'r',h:'dedos',a:180,f:'d',p:'485,165 500,205 516,255',t:'Desça pela frente do pescoço',n:'Traga a mão de volta pela frente, só encostando na pele, até o centro do peito. Faça 3 vezes e troque de lado.'}]],
['Deslizamento do esterno ao abdômen, ombros e cervical',{rc:'corpoF',cr:'130 60 800 800',v:'cab',ok:'As duas mãos fazem o mesmo desenho, no mesmo ritmo.'},[
 {k:'g',h:'palma',a:180,m:1,p:'500,270 498,400 480,580',t:'Desça pelo centro',n:'Em pé atrás da cabeça, apoie as mãos no alto do esterno e desça juntas até o abdômen, transferindo o peso do corpo.'},
 {k:'g',h:'palma',a:180,a2:225,m:1,p:'480,590 440,610 402,570',t:'Abra para a cintura',n:'No abdômen, abra as mãos para as laterais, até envolver a cintura.'},
 {k:'g',h:'palma',a:215,a2:200,m:1,p:'402,560 402,440 380,320',t:'Suba pelas laterais',n:'Puxe as mãos na sua direção pelas laterais das costelas, até os ombros.'},
 {k:'g',h:'palma',a:215,a2:180,m:1,p:'350,300 340,250 420,222 476,180',t:'Contorne os ombros e termine na nuca',n:'Envolva os ombros por fora, deslize por trás deles e termine com as mãos sob a nuca. Espere uma respiração e recomece.'}]]],

bracos:[
['Deslizamento ascendente',{v:'lat'},[
 {k:'g',h:'palma',a:10,alt:1,p:'450,1130 480,900 510,640',t:'Suba do cotovelo ao ombro',n:'Segure o punho do cliente com uma mão, se precisar, e deslize a outra do cotovelo ao ombro, com a palma envolvendo o braço. Quando uma mão chega, a outra começa.'},
 {k:'r',h:'palma',a:0,p:'350,640 340,860 290,1120',t:'Volte pela lateral',n:'Traga a mão de volta por fora do braço, só encostando. A pressão existe apenas na subida, em direção ao coração.'}]],
['Torção do braço',{v:'lat',no:'Se a pele arde ou enruga, use mais óleo ou menos força.'},[
 {k:'q',h:'palma',a:90,p:'470,960 500,760',t:'Torça em sentidos opostos',n:'Coloque as mãos lado a lado, atravessadas no braço. Empurre com uma enquanto puxa com a outra, como quem torce uma toalha.'},
 {k:'q',h:'palma',a:90,p:'450,1080 510,620',t:'Suba até o ombro',n:'Mantendo a torção, avance um pouco a cada movimento, do cotovelo ao ombro. Alivie na parte de dentro do braço.'}]],
['Rolamento entre as palmas',{v:'lat',ok:'O braço balança solto, como uma corda.'},[
 {k:'w',h:'palma',a:14,p:'330,860',p2:'640,860',a3:-14,d:90,op:1,r:12,t:'Role o braço entre as mãos',n:'Segure o braço entre as palmas, uma de cada lado. Esfregue as mãos para a frente e para trás, em sentidos contrários, fazendo o músculo rolar sobre o osso.'},
 {k:'w',h:'palma',a:14,p:'310,1040',p2:'610,1040',a3:-14,d:90,op:1,r:12,t:'Desça até o cotovelo',n:'Sem parar de rolar, desça do ombro ao cotovelo e volte, por 15 a 20 segundos.'}]],
['Fricção no tendão do bíceps',{v:'lat',no:'Não pressione a parte de dentro do cotovelo: ali passam nervo e artéria.'},[
 {k:'h',h:'polegar',a:30,p:'455,1070',t:'Encontre o tendão',n:'Dobre um pouco o cotovelo do cliente. O tendão é a corda firme no centro, logo acima da dobra.'},
 {k:'z',h:'polegar',a:30,p:'455,1070',d:0,nz:1,r:12,t:'Vá e volte atravessando a corda',n:'Com o polegar, faça movimentos curtos de um lado para o outro por 30 a 60 segundos. O dedo e a pele se movem juntos.'}]],
['Alongamento passivo do tríceps',{v:'sent',no:'Não empurre a cabeça do cliente para a frente.'},[
 {k:'s',cena:'triceps',t:'Leve o cotovelo para trás',n:'Cliente sentado, com o braço levantado e a mão atrás do pescoço. Segure o cotovelo e leve-o devagar para trás até esticar a parte de trás do braço. Segure de 20 a 30 segundos e troque de lado.'}]],
['Pressão em linha com polegares',{v:'lat',ok:'A pressão entra e sai devagar, no ritmo da respiração.'},[
 {k:'h',h:'polegar',a:100,p:'510,620',t:'Comece perto do ombro',n:'Apoie o polegar no centro do braço, com os dedos envolvendo a lateral. Incline o corpo, pressione de 3 a 5 segundos e solte.'},
 {k:'h',h:'polegar',a:100,p:'510,620 498,740 485,860 470,980 455,1080',dur:.8,t:'Desça ponto a ponto',n:'Avance três dedos de cada vez até a dobra do cotovelo, sempre na mesma linha. São 5 pontos, e a linha se repete 2 vezes.'}]],
['Deslizamento da mão ao ombro',{rc:'bracoF',v:'lat'},[
 {k:'g',h:'palma',a:25,hs:1.1,p:'232,770 290,620 330,480 345,300',t:'Da mão ao ombro, sem parar',n:'Segure a mão do cliente com uma das suas. Com a outra, suba do dorso da mão até o ombro numa passada só, envolvendo o braço.'},
 {k:'r',h:'palma',a:25,hs:1.1,p:'312,300 300,460 262,600 215,730',t:'Volte por fora, sem peso',n:'Contorne o ombro e volte pela lateral de fora, só encostando, até os dedos. Faça de 6 a 8 vezes em cada braço.'}]],
['Amassamento do bíceps',{v:'lat'},[
 {k:'m',h:'pinca',a:90,um:1,p:'470,900',t:'Pegue o bíceps em C',n:'Com o braço apoiado na maca e a palma para cima, envolva o bíceps com o polegar de um lado e os dedos do outro.'},
 {k:'m',h:'pinca',a:90,p:'455,1040 505,660',t:'Amasse do cotovelo ao ombro',n:'Aperte, levante o músculo do osso e solte, alternando as mãos. Suba do cotovelo ao ombro e volte.'}]],
['Amassamento do tríceps',{v:'lat',ok:'O músculo se afasta do osso quando você levanta a pegada.'},[
 {k:'m',h:'pinca',a:80,um:1,p:'370,900',t:'Passe os dedos por trás do braço',n:'O tríceps fica na parte de trás, apoiada na maca. Levante um pouco o braço, passe os dedos por baixo e deixe o polegar por cima.'},
 {k:'m',h:'pinca',a:80,um:1,p:'340,1060 365,860 385,660',t:'Amasse do cotovelo ao ombro',n:'Aperte e puxe o músculo de leve para fora, solte e avance. Vá do cotovelo até a axila, sem apertar a parte de dentro do braço.'}]]],

antebracos:[
['Deslizamento dos flexores com polegares',{v:'lat'},[
 {k:'g',h:'polegar',a:10,m:0,p:'460,1080 520,780 600,420',t:'Do punho ao cotovelo, pelo meio',n:'Com a palma do cliente para cima, apoie os polegares no punho e deslize até perto da dobra do cotovelo. Os outros dedos seguram o antebraço por baixo.'},
 {k:'g',h:'polegar',a:5,f:'e',p:'420,1060 425,760 460,430',t:'Repita na faixa do lado do polegar',n:'Volte ao punho sem pressão e suba pela metade que fica do lado do polegar do cliente.'},
 {k:'g',h:'polegar',a:15,p:'530,1060 610,820 670,520',t:'Repita na faixa do lado do mínimo',n:'Termine pela metade do lado do dedo mínimo. São 3 faixas, 3 vezes cada uma.'}]],
['Fricção no epicôndilo',{rc:'anteD',v:'lat',no:'Fique no tendão, logo abaixo do osso, e não em cima dele.'},[
 {k:'h',h:'polegar',a:0,p:'500,120',t:'Ache a saliência de fora do cotovelo',n:'Com o cotovelo dobrado e a palma para baixo, sinta o osso saliente do lado de fora. O tendão dolorido fica um dedo abaixo, em direção à mão.'},
 {k:'z',h:'polegar',a:0,p:'515,170',d:0,nz:1,r:11,t:'Friccione atravessando o tendão',n:'Faça movimentos curtos de um lado para o outro, de 30 a 60 segundos. Descanse e repita 2 vezes. Um incômodo leve é aceitável; dor forte, não.'},
 {k:'g',h:'polegar',a:180,p:'510,200 545,420 590,640',t:'Alise em direção ao punho',n:'Termine com 3 deslizamentos leves pelos músculos do antebraço, para acalmar a região.'}]],
['Abrir a palma',{rc:'palma',v:'lat'},[
 {k:'g',h:'polegar',a:0,m:1,p:'46,92 34,82 22,76',w:16,t:'Do centro para as bordas',n:'Segure a mão do cliente com os seus dedos por baixo e os polegares na palma. Deslize os polegares do centro para fora, abrindo a mão como um livro.'},
 {k:'g',h:'polegar',a:0,m:1,p:'47,98 42,80 34,66',w:16,t:'Do punho à base dos dedos',n:'Volte ao centro, perto do punho, e suba até a base dos dedos. Repita de 5 a 6 vezes, cobrindo toda a palma.'}]],
['Tração dos dedos',{rc:'palma',v:'lat',no:'Não estale os dedos: o puxão é lento e contínuo.'},[
 {k:'c',h:'pinca',a:180,hs:.55,p:'42,44',r:6,t:'Segure e gire o dedo',n:'Segure o dedo perto da base, entre o polegar e o indicador. Faça 3 giros pequenos para cada lado.'},
 {k:'x',h:'pinca',a:180,hs:.55,p:'42,44 41.5,-6',t:'Puxe até a ponta',n:'Deslize os dedos até a ponta, puxando de leve, e deixe escapar no fim. Repita em todos os dedos, do mínimo ao polegar.'}]],
['Ponto entre polegar e indicador',{rc:'palma',v:'lat',no:'Não use este ponto em gestantes.'},[
 {k:'h',h:'pinca',a:70,hs:.6,p:'24,68',t:'Pince a parte carnuda',n:'Coloque o polegar de um lado e o indicador do outro da dobra entre o polegar e o indicador do cliente, bem no músculo.'},
 {k:'c',h:'pinca',a:70,hs:.6,p:'24,68',r:4,t:'Segure e faça círculos mínimos',n:'Aperte até um incômodo suportável e mantenha 30 segundos. Depois faça círculos bem pequenos, sem soltar, e troque de mão.'}]],
['Alongamento de punho',{v:'lat',ok:'O cliente sente esticar o antebraço, e não a articulação.'},[
 {k:'s',cena:'punhoTras',t:'Mão para trás',n:'Com o antebraço apoiado e a palma para baixo, segure os dedos do cliente por baixo e leve a mão para cima e para trás. Segure de 20 a 30 segundos.'},
 {k:'s',cena:'punhoFrente',t:'Mão para baixo',n:'Volte ao meio. Apoie a sua palma sobre o dorso da mão e dobre o punho para baixo. Segure de 20 a 30 segundos e repita na outra mão.'}]],
['Fricção no cotovelo',{rc:'anteD',cr:'80 -40 660 660',v:'lat',no:'Não pressione o sulco de dentro do cotovelo: ali passa o nervo que dá choque.'},[
 {k:'c',h:'polegar',a:0,p:'500,80 490,200',r:7,t:'Círculos do lado de fora',n:'Segure o cotovelo com as duas mãos. Com o polegar, faça círculos pequenos ao redor da saliência de fora.'},
 {k:'c',h:'polegar',a:0,f:'e',p:'330,120 340,230',r:7,t:'Círculos do outro lado',n:'Repita do outro lado da articulação, com pressão mais leve, contornando o osso sem apertar em cima dele.'}]],
['Deslizamento sobre o antebraço',{v:'lat'},[
 {k:'g',h:'palma',a:15,alt:1,p:'470,1090 520,780 590,440',t:'Suba envolvendo o antebraço',n:'Segure o punho com uma mão. Com a outra, suba do punho ao cotovelo, com a palma inteira em contato e os dedos abraçando o antebraço.'},
 {k:'r',h:'palma',a:0,p:'400,440 390,760 380,1060',t:'Volte sem peso',n:'Volte pela lateral, só encostando, até o punho. Troque as mãos e continue num ritmo calmo.'}]],
['Amassamento do antebraço',{v:'lat'},[
 {k:'m',h:'pinca',a:90,um:1,p:'500,850',t:'Pegue o antebraço em C',n:'Apoie o antebraço na maca. Coloque o polegar de um lado e os dedos do outro, segurando os músculos e não o osso.'},
 {k:'m',h:'pinca',a:90,p:'470,1010 580,460',t:'Amasse do punho ao cotovelo',n:'Aperte com uma mão enquanto a outra solta, subindo aos poucos. Dê mais tempo à parte carnuda, perto do cotovelo.'}]],
['Deslizamento com polegares no dorso da mão',{rc:'maoD',v:'lat'},[
 {k:'g',h:'polegar',a:0,hs:2.4,p:'570,1190 565,1060 570,930',t:'Suba entre os ossos',n:'Segure a mão com a palma para baixo. Encaixe o polegar no espaço entre dois dedos e deslize entre os ossos até o punho.'},
 {k:'g',h:'polegar',a:0,hs:2.4,p:'665,1200 635,1070 620,930',t:'Passe para o próximo espaço',n:'Repita em cada um dos 4 espaços, 2 ou 3 vezes, sempre dos dedos para o punho.'}]],
['Fricção no dorso da mão',{rc:'maoD',v:'lat',no:'Não aperte em cima dos ossos nem das veias.'},[
 {k:'c',h:'polegar',a:0,hs:2.4,p:'570,1190 568,960',r:5,t:'Círculos entre os ossos',n:'Com o polegar no espaço entre dois dedos, faça círculos pequenos e avance até o punho.'},
 {k:'c',h:'polegar',a:0,hs:2.4,p:'745,1200 660,960',r:5,t:'Repita nos outros espaços',n:'Faça o mesmo nos outros espaços. Termine com a mão do cliente entre as suas por alguns segundos.'}]],
['Deslizamento lateral com a base dos polegares no dorso da mão',{rc:'dorso',v:'lat'},[
 {k:'g',h:'palma',a:-15,hs:.6,m:1,p:'44,82 32,80 16,80',w:30,t:'Abra a mão do centro para fora',n:'Segure a mão do cliente por baixo, com os dedos, e apoie a base dos seus polegares no centro do dorso. Deslize as duas para fora ao mesmo tempo, como quem abre um livro.'}]],
['Amassamento da mão (braço a 90°)',{rc:'palma',v:'lat'},[
 {k:'m',h:'polegar',a:0,m:1,um:1,p:'36,92 34,72',w:24,t:'Amasse a palma',n:'Com o cotovelo do cliente apoiado e a mão para cima, segure a mão por trás e amasse a palma com os polegares, alternando um e outro, do punho à base dos dedos.'},
 {k:'m',h:'pinca',a:180,um:1,hs:.55,p:'42,50 41.5,8',t:'Amasse cada dedo',n:'Aperte e solte cada dedo entre o polegar e o indicador, da base até a ponta.'}]]],

abdomen:[
['Círculos no sentido horário',{v:'lat',no:'Sempre no sentido do relógio: é o caminho do intestino.'},[
 {k:'g',h:'palma',a:-60,f:'e',p:'636,930',o:[190,175,90],dur:1.6,t:'Dê a volta ao redor do umbigo',n:'Olhando para a barriga do cliente, faça um círculo no sentido do relógio: suba pelo lado direito dele, passe por baixo das costelas e desça pelo lado esquerdo. A palma inteira toca a pele, quase sem peso.'}]],
['Mãos em repouso com respiração',{v:'lat',ok:'As suas mãos sobem e descem com a barriga.'},[
 {k:'h',h:'palma',a:-80,f:'e',p:'650,780',p2:'630,1080',a3:-80,dur:2,t:'Pouse as mãos e acompanhe',n:'Apoie uma mão acima e a outra abaixo do umbigo, sem empurrar. Peça para o cliente respirar pela barriga e acompanhe de 5 a 8 respirações antes de começar qualquer movimento.'}]],
['Amassamento leve dos oblíquos',{v:'lat'},[
 {k:'g',h:'palma',a:90,alt:1,p:'285,840 390,840 500,850',t:'Puxe a cintura para o centro',n:'Fique ao lado da maca e alcance a cintura do lado oposto. Puxe o tecido na sua direção, até perto do umbigo. Uma mão começa quando a outra termina.'},
 {k:'m',h:'pinca',a:-90,p:'920,960 930,740',gap:58,t:'Amasse a lateral',n:'Pegue a lateral da cintura com as duas mãos, aperte de leve e solte, alternando. Depois troque de lado.'}]],
['Pressão no hara',{v:'lat',no:'Pare se houver dor, enjoo ou pulsação forte.'},[
 {k:'h',h:'palma',a:-80,f:'e',p:'470,1080 440,860 636,740 830,860 800,1080 636,1160',dur:.75,t:'Pressione ao redor do umbigo',n:'Apoie a palma em cada ponto, no sentido do relógio. Afunde devagar quando o cliente soltar o ar e alivie quando ele puxar. Uma respiração em cada ponto.'}]],
['Liberação abaixo das costelas',{v:'lat',cr:'176 340 920 860',no:'Entre só na expiração e nunca force contra a costela.'},[
 {k:'h',h:'dedos',a:20,p:'470,700',t:'Encaixe os dedos sob a costela',n:'Com os joelhos do cliente dobrados, apoie as polpas dos dedos logo abaixo da borda das costelas. Quando ele soltar o ar, deixe os dedos entrarem para cima, por baixo do osso.'},
 {k:'h',h:'dedos',a:20,p:'540,600 460,690 380,790',t:'Siga a borda até a lateral',n:'Segure por 2 ou 3 respirações, solte e mude um palmo para fora. São 3 pontos de cada lado.'}]],
['Deslizamento do púbis ao arco das costelas',{v:'quadril'},[
 {k:'g',h:'palma',a:0,m:1,p:'590,1200 590,960 580,640',t:'Suba pelo centro',n:'Em pé ao lado do quadril, de frente para a cabeça, apoie as mãos juntas acima do púbis e suba pelo centro até as costelas.'},
 {k:'g',h:'palma',a:0,a2:-40,m:1,p:'570,600 450,680 350,800',t:'Abra pela borda das costelas',n:'Afaste as mãos, seguindo a borda das costelas até a cintura.'},
 {k:'r',h:'palma',a:-30,a2:0,m:1,p:'320,860 330,1050 530,1200',t:'Volte pelas laterais',n:'Contorne a cintura com as mãos leves e volte ao ponto de partida.'}]],
['Roda-gigante (sentido horário)',{v:'lat',ok:'Uma das mãos está sempre em contato com a barriga.'},[
 {k:'g',h:'palma',a:-70,f:'e',alt:1,p:'640,930',o:[230,210,90],dur:1.6,t:'Uma mão persegue a outra',n:'As duas mãos giram no sentido do relógio, em lados opostos do círculo. Quando os braços se cruzam, levante a mão que encontrou o outro braço, passe por cima e volte a tocar do outro lado.'}]],
['Fricção em espiral a partir do umbigo',{v:'lat'},[
 {k:'c',h:'dedos',a:-60,f:'e',p:'636,860 740,930 636,1030 520,930 560,780 720,760 850,860 850,1040 700,1130',r:5,w:20,t:'Abra em espiral',n:'Com as pontas dos dedos, faça círculos pequenos ao lado do umbigo. Vá se afastando no sentido do relógio, como o desenho de um caracol.'},
 {k:'r',h:'dedos',a:-60,f:'e',p:'700,1130 690,1040 650,950',t:'Volte ao umbigo',n:'Volte ao centro com um deslizar leve e recomece. Faça a espiral 3 vezes.'}]],
['Amassamento de todo o abdômen e laterais',{v:'lat'},[
 {k:'m',h:'pinca',a:-90,p:'640,1120 640,720',gap:58,t:'Amasse o centro',n:'Com pressão bem leve, pegue e solte o tecido do centro da barriga, alternando as mãos, de baixo para cima.'},
 {k:'m',h:'pinca',a:-90,p:'920,1000 930,720',gap:58,t:'Amasse a lateral mais próxima',n:'Siga para a cintura do lado em que você está e amasse com um pouco mais de firmeza.'},
 {k:'g',h:'palma',a:90,alt:1,p:'290,860 390,860 500,870',t:'Puxe a lateral oposta',n:'Alcance o outro lado da cintura e puxe o tecido em direção ao umbigo, uma mão após a outra.'}]],
['Fricção no trajeto do intestino grosso',{v:'lat',no:'Nunca faça o caminho ao contrário.'},[
 {k:'c',h:'dedos',a:0,p:'410,1090 390,760',r:6,t:'Suba pelo lado direito do cliente',n:'Comece perto do osso do quadril direito do cliente (à esquerda no desenho). Faça círculos pequenos, subindo até as costelas.'},
 {k:'c',h:'dedos',a:-30,f:'e',p:'400,740 636,700 870,740',r:6,t:'Atravesse abaixo das costelas',n:'Siga de um lado ao outro, um pouco acima do umbigo, no mesmo ritmo.'},
 {k:'c',h:'dedos',a:-60,f:'e',p:'880,770 885,1040 780,1150',r:6,t:'Desça pelo lado esquerdo',n:'Desça até perto do quadril esquerdo e insista na curva final, com 5 ou 6 círculos: é onde o intestino costuma prender.'}]],
['Balanço dos órgãos abdominais',{v:'lat',ok:'A barriga balança inteira, em ondas, sem ser apertada.'},[
 {k:'w',h:'palma',a:70,p:'330,880',p2:'940,880',a3:-70,d:0,r:13,dur:1.4,t:'Balance de um lado para o outro',n:'Apoie uma mão em cada lado da cintura. Empurre com uma e receba com a outra, num vaivém suave e contínuo de 15 a 20 segundos.'}]]],

dorsal:[
['Deslizamento longo das costas',{v:'quadril',ok:'As mãos ficam moldadas ao corpo, do punho às pontas dos dedos.'},[
 {k:'g',h:'palma',a:0,m:1,p:'590,1230 594,900 590,520',t:'Suba ao lado da coluna',n:'Em pé ao lado do quadril, de frente para a cabeça, apoie as mãos na lombar, uma de cada lado da coluna. Incline o corpo para a frente e suba até a base do pescoço.'},
 {k:'g',h:'palma',a:0,a2:-50,m:1,p:'580,500 460,500 340,560',t:'Abra sobre os ombros',n:'Afaste as mãos, passando por cima das escápulas, até envolver os ombros.'},
 {k:'r',h:'palma',a:-20,a2:0,m:1,p:'350,640 420,860 440,1200',t:'Volte pelas laterais',n:'Alivie a pressão e traga as mãos de volta pelas laterais do tronco, só com o peso delas, até a lombar.'}]],
['Passadas com antebraço',{v:'quadril',no:'O cotovelo nunca passa sobre a coluna.'},[
 {k:'g',h:'antebraco',a:-10,p:'800,1130 800,880 790,600',t:'Suba ao lado da coluna',n:'Apoie a parte carnuda do antebraço na lombar, ao lado da coluna. Avance o corpo e suba devagar até a escápula. A outra mão fica apoiada na maca ou nas costas.'},
 {k:'g',h:'antebraco',a:10,p:'850,1080 870,880 900,700',t:'Suba mais por fora',n:'Volte com a mão leve e faça a segunda passada mais para fora, da cintura em direção à axila, como uma onda. Troque de lado.'}]],
['Fricção ao redor da escápula',{v:'lat',ok:'Você sente as fibras rolarem sob o polegar, entre a coluna e o osso.'},[
 {k:'h',h:'polegar',a:-40,p:'560,560',t:'Encontre a borda da escápula',n:'Coloque o polegar no espaço entre a coluna e a borda interna da escápula, na altura dos ombros.'},
 {k:'z',h:'polegar',a:-40,p:'556,540 545,720',d:0,nz:4,r:7,t:'Desça friccionando',n:'Vá e volte em movimentos curtos, da coluna em direção ao osso. Fique uns 15 segundos em cada altura e desça até a ponta de baixo da escápula. Depois faça o outro lado.'}]],
['Elevação da escápula',{v:'lat',no:'Se o ombro do cliente doer com o braço nas costas, deixe o braço ao lado do corpo.'},[
 {k:'x',h:'palma',a:120,f:'d',p:'300,600 318,560',t:'Levante o ombro',n:'Dobre o braço do cliente e apoie a mão dele na lombar. Passe a sua mão por baixo do ombro e levante um pouco: a borda da escápula vai saltar.'},
 {k:'h',h:'dedos',a:-70,f:'e',p:'545,560 535,650 520,740',p2:'300,570',a3:120,t:'Encaixe os dedos sob a borda',n:'Com a outra mão, encaixe as polpas dos dedos por baixo da borda interna. Segure de 15 a 30 segundos em cada ponto, de cima para baixo, e troque de lado.'}]],
['Tecido profundo no grande dorsal',{v:'ombro',ok:'O antebraço avança devagar, no ritmo em que o músculo cede.'},[
 {k:'h',h:'antebraco',a:160,p:'900,760',t:'Afunde abaixo da axila',n:'Em pé na altura do ombro, apoie o antebraço na lateral das costas, logo abaixo da axila. Espere o tecido ceder antes de se mover.'},
 {k:'g',h:'antebraco',a:165,p:'900,760 870,920 850,1080',dur:1.7,t:'Desça até a cintura',n:'Deslize bem devagar, uns 10 segundos de cima a baixo, sem apertar as costelas. Faça de 3 a 4 vezes e troque de lado.'}]],
['Compressão com palmas ao lado da coluna',{v:'lat',no:'Não comprima sobre a coluna nem abaixo das costelas, na altura dos rins.'},[
 {k:'h',h:'palma',a:0,m:1,p:'560,540',t:'Apoie e deixe o peso cair',n:'Coloque a base das palmas dos dois lados da coluna, na altura dos ombros. Com os braços retos, incline o corpo quando o cliente soltar o ar.'},
 {k:'h',h:'palma',a:0,m:1,p:'560,540 562,680 566,820 570,960',t:'Desça meio palmo por vez',n:'Volte o corpo, desça as mãos meio palmo e comprima de novo. Vá até o fim das costelas e volte, num balanço contínuo.'}]],
['Percussão com a borda da mão',{v:'lat',no:'Nunca sobre a coluna, as escápulas ou os rins.'},[
 {k:'t',h:'borda',a:-60,p:'790,560 800,860',t:'Percuta um lado das costas',n:'Mãos de lado, dedos soltos, uma de frente para a outra. Alterne batidas rápidas e leves no músculo ao lado da coluna, descendo até o fim das costelas e subindo de novo.'},
 {k:'t',h:'borda',a:-60,p:'510,560 500,860',t:'Percuta o outro lado',n:'Passe para o outro lado sem perder o ritmo. De 20 a 30 segundos em cada um bastam.'}]],
['Pontos paravertebrais',{v:'lat',ok:'Os polegares ficam no músculo, a dois dedos do centro da coluna.'},[
 {k:'h',h:'polegar',a:0,m:1,p:'590,500',t:'Posicione os polegares',n:'Coloque um polegar de cada lado da coluna, a dois dedos do centro, na altura dos ombros. Os outros dedos se abrem para dar apoio.'},
 {k:'h',h:'polegar',a:0,m:1,p:'590,500 590,620 590,740 590,860 590,980 590,1100',dur:.7,t:'Desça ponto a ponto',n:'Pressione na expiração, de 3 a 5 segundos, e solte na inspiração. Desça dois dedos por vez até a lombar, onde a pressão fica mais leve.'}]],
['Deslizamento do pescoço à lombar',{v:'cab',ok:'O peso do corpo empurra; os braços só guiam.'},[
 {k:'g',h:'palma',a:180,m:1,p:'590,440 592,760 590,1100',t:'Desça ao lado da coluna',n:'Em pé atrás da cabeça, apoie as mãos na base do pescoço, com os dedos apontando para os pés. Desça até a lombar. Pode usar os antebraços, se quiser mais pressão.'},
 {k:'g',h:'palma',a:180,a2:220,m:1,p:'580,1120 500,1130 430,1080',t:'Abra na cintura',n:'Na lombar, afaste as mãos e envolva as laterais da cintura.'},
 {k:'g',h:'palma',a:200,a2:180,m:1,p:'425,1040 400,820 370,620',t:'Suba pelas laterais',n:'Puxe as mãos na sua direção pelas laterais do tronco, passando por baixo das axilas até os ombros.'},
 {k:'g',h:'palma',a:180,m:1,p:'350,560 420,470 570,420',t:'Contorne os ombros e feche no pescoço',n:'Passe por cima dos ombros e junte as mãos na base do pescoço, pronto para recomeçar.'}]],
['Deslizamento da lombar ao ombro (curto, longo e profundo)',{v:'quadril'},[
 {k:'g',h:'palma',a:0,f:'d',p:'780,1120 785,980 790,840',t:'Passada curta',n:'Suba da lombar até o meio das costas, do seu lado do corpo, com pressão média. Serve para aquecer.'},
 {k:'g',h:'palma',a:0,a2:20,f:'d',p:'800,1120 830,820 940,560',t:'Passada longa',n:'Saia do mesmo ponto e vá até o ombro, numa linha contínua, terminando com a mão envolvendo o deltoide.'},
 {k:'g',h:'palma',a:0,f:'d',p:'730,1120 730,820 760,540',dur:1.6,w:60,t:'Passada profunda',n:'Coloque uma mão sobre a outra e repita ao lado da coluna, mais devagar, com o peso do corpo. Depois troque de lado.'}]],
['Movimentação da escápula',{v:'lat',ok:'A escápula desliza sobre as costelas com o ombro completamente solto.'},[
 {k:'g',h:'palma',a:-60,f:'e',p:'860,640',o:[60,60,-90],w:44,t:'Gire a escápula',n:'Uma mão segura o ombro por baixo e a outra apoia sobre a escápula. Mova o osso em círculos amplos e lentos: 5 para cada lado.'},
 {k:'h',h:'dedos',a:-60,f:'e',p:'752,580 762,690',t:'Solte a borda interna',n:'Aproveite que a escápula está solta e encaixe os dedos sob a borda interna, de cima para baixo. Depois faça o outro lado.'}]],
['Amassamento do lado oposto e paravertebral',{v:'lat',no:'Trabalhe só no músculo: a coluna fica livre.'},[
 {k:'m',h:'pinca',a:-90,p:'500,1080 480,680',t:'Amasse o lado oposto',n:'De pé ao lado da maca, alcance o lado mais distante das costas. Pegue e solte o músculo, alternando as mãos, da lombar até a escápula.'},
 {k:'g',h:'palma',a:-90,alt:1,p:'390,880 460,880 580,880',t:'Puxe em direção à coluna',n:'Termine puxando o tecido da lateral para o centro, uma mão após a outra, e pare antes da coluna. Dê a volta e faça o outro lado.'}]],
['Deslizamento com mãos alternadas da lombar ao trapézio',{v:'quadril',ok:'Sempre há uma mão em contato: o cliente não percebe a troca.'},[
 {k:'g',h:'palma',a:0,alt:1,p:'780,1180 790,860 780,500',t:'Uma mão segue a outra',n:'Suba com uma mão da lombar até o trapézio. Antes de ela chegar, comece com a outra no mesmo ponto de partida. Mantenha o ritmo por 8 passadas e troque de lado.'}]],
['Fricção com polegares no paravertebral',{v:'cab'},[
 {k:'c',h:'polegar',a:180,m:1,p:'585,460 585,780',r:6,t:'Círculos até o meio das costas',n:'Apoie os polegares a dois dedos da coluna, um de cada lado. Faça círculos pequenos e firmes, 3 em cada altura, descendo do pescoço ao meio das costas.'},
 {k:'c',h:'polegar',a:180,m:1,p:'585,800 585,1100',r:6,t:'Continue até a lombar',n:'Siga até a lombar, com pressão mais leve no fim. Volte com um deslizamento das palmas.'}]],
['Deslizamento suave geral das costas',{v:'quadril',ok:'O toque é tão leve que a pele quase não se move.'},[
 {k:'g',h:'palma',a:0,m:1,p:'575,1200 575,860 560,500',dur:1.3,t:'Suba devagar',n:'Suba da lombar aos ombros com as mãos moldadas às costas e sem fazer força.'},
 {k:'r',h:'palma',a:0,m:1,p:'360,600 410,860 440,1180',dur:1.3,t:'Desça pelas laterais',n:'Desça pelas laterais do tronco no mesmo ritmo. Vá ficando mais lento a cada volta, até parar as mãos na lombar.'}]]],

lombar:[
['Deslizamento em leque do sacro',{v:'quadril'},[
 {k:'g',h:'palma',a:0,m:1,p:'600,1250 580,1080 560,900',t:'Suba ao lado da coluna',n:'Apoie as mãos juntas sobre o sacro, o osso no fim da coluna. Suba pela lombar até as últimas costelas.'},
 {k:'g',h:'palma',a:0,a2:-60,m:1,p:'600,1250 530,1110 435,1020',t:'Abra em leque para a cintura',n:'Volte ao sacro e refaça o caminho abrindo mais, em direção às laterais da cintura. Cada passada abre um pouco mais que a anterior.'}]],
['Amassamento do quadrado lombar',{v:'lat',no:'Não aperte contra a última costela.'},[
 {k:'m',h:'pinca',a:-90,um:1,p:'460,1020',t:'Pegue a faixa entre costela e quadril',n:'Alcance o lado oposto da cintura. O espaço macio entre a última costela e o osso do quadril é onde você vai trabalhar.'},
 {k:'m',h:'pinca',a:-90,p:'480,1090 470,930',gap:50,t:'Amasse alternando as mãos',n:'Pegue, levante e solte com uma mão e depois com a outra, por 1 a 2 minutos. Dê a volta na maca e faça o outro lado.'}]],
['Ponto-gatilho do quadrado lombar',{v:'lat',no:'Pressione para dentro, em direção à coluna, e nunca para cima, contra a costela.'},[
 {k:'h',h:'polegar',a:-70,f:'e',p:'830,1010',t:'Localize com o polegar',n:'Na lateral da lombar, logo acima do osso do quadril, procure com o polegar a faixa mais dura e dolorida.'},
 {k:'h',h:'cotovelo',a:-60,p:'830,1010',dur:1.8,t:'Pressione com o cotovelo',n:'Troque pelo cotovelo dobrado e deixe o peso entrar devagar, em direção à coluna. Segure de 30 a 90 segundos, até a dor cair, e solte aos poucos.'},
 {k:'g',h:'palma',a:0,p:'800,1130 810,1000 800,860',t:'Alise a região',n:'Feche com 3 deslizamentos leves da palma sobre o mesmo ponto. Depois trabalhe o outro lado.'}]],
['Liberação miofascial cruzada',{v:'lat',no:'Use a pele seca, sem óleo.'},[
 {k:'h',h:'palma',a:-40,p:'650,900',p2:'650,1130',a3:220,t:'Apoie as mãos cruzadas',n:'Cruze os braços em X. Uma mão fica no alto da lombar, com os dedos para a cabeça, e a outra sobre o sacro, com os dedos para os pés.'},
 {k:'x',h:'palma',a:-40,p:'650,900 650,850',p2:'650,1130 650,1180',a3:220,dur:1.7,t:'Afaste e sustente',n:'Pressione de leve e afaste as mãos até a pele parar de ceder. Fique 90 segundos, acompanhando quando o tecido soltar.'}]],
['Compressa quente no fechamento',{v:'lat',no:'Teste a temperatura no seu antebraço antes. Não use em pele com ferida ou sem sensibilidade.'},[
 {k:'h',h:'palma',a:-90,f:'e',p:'560,1010',bg:'lombar',p2:'740,1010',a3:-90,dur:2,t:'Pouse a compressa e as mãos',n:'Coloque a toalha morna dobrada sobre a lombar, de um lado ao outro. Apoie as duas mãos por cima, paradas, por 2 a 3 minutos.'},
 {k:'g',h:'palma',a:0,m:1,p:'590,1180 580,1040 560,880',dur:1.3,t:'Retire e seque',n:'Tire a toalha devagar, seque a pele e feche com 2 deslizamentos leves. Cubra a região em seguida.'}]],
['Torção passiva',{v:'coxa',no:'O ombro não sai da maca: se subir, você passou do limite.'},[
 {k:'s',cena:'torcao',t:'Leve o joelho para o lado oposto',n:'Cliente de barriga para cima. Dobre um joelho e leve-o por cima da outra perna, em direção à borda da maca. A outra mão segura o ombro do mesmo lado. Sustente de 20 a 30 segundos e repita com a outra perna.'}]],
['Deslizamento lateral da lombar',{v:'quadril'},[
 {k:'g',h:'palma',a:-20,a2:-60,m:1,p:'610,960 540,960 440,980',t:'Do centro para a cintura',n:'Apoie as mãos ao lado da coluna, logo abaixo das costelas. Afaste as duas ao mesmo tempo até envolver a cintura.'},
 {k:'g',h:'palma',a:-20,a2:-60,m:1,p:'610,1090 540,1090 430,1090',t:'Repita na altura do quadril',n:'Volte ao centro, um palmo mais abaixo, e repita. Alterne as duas alturas de 4 a 6 vezes.'}]],
['Fricção da lombar',{v:'quadril',no:'Não pressione sobre os ossos da coluna.'},[
 {k:'c',h:'polegar',a:0,m:1,p:'590,1160 585,900',r:6,t:'Círculos ao lado da coluna',n:'Apoie os polegares a dois dedos da coluna, na altura do sacro. Faça círculos firmes e suba aos poucos até a última costela.'},
 {k:'c',h:'polegar',a:0,m:1,p:'500,1090 500,930',r:6,t:'Repita mais por fora',n:'Afaste os polegares três dedos para fora e repita nessa faixa, com pressão um pouco menor.'}]]],

gluteos:[
['Amassamento amplo com palmas',{v:'coxa',ok:'O músculo inteiro se move com a palma.'},[
 {k:'c',h:'palma',a:-60,f:'e',p:'600,690',r:13,t:'Gire a palma no centro do glúteo',n:'Por cima da toalha ou com óleo, apoie a palma no centro do glúteo. Faça círculos amplos e firmes, usando o peso do corpo.'},
 {k:'c',h:'palma',a:-60,f:'e',p:'590,640 640,690 600,750',r:10,t:'Cubra todo o músculo',n:'Mude a mão de lugar: parte de cima, lateral e parte de baixo. São 8 círculos em cada área. Depois troque de lado.'}]],
['Compressão com punho',{v:'coxa'},[
 {k:'h',h:'punho',a:-50,p:'600,680',t:'Apoie o punho e solte o peso',n:'Feche a mão sem apertar e apoie a parte plana dos dedos no glúteo. Com o braço reto, incline o corpo e volte.'},
 {k:'h',h:'punho',a:-50,p:'590,640 635,680 625,735 575,740',dur:.7,t:'Comprima em volta do músculo',n:'Mude de lugar a cada compressão, dando a volta no glúteo. O ritmo é de uma compressão por segundo.'}]],
['Ponto-gatilho do piriforme',{v:'coxa',no:'Choque ou formigamento na perna? Alivie na hora: é o nervo ciático.'},[
 {k:'h',h:'polegar',a:-60,f:'e',p:'600,690',t:'Ache o meio do caminho',n:'Trace uma linha entre o sacro e o osso da lateral do quadril. O ponto fica no meio dela, no centro do glúteo.'},
 {k:'h',h:'cotovelo',a:-50,p:'600,690',dur:1.8,t:'Afunde e espere',n:'Deixe o cotovelo ou o polegar entrar aos poucos até um incômodo suportável. Segure de 30 a 90 segundos, até a tensão ceder, e saia devagar.'}]],
['Cotovelo no glúteo médio',{v:'coxa',no:'Fique no músculo, sem escorregar para cima do osso.'},[
 {k:'h',h:'cotovelo',a:-40,p:'590,630',t:'Apoie abaixo da crista do quadril',n:'Sinta a borda do osso do quadril. Encaixe o cotovelo um dedo abaixo dela e solte o peso aos poucos.'},
 {k:'g',h:'cotovelo',a:-40,p:'590,630 630,640 662,680',dur:1.8,t:'Deslize até a lateral',n:'Siga a borda do osso, bem devagar, até a lateral do quadril. Faça 3 vezes de cada lado.'}]],
['Balanço do quadril',{v:'coxa',ok:'O balanço chega até os pés: o corpo está solto.'},[
 {k:'w',h:'palma',a:-80,f:'e',p:'620,690',p2:'440,690',a3:-80,d:0,r:12,dur:1.5,t:'Balance de um lado para o outro',n:'Apoie as mãos nas laterais do quadril. Empurre, deixe voltar sozinho e empurre de novo, achando o ritmo natural do corpo, por 20 segundos.'}]],
['Alongamento do piriforme',{v:'coxa',no:'Se doer na frente do quadril, diminua o movimento.'},[
 {k:'s',cena:'joelhoPeito',t:'Leve o joelho ao ombro oposto',n:'Cliente de barriga para cima. Segure o joelho com uma mão e o tornozelo com a outra. Dobre a perna e leve o joelho em direção ao ombro do lado contrário. Sustente de 20 a 30 segundos e troque de perna.'}]],
['Deslizamento em 8 nos glúteos',{v:'coxa',ok:'O oito é contínuo, com o mesmo ritmo dos dois lados.'},[
 {k:'g',h:'palma',a:-50,f:'e',p:'529,680 590,625 655,680 600,755 529,680 465,625 402,680 458,755 529,680',w:26,dur:1.9,t:'Desenhe um oito deitado',n:'Comece no sacro. Contorne um glúteo por cima, passe pela lateral, volte por baixo e cruze o sacro. Continue no outro glúteo e feche o oito.'}]],
['Amassamento do glúteo',{v:'coxa'},[
 {k:'m',h:'pinca',a:90,p:'425,640 425,745',gap:46,t:'Amasse o lado oposto',n:'Fique ao lado da maca e alcance o glúteo mais distante. Pegue porções grandes do músculo, alternando as mãos: uma aperta e levanta, a outra solta.'},
 {k:'m',h:'pinca',a:-90,p:'630,640 632,745',gap:46,t:'Troque de lado',n:'Dê a volta na maca e repita no outro glúteo, por 1 a 2 minutos.'}]],
['Pressão de polegares nas chanfraduras ciáticas',{v:'coxa',no:'Choque ou formigamento na perna? Alivie na hora.'},[
 {k:'h',h:'polegar',a:0,m:1,p:'490,650',t:'Comece na borda do sacro',n:'Coloque os polegares nas bordas do sacro, um de cada lado. Pressione de 3 a 5 segundos, com o peso do corpo.'},
 {k:'h',h:'polegar',a:0,m:1,p:'490,650 460,678 430,705 402,725',dur:.8,t:'Avance até a lateral do quadril',n:'Siga em diagonal, ponto a ponto, até o osso da lateral do quadril. Repita a linha 2 vezes.'}]]],

quadriceps:[
['Deslizamento ascendente',{v:'perna'},[
 {k:'g',h:'palma',a:0,alt:1,p:'525,740 500,520 480,260',t:'Suba do joelho ao quadril',n:'Em pé ao lado do joelho, de frente para a cabeça, suba com a palma pelo centro da coxa. Quando uma mão chega ao alto, a outra sai do joelho.'},
 {k:'r',h:'palma',a:0,p:'385,300 400,500 450,720',t:'Volte pela lateral',n:'Volte sem pressão pela lateral de fora até o joelho.'}]],
['Amassamento alternado',{v:'coxa'},[
 {k:'m',h:'pinca',a:90,um:1,p:'490,560',t:'Encha a mão de músculo',n:'De frente para a coxa, pegue o músculo com o polegar de um lado e os dedos do outro.'},
 {k:'m',h:'pinca',a:90,p:'510,700 480,280',t:'Alterne as mãos até o quadril',n:'Uma mão aperta e levanta enquanto a outra solta. Suba do joelho ao quadril e volte, por 1 a 2 minutos.'}]],
['Fricção na banda iliotibial',{v:'perna',no:'Costuma doer: comece leve e só aumente se o cliente concordar.'},[
 {k:'h',h:'punho',a:10,p:'430,680',t:'Apoie o punho acima do joelho',n:'Feche a mão sem apertar e apoie a parte plana dos dedos na lateral de fora da coxa, um palmo acima do joelho.'},
 {k:'g',h:'punho',a:0,p:'430,680 385,480 370,250',dur:1.6,t:'Suba pela lateral, bem devagar',n:'Deslize até a altura do quadril em uns 8 segundos, seguindo a faixa firme da lateral. Faça 4 vezes em cada perna.'}]],
['Percussão pré-prova',{v:'coxa',ok:'O som é oco e a pele não arde.'},[
 {k:'t',h:'concha',a:90,p:'480,300 510,660',t:'Percorra a coxa em concha',n:'Mãos em concha, punhos soltos. Alterne batidas rápidas do alto da coxa até acima do joelho e volte, por 20 a 30 segundos em cada perna.'}]],
['Compressão em linha',{v:'coxa',no:'Não comprima sobre a patela.'},[
 {k:'h',h:'palma',a:80,p:'510,670',t:'Apoie acima do joelho',n:'Coloque a base da palma no centro da coxa, um palmo acima do joelho. Com o braço reto, incline o corpo e volte.'},
 {k:'h',h:'palma',a:80,p:'510,670 500,550 490,430 480,310',t:'Caminhe até o quadril',n:'Suba meio palmo por vez, comprimindo e soltando num balanço contínuo. Pare um palmo abaixo da virilha e volte.'}]],
['Sacudida',{v:'coxa',ok:'A coxa inteira balança, inclusive o pé.'},[
 {k:'w',h:'palma',a:30,p:'375,480',p2:'620,480',a3:-30,d:0,r:10,t:'Sacuda a coxa',n:'Apoie uma mão de cada lado da coxa. Jogue o músculo de uma mão para a outra, rápido e solto, por 15 a 20 segundos.'}]],
['Alongamento do quadríceps (de bruços)',{v:'perna',no:'Se a lombar arquear ou o joelho doer, diminua o movimento.'},[
 {k:'s',cena:'calcanharGluteo',t:'Leve o calcanhar ao glúteo',n:'Cliente de bruços. Uma mão fica no quadril, para ele não levantar, e a outra segura o tornozelo. Dobre o joelho até o limite confortável, sustente de 20 a 30 segundos e desça devagar.'}]],
['Deslizamento do pé à coxa',{rc:'pernaF',v:'pes'},[
 {k:'g',h:'palma',a:0,p:'540,1420 535,1100 535,860',t:'Do pé ao joelho',n:'Em pé na ponta da maca, apoie a mão no dorso do pé e suba pela perna. Alivie a pressão sobre o osso da canela.'},
 {k:'g',h:'palma',a:0,p:'535,800 510,520 490,240',t:'Do joelho ao quadril',n:'Passe pelo joelho só encostando e volte a dar peso na coxa, até o quadril.'},
 {k:'r',h:'palma',a:0,p:'380,320 440,800 480,1360',t:'Volte pela lateral',n:'Volte por fora da perna, sem pressão, até o pé.'}]],
['Deslizamento com polegares em torno da patela',{rc:'joelho',v:'perna',no:'Contorne o osso, sem apertar em cima dele.'},[
 {k:'g',h:'polegar',a:0,f:'e',hs:2,p:'526,868 468,836 466,762 522,716',t:'Contorne por um lado',n:'Coloque os polegares juntos logo abaixo da patela, com os outros dedos envolvendo o joelho. Um polegar sobe por um lado, rente ao osso.'},
 {k:'g',h:'polegar',a:0,hs:2,q:1,p:'546,868 604,836 604,762 548,716'},
 {k:'r',h:'polegar',a:0,f:'e',hs:2,p:'522,716 462,770 526,868',t:'Encontre-se em cima e volte',n:'Os polegares se encontram acima da patela e voltam pelo mesmo contorno, sem pressão. Faça de 5 a 6 voltas.'}]],
['Movimentação da patela',{rc:'joelho',v:'perna',no:'Se a patela estiver presa ou dolorida, não force.'},[
 {k:'x',h:'pinca',a:0,hs:1.5,p:'535,800 535,772',t:'Para cima e para baixo',n:'Com a coxa relaxada e um rolo sob o joelho, segure a patela com o polegar e os dedos. Mova-a de leve em direção à coxa e depois em direção ao pé.'},
 {k:'x',h:'pinca',a:0,hs:1.5,p:'535,795 568,795',t:'Para um lado e para o outro',n:'Agora empurre de leve para dentro e para fora. São 5 movimentos lentos em cada direção.'}]],
['Amassamento interno da coxa',{v:'coxa',no:'Pare um palmo abaixo da virilha e avise o cliente antes.'},[
 {k:'m',h:'pinca',a:-90,p:'595,690 595,400',t:'Do joelho até o meio da coxa',n:'Trabalhe a parte de dentro da coxa com pegadas largas e macias, alternando as mãos. Suba até um palmo abaixo da virilha e volte.'}]],
['Amassamento da lateral da coxa',{v:'coxa'},[
 {k:'m',h:'pinca',a:90,p:'430,690 385,290',t:'Do joelho ao quadril',n:'Pegue a parte de fora da coxa e amasse alternando as mãos. Aqui o tecido é mais firme: levante o que conseguir, sem beliscar.'}]],
['Torção da coxa',{v:'coxa',no:'Se a pele arde, falta óleo.'},[
 {k:'q',h:'palma',a:90,p:'505,640 490,440',t:'Empurre e puxe em sentidos opostos',n:'Atravesse as mãos na coxa, lado a lado. Uma empurra para o outro lado da maca enquanto a outra puxa na sua direção.'},
 {k:'q',h:'palma',a:90,p:'520,720 480,260',t:'Suba torcendo até o quadril',n:'Avance um pouco a cada torção, do joelho ao quadril, e volte. O movimento é largo e contínuo.'}]],
['Deslizamento nas duas pernas até a coxa',{rc:'pernasF',v:'pes'},[
 {k:'g',h:'palma',a:0,m:1,p:'456,1400 455,1180 440,860',t:'Suba pelas duas pernas',n:'Em pé na ponta da maca, apoie uma mão em cada pé. Suba pelas duas pernas ao mesmo tempo, leve na canela e no joelho, até as coxas.'},
 {k:'r',h:'palma',a:0,m:1,p:'400,880 425,1150 440,1400',t:'Volte até os dedos dos pés',n:'Nas 3 primeiras voltas, desça sacudindo de leve a musculatura. Nas 2 últimas, deslize por trás das pernas. Termine em cada dedo do pé.'}]]],

posteriores:[
['Passadas com antebraço',{v:'perna',no:'Comece acima do joelho: a dobra fica livre.'},[
 {k:'h',h:'antebraco',a:0,p:'540,760',t:'Apoie acima do joelho',n:'Em pé ao lado do joelho, apoie a parte carnuda do antebraço atravessada na coxa, um palmo acima da dobra.'},
 {k:'g',h:'antebraco',a:0,p:'540,760 540,560 530,350',dur:1.4,t:'Deslize até o glúteo',n:'Incline o corpo para a frente e suba devagar até a dobra do glúteo. Volte com a mão leve e repita de 6 a 8 vezes.'}]],
['Amassamento em torção',{v:'coxa'},[
 {k:'q',h:'palma',a:90,p:'540,680 540,480',t:'Torça como uma toalha',n:'Atravesse as mãos na coxa, uma ao lado da outra. Empurre com uma e puxe com a outra ao mesmo tempo, trocando sempre.'},
 {k:'q',h:'palma',a:90,p:'540,760 535,380',t:'Suba até o glúteo',n:'Avance meio palmo a cada torção, de acima do joelho até o glúteo, e volte.'}]],
['Tecido profundo lento',{v:'perna',ok:'A mão avança só quando o tecido cede.'},[
 {k:'g',h:'antebraco',a:10,p:'600,740 610,560 600,370',dur:1.8,t:'Faixa de fora da coxa',n:'Afunde o antebraço acima do joelho e espere ceder. Suba pela metade de fora em 10 segundos ou mais.'},
 {k:'g',h:'punho',a:0,p:'475,740 470,560 470,370',dur:1.8,t:'Faixa de dentro da coxa',n:'Repita pela metade de dentro com o punho solto, que é mais estreito, e com um pouco menos de pressão. Faça 3 vezes em cada faixa.'}]],
['Fricção na origem',{v:'coxa',no:'Avise o cliente antes: a área fica junto à dobra do glúteo.'},[
 {k:'h',h:'polegar',a:0,p:'510,360',t:'Encontre o osso de sentar',n:'Logo abaixo da dobra do glúteo há um osso arredondado. Os músculos de trás da coxa se prendem nele.'},
 {k:'z',h:'polegar',a:0,p:'510,385',d:0,nz:1,r:12,t:'Friccione atravessando as fibras',n:'Com o polegar um dedo abaixo do osso, faça movimentos curtos de um lado para o outro, de 30 a 60 segundos.'}]],
['Alongamento passivo',{v:'perna',no:'Se houver choque ou formigamento, abaixe a perna.'},[
 {k:'s',cena:'pernaReta',t:'Eleve a perna reta',n:'Cliente de barriga para cima. Uma mão segura o calcanhar e a outra fica acima do joelho, mantendo a perna reta. Suba até o primeiro limite, sustente de 20 a 30 segundos e desça devagar.'}]],
['Sacudida pós-treino',{v:'coxa',ok:'O músculo balança solto, sem resistência.'},[
 {k:'w',h:'palma',a:30,p:'430,580',p2:'665,580',a3:-30,d:0,r:10,t:'Balance a coxa',n:'Apoie uma mão de cada lado da coxa e jogue o músculo de uma para a outra, rápido e solto, por 15 a 20 segundos. Dobrar um pouco o joelho ajuda a soltar.'}]],
['Deslizamento da perna à coxa',{rc:'pernaB',v:'pes'},[
 {k:'g',h:'palma',a:0,p:'530,1340 535,1120 535,930',t:'Do tornozelo ao joelho',n:'Em pé na ponta da maca, suba com a palma pelo centro da panturrilha.'},
 {k:'g',h:'palma',a:0,p:'538,790 540,580 510,300',t:'Do joelho ao glúteo',n:'Passe atrás do joelho só encostando e volte a dar peso na coxa, até o glúteo.'},
 {k:'r',h:'palma',a:0,p:'670,420 640,820 600,1300',t:'Volte pela lateral',n:'Volte sem pressão pela lateral de fora até o tornozelo.'}]],
['Deslizamento firme sobre a coxa',{v:'perna'},[
 {k:'g',h:'palma',a:0,f:'e',p:'480,760 475,560 480,350',t:'Metade de dentro',n:'Suba do joelho ao glúteo pela metade de dentro da coxa, com o braço reto e o peso do corpo.'},
 {k:'g',h:'palma',a:0,p:'595,760 610,560 600,350',t:'Metade de fora',n:'Volte com a mão leve e repita pela metade de fora. Alterne as faixas de 6 a 8 vezes.'}]],
['Amassamento da coxa interna',{v:'coxa',no:'Pare um palmo abaixo da virilha.'},[
 {k:'m',h:'pinca',a:90,p:'460,770 455,500',t:'Do joelho até o meio da coxa',n:'Pegue a parte de dentro da coxa com pegadas largas, alternando as mãos. Suba até um palmo abaixo da virilha e volte.'}]],
['Amassamento geral da coxa',{v:'coxa'},[
 {k:'m',h:'pinca',a:-90,p:'625,760 645,390',t:'Faixa de fora',n:'Comece pela lateral de fora: amasse alternando as mãos, do joelho até o glúteo.'},
 {k:'m',h:'pinca',a:-90,p:'540,760 540,390',t:'Faixa do meio',n:'Volte ao joelho e suba pelo centro, onde o músculo é mais grosso e aceita mais pressão.'},
 {k:'m',h:'pinca',a:90,p:'465,760 455,480',t:'Faixa de dentro',n:'Termine pela parte de dentro, mais leve, parando um palmo abaixo da virilha.'}]],
['Deslizamento sobre a coxa',{v:'perna'},[
 {k:'g',h:'palma',a:0,p:'540,770 540,560 520,330',dur:1.3,t:'Suba com leveza',n:'Suba do joelho ao glúteo com a mão moldada à coxa, sem fazer força.'},
 {k:'r',h:'palma',a:0,p:'665,380 660,580 610,770',dur:1.3,t:'Volte pela lateral',n:'Desça por fora, no mesmo ritmo. Use de 4 a 6 passadas para acalmar a região depois do amassamento.'}]],
['Fricção suave na fossa poplítea',{v:'perna',cr:'260 600 560 560',no:'Nunca pressione atrás do joelho: ali passam nervos, veia e artéria.'},[
 {k:'c',h:'dedos',a:0,p:'490,870 580,870',r:6,hs:2,t:'Círculos quase sem peso',n:'Com um rolo sob o tornozelo, apoie as pontas dos dedos atrás do joelho. Faça círculos muito leves, só movendo a pele, por 20 a 30 segundos.'}]],
['Torção da panturrilha à coxa',{rc:'pernaB',v:'pant',no:'Pule a dobra do joelho.'},[
 {k:'q',h:'palma',a:90,p:'530,1270 535,960',t:'Torça a panturrilha',n:'Mãos atravessadas na perna, uma ao lado da outra. Torça em sentidos opostos, do tornozelo até abaixo do joelho.'},
 {k:'q',h:'palma',a:90,p:'540,760 535,360',t:'Continue na coxa',n:'Passe pelo joelho sem torcer e recomece acima dele, até o glúteo.'}]],
['Deslizamento dos pés à coxa',{rc:'pernaB',v:'pes'},[
 {k:'g',h:'palma',a:0,p:'530,1450 535,900 510,280',dur:1.6,t:'Do pé ao glúteo, sem parar',n:'Numa passada só, longa e leve, saia do calcanhar, passe pela panturrilha e pela coxa e chegue ao glúteo.'},
 {k:'r',h:'palma',a:0,p:'670,400 640,820 595,1420',dur:1.4,t:'Volte até o pé',n:'Desça pela lateral, ainda mais leve, até sair pelos dedos do pé. Faça 3 vezes, cada uma mais lenta.'}]]],

tibial:[
['Deslizamento do tibial',{v:'pes',no:'Fique no músculo, ao lado do osso.'},[
 {k:'h',h:'polegar',a:0,p:'510,1220',f:'e',t:'Encontre o músculo ao lado do osso',n:'Sinta a quina do osso da canela e deslize o polegar um dedo para o lado de fora. Se o cliente puxar o pé para cima, o músculo endurece ali.'},
 {k:'g',h:'polegar',a:0,f:'e',p:'512,1240 495,1080 488,900',t:'Suba do tornozelo ao joelho',n:'Deslize o polegar pelo músculo até abaixo do joelho. Volte sem pressão e repita de 6 a 8 vezes.'}]],
['Fricção para canelite',{v:'perna',no:'Dor em um ponto só do osso pede avaliação: pode ser fratura por estresse.'},[
 {k:'z',h:'polegar',a:0,f:'e',p:'512,1230 490,940',d:0,nz:4,r:7,t:'Friccione subindo pelo músculo',n:'Com o polegar ao lado do osso, faça movimentos curtos de um lado para o outro. Fique 20 segundos em cada ponto e suba até perto do joelho.'},
 {k:'g',h:'polegar',a:0,f:'e',p:'512,1240 495,1080 488,900',t:'Alise a faixa',n:'Termine com 3 deslizamentos leves do tornozelo ao joelho.'}]],
['Ponto abaixo do joelho',{v:'perna'},[
 {k:'h',h:'polegar',a:0,f:'e',p:'478,960',dur:1.6,t:'Meça quatro dedos e pressione',n:'Conte quatro dedos abaixo da patela e um dedo para fora do osso. Pressione com o polegar quando o cliente soltar o ar, por 30 segundos, e solte aos poucos. Repita na outra perna.'}]],
['Drenagem ascendente leve',{v:'pes',ok:'O toque é só o peso da mão: a pele não fica vermelha.'},[
 {k:'g',h:'palma',a:0,m:0,alt:1,p:'550,1400 545,1150 535,880',dur:1.5,t:'Suba do pé ao joelho',n:'Envolva o dorso do pé com a palma e suba até o joelho, muito leve e lento. Quando uma mão termina, a outra começa no pé.'}]],
['Mobilização do tornozelo',{v:'pes',rc:'pernaF',cr:'240 940 600 600',ok:'O pé gira solto, sem o cliente ajudar.'},[
 {k:'h',h:'palma',a:0,f:'e',hs:1.9,p:'530,1290',t:'Estabilize a perna',n:'Uma mão segura a perna logo acima do tornozelo e a mantém apoiada na maca.'},
 {k:'g',h:'palma',a:0,hs:1.9,p:'550,1440',o:[52,36,-90],w:34,t:'Gire o pé em círculos',n:'A outra mão segura o pé e desenha círculos amplos e lentos: 5 para um lado e 5 para o outro.'}]],
['Fricção nas laterais da perna',{v:'pes',no:'Não pressione o osso da canela.'},[
 {k:'c',h:'polegar',a:0,f:'e',p:'500,1240 470,900',r:6,t:'Lado de fora',n:'Com o polegar, faça círculos pequenos no músculo do lado de fora, do tornozelo ao joelho.'},
 {k:'c',h:'polegar',a:0,p:'590,1240 605,900',r:6,t:'Lado de dentro',n:'Repita do lado de dentro, mais leve, atrás da borda do osso.'}]]],

panturrilha:[
['Deslizamento ascendente',{v:'pes',no:'Pare antes da dobra do joelho.'},[
 {k:'g',h:'palma',a:0,alt:1,p:'530,1380 535,1160 535,950',t:'Suba do calcanhar ao joelho',n:'Em pé na ponta da maca, suba com a palma pelo centro da panturrilha. As mãos se alternam, sem intervalo.'},
 {k:'r',h:'palma',a:0,p:'630,980 620,1160 590,1370',t:'Volte pela lateral',n:'Volte sem pressão, contornando a lateral, até o calcanhar.'}]],
['Amassamento entre as palmas',{v:'pant'},[
 {k:'m',h:'pinca',a:90,um:1,p:'530,1100',t:'Segure a panturrilha pelos lados',n:'Coloque um rolo sob o tornozelo, para o músculo ficar solto. Pegue a panturrilha com o polegar de um lado e os dedos do outro.'},
 {k:'m',h:'pinca',a:90,p:'530,1230 535,950',t:'Amasse até abaixo do joelho',n:'Aperte, levante do osso e solte, alternando as mãos, do fim do músculo até um palmo abaixo da dobra do joelho.'}]],
['Ponto-gatilho do gastrocnêmio',{v:'pes',ok:'A dor diminui enquanto você segura.'},[
 {k:'h',h:'polegar',a:0,f:'e',p:'490,1070',t:'Procure no lado de dentro',n:'A panturrilha tem duas metades. Procure com o polegar o ponto mais dolorido da metade de dentro e segure de 30 a 90 segundos.'},
 {k:'h',h:'polegar',a:0,p:'590,1060',t:'Repita no lado de fora',n:'Faça o mesmo na metade de fora. Entre e saia da pressão devagar, para não dar câimbra.'}]],
['Fricção no tendão de Aquiles',{v:'pes',no:'Não faça com o tendão inchado, quente ou recém-lesionado.'},[
 {k:'h',h:'pinca',a:0,hs:1.8,p:'535,1330',t:'Segure o tendão pelos lados',n:'Coloque o polegar de um lado e o indicador do outro da corda firme acima do calcanhar.'},
 {k:'z',h:'pinca',a:0,hs:1.8,p:'535,1360 535,1240',d:0,nz:3,r:7,t:'Friccione e suba',n:'Mova os dedos de um lado para o outro, sem apertar demais, subindo do calcanhar até o começo do músculo, por 30 a 60 segundos.'}]],
['Sacudida e percussão leve',{v:'pant'},[
 {k:'w',h:'palma',a:30,p:'440,1080',p2:'630,1080',a3:-30,d:0,r:9,t:'Sacuda a panturrilha',n:'Com uma mão de cada lado, jogue o músculo de uma para a outra, rápido e solto, por 15 segundos.'},
 {k:'t',h:'concha',a:90,p:'535,1000 532,1200',t:'Termine com batidas leves',n:'Mãos em concha, alternadas, ao longo do músculo. São batidas leves e ocas, por mais 15 segundos.'}]],
['Dorsiflexão passiva',{v:'pes',ok:'O cliente sente esticar atrás da perna, e não na frente do tornozelo.'},[
 {k:'s',cena:'peCima',t:'Leve os dedos do pé em direção à canela',n:'Cliente de barriga para cima. Uma mão segura a perna acima do tornozelo e a outra empurra a sola do pé. Sustente de 20 a 30 segundos e solte devagar.'}]],
['Deslizamento firme com polegares na panturrilha',{v:'pes'},[
 {k:'g',h:'polegar',a:0,p:'533,1310 533,1140 535,950',t:'Faixa do meio',n:'Apoie os polegares no fim do músculo e suba firme pelo centro, até um palmo abaixo do joelho.'},
 {k:'g',h:'polegar',a:0,f:'e',p:'505,1290 475,1120 480,950',t:'Faixa de dentro',n:'Volte sem pressão e suba pela metade de dentro.'},
 {k:'g',h:'polegar',a:0,p:'565,1290 600,1120 595,950',t:'Faixa de fora',n:'Termine pela metade de fora. São 3 vezes em cada faixa.'}]],
['Fricção da panturrilha',{v:'pes'},[
 {k:'c',h:'polegar',a:0,f:'e',p:'500,1260 485,960',r:6,t:'Círculos na metade de dentro',n:'Com o polegar, faça círculos pequenos e firmes, subindo do fim do músculo até abaixo do joelho.'},
 {k:'c',h:'polegar',a:0,p:'570,1260 595,960',r:6,t:'Círculos na metade de fora',n:'Repita na outra metade. Pare mais tempo onde sentir o músculo mais duro.'}]],
['Movimentação da panturrilha (perna a 90°)',{v:'pant',ok:'O pé balança sozinho: a perna está solta.'},[
 {k:'s',cena:'joelho90',t:'Dobre o joelho a 90°',n:'Cliente de bruços. Segure o tornozelo e levante a perna até ela ficar na vertical, com a coxa apoiada na maca.'},
 {k:'s',cena:'balanca90',t:'Balance o músculo entre as mãos',n:'Segure a panturrilha com uma palma de cada lado e jogue o músculo de uma mão para a outra, rápido e solto, por 20 segundos.'}]],
['Movimentação do joelho e alongamento da panturrilha',{v:'pant'},[
 {k:'s',cena:'joelho90',t:'Dobre e estenda o joelho',n:'Cliente de bruços. Uma mão apoia a coxa e a outra leva o tornozelo para cima, até a perna ficar na vertical, e de volta. Faça 5 vezes, devagar.'},
 {k:'s',cena:'solaMaca',t:'Empurre a sola do pé',n:'Com a perna na vertical, apoie a palma na sola e empurre os dedos do pé em direção à maca. Sustente de 20 a 30 segundos para esticar a panturrilha.'}]]],

pes:[
['Ritual de pés com toalha morna',{v:'pes',no:'Teste a temperatura da toalha no seu antebraço antes.'},[
 {k:'g',h:'palma',a:0,bg:'pe',p:'200,420 195,280 195,150',t:'Limpe do calcanhar aos dedos',n:'Sente-se na ponta da maca. Envolva o pé com a toalha morna e deslize do calcanhar até os dedos, passando entre eles.'},
 {k:'h',h:'palma',a:0,bg:'pe',p:'190,190 200,310 198,420',dur:1.2,t:'Aperte e segure',n:'Por cima da toalha, envolva o pé com as duas mãos e aperte por 5 segundos na frente, no arco e no calcanhar. Seque bem antes de passar óleo.'}]],
['Deslizamento do arco',{v:'pes'},[
 {k:'g',h:'polegar',a:0,f:'e',p:'175,410 158,300 140,190',t:'Pelo arco, até a base do dedão',n:'Segure o pé com as duas mãos. Suba com o polegar do calcanhar até a base do dedão, acompanhando a curva do arco.'},
 {k:'g',h:'polegar',a:0,p:'205,410 205,300 215,190',t:'Pelo centro da sola',n:'Volte ao calcanhar e suba pelo meio da sola, até a base dos dedos.'},
 {k:'g',h:'polegar',a:0,p:'232,410 245,300 255,200',t:'Pela borda de fora',n:'Termine pela borda de fora. São 3 vezes em cada linha, com pressão firme para não fazer cócegas.'}]],
['Caminhada do polegar',{v:'pes',ok:'O polegar dobra e estica como uma lagarta, sem escorregar.'},[
 {k:'h',h:'polegar',a:0,p:'200,410',t:'Dobre e estique o polegar',n:'Apoie o polegar no calcanhar. Pressione dobrando a ponta e, ao esticar, avance alguns milímetros. É um passo de lagarta.'},
 {k:'h',h:'polegar',a:0,p:'200,410 200,365 200,320 200,275 200,230 200,185',dur:.55,t:'Caminhe até os dedos',n:'Siga em passos curtos do calcanhar aos dedos. Repita em 4 ou 5 linhas, uma ao lado da outra, até cobrir toda a sola.'}]],
['Fricção na fáscia plantar',{v:'pes',no:'Sem força no primeiro dia de crise: a dor não pode piorar depois.'},[
 {k:'h',h:'polegar',a:0,p:'185,375',t:'Encontre o ponto na frente do calcanhar',n:'Puxe os dedos do pé para trás: a fáscia vira uma corda. O ponto mais sensível fica onde ela encontra o calcanhar.'},
 {k:'z',h:'polegar',a:0,p:'185,375 180,290',d:0,nz:3,r:7,t:'Friccione atravessado',n:'Solte os dedos do pé e friccione a corda de um lado para o outro, em movimentos curtos, de 30 a 60 segundos por ponto.'}]],
['Tração dos dedos',{v:'pes',no:'Não estale: o puxão é lento.'},[
 {k:'c',h:'pinca',a:110,hs:1.15,p:'135,92',r:6,t:'Segure e gire o dedo',n:'Segure o dedo pela base, entre o polegar e o indicador. Gire 3 vezes para cada lado.'},
 {k:'x',h:'pinca',a:110,hs:1.15,p:'135,96 132,46',t:'Puxe até a ponta',n:'Deslize até a ponta puxando de leve e solte. Repita em todos os dedos, do dedão ao mínimo.'}]],
['Círculos no tornozelo',{v:'pes'},[
 {k:'h',h:'palma',a:0,f:'e',p:'190,425',t:'Apoie o calcanhar',n:'Segure o calcanhar com uma mão, como uma concha, e tire o peso do pé da maca.'},
 {k:'g',h:'palma',a:0,p:'200,190',o:[52,44,-90],w:36,t:'Gire o pé inteiro',n:'Com a outra mão na frente do pé, desenhe círculos lentos e amplos: 5 para um lado e 5 para o outro.'}]],
['Deslizamento do dorso e da sola ao mesmo tempo',{v:'pes',ok:'O pé fica abraçado entre as duas mãos durante todo o caminho.'},[
 {k:'g',h:'palma',a:0,p:'195,130 195,270 200,420',t:'Dos dedos ao tornozelo',n:'Coloque uma mão na sola e a outra no dorso, como um sanduíche. Deslize as duas juntas dos dedos até o calcanhar e o tornozelo. O desenho mostra o caminho na sola.'}]],
['Deslizamento firme com a mão fechada na sola',{v:'pes'},[
 {k:'g',h:'punho',a:0,p:'198,410 200,300 205,190',t:'Pelo centro da sola',n:'Segure o dorso do pé com uma mão. Com a outra em punho solto, deslize firme do calcanhar até a base dos dedos.'},
 {k:'g',h:'punho',a:0,p:'180,400 165,300 150,195',t:'Pelo arco',n:'Repita pelo arco, com um pouco menos de pressão. São 4 a 6 vezes em cada linha.'}]],
['Fricção no dorso do pé',{rc:'peito_pe',v:'pes',no:'Trabalhe entre os ossos, nunca em cima deles.'},[
 {k:'c',h:'polegar',a:0,f:'e',hs:1.5,p:'515,1450 535,1330',r:5,t:'Círculos entre os ossos',n:'Encaixe o polegar no espaço entre dois dedos do pé. Faça círculos pequenos e suba até o tornozelo.'},
 {k:'c',h:'polegar',a:0,hs:1.5,p:'575,1450 560,1330',r:5,t:'Repita nos outros espaços',n:'Faça o mesmo em cada um dos 4 espaços, sempre dos dedos para o tornozelo.'}]],
['Flexão e extensão do pé',{v:'pes'},[
 {k:'s',cena:'peCima',t:'Flexão: dedos em direção à canela',n:'Segure a perna com uma mão e, com a outra na sola, empurre o pé para cima. Segure de 3 a 5 segundos.'},
 {k:'s',cena:'pePonta',t:'Extensão: ponta do pé para longe',n:'Passe a mão para o dorso do pé e empurre para baixo, esticando a ponta como uma bailarina. Alterne as duas posições 5 vezes.'}]],
['Deslizamento final do pé',{v:'pes',rc:'peito_pe'},[
 {k:'g',h:'palma',a:0,m:0,hs:1.6,p:'545,1470 545,1390 545,1290',dur:1.4,t:'Dos dedos ao tornozelo',n:'Uma mão no dorso e a outra na sola: suba dos dedos ao tornozelo, bem leve. O desenho mostra o caminho no dorso.'},
 {k:'r',h:'palma',a:0,hs:1.6,p:'545,1290 545,1390 545,1490',dur:1.4,t:'Escorregue até sair pelos dedos',n:'Volte ainda mais devagar e deixe as mãos saírem pelas pontas dos dedos. Faça 3 vezes e cubra o pé.'}]]],

corpo:[
['Vibração em todo o corpo',{v:'lat',ok:'O tremor é fino e a mão não escorrega.'},[
 {k:'v',h:'palma',a:0,m:1,p:'470,320 470,560',t:'Costas',n:'Apoie as mãos abertas nas costas, uma de cada lado da coluna. Faça um tremor fino e rápido, vindo dos antebraços, e desça até a lombar.'},
 {k:'v',h:'palma',a:0,m:1,p:'455,680 455,1200',t:'Glúteos e pernas',n:'Continue o tremor pelos glúteos, coxas e panturrilhas, até os pés. Passe atrás dos joelhos sem peso.'}]],
['Deslizamento da escápula aos pés',{v:'quadril',ok:'A passada é uma só, sem paradas nem trancos.'},[
 {k:'g',h:'palma',a:180,m:1,p:'465,300 470,460 465,660',t:'Das escápulas aos glúteos',n:'Comece com as mãos e os antebraços nas escápulas. Desça pelos dois lados da coluna até os glúteos, caminhando ao lado da maca.'},
 {k:'g',h:'palma',a:180,m:1,p:'460,680 455,1000 455,1400',t:'Dos glúteos aos pés',n:'Sem parar, siga pelas pernas até os pés, com menos peso atrás dos joelhos. Repita 3 vezes.'}]],
['Deslizamento dos glúteos à escápula e aos pés',{v:'coxa',ok:'As duas mãos chegam ao fim ao mesmo tempo.'},[
 {k:'g',h:'palma',a:0,f:'e',p:'455,650 470,470 465,300',t:'Uma mão sobe, a outra desce',n:'Junte as mãos no glúteo. Uma sobe pelas costas até a escápula enquanto a outra desce pela perna até o pé.'},
 {k:'g',h:'palma',a:180,f:'d',q:1,p:'455,740 455,1050 455,1380'},
 {k:'r',h:'palma',a:0,f:'e',p:'410,320 415,480 420,650',t:'As mãos voltam e se encontram',n:'Traga as duas de volta, sem pressão, até se encontrarem no glúteo. Faça 3 vezes e troque de lado.'},
 {k:'r',h:'palma',a:180,f:'d',q:1,p:'420,1380 415,1050 410,740'}]],
['Deslizamento final dos pés às mãos',{rc:'corpoF',v:'perna'},[
 {k:'g',h:'palma',a:0,p:'460,1400 455,1100 430,800',t:'Do pé ao quadril',n:'Cliente de barriga para cima. Suba do pé pela frente da perna até o quadril, caminhando ao lado da maca.'},
 {k:'g',h:'palma',a:0,p:'405,740 405,560 370,300',t:'Do quadril ao ombro',n:'Siga pela lateral do tronco, até envolver o ombro.'},
 {k:'g',h:'palma',a:200,f:'d',p:'335,290 315,480 262,640 215,790',t:'Do ombro à mão',n:'Contorne o ombro e desça pelo braço até sair pelos dedos da mão. Faça uma vez de cada lado, bem devagar.'}]]]
};
