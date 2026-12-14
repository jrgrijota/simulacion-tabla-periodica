# Genera js/datos.js de «La tabla de SimulaCiencia» a partir de la base de datos
# del paquete mendeleev 1.4 (masas IUPAC, CRC 2016, NUBASE 2020) y de las
# tablas escritas a mano de este archivo (nombres, descubrimiento, usos, origen).
import sqlite3, json, sys
db = sqlite3.connect(sys.argv[1])

ES = ('hidrógeno helio litio berilio boro carbono nitrógeno oxígeno flúor neón sodio magnesio aluminio silicio fósforo azufre cloro argón '
 'potasio calcio escandio titanio vanadio cromo manganeso hierro cobalto níquel cobre cinc galio germanio arsénico selenio bromo kriptón '
 'rubidio estroncio itrio circonio niobio molibdeno tecnecio rutenio rodio paladio plata cadmio indio estaño antimonio telurio yodo xenón '
 'cesio bario lantano cerio praseodimio neodimio prometio samario europio gadolinio terbio disprosio holmio erbio tulio iterbio lutecio '
 'hafnio tantalio wolframio renio osmio iridio platino oro mercurio talio plomo bismuto polonio astato radón '
 'francio radio actinio torio protactinio uranio neptunio plutonio americio curio berkelio californio einstenio fermio mendelevio nobelio laurencio '
 'rutherfordio dubnio seaborgio bohrio hasio meitnerio darmstatio roentgenio copernicio nihonio flerovio moscovio livermorio teneso oganesón').split()
EN = ('hydrogen helium lithium beryllium boron carbon nitrogen oxygen fluorine neon sodium magnesium aluminium silicon phosphorus sulfur chlorine argon '
 'potassium calcium scandium titanium vanadium chromium manganese iron cobalt nickel copper zinc gallium germanium arsenic selenium bromine krypton '
 'rubidium strontium yttrium zirconium niobium molybdenum technetium ruthenium rhodium palladium silver cadmium indium tin antimony tellurium iodine xenon '
 'caesium barium lanthanum cerium praseodymium neodymium promethium samarium europium gadolinium terbium dysprosium holmium erbium thulium ytterbium lutetium '
 'hafnium tantalum tungsten rhenium osmium iridium platinum gold mercury thallium lead bismuth polonium astatine radon '
 'francium radium actinium thorium protactinium uranium neptunium plutonium americium curium berkelium californium einsteinium fermium mendelevium nobelium lawrencium '
 'rutherfordium dubnium seaborgium bohrium hassium meitnerium darmstadtium roentgenium copernicium nihonium flerovium moscovium livermorium tennessine oganesson').split()
CA = ('hidrogen heli liti beril·li bor carboni nitrogen oxigen fluor neó sodi magnesi alumini silici fòsfor sofre clor argó '
 'potassi calci escandi titani vanadi crom manganès ferro cobalt níquel coure zinc gal·li germani arsènic seleni brom criptó '
 'rubidi estronci itri zirconi niobi molibdè tecneci ruteni rodi pal·ladi plata cadmi indi estany antimoni tel·luri iode xenó '
 'cesi bari lantani ceri praseodimi neodimi prometi samari europi gadolini terbi disprosi holmi erbi tuli iterbi luteci '
 'hafni tàntal tungstè reni osmi iridi platí or mercuri tal·li plom bismut poloni àstat radó '
 'franci radi actini tori protoactini urani neptuni plutoni americi curi berkeli californi einsteini fermi mendelevi nobeli lawrenci '
 'rutherfordi dubni seaborgi bohri hassi meitneri darmstadti roentgeni copernici nihoni flerovi moscovi livermori tennes oganessó').split()
EU = ('hidrogenoa helioa litioa berilioa boroa karbonoa nitrogenoa oxigenoa fluorra neoia sodioa magnesioa aluminioa silizioa fosforoa sufrea kloroa argona '
 'potasioa kaltzioa eskandioa titanioa banadioa kromoa manganesoa burdina kobaltoa nikela kobrea zinka galioa germanioa artsenikoa selenioa bromoa kriptona '
 'rubidioa estrontzioa itrioa zirkonioa niobioa molibdenoa teknezioa rutenioa rodioa paladioa zilarra kadmioa indioa eztainua antimonioa telurioa iodoa xenona '
 'zesioa barioa lantanoa zerioa praseodimioa neodimioa prometioa samarioa europioa gadolinioa terbioa disprosioa holmioa erbioa tulioa iterbioa lutezioa '
 'hafnioa tantaloa wolframioa renioa osmioa iridioa platinoa urrea merkurioa talioa beruna bismutoa polonioa astatoa radona '
 'frantzioa radioa aktinioa torioa protaktinioa uranioa neptunioa plutonioa amerizioa kurioa berkelioa kalifornioa einsteinioa fermioa mendelevioa nobelioa lawrentzioa '
 'rutherfordioa dubnioa seaborgioa bohrioa hassioa meitnerioa darmstadtioa roentgenioa kopernizioa nihonioa flerovioa moskovioa livermorioa tenesoa oganesoia').split()
GL = ('hidróxeno helio litio berilio boro carbono nitróxeno osíxeno flúor neon sodio magnesio aluminio silicio fósforo xofre cloro argon '
 'potasio calcio escandio titanio vanadio cromo manganeso ferro cobalto níquel cobre cinc galio xermanio arsénico selenio bromo crípton '
 'rubidio estroncio itrio circonio niobio molibdeno tecnecio rutenio rodio paladio prata cadmio indio estaño antimonio telurio iodo xenon '
 'cesio bario lantano cerio praseodimio neodimio prometio samario europio gadolinio terbio disprosio holmio erbio tulio iterbio lutecio '
 'hafnio tántalo wolframio renio osmio iridio platino ouro mercurio talio chumbo bismuto polonio ástato radon '
 'francio radio actinio torio protactinio uranio neptunio plutonio americio curio berkelio californio einsteinio fermio mendelevio nobelio laurencio '
 'rutherfordio dubnio seaborgio bohrio hasio meitnerio darmstadtio roentxenio copernicio nihonio flerovio moscovio livermorio teneso oganesón').split()
assert len(ES)==len(EN)==len(CA)==len(EU)==len(GL)==118, (len(ES),len(EN),len(CA),len(EU),len(GL))

# Descubrimiento o aislamiento: año (None = Antigüedad), quién, dónde
D = {
1:(1766,'Henry Cavendish','Londres'),2:(1895,'William Ramsay','Londres'),3:(1817,'Johan August Arfwedson','Estocolmo'),
4:(1798,'Louis-Nicolas Vauquelin','París'),5:(1808,'Gay-Lussac y Thénard, y Humphry Davy','París y Londres'),6:(None,'',''),
7:(1772,'Daniel Rutherford','Edimburgo'),8:(1774,'Carl Wilhelm Scheele y Joseph Priestley','Uppsala y Leeds'),9:(1886,'Henri Moissan','París'),
10:(1898,'William Ramsay y Morris Travers','Londres'),11:(1807,'Humphry Davy','Londres'),12:(1755,'Joseph Black','Edimburgo'),
13:(1825,'Hans Christian Ørsted','Copenhague'),14:(1824,'Jöns Jacob Berzelius','Estocolmo'),15:(1669,'Hennig Brand','Hamburgo'),16:(None,'',''),
17:(1774,'Carl Wilhelm Scheele','Uppsala'),18:(1894,'Lord Rayleigh y William Ramsay','Londres'),19:(1807,'Humphry Davy','Londres'),
20:(1808,'Humphry Davy','Londres'),21:(1879,'Lars Fredrik Nilson','Uppsala'),22:(1791,'William Gregor','Cornualles'),
23:(1830,'Nils Gabriel Sefström','Falun (Suecia)'),24:(1797,'Louis-Nicolas Vauquelin','París'),25:(1774,'Johan Gottlieb Gahn','Estocolmo'),
26:(None,'',''),27:(1735,'Georg Brandt','Estocolmo'),28:(1751,'Axel Fredrik Cronstedt','Estocolmo'),29:(None,'',''),
30:(1746,'Andreas Marggraf','Berlín'),31:(1875,'Paul-Émile Lecoq de Boisbaudran','París'),32:(1886,'Clemens Winkler','Freiberg'),
33:(1250,'Alberto Magno','Colonia'),34:(1817,'Jöns Jacob Berzelius','Estocolmo'),35:(1826,'Antoine-Jérôme Balard','Montpellier'),
36:(1898,'William Ramsay y Morris Travers','Londres'),37:(1861,'Robert Bunsen y Gustav Kirchhoff','Heidelberg'),38:(1790,'Adair Crawford','Londres'),
39:(1794,'Johan Gadolin','Turku (Finlandia)'),40:(1789,'Martin Heinrich Klaproth','Berlín'),41:(1801,'Charles Hatchett','Londres'),
42:(1778,'Carl Wilhelm Scheele','Uppsala'),43:(1937,'Carlo Perrier y Emilio Segrè','Palermo'),44:(1844,'Karl Ernst Claus','Kazán (Rusia)'),
45:(1803,'William Hyde Wollaston','Londres'),46:(1803,'William Hyde Wollaston','Londres'),47:(None,'',''),48:(1817,'Friedrich Stromeyer','Gotinga'),
49:(1863,'Ferdinand Reich y Theodor Richter','Freiberg'),50:(None,'',''),51:(None,'',''),52:(1782,'Franz-Joseph Müller von Reichenstein','Sibiu (Rumanía)'),
53:(1811,'Bernard Courtois','París'),54:(1898,'William Ramsay y Morris Travers','Londres'),55:(1860,'Robert Bunsen y Gustav Kirchhoff','Heidelberg'),
56:(1772,'Carl Wilhelm Scheele','Uppsala'),57:(1839,'Carl Gustaf Mosander','Estocolmo'),58:(1803,'Berzelius e Hisinger, y Klaproth','Estocolmo y Berlín'),
59:(1885,'Carl Auer von Welsbach','Viena'),60:(1885,'Carl Auer von Welsbach','Viena'),61:(1945,'Marinsky, Glendenin y Coryell','Oak Ridge (EE. UU.)'),
62:(1879,'Paul-Émile Lecoq de Boisbaudran','París'),63:(1901,'Eugène-Anatole Demarçay','París'),64:(1880,'Jean Charles de Marignac','Ginebra'),
65:(1843,'Carl Gustaf Mosander','Estocolmo'),66:(1886,'Paul-Émile Lecoq de Boisbaudran','París'),67:(1878,'Marc Delafontaine y Jacques-Louis Soret','Ginebra'),
68:(1843,'Carl Gustaf Mosander','Estocolmo'),69:(1879,'Per Teodor Cleve','Uppsala'),70:(1878,'Jean Charles de Marignac','Ginebra'),
71:(1907,'Georges Urbain','París'),72:(1923,'Dirk Coster y George de Hevesy','Copenhague'),73:(1802,'Anders Gustaf Ekeberg','Uppsala'),
74:(1783,'Juan José y Fausto Elhuyar','Bergara (Gipuzkoa)'),75:(1925,'Walter Noddack, Ida Tacke y Otto Berg','Berlín'),
76:(1803,'Smithson Tennant','Londres'),77:(1803,'Smithson Tennant','Londres'),78:(1748,'Antonio de Ulloa','Sudamérica'),79:(None,'',''),80:(None,'',''),
81:(1861,'William Crookes','Londres'),82:(None,'',''),83:(1753,'Claude-François Geoffroy','París'),84:(1898,'Marie y Pierre Curie','París'),
85:(1940,'Corson, MacKenzie y Segrè','Berkeley (EE. UU.)'),86:(1899,'Ernest Rutherford y Robert Owens','Montreal'),87:(1939,'Marguerite Perey','París'),
88:(1898,'Marie y Pierre Curie','París'),89:(1899,'André-Louis Debierne','París'),90:(1829,'Jöns Jacob Berzelius','Estocolmo'),
91:(1913,'Kasimir Fajans y Oswald Göhring','Karlsruhe'),92:(1789,'Martin Heinrich Klaproth','Berlín'),93:(1940,'Edwin McMillan y Philip Abelson','Berkeley (EE. UU.)'),
94:(1940,'Glenn Seaborg y su equipo','Berkeley (EE. UU.)'),95:(1944,'Glenn Seaborg y su equipo','Chicago'),96:(1944,'Glenn Seaborg y su equipo','Berkeley (EE. UU.)'),
97:(1949,'Thompson, Ghiorso y Seaborg','Berkeley (EE. UU.)'),98:(1950,'Thompson, Street, Ghiorso y Seaborg','Berkeley (EE. UU.)'),
99:(1952,'Albert Ghiorso y su equipo, en los restos de la primera bomba de hidrógeno','EE. UU.'),
100:(1952,'Albert Ghiorso y su equipo, en los restos de la primera bomba de hidrógeno','EE. UU.'),
101:(1955,'Ghiorso, Seaborg y su equipo','Berkeley (EE. UU.)'),102:(1966,'Gueorgui Fliórov y su equipo','Dubna (Rusia)'),
103:(1961,'Albert Ghiorso y su equipo','Berkeley (EE. UU.)'),104:(1969,'Berkeley y Dubna, por separado','EE. UU. y Rusia'),
105:(1970,'Berkeley y Dubna, por separado','EE. UU. y Rusia'),106:(1974,'Albert Ghiorso y su equipo','Berkeley (EE. UU.)'),
107:(1981,'Peter Armbruster y su equipo','Darmstadt (Alemania)'),108:(1984,'Peter Armbruster y su equipo','Darmstadt (Alemania)'),
109:(1982,'Peter Armbruster y su equipo','Darmstadt (Alemania)'),110:(1994,'Sigurd Hofmann y su equipo','Darmstadt (Alemania)'),
111:(1994,'Sigurd Hofmann y su equipo','Darmstadt (Alemania)'),112:(1996,'Sigurd Hofmann y su equipo','Darmstadt (Alemania)'),
113:(2004,'Kosuke Morita y su equipo','RIKEN (Japón)'),114:(1999,'Yuri Oganessian y su equipo','Dubna (Rusia)'),
115:(2003,'Dubna y Livermore','Rusia y EE. UU.'),116:(2000,'Dubna y Livermore','Rusia y EE. UU.'),117:(2010,'Dubna, Oak Ridge y Vanderbilt','Rusia y EE. UU.'),
118:(2002,'Dubna y Livermore','Rusia y EE. UU.'),
}
# Notas de descubrimiento (se ven en la ficha y en la vista Descubrimiento)
NOTA_D = {
    9: 'Se sabía que existía desde 1810 (Ampère) y Mendeléyev ya lo puso en su tabla; aislarlo costó hasta 1886.',
2:'Antes se vio en la luz del Sol (1868): por eso se llama helio, de «helios», Sol.',
6:'Conocido desde la Prehistoria: carbón vegetal y hollín.',16:'Conocido desde la Antigüedad: sale en los volcanes.',
26:'Se trabaja desde hace más de 3000 años (Edad del Hierro).',29:'El primer metal que se trabajó, hace unos 10 000 años.',
47:'Conocida desde la Antigüedad.',50:'Con el cobre forma el bronce (Edad del Bronce).',51:'Conocido desde la Antigüedad; ya se usaba en cosméticos en Egipto.',
79:'Conocido desde la Prehistoria: aparece puro en la naturaleza.',80:'Conocido desde la Antigüedad.',82:'Conocido desde la Antigüedad: los romanos hacían tuberías de plomo.',
23:'Antes, en 1801, lo halló en México el español Andrés Manuel del Río, pero se retractó.',
74:'Primer elemento aislado en España. Scheele había identificado su óxido en 1781.',
78:'El marino español Antonio de Ulloa lo describió en 1748; los pueblos de Esmeraldas (Ecuador) ya lo trabajaban siglos antes.',
30:'En la India se obtenía siglos antes; Marggraf lo aisló en Europa.',33:'Sus compuestos se conocían desde la Antigüedad.',
43:'El primer elemento hecho por el ser humano; Mendeléyev lo había predicho en 1869.',
21:'Mendeléyev lo había predicho en 1869 (eka-boro).',31:'Mendeléyev lo había predicho en 1869 (eka-aluminio).',32:'Mendeléyev lo había predicho en 1869 (eka-silicio).',
91:'Hahn y Meitner encontraron en 1917 un isótopo más duradero.',
102:'Hubo años de disputa entre los laboratorios de Dubna y Berkeley.',
113:'El primer elemento descubierto en Asia; confirmado en 2012.',
}
ESPANOL = [23,74,78]
PREDICHOS = [21,31,32,43]  # huecos de 1869: eka-boro, eka-aluminio, eka-silicio, eka-manganeso

# Uso cotidiano (frase corta) e icono
USO = {
1:('combustible de cohetes; el Sol lo convierte en helio','cohete'),2:('globos y el frío de las resonancias magnéticas','globo'),
3:('baterías de móviles y coches eléctricos','bateria'),4:('espejos de telescopios espaciales','avion'),5:('vidrio de horno que aguanta el calor','vidrio'),
6:('mina de lápiz (grafito) y diamantes','lapiz'),7:('casi 4 de cada 5 partes del aire; abonos','aire'),8:('lo respiras: 21 % del aire','aire'),
9:('pasta de dientes (fluoruro)','diente'),10:('letreros luminosos rojos','luz'),11:('sal de mesa y farolas amarillas','sal'),
12:('bengalas y aleaciones ligeras','fuegos'),13:('latas y papel de aluminio','lata'),14:('chips y placas solares','chip'),
15:('cerillas y abonos','cerilla'),16:('ácido sulfúrico y pólvora','fabrica'),17:('desinfectar el agua de las piscinas','gota'),
18:('bombillas y soldadura','luz'),19:('abonos; los plátanos son ricos en potasio','planta'),20:('huesos, dientes y yeso','hueso'),
21:('cuadros de bicicleta ligeros','herramienta'),22:('prótesis, aviones y monturas de gafas','avion'),23:('acero de llaves inglesas','herramienta'),
24:('cromados y acero inoxidable','herramienta'),25:('acero y pilas alcalinas','bateria'),26:('acero de edificios, puentes y coches','viga'),
27:('baterías de iones de litio; azul cobalto','bateria'),28:('monedas y acero inoxidable','moneda'),29:('cables eléctricos y tuberías','cable'),
30:('proteger el hierro del óxido; pilas','bateria'),31:('LED y chips de móviles','chip'),32:('fibra óptica y transistores','chip'),
33:('chips de móviles (arseniuro de galio)','chip'),34:('células solares y champú anticaspa','placa'),35:('retardantes de llama','fabrica'),
36:('flashes de fotografía','luz'),37:('relojes atómicos','reloj'),38:('fuegos artificiales rojos','fuegos'),39:('LED blancos y láseres','luz'),
40:('vainas de combustible nuclear; circonitas','nuclear'),41:('imanes superconductores de las resonancias','iman'),42:('acero de alta resistencia','herramienta'),
43:('pruebas médicas (gammagrafías)','medicina'),44:('discos duros y contactos eléctricos','chip'),45:('catalizador de los coches','coche'),
46:('catalizador de los coches','coche'),47:('joyas, espejos y contactos eléctricos','joya'),48:('pilas recargables antiguas (Ni-Cd)','bateria'),
49:('pantallas táctiles','pantalla'),50:('soldadura de circuitos y latas','lata'),51:('retardantes de llama','fabrica'),52:('placas solares','placa'),
53:('desinfectante y sal yodada','medicina'),54:('faros de coche de xenón','luz'),55:('relojes atómicos: definen el segundo','reloj'),
56:('papilla para radiografías del estómago','medicina'),57:('lentes de cámaras y baterías de coches híbridos','bateria'),58:('pulir vidrio y lentes','vidrio'),
59:('imanes y gafas de soldador','iman'),60:('imanes de auriculares y motores','iman'),61:('pilas nucleares (hoy casi en desuso)','nuclear'),
62:('imanes que aguantan el calor','iman'),63:('luz roja de pantallas y billetes de euro','pantalla'),64:('contraste para resonancias magnéticas','medicina'),
65:('luz verde de pantallas','pantalla'),66:('imanes de coches eléctricos','iman'),67:('láseres médicos e imanes potentes','iman'),
68:('amplificar la señal de la fibra óptica','cable'),69:('rayos X portátiles','medicina'),70:('relojes atómicos experimentales','reloj'),
71:('tratamiento del cáncer','medicina'),72:('barras de control nucleares y chips','nuclear'),73:('condensadores de los móviles','chip'),
74:('filamentos de bombilla y brocas','luz'),75:('motores de avión','avion'),76:('puntas de plumas estilográficas','herramienta'),
77:('bujías de coche','coche'),78:('joyas y catalizadores','joya'),79:('joyas y contactos de chips','joya'),
80:('termómetros antiguos (hoy prohibidos)','termometro'),81:('detectores médicos; es muy venenoso','lab'),82:('baterías de coche y escudos contra rayos X','bateria'),
83:('medicamentos para el estómago','medicina'),84:('eliminar la electricidad estática; muy peligroso','nuclear'),85:('investigación contra el cáncer','lab'),
86:('gas radiactivo que hay que ventilar en algunas casas','nuclear'),87:('solo para investigar','lab'),88:('pinturas luminosas antiguas (prohibidas)','nuclear'),
89:('investigación contra el cáncer','lab'),90:('posible combustible nuclear del futuro','nuclear'),91:('solo para investigar','lab'),
92:('combustible de las centrales nucleares','nuclear'),93:('investigación nuclear','lab'),94:('pilas nucleares de sondas espaciales','cohete'),
95:('detectores de humo','humo'),96:('fuente de energía en sondas espaciales','cohete'),97:('fabricar elementos más pesados','lab'),
98:('detectar petróleo y metales en el subsuelo','lab'),
}
for z in range(99,119): USO.setdefault(z,('solo en laboratorio: se han hecho unos pocos átomos','lab') if z>=101 else ('solo en laboratorio','lab'))
# Dentro de un móvil: parte
MOVIL = {'pantalla':[49,50,14,8,13,19,57,59,63,65,39,64,66,58],'bateria':[3,27,6,8,13,28,25,9,15],
 'chips':[14,29,79,47,73,31,33,50,51,46,82],'imanes y vibración':[60,59,66,65,74,5,26],'carcasa':[13,12,24,28]}
# Origen de los elementos del sistema solar, repartido según el gráfico de Jennifer Johnson (2019). Aproximado.
# bb Big Bang · rc rayos cósmicos · pe estrellas pequeñas que mueren · ma estrellas masivas que explotan
# eb enanas blancas que explotan · en estrellas de neutrones que chocan · hu hecho por el ser humano · nd sin restos (muy radiactivos)
OR = {1:'bb',2:'bb95 pe5',3:'bb10 rc20 pe70',4:'rc',5:'rc',6:'pe50 ma50',7:'pe70 ma30',8:'ma',9:'ma50 pe50',10:'ma',11:'ma',12:'ma',13:'ma',
14:'ma80 eb20',15:'ma90 eb10',16:'ma70 eb30',17:'ma70 eb30',18:'ma60 eb40',19:'ma70 eb30',20:'ma60 eb40',21:'ma90 eb10',22:'ma60 eb40',23:'ma50 eb50',
24:'ma40 eb60',25:'ma25 eb75',26:'ma40 eb60',27:'ma50 eb50',28:'ma40 eb60',29:'ma80 pe20',30:'ma80 pe20',31:'ma60 pe40',32:'ma50 pe50',33:'ma50 pe25 en25',
34:'ma30 pe30 en40',35:'ma20 pe20 en60',36:'ma20 pe50 en30',37:'pe50 en50',38:'pe80 en10 ma10',39:'pe70 en30',40:'pe80 en20',41:'pe70 en30',42:'pe50 en30 ma20',
43:'hu',44:'pe30 en70',45:'pe20 en80',46:'pe50 en50',47:'pe20 en80',48:'pe50 en50',49:'pe40 en60',50:'pe70 en30',51:'pe30 en70',52:'pe20 en80',53:'pe5 en95',
54:'pe20 en80',55:'pe15 en85',56:'pe85 en15',57:'pe75 en25',58:'pe80 en20',59:'pe50 en50',60:'pe55 en45',61:'hu',62:'pe30 en70',63:'pe5 en95',64:'pe15 en85',
65:'pe10 en90',66:'pe15 en85',67:'pe10 en90',68:'pe20 en80',69:'pe15 en85',70:'pe30 en70',71:'pe20 en80',72:'pe50 en50',73:'pe40 en60',74:'pe50 en50',
75:'pe10 en90',76:'pe10 en90',77:'en',78:'pe5 en95',79:'pe5 en95',80:'pe50 en50',81:'pe70 en30',82:'pe80 en20',83:'pe20 en80',
84:'nd',85:'nd',86:'nd',87:'nd',88:'nd',89:'nd',90:'en',91:'nd',92:'en'}
for z in range(93,119): OR[z]='hu'
def origen(z):
    out=[]
    for t in OR[z].split():
        k=t[:2]; v=int(t[2:]) if len(t)>2 else 100; out.append([k,v])
    return out
# Origen del símbolo cuando no sale del nombre en español
SIMBOLO = {11:'natrium, nombre latino del sodio',19:'kalium, nombre latino del potasio',26:'ferrum, hierro en latín',29:'cuprum, de la isla de Chipre',
47:'argentum, plata en latín',50:'stannum, estaño en latín',51:'stibium, nombre latino del antimonio',79:'aurum, oro en latín',
80:'hydrargyrum, «plata líquida» en griego',82:'plumbum, plomo en latín',74:'wolfram, su nombre en alemán y sueco',1:'hydrogenium, «que forma agua»',
7:'nitrogenium, «que forma nitro»',15:'phosphorus, «portador de luz»',16:'sulphur, azufre en latín',53:'iodum, «violeta» en griego',
39:'Ytterby, el pueblo sueco de su mineral',54:'xenon, «extraño» en griego',36:'krypton, «oculto» en griego',10:'neon, «nuevo» en griego'}

ORDEN = ['1s','2s','2p','3s','3p','4s','3d','4p','5s','4d','5p','6s','4f','5d','6p','7s','5f','6d','7p']
CAP={'s':2,'p':6,'d':10,'f':14}
EXC = {24:{'4s':1,'3d':5},29:{'4s':1,'3d':10},41:{'5s':1,'4d':4},42:{'5s':1,'4d':5},44:{'5s':1,'4d':7},45:{'5s':1,'4d':8},46:{'5s':0,'4d':10},
 47:{'5s':1,'4d':10},57:{'4f':0,'5d':1},58:{'4f':1,'5d':1},64:{'4f':7,'5d':1},78:{'6s':1,'5d':9},79:{'6s':1,'5d':10},89:{'5f':0,'6d':1},
 90:{'5f':0,'6d':2},91:{'5f':2,'6d':1},92:{'5f':3,'6d':1},93:{'5f':4,'6d':1},96:{'5f':7,'6d':1},103:{'6d':0,'7p':1}}
def niveles(z):
    c={}; r=z
    for sb in ORDEN:
        n=min(r,CAP[sb[1]]); c[sb]=n; r-=n
    for sb,v in EXC.get(z,{}).items(): c[sb]=v
    t=sum(c.values())
    if t!=z:  # ajustar con el subnivel s externo
        pass
    nv=[0]*7
    for sb,v in c.items(): nv[int(sb[0])-1]+=v
    while nv and nv[-1]==0: nv.pop()
    assert sum(nv)==z,(z,nv)
    return nv

rows = {r[0]:r for r in db.execute('select atomic_number,atomic_weight,density,relative_supply_risk from elements')}
pt = {}
for z,mp,bp,al,sub,tr in db.execute('select atomic_number,melting_point,boiling_point,allotrope,is_sublimation_point,is_transition from phasetransitions order by 1'):
    if z in pt and z in (15,34,50,16,33,6): continue  # primera forma: fósforo blanco, azufre rómbico, Se vítreo→ se corrige abajo
    pt[z]=(mp,bp,sub)
# formas elegidas
pt[15]=(317.3,553.65,None)   # fósforo blanco
pt[16]=(388.36,717.76,None)  # azufre (monoclínico, punto de fusión habitual 115 °C)
pt[34]=(493.95,958.15,None)  # selenio gris
pt[50]=(505.078,2859.15,None)# estaño blanco
pt[6]=(None,4098.15,1)       # grafito: sublima a 1 atm
pt[33]=(None,889.15,1)       # arsénico gris: sublima a 1 atm
pt[2]=(None,4.222,None)      # helio: no solidifica a 1 atm
SINMEDIR=[85,87]+list(range(100,119))
# masas: IUPAC; para los que no tienen masa estándar, número másico del isótopo más estable (entre corchetes)
MASA_ENTERA=set([43,61]+list(range(84,90))+list(range(93,119)))

# Abundancia natural de isótopos (%) para la explicación de la masa
ab={}
for z,A,a in db.execute('select atomic_number,mass_number,abundance from isotopes where abundance is not null order by 1,2'):
    ab.setdefault(z,[]).append([A,round(a,4)])

E=[]
for z in range(1,119):
    _,w,dens,risk=rows[z]
    mp,bp,sub = pt.get(z,(None,None,None)) if z not in SINMEDIR else (None,None,None)
    c = lambda k: None if k is None else round(k-273.15,1)
    year,quien,donde = D[z]
    e = {'s':['H','He','Li','Be','B','C','N','O','F','Ne','Na','Mg','Al','Si','P','S','Cl','Ar','K','Ca','Sc','Ti','V','Cr','Mn','Fe','Co','Ni','Cu','Zn','Ga','Ge','As','Se','Br','Kr','Rb','Sr','Y','Zr','Nb','Mo','Tc','Ru','Rh','Pd','Ag','Cd','In','Sn','Sb','Te','I','Xe','Cs','Ba','La','Ce','Pr','Nd','Pm','Sm','Eu','Gd','Tb','Dy','Ho','Er','Tm','Yb','Lu','Hf','Ta','W','Re','Os','Ir','Pt','Au','Hg','Tl','Pb','Bi','Po','At','Rn','Fr','Ra','Ac','Th','Pa','U','Np','Pu','Am','Cm','Bk','Cf','Es','Fm','Md','No','Lr','Rf','Db','Sg','Bh','Hs','Mt','Ds','Rg','Cn','Nh','Fl','Mc','Lv','Ts','Og'][z-1],
         'n':[ES[z-1],EN[z-1],CA[z-1],EU[z-1],GL[z-1]],
         'm': (f'[{int(round(w))}]' if z in MASA_ENTERA else w),
         'f':c(mp),'e':c(bp),'sub':1 if sub else 0,
         'a':year,'q':quien,'d':donde,
         'u':USO[z][0],'i':USO[z][1],'o':origen(z),'nv':niveles(z)}
    if dens: e['den']=dens
    if risk: e['r']=risk
    if z in NOTA_D: e['nd']=NOTA_D[z]
    if z in SIMBOLO: e['so']=SIMBOLO[z]
    if z in ab: e['iso']=ab[z]
    E.append(e)
print('// Generado por gen/datos.py desde mendeleev 1.4 (IUPAC, CRC 2016, NUBASE 2020) y tablas propias. No editar a mano.')
print('const EL = '+json.dumps(E,ensure_ascii=False,separators=(',',':'))+';')
print('const ESPANOLES = '+json.dumps(ESPANOL)+';')
print('const PREDICHOS = '+json.dumps(PREDICHOS)+';')
print('const MOVIL = '+json.dumps(MOVIL,ensure_ascii=False)+';')
print('const SINMEDIR = '+json.dumps(SINMEDIR)+';')
