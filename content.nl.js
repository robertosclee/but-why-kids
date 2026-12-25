/* De Nederlandse tekst. Zelfde opbouw als content.en.js: pas je hier een uitleg aan,
   pas die dan ook daar aan. De medische adviezen volgen Nederlandse bronnen.        */
window.LANGS = window.LANGS || {};
window.LANGS.nl = {
  groups: [
    { id: 'clean', name: 'Lekker schoon' },
    { id: 'ill', name: 'Ziek zijn' },
    { id: 'ouch', name: 'Au!' },
    { id: 'body', name: 'Gekke dingen die mijn lijf doet' },
    { id: 'strong', name: 'Groot en sterk worden' }
  ],
  topics: [
  {
    id: 'dirty-nails', group: 'clean', spot: 'nails', short: 'Vieze nagels',
    q: 'Waarom worden mijn nagels vies?',
    steps: [
      ['Je graaft, je voelt, je speelt', 'Je handen raken alles aan. Zand, modder, verf en kruimels blijven eraan plakken.', 'Je vingers zijn je beste gereedschap, dus die komen als eerste op vieze plekken. Dat is juist goed: door buiten te spelen ontdek je de wereld.'],
      ['Onder je nagel zit een klein gootje', 'Het vuil schuift onder je nagel en blijft daar zitten. Piepkleine bacteriën verstoppen zich er ook.', 'Je nagel is een soort dakje boven je vingertop. Onder de rand zit een spleetje waar water niet makkelijk bij komt. Hoe langer je nagel, hoe meer vuil eronder past.'],
      ['Bacteriën liften mee naar je mond', 'Bijt je op je nagels of eet je met vieze vingers? Dan gaan de bacteriën mee naar je buik.', 'Bacteriën leven, maar ze zijn veel te klein om te zien. De meeste doen niets, maar van sommige krijg je buikpijn. Ook eitjes van heel kleine wormpjes kunnen onder je nagels zitten. Daarvan krijg je jeuk aan je billen.'],
      ['Schrobben maar!', 'Pak zeep, water en een borsteltje. Tik op het vuil om het weg te poetsen.', 'Onder korte nagels kan vuil zich niet verstoppen. Schrob ook onder je nagels als je je handen wast, en laat een groot mens ze vaak knippen.']
    ],
    why: [
      ['Doet nagels knippen pijn?', 'Nee. Het witte randje voelt niets, net als je haar. Alleen het roze stuk eronder kan voelen, dus zo ver knippen we nooit.'],
      ['Waarom blijven nagels groeien?', 'Onderaan, onder je huid, wordt steeds nieuwe nagel gemaakt. Die duwt de oude nagel elke dag een heel klein stukje vooruit.'],
      ['Waarom heb ik eigenlijk nagels?', 'Ze beschermen je zachte vingertoppen. En je kunt er mee krabben, stickers mee lospeuteren en kleine dingen mee oppakken.'],
      ['Is modder slecht voor mij?', 'Nee, spelen in de modder is prima. Was wel je handen voordat je gaat eten of aan je gezicht zit.']
    ],
    quiz: [
      ['Waar verstopt vuil zich graag?', ['Onder de rand van je nagel', 'In je botten', 'In je elleboog'], 'Onder je nagel zit een spleetje waar vuil blijft zitten.'],
      ['Welke nagels hou je het makkelijkst schoon?', ['Korte nagels', 'Heel lange nagels', 'Gelakte nagels'], 'Onder korte nagels is minder plek voor vuil en bacteriën.'],
      ['Waarom is nagelbijten niet zo slim?', ['Dan komen bacteriën in je mond', 'Dan worden je tanden blauw', 'Dan groeien je nagels niet meer'], 'Alles wat onder je nagel zat, komt in je mond.']
    ],
    adult: { tip: 'Maak er een spelletje van: “Eens kijken wat jouw nagels vandaag hebben gedaan.” Knip na het bad, dan zijn nagels zacht. Bijt je kind nagels? Geef liever een compliment voor de nagels die heel bleven dan dat je moppert.', help: 'Bel de huisarts bij een dikke, pijnlijke of pussende nagelrand. Jeuk aan de billen, vooral ’s nachts, kan komen door wormpjes; vraag dan advies bij de apotheek of huisarts.', src: ['CDC: nagels schoonhouden (Engels)', 'https://www.cdc.gov/hygiene/about/nail-hygiene.html'] }
  },
  {
    id: 'wash-hands', group: 'clean', spot: 'hand', short: 'Handen wassen',
    q: 'Waarom moet ik mijn handen wassen?',
    steps: [
      ['Je handen lijken schoon, maar kijk eens goed', 'Bacteriën zijn zo klein dat je ze niet ziet. Zelfs niet met een vergrootglas.', 'Je krijgt ze van deurklinken, speelgoed, dieren, de wc en andere handen. Je ogen zien ze niet, dus “ze lijken schoon” zegt niet zo veel.'],
      ['Zeep maakt ze glibberig', 'Bacteriën houden zich goed vast. De zeep tilt ze van je huid af.', 'Ze plakken aan het dunne laagje vet op je huid. Water alleen glijdt langs vet. Zeep pakt het vet én het water tegelijk vast, en dan laten vet, vuil en bacteriën los.'],
      ['Tel tot twintig', 'Wrijf 20 seconden. Dat duurt net zo lang als een kort liedje.', 'Wrijf over je handpalmen, de bovenkant, tussen je vingers, je duimen en onder je nagels. Koud water werkt net zo goed als warm water. Het wrijven en de zeep doen het werk.'],
      ['Spoel ze weg', 'Tik op alle beestjes om ze door de gootsteen te spoelen. Droog daarna je handen af.', 'Afdrogen is ook belangrijk, want bacteriën gaan makkelijker mee aan natte handen. Was je handen voor het eten, na de wc, na het snuiten en als je dieren hebt geaaid.']
    ],
    why: [
      ['Zijn alle bacteriën slecht?', 'Nee! Heel veel bacteriën helpen je. In je buik helpen ze met je eten. Met wassen haal je alleen weg wat je net hebt opgepikt.'],
      ['Waarom is alleen water niet genoeg?', 'Water spoelt wel wat weg, maar bacteriën houden zich vast aan het vet op je huid. Door zeep laten ze los.'],
      ['Waarom krijg ik rimpelvingers in bad?', 'Dat doet je lijf expres, door de bloedbuisjes in je vingertoppen kleiner te maken. Met rimpels heb je misschien meer grip op natte dingen.'],
      ['Mag ik ook handgel gebruiken?', 'Handgel is handig als er geen kraan is. Een groot mens helpt je erbij. Bij modderhanden werkt het niet goed.']
    ],
    quiz: [
      ['Hoe lang wrijf je met zeep?', ['20 seconden', '2 seconden', 'Een uur'], 'Twintig seconden is ongeveer een kort liedje.'],
      ['Wat doet zeep?', ['Het laat bacteriën loskomen', 'Het verft je handen', 'Het geeft bacteriën te eten'], 'Zeep maakt vet, vuil en bacteriën los, zodat water ze meeneemt.'],
      ['Wanneer was je je handen?', ['Voor het eten', 'Alleen op zondag', 'Alleen als ze vies lijken'], 'Je ziet bacteriën niet. Was dus voor het eten, ook als je handen schoon lijken.']
    ],
    adult: { tip: 'Doe de glitterproef: strooi wat glitter op de handen van je kind en geef elkaar een hand. De glitter verspreidt zich net als bacteriën, en gaat er pas af met zeep en wrijven.', help: 'Gebruik een gewone vette crème bij droge handen. Vraag advies bij de apotheek of huisarts als de huid bloedt of niet geneest. Bewaar handgel buiten bereik van kleine kinderen, want er zit alcohol in.', src: ['CDC: vragen over handen wassen (Engels)', 'https://www.cdc.gov/clean-hands/faq/index.html'] }
  },
  {
    id: 'brush-teeth', group: 'clean', spot: 'mouth', short: 'Tandenpoetsen',
    q: 'Waarom moet ik mijn tanden poetsen?',
    steps: [
      ['Er wonen beestjes op je tanden', 'In je mond wonen kleine bacteriën. Ze zijn nog gekker op suiker dan jij.', 'Ze maken een plakkerig laagje: tandplak. Voel ’s ochtends maar eens met je tong. Je tanden voelen dan een beetje ruw.'],
      ['Ze maken gaatjes', 'Als bacteriën suiker eten, maken ze zuur. Dat zuur maakt een gaatje in je tand.', 'Het zuur haalt heel langzaam de sterke stofjes uit de harde witte buitenkant van je tand, het glazuur. Gebeurt dat steeds weer, dan krijg je een gaatje. En dat kan pijn doen.'],
      ['Poetsen, poetsen, poetsen', 'Poets twee keer per dag, twee minuten lang. In elk geval voor het slapengaan.', 'In tandpasta zit fluoride. Dat maakt je glazuur harder. Spuug daarom het schuim uit, maar spoel niet na: een klein beetje mag blijven zitten om je te beschermen.'],
      ['Jaag ze weg', 'Tik op de bacteriën om ze weg te poetsen!', 'Poets overal: de buitenkant, de binnenkant en de bovenkant. Achterin verstoppen ze zich het liefst, want daar vergeet je de borstel vaak.']
    ],
    why: [
      ['Waarom poetsen als mijn melktanden er toch uit vallen?', 'Je hebt ze nog jaren nodig om te kauwen en te praten. Ze houden ook een plekje vrij voor de grote tanden die eronder groeien.'],
      ['Waarom vallen tanden eruit?', 'Je mond groeit, maar een tand kan niet groter worden. Daarom ruil je kleine tanden voor grote. De nieuwe tand duwt van onderen, tot de oude gaat wiebelen.'],
      ['Mag ik dan nooit snoepen?', 'Jawel, soms. Liever bij het eten dan de hele dag door kleine beetjes. Dan krijgen je tanden ook rust.'],
      ['Wat doet de tandarts?', 'De tandarts telt je tanden en zoekt met een spiegeltje naar kleine gaatjes. Een klein gaatje is veel makkelijker te maken dan een groot gat.']
    ],
    quiz: [
      ['Wat vinden mondbacteriën het lekkerst?', ['Suiker', 'Tandpasta', 'Water'], 'Van suiker maken ze zuur, en dat is slecht voor je tanden.'],
      ['Hoe lang poets je?', ['Twee minuten', 'Tot je tot drie hebt geteld', 'De hele nacht'], 'In twee minuten kun je bij alle tanden komen.'],
      ['Wat doe je na het poetsen?', ['Spugen, maar niet spoelen', 'Het schuim doorslikken', 'Een koekje eten'], 'Een beetje tandpasta dat blijft zitten, beschermt je tanden.']
    ],
    adult: { tip: 'Tot en met 4 jaar: peutertandpasta. Vanaf 5 jaar: tandpasta met meer fluoride, kijk op de verpakking. Laat je kind zelf poetsen en poets na tot ongeveer 10 jaar. Zet een liedje van twee minuten op.', help: 'Ga naar de tandarts bij kiespijn, witte of bruine vlekken of een dik tandvlees. Neem je kind al mee vanaf de eerste tandjes, dan went het vast.', src: ['Folder Tandenpoetsen bij kinderen', 'https://www.studentist.nl/wp-content/uploads/2022/03/Folder-Tandenpoetsen-kinderen.pdf'] }
  },
  {
    id: 'smelly-sweat', group: 'clean', spot: 'armpit', short: 'Zweten en in bad',
    q: 'Waarom zweet ik en moet ik in bad?',
    steps: [
      ['Van rennen krijg je het warm', 'Als je rent en springt, wordt je lijf warm. En dan word je nat: dat is zweet.', 'Je spieren maken warmte als ze werken. Je lijf wil graag ongeveer 37 graden blijven, dus het moet kunnen afkoelen.'],
      ['Zweet is je eigen airco', 'Uit piepkleine gaatjes in je huid komen druppeltjes. Die koelen je af.', 'Die gaatjes heten poriën. Als de druppels opdrogen, nemen ze warmte mee. Dat is hetzelfde kille gevoel als wanneer je uit het zwembad klimt.'],
      ['Bacteriën maken de geur', 'Vers zweet ruikt bijna niet. Bacteriën op je huid eten ervan, en dan gaat het stinken!', 'Bacteriën houden van warme, vochtige plekken, zoals je oksels en je voeten. Daarom kunnen schoenen zo stinken. Pubers ruiken meer, want hun lijf gaat een ander soort zweet maken.'],
      ['Plons! Weer lekker fris', 'Met water en zeep was je het zweet, het vuil en de geur weg.', 'Vergeet je nek, oksels, voeten en billen niet. Trek daarna schone sokken en een schone onderbroek aan, anders neem je de geur van gisteren weer mee.']
    ],
    why: [
      ['Waarom is zweet zout?', 'Er zit een beetje zout in je lijf en dat komt mee met het water. Daarom prikt zweet ook in je ogen.'],
      ['Zweten dieren ook?', 'Paarden wel. Honden koelen vooral af door te hijgen met hun tong uit hun bek.'],
      ['Moet ik echt elke dag in bad?', 'Niet altijd. Wel na modder, sport of een heel warme dag. Je gezicht, handen en billen was je wel elke dag.'],
      ['Waarom moet ik drinken als ik zweet?', 'Zweet is water dat uit je lijf gaat. Dat moet je dus weer bijvullen.']
    ],
    quiz: [
      ['Waarom zweet je?', ['Om af te koelen', 'Om schoner te worden', 'Omdat je verdrietig bent'], 'Zweet dat opdroogt, neemt warmte mee van je huid.'],
      ['Waardoor gaat zweet stinken?', ['Door bacteriën op je huid', 'Door de zon', 'Door je botten'], 'Vers zweet ruikt bijna niet, tot de bacteriën erbij komen.'],
      ['Wat is een plek die snel stinkt?', ['Je voeten', 'Je wenkbrauwen', 'Je knieën'], 'In je schoenen is het warm en vochtig. Daar houden bacteriën van.']
    ],
    adult: { tip: 'Zeg “je lijf heeft je goed gekoeld, nu spoelen we het af” in plaats van “jij stinkt”. Dan voelt wassen niet als straf.', help: 'Overleg met de huisarts als een jong kind al sterk naar volwassen zweet ruikt, of ’s nachts drijfnat zweet.', src: ['KidsHealth: zweet (Engels)', 'https://kidshealth.org/RadyChildrens/en/kids/sweat.html'] }
  },
  {
    id: 'earwax', group: 'clean', spot: 'ear', short: 'Oorsmeer',
    q: 'Waarom zit er geel spul in mijn oren?',
    steps: [
      ['Dat is oorsmeer', 'Je oor maakt plakkerig geel smeer. Het is geen viezigheid. Het helpt je!', 'Je oor is een tunneltje met achterin een trommel. Van geluid gaat die trommel trillen, en zo hoor je. Hij is heel dun, dus de tunnel heeft een bewaker nodig.'],
      ['Smeer vangt stof', 'Stof en kleine beestjes blijven in het smeer plakken. Zo komen ze niet verder.', 'Het werkt als plakband. Oorsmeer houdt ook de huid in je oor soepel en helpt om water en bacteriën tegen te houden.'],
      ['Het komt er vanzelf uit', 'Als je praat en kauwt, schuift het oude smeer langzaam naar buiten.', 'De huid in de tunnel groeit naar buiten, als een heel langzame loopband. Die neemt het oude smeer mee, tot het eruit valt of wegspoelt.'],
      ['Stop niets kleins in je oor', 'Geen wattenstaafje, geen potlood, geen kraal. Veeg alleen de buitenkant schoon met een washandje.', 'Een wattenstaafje duwt het smeer juist dieper, alsof je een sok in een buis propt. Je kunt er ook je trommelvlies mee beschadigen.']
    ],
    why: [
      ['Waarom is het geel of bruin?', 'Nieuw smeer is licht en zacht. Oud smeer heeft al veel stof gevangen en is dus donkerder.'],
      ['Waarom ploppen mijn oren in een vliegtuig?', 'De lucht duwt aan één kant harder tegen je trommelvlies. Als je slikt of gaapt, gaat er een klein buisje open en is het weer gelijk. Plop!'],
      ['Waarom zitten mijn oren dicht na het zwemmen?', 'Er staat nog wat water in de tunnel. Hou je hoofd scheef en laat het eruit lopen.'],
      ['Kan hard geluid slecht zijn voor mijn oren?', 'Ja. Binnenin zitten heel kleine haartjes waarmee je hoort, en die groeien niet terug. Zet je koptelefoon dus zacht.']
    ],
    quiz: [
      ['Waar is oorsmeer goed voor?', ['Het beschermt je oor', 'Het is eten', 'Het is vuil van buiten'], 'Oorsmeer vangt stof en bacteriën voordat ze verder komen.'],
      ['Hoe komt oud smeer eruit?', ['Vanzelf', 'Je trekt het eruit', 'Het komt er nooit uit'], 'Door praten en kauwen schuift het naar buiten.'],
      ['Wat mag er in je oortunnel?', ['Niets kleins', 'Een potlood', 'Een wattenstaafje'], 'Alles wat je erin duwt, kan je trommelvlies pijn doen.']
    ],
    adult: { tip: 'Veeg alleen weg wat je aan de buitenkant ziet. Zit er een prop? Vraag de apotheek naar druppels om het smeer zacht te maken.', help: 'Bel de huisarts bij oorpijn, slecht horen, vocht uit het oor, duizeligheid, of als er iets in het oor zit. Probeer dat er niet zelf uit te peuteren.', src: ['NHS: oorsmeer (Engels)', 'https://cheshireandmerseyside.nhs.uk/your-health/helping-you-stay-well/self-care/ear-wax/'] }
  },
  {
    id: 'cold', group: 'ill', spot: 'nose', short: 'Verkouden zijn',
    q: 'Waarom ben ik verkouden?',
    steps: [
      ['Hatsjoe! Je neus loopt', 'Je niest, je neus druppelt en je keel kriebelt. Je bent verkouden.', 'Kinderen zijn vaak wel acht keer per jaar verkouden, of nog vaker. Je lijf komt al die virussen voor het eerst tegen.'],
      ['Er is een klein bezoekertje binnen', 'Een piepklein virus is in je neus gekomen. Het wil er meer van zichzelf maken.', 'Het kwam van een nies van iemand anders, of van je eigen vingers aan je neus of ogen. Een virus kan niet alleen groeien. Het sluipt in de cellen van je neus en laat die kopietjes maken.'],
      ['Je lijf vecht terug', 'Je neus maakt veel snot om het virus weg te spoelen. Tik op de virussen om te helpen!', 'Witte bloedcellen zijn de bewakers van je lijf. Ze eten virussen op en onthouden hoe die eruitzien. Het snot, het niezen en het moe zijn komen vooral doordat je lijf zo hard werkt.'],
      ['Van rust worden je bewakers sterk', 'Slapen, drinken en knuffelen. Na een paar dagen voel je je beter.', 'Er bestaat geen medicijn dat een verkoudheid weghaalt. Antibiotica werken alleen tegen bacteriën en niet tegen virussen. Je lijf lost het zelf op, en rust geeft daar energie voor.']
    ],
    why: [
      ['Word je verkouden van kou?', 'Je hebt een virus nodig om verkouden te worden. Alleen koude voeten doen dat niet. In de winter zitten we vaak dicht bij elkaar binnen, en dan springt een virus makkelijker over.'],
      ['Waarom is mijn snot groen?', 'In je bewakers zit een groenig kleurtje. Groen snot betekent dat er veel bewakers aan het werk zijn geweest. Je hebt er niet altijd medicijnen voor nodig.'],
      ['Waarom zit maar één neusgat dicht?', 'De binnenkant van je neus is dik geworden. De twee kanten staan om de beurt wat meer open, dus soms zit er één dicht.'],
      ['Waarom ben ik alweer verkouden?', 'Er bestaan meer dan honderd verkoudheidsvirussen. Je bewakers kennen het vorige, maar dit is weer een nieuwe.'],
      ['Kan ik iemand anders aansteken?', 'Ja. Nies in je elleboog, gooi je zakdoekje weg en was je handen. Dan blijft de verkoudheid bij jou.']
    ],
    quiz: [
      ['Waar word je verkouden van?', ['Van een piepklein virus', 'Van koude voeten', 'Van een ijsje'], 'Er moet een virus in je neus, mond of ogen komen.'],
      ['Waar is snot goed voor?', ['Het spoelt virussen weg', 'Nergens voor', 'Je gaat ervan groeien'], 'Snot vangt virussen en neemt ze mee je neus uit.'],
      ['Waar word je beter van?', ['Van rust en drinken', 'Van een wedstrijd rennen', 'Van niet slapen'], 'Je bewakers werken het best als jij rust.']
    ],
    adult: { tip: 'Geef genoeg te drinken en gebruik zoutwaterdruppels bij een verstopte neus. Honing kan hoest verzachten, maar geef het nooit aan een baby onder 1 jaar. Hoestdrank en antibiotica zijn niet nodig. Geef kinderen geen aspirine.', help: 'Bel direct de huisarts of huisartsenpost als je kind benauwd is of snel ademt, steeds zieker wordt, nauwelijks drinkt en plast, of jonger is dan 3 maanden en koorts heeft. Bel overdag de huisarts als klachten met koorts na 3 dagen niet beter zijn. Bel 112 bij ernstige benauwdheid.', src: ['Thuisarts: Mijn kind heeft koorts', 'https://thuisarts.nl/sites/default/files/Mijn%20kind%20heeft%20koorts%20stoplichtboekje.pdf'] }
  },
  {
    id: 'sneeze', group: 'ill', spot: null, short: 'Niezen en hoesten',
    q: 'Waarom moet ik niezen en hoesten?',
    steps: [
      ['Er kriebelt iets', 'Stof, peper of een virus kriebelt in je neus.', 'In je neus zitten haartjes en plakkerig snot. Die vangen dingen uit de lucht. Als iets ze stoort, sturen ze een berichtje naar je hersenen.'],
      ['Haaa… tsjoe!', 'Je lijf blaast alles naar buiten, als een superharde wind.', 'Je neemt een hap lucht, je borst knijpt samen en de lucht schiet eruit. Je ogen gaan meestal vanzelf dicht. Hoesten doet hetzelfde voor je keel en je longen.'],
      ['De druppels vliegen ver', 'Er vliegen heel veel kleine natte druppels uit. Daar kunnen virussen in zitten.', 'De grote druppels landen dichtbij, op tafel of op speelgoed. De kleinste blijven een tijdje in de lucht zweven. Zo gaat een verkoudheid naar iemand anders.'],
      ['Vang de nies in je elleboog', 'Nies in je elleboog of in een zakdoekje. Niet in je handen!', 'Met je handen raak je alles aan, met je elleboog bijna niets. Gooi een zakdoekje meteen weg en was daarna je handen.']
    ],
    why: [
      ['Kan ik niezen met mijn ogen open?', 'Sommige mensen kunnen dat. Meestal gaan je ogen vanzelf dicht. Ze vallen er nooit uit, dat is maar een verhaaltje.'],
      ['Waarom moet ik niezen van de zon?', 'Sommige mensen hebben dat, vaak ook hun papa of mama. Het bericht “fel licht!” en het bericht “kriebel!” lijken dan door elkaar te lopen.'],
      ['Mag ik een nies inhouden?', 'Liever niet. De lucht wil eruit, en inhouden kan pijn doen aan je oren of keel. Laat maar gaan, in je elleboog.'],
      ['Waarom hoest ik ’s nachts meer?', 'Als je ligt, loopt het snot naar achter in je keel. Daar kriebelt het.']
    ],
    quiz: [
      ['Waarom niest je lijf?', ['Om iets naar buiten te blazen', 'Om muziek te maken', 'Om je wakker te maken'], 'Met een nies blaas je weg wat er kriebelt.'],
      ['Waar kun je het best in niezen?', ['In je elleboog', 'In je handen', 'In de soep van je vriend'], 'Met je elleboog raak je bijna niets aan, dus de virussen blijven daar.'],
      ['Wat vliegt er uit je neus als je niest?', ['Kleine natte druppels', 'Veren', 'Je tanden'], 'In die druppels kunnen virussen zitten.']
    ],
    adult: { tip: 'Oefen de elleboognies als niemand ziek is, met een groot toneelstuk-hatsjoe. Veel niezen met jeukende ogen en zonder koorts kan een allergie zijn.', help: 'Plotseling hoesten of stikken tijdens eten of spelen met kleine dingen is een noodgeval: bel 112. Bel de huisarts bij benauwdheid, snel ademen, blafhoest of hoest die niet overgaat.', src: ['CDC: hoesten en niezen (Engels)', 'https://www.cdc.gov/hygiene/about/coughing-and-sneezing.html'] }
  },
  {
    id: 'fever', group: 'ill', spot: 'forehead', short: 'Koorts',
    q: 'Waarom ben ik zo warm als ik ziek ben?',
    steps: [
      ['Je hoofd voelt heet', 'Je hebt het warm, maar je kunt ook rillen. Je bent moe en wilt niet spelen. Je hebt koorts.', 'Meestal is je lijf ongeveer 37 graden. Vanaf 38 graden noemen we het koorts. Met een thermometer meet je hoe warm je vanbinnen bent.'],
      ['Je hersenen zetten de verwarming hoger', 'In je hersenen zit een soort verwarmingsknop. Als er virussen komen, gaat die knop omhoog.', 'Je bewakers sturen een bericht naar je hersenen: indringers! Je hersenen kiezen dan een hogere temperatuur. Je rilt omdat je spieren trillen om extra warmte te maken.'],
      ['Virussen houden niet van warm', 'Als het warm is, worden virussen sloom en je bewakers juist snel. Tik ze weg!', 'Koorts is niet de ziekte zelf. Het is een manier waarop je lijf vecht. Is het klaar, dan zetten je hersenen de knop weer lager en ga je zweten om de warmte kwijt te raken.'],
      ['Drinken, rusten, knuffelen', 'Drink steeds kleine slokjes. Doe dunne kleren aan en blijf dicht bij iemand die voor je zorgt.', 'Als je warm bent, raak je water kwijt. Drinken is dus het allerbelangrijkst. Voel je je heel naar, dan kan een groot mens je iets geven waardoor je je beter voelt.']
    ],
    why: [
      ['Waarom heb ik het koud als ik warm ben?', 'Je hersenen willen dat je nóg warmer wordt. Tot dat zover is, voel je je koud en ril je.'],
      ['Blijf ik altijd zo warm?', 'Nee. Meestal gaat koorts na een paar dagen weg, als je bewakers winnen.'],
      ['Waarom heb ik geen honger?', 'Je lijf heeft het druk met vechten en zet eten even stil. Dat is niet erg, zolang je maar drinkt.'],
      ['Waarom droom ik zo raar?', 'Door koorts slaap je onrustig, en dan kunnen dromen gek zijn. Ze zijn niet echt en gaan weg als de koorts weg is.']
    ],
    quiz: [
      ['Wie zet de verwarming hoger?', ['Je hersenen', 'Je sokken', 'De virussen'], 'Je hersenen kiezen een hogere temperatuur om te helpen vechten.'],
      ['Waarom is warm zijn handig?', ['Virussen worden er sloom van', 'Je wordt er langer van', 'Je haar droogt ervan'], 'Veel virussen werken slechter als het warm is, en je bewakers juist sneller.'],
      ['Wat is het belangrijkst bij koorts?', ['Genoeg drinken', 'Voetballen', 'Drie truien aan'], 'Je raakt water kwijt als je warm bent, dus blijf slokjes nemen.']
    ],
    adult: { tip: 'Kijk vooral hoe je kind zich gedraagt, niet alleen naar het getal. Koorts hoeft niet omlaag en koelen met water is niet nodig. Paracetamol geef je bij pijn; volg de bijsluiter. Kleed je kind niet te warm aan.', help: 'Bel direct de huisarts of huisartsenpost bij koorts onder 3 maanden, een kind dat moeilijk wakker wordt, benauwd is, ontroostbaar is, nauwelijks drinkt en plast, snel zieker wordt, een koortsstuip heeft gehad, of donkerrode vlekjes heeft die je met een glas niet kunt wegdrukken. Bel ook als het na 3 dagen niet beter gaat. Bel 112 als het levensbedreigend is.', src: ['Thuisarts: Mijn kind heeft koorts', 'https://thuisarts.nl/sites/default/files/Mijn%20kind%20heeft%20koorts%20stoplichtboekje.pdf'] }
  },
  {
    id: 'throw-up', group: 'ill', spot: null, short: 'Overgeven',
    q: 'Waarom moet ik overgeven?',
    steps: [
      ['Je buik voelt raar', 'Je hebt buikpijn en er komt veel spuug in je mond. Er klopt iets niet.', 'Je mond maakt extra spuug om je tanden te beschermen, want wat er omhoog komt is zuur. Een handige waarschuwing: pak snel een emmer.'],
      ['Er zit een lastpak binnen', 'Er zit een virus in je buik, of je hebt iets gegeten dat niet goed was.', 'Vaak is het een virus dat makkelijk van kind naar kind springt. Soms is het bedorven eten. Je kunt ook overgeven van een hobbelige autorit of als je veel te veel hebt gegeten.'],
      ['Hup, eruit!', 'Je buik knijpt samen en duwt alles weer omhoog. Vies, maar wel slim.', 'Je hersenen drukken op de noodknop. Je buikspieren knijpen hard en het eten gaat de verkeerde kant op. Het smaakt zuur door het sap waarmee je maag eten kleinmaakt.'],
      ['Kleine slokjes en dan rusten', 'Spoel je mond en wacht even. Neem dan heel kleine slokjes water.', 'Je bent veel water kwijt. Van een vol glas kan je maag weer gaan knijpen, dus neem vaak een klein slokje. Eten mag weer als je er zin in hebt.']
    ],
    why: [
      ['Is het mijn schuld?', 'Nee, nooit. Niemand geeft expres over als hij ziek is. Komt het op de grond of in bed, dan maken we het gewoon schoon.'],
      ['Waarom brandt het?', 'In je maag zit sterk sap om eten klein te maken. Je maag kan daar tegen, maar je keel is het niet gewend.'],
      ['Waarom heb ik ook dunne poep?', 'Dat is hetzelfde trucje de andere kant op. Je lijf wil de virussen er snel uit spoelen.'],
      ['Wanneer mag ik weer naar school?', 'Als je je weer goed voelt. Was wel heel goed je handen, vooral na de wc, dan maak je je vrienden niet ziek.']
    ],
    quiz: [
      ['Waarom geeft je lijf over?', ['Om lastpakken weg te krijgen', 'Om je te laten lachen', 'Omdat het zich verveelt'], 'Het is een nooduitgang voor dingen die niet in je buik horen.'],
      ['Wat drink je daarna?', ['Kleine slokjes water', 'Een groot glas ineens', 'Een week niets'], 'Kleine slokjes zijn makkelijker voor een zere buik.'],
      ['Wiens schuld is het?', ['Van niemand', 'Van jou', 'Van de hond'], 'Het gebeurt gewoon als je ziek bent.']
    ],
    adult: { tip: 'Blijf rustig en hou een hand of het haar vast; overgeven is eng voor een kind. Geef vaak kleine beetjes drinken. ORS van de apotheek of drogist kan helpen. Was handen met zeep en vies beddengoed apart en heet.', help: 'Bel direct de huisarts of huisartsenpost als je kind veel braakt en nauwelijks drinkt of plast, suf is of steeds zieker wordt. Bel ook bij bloed in de poep of in het braaksel, groen braaksel, hevige buikpijn, een stijve nek, of als diarree langer dan 3 dagen duurt. Bel 112 als je kind iets giftigs kan hebben gegeten en suf of benauwd is.', src: ['RIVM: ziektebeelden voor basisscholen', 'https://www.rivm.nl/sites/default/files/2024-04/Informatie%20over%20ziektebeelden%20voor%20basisscholen%20-%20april%202024.pdf'] }
  },
  {
    id: 'head-lice', group: 'ill', spot: 'hair', short: 'Hoofdluis',
    q: 'Waarom jeukt mijn hoofd?',
    steps: [
      ['Jeuk, jeuk, krab', 'Je hoofd jeukt heel erg. Misschien zitten er luizen: heel kleine beestjes.', 'Ze zijn zo klein als een sesamzaadje. Jeuk kan ook komen van een droge huid of van shampoo, dus een groot mens moet eerst goed kijken.'],
      ['Ze houden je haar goed vast', 'Luizen wonen tussen je haren. Ze plakken er eitjes aan vast. Die heten neten.', 'Een luis heeft zes pootjes met haakjes, precies goed om een haar vast te pakken. Hij drinkt een heel klein beetje bloed uit je huid. Daar komt de jeuk van.'],
      ['Ze lopen van hoofd naar hoofd', 'Luizen kunnen niet springen of vliegen. Als jullie hoofden elkaar raken, lopen ze naar de ander.', 'Je krijgt ze als je speelt of knuffelt met je hoofden dicht bij elkaar. Schoon of vies haar, lang of kort: dat maakt een luis niet uit. Iedereen kan ze krijgen.'],
      ['Kam ze eruit', 'Doe crèmespoeling in je haar en kam met een luizenkam. Tik op de luizen om ze te vangen!', 'Door de crèmespoeling kunnen luizen zich slecht vasthouden. Je kamt twee weken lang, want uit de eitjes kunnen nog nieuwe luizen komen.']
    ],
    why: [
      ['Ben ik vies als ik luizen heb?', 'Helemaal niet. Luizen vinden schoon haar net zo fijn. Het heeft niets met wassen te maken.'],
      ['Doen ze pijn?', 'Nee. Ze jeuken alleen. Ze zijn vervelend, maar niet gevaarlijk.'],
      ['Kan mijn kat ze krijgen?', 'Nee. Hoofdluizen wonen alleen bij mensen.'],
      ['Moet ik het mijn vrienden vertellen?', 'Ja, dat is lief. Dan kunnen zij ook kijken, en lopen de luizen niet steeds heen en weer.']
    ],
    quiz: [
      ['Hoe komt een luis op een ander hoofd?', ['Hij loopt', 'Hij vliegt', 'Hij springt'], 'Hij loopt over als twee hoofden elkaar raken.'],
      ['Wie kan luizen krijgen?', ['Iedereen', 'Alleen vieze kinderen', 'Alleen meisjes'], 'Schoon haar, kort haar, lang haar: een luis vindt alles goed.'],
      ['Hoe kom je van luizen af?', ['Goed kammen', 'Een muts opzetten', 'Tegen ze schreeuwen'], 'Met een fijne kam en crèmespoeling haal je ze eruit.']
    ],
    adult: { tip: 'Kam twee weken lang dagelijks met een fijne kam en veel crèmespoeling, en controleer het hele gezin. Je kind hoeft niet thuis te blijven, maar vertel het wel op school.', help: 'Vraag de apotheek om een antiluismiddel als kammen niet genoeg helpt. Bel de huisarts als de hoofdhuid pijnlijk of ontstoken is.', src: ['RIVM: ziektebeelden voor basisscholen', 'https://www.rivm.nl/sites/default/files/2024-04/Informatie%20over%20ziektebeelden%20voor%20basisscholen%20-%20april%202024.pdf'] }
  },
  {
    id: 'scraped-knee', group: 'ouch', spot: 'knee', short: 'Een geschaafde knie',
    q: 'Waarom bloed ik als ik val?',
    steps: [
      ['Au, je bent gevallen', 'Je bent gevallen en je knie is geschaafd. Het prikt en er komt een beetje bloed.', 'Je huid is het inpakpapier van je lijf. Daaronder zitten heel dunne buisjes vol bloed. Als de huid scheurt, gaan een paar van die buisjes open.'],
      ['Kleine helpers komen aanrennen', 'In je bloed zitten helpertjes die het gat dichtmaken, als een kurk.', 'Ze heten bloedplaatjes. Ze worden plakkerig en klonteren samen, met dunne draadjes als een net eromheen. Zo stopt het bloeden. Je bewakers vangen ondertussen bacteriën die naar binnen zijn gekomen.'],
      ['Een korstje is een pleister van jezelf', 'De prop droogt en wordt hard. Dat is een korstje. Eronder groeit nieuwe huid.', 'Huidcellen maken kopietjes van zichzelf, vanaf de rand, tot ze elkaar in het midden raken. Is de nieuwe huid klaar, dan valt het korstje er vanzelf af.'],
      ['Spoelen en een pleister erop', 'Maak de wond schoon met water, dep hem droog en plak er een pleister op. En dan een kusje.', 'Met spoelen gaan zand en bacteriën eruit. Het kan even prikken, omdat de pijnvoelertjes in je huid nu open liggen. Dat gaat snel over.']
    ],
    why: [
      ['Loop ik helemaal leeg?', 'Nee. Je bent maar een paar druppels kwijt, en je lijf maakt elke dag nieuw bloed.'],
      ['Waarom mag ik niet aan het korstje pulken?', 'De huid eronder is nog niet klaar. Als je het eraf trekt, bloedt het weer en kun je een litteken krijgen.'],
      ['Waarom jeukt een korstje?', 'Je huid is druk aan het repareren. Dat kriebelt bij de voelertjes in je huid.'],
      ['Waarom doet het eigenlijk pijn?', 'Pijn is een alarm. Het zegt: stop, pas op met dit plekje. Zonder pijn zou je niet merken dat je gewond bent.'],
      ['Waarom is bloed rood?', 'Er zit ijzer in, en dat brengt zuurstof door je hele lijf. Daardoor is het rood.']
    ],
    quiz: [
      ['Wat is een korstje?', ['Een pleister die je lijf zelf maakt', 'Een stukje modder', 'Een sticker'], 'Je bloed droogt op tot een hard dekseltje. Eronder groeit nieuwe huid.'],
      ['Wat doe je eerst met een schaafwond?', ['Spoelen met water', 'Er zand op doen', 'Hem verstoppen'], 'Met water spoel je vuil en bacteriën weg.'],
      ['Mag je aan een korstje pulken?', ['Nee, het valt er vanzelf af', 'Ja, meteen', 'Alleen ’s nachts'], 'De nieuwe huid eronder heeft tijd nodig.']
    ],
    adult: { tip: 'Benoem eerst wat er is gebeurd (“dat deed pijn, je schrok”) en maak daarna schoon. Als je kind zelf de pleister kiest, heeft het weer een beetje de baas-rol.', help: 'Bel de huisarts als er vuil in de wond blijft, bij een beet, bij een grote of gapende wond, of als de wond rood, dik of pussend wordt. Bel meteen als het bloeden niet stopt, er iets in de wond zit of je kind iets niet voelt of kan bewegen. Bel 112 bij hevig bloedverlies. Kijk of de tetanusprik op tijd is gegeven.', src: ['NHS: schaafwonden en snijwonden (Engels)', 'https://www.nhs.uk/conditions/cuts-and-grazes/'] }
  },
  {
    id: 'bruise', group: 'ouch', spot: 'shin', short: 'Een blauwe plek',
    q: 'Waarom krijg ik een blauwe plek?',
    steps: [
      ['Boem!', 'Je stootte je been. Eerst doet het pijn en later zie je een blauwe plek.', 'Op je schenen, knieën en ellebogen krijg je de meeste blauwe plekken. Daar zit het bot vlak onder je huid, bijna zonder kussentje.'],
      ['Een lekje onder je huid', 'Je huid is niet kapot, maar binnenin is een klein bloedbuisje stuk. Er lekt wat bloed uit.', 'Het bloed kan niet naar buiten, want je huid zit nog dicht. Dus blijft het onder je huid zitten, en zie je het er doorheen schijnen.'],
      ['De kleur verandert', 'Rood, blauw, groen, geel, weg! Je lijf is aan het opruimen.', 'Je opruimcellen breken het oude bloed in stukjes, en elk stukje heeft zijn eigen kleur. Op een donkere huid kan een blauwe plek paars, donkerbruin of zwart lijken. Meestal is hij na ongeveer twee weken weg.'],
      ['Iets kouds helpt', 'Leg er iets kouds op, met een doek ertussen. En rust even uit.', 'Van kou worden de buisjes smaller, dus lekt er minder bloed. Leg ijs nooit zo op je huid, want dat doet juist pijn.']
    ],
    why: [
      ['Is een blauwe plek een wond?', 'Het is een wondje aan de binnenkant. Je hebt geen pleister nodig, want je huid is nog dicht.'],
      ['Waarom krijg ik een bult op mijn hoofd?', 'Daar zit hard bot vlak onder je huid. Het bloed en vocht kunnen alleen naar buiten duwen. Zo krijg je een buil.'],
      ['Doet het pijn als je erop drukt?', 'Ja, een beetje. Het plekje wordt nog gemaakt. Dus niet drukken.'],
      ['Krijgen bananen ook blauwe plekken?', 'Een soort van! Als een banaan stoot, wordt hij bruin onder de schil. Maar een banaan kan zichzelf niet repareren. Jij wel.']
    ],
    quiz: [
      ['Wat is een blauwe plek?', ['Een beetje bloed onder je huid', 'Blauwe verf', 'Vuil'], 'Er lekte een klein bloedbuisje, maar je huid bleef dicht.'],
      ['Waarom verandert de kleur?', ['Je lijf ruimt het op', 'Het is toveren', 'Je hebt bosbessen gegeten'], 'Je opruimcellen breken het oude bloed af.'],
      ['Wat helpt meteen na het stoten?', ['Iets kouds in een doek', 'Een heet bad', 'Hard drukken'], 'Door de kou lekt er minder bloed.']
    ],
    adult: { tip: 'Maak elke dag een foto of kleur samen een blauweplekkenkalender. Kinderen vinden het prachtig om hun lijf te zien opruimen. Koel 15 tot 20 minuten per keer.', help: 'Bel de huisarts bij blauwe plekken zonder duidelijke oorzaak, heel veel blauwe plekken, een gewricht dat niet kan bewegen, of een plek die na 2 weken niet beter is. Bel direct na een klap op het hoofd als je kind braakt, suf of verward is of buiten bewustzijn is geweest.', src: ['KidsHealth: blauwe plekken (Engels)', 'https://www.kidshealth.org/RadyChildrens/en/parents/bruises.html'] }
  },
  {
    id: 'nosebleed', group: 'ouch', spot: null, short: 'Een bloedneus',
    q: 'Waarom bloedt mijn neus?',
    steps: [
      ['O! Er komt bloed uit', 'Er komen rode druppels uit je neus. Het ziet er eng uit, maar het stopt bijna altijd snel.', 'Het lijkt veel, omdat bloed uitloopt op een zakdoekje. Heel veel kinderen hebben weleens een bloedneus.'],
      ['De huid is daar heel dun', 'In je neus zitten veel kleine bloedbuisjes, vlak onder de huid.', 'Ze maken de lucht warm die je inademt. Door droge lucht, verkoudheid, een stoot of een peuterende vinger kan zo’n buisje opengaan.'],
      ['Voorover en dichtknijpen', 'Ga zitten. Buig een beetje voorover. Knijp het zachte deel van je neus dicht en adem door je mond.', 'Blijf minstens 10 minuten knijpen zonder te gluren. De helpertjes in je bloed hebben die tijd nodig om een prop te maken. Leun je achterover, dan loopt het bloed in je keel en kun je misselijk worden.'],
      ['Laat je neus met rust', 'Niet peuteren en niet hard snuiten. De prop moet blijven zitten.', 'In je neus zit nu een klein korstje. Peuter je dat los, dan begint het bloeden opnieuw. Hou je nagels dus kort.']
    ],
    why: [
      ['Bloeden mijn hersenen?', 'Nee. Het bloed komt voor uit je neus, uit een heel klein buisje dicht bij de buitenkant.'],
      ['Waarom mag ik niet in mijn neus peuteren?', 'Met je nagel kun je de dunne huid openkrabben. Je stopt er ook nieuwe bacteriën in. Pak een zakdoekje.'],
      ['Wat zijn pulkjes?', 'Opgedroogd snot met stof erin. Dat betekent dat je neusfilter goed werkt.'],
      ['Waarom gebeurt het vaak in de winter?', 'Als de verwarming aan is, is de lucht droog. De binnenkant van je neus droogt uit en gaat makkelijker stuk.']
    ],
    quiz: [
      ['Hoe hou je je hoofd?', ['Een beetje voorover', 'Achterover', 'Ondersteboven'], 'Dan loopt het bloed niet in je keel.'],
      ['Hoe lang knijp je?', ['Minstens 10 minuten', '3 seconden', 'De hele dag'], 'De prop heeft tijd nodig. Niet te vroeg gluren.'],
      ['Waarvan kun je een bloedneus krijgen?', ['Van neuspeuteren', 'Van lachen', 'Van wortels eten'], 'Met je nagel kun je een buisje openkrabben.']
    ],
    adult: { tip: 'Zet een timer en lees voor tijdens het knijpen; tien minuten stilzitten is lang. Op een donkere handdoek ziet het bloed er minder eng uit. Stop geen watten in de neus.', help: 'Bel de huisarts of huisartsenpost als het na twee keer 10 minuten knijpen nog bloedt, als het heel hard bloedt, na een klap op het hoofd, of als je kind slap of duizelig is. Bel overdag bij een bloedneus onder 2 jaar of als het vaak terugkomt.', src: ['Consumentenbond: bloedneus', 'https://www.consumentenbond.nl/gezondgids/gezondgids-uitgelicht/bloedneus'] }
  },
  {
    id: 'poo', group: 'body', spot: 'tummy', short: 'Poepen',
    q: 'Waarom moet ik poepen?',
    steps: [
      ['Je eten gaat op reis', 'Je kauwt en je slikt. Dan glijdt je eten door een buis naar je maag.', 'Je maag maakt er met sterk sap een soort soep van. Dat duurt een paar uur.'],
      ['Je lijf pakt de goede stukjes', 'De soep gaat door een lange, kronkelige buis. Je lijf haalt eruit wat het nodig heeft.', 'Die buis is je dunne darm. Hij is veel langer dan jij, maar zit helemaal opgevouwen. Vitamines, suikers en eiwitten gaan door de wand naar je bloed.'],
      ['De rest wordt poep', 'Wat je niet kunt gebruiken, gaat naar het einde. Dat is poep!', 'De laatste, dikke buis haalt het water er weer uit. Met te weinig water wordt je poep hard, met te veel wordt hij dun. Een groot deel van poep bestaat uit bacteriën die je hielpen.'],
      ['Luister naar je buik', 'Voel je dat je moet? Ga dan! Eet groente, drink water en zet je voeten op een krukje.', 'Als je het ophoudt, gaat er nog meer water uit en wordt je poep hard. Dan doet het pijn en hou je het weer op. Ga dus meteen, dan stopt dat rondje.']
    ],
    why: [
      ['Waarom is poep bruin?', 'Je lever maakt geelgroen sap dat helpt met vet. Onderweg maken bacteriën dat bruin.'],
      ['Waarom stinkt poep?', 'De bacteriën in je darmen maken stinkgas terwijl ze werken.'],
      ['Waarom laat ik scheetjes?', 'Je slikt lucht door bij het eten, en bacteriën in je darmen maken gas. Dat moet er ergens uit. Iedereen doet het, zelfs de juf en de meester.'],
      ['Waarom zie ik maïs in mijn poep?', 'Het velletje van maïs is te taai voor je lijf. De binnenkant is gebruikt, en het gele jasje komt er weer uit.'],
      ['En wat is plas dan?', 'Je nieren maken je bloed schoon. Water en afval dat je niet nodig hebt, wordt plas. Is het donkergeel? Dan moet je meer drinken.']
    ],
    quiz: [
      ['Wat is poep?', ['Wat je lijf niet kan gebruiken', 'Oud bloed', 'Modder'], 'Je lijf houdt de goede stukjes en stuurt de rest weg.'],
      ['Waar wordt poep zachter van?', ['Groente en water', 'Ophouden', 'Alleen maar chips'], 'Vezels en water houden alles in beweging.'],
      ['Wat doe je als je voelt dat je moet?', ['Naar de wc gaan', 'Wachten tot morgen', 'Op één been staan'], 'Van ophouden wordt poep harder, en dan kan het pijn doen.']
    ],
    adult: { tip: 'Laat je kind na het eten vijf minuten rustig op de wc zitten, met de voeten plat op een krukje. Straf nooit voor een ongelukje. Vieze broeken kunnen juist door verstopping komen.', help: 'Bel de huisarts als je kind minder dan drie keer per week poept, harde of pijnlijke poep heeft, bloed verliest, of weer poep in de broek krijgt nadat het al zindelijk was. Vroeg behandelen werkt het best.', src: ['NHS: verstopping bij kinderen (Engels)', 'https://www.nhs.uk/baby/health/constipation-in-children/'] }
  },
  {
    id: 'hiccups', group: 'body', spot: null, short: 'De hik',
    q: 'Waarom heb ik de hik?',
    steps: [
      ['Hik! Hik!', 'Je borst springt op en je maakt een gek geluid. Je kunt het niet tegenhouden.', 'Je lijf doet het zonder het aan jou te vragen. Zelfs baby’s in de buik kunnen de hik hebben.'],
      ['Je ademspier springt', 'Onder je longen zit een grote spier. Als die een sprongetje maakt, heb je de hik.', 'Die spier heet je middenrif. Hij gaat omlaag om lucht binnen te halen en omhoog om lucht weg te duwen. Bij de hik schiet hij ineens omlaag.'],
      ['Klap doet het deurtje', 'Er schiet lucht naar binnen en in je keel klapt een deurtje dicht. HIK!', 'Dat deurtje zijn je stembanden, waarmee je ook praat. De klap is het geluid dat je hoort.'],
      ['Het gaat vanzelf over', 'Neem kleine slokjes koud water, of hou even je adem in.', 'Door zulke trucjes adem je even anders, en kan de spier tot rust komen. Rustig eten en minder prik drinken helpt om de hik te voorkomen.']
    ],
    why: [
      ['Waar begint het door?', 'Vaak door een volle buik, snel eten, prik, of als je heel opgewonden bent. Soms weet niemand het.'],
      ['Helpt schrikken?', 'Dat zeggen mensen. Misschien hap je dan naar adem, en dan ga je anders ademen. Maar het werkt niet altijd.'],
      ['Is de hik gevaarlijk?', 'Nee. Het is alleen vervelend, en bijna altijd na een paar minuten voorbij.'],
      ['Hebben dieren ook de hik?', 'Ja! Puppy’s, kittens en paarden kunnen ook de hik hebben.']
    ],
    quiz: [
      ['Wat springt er als je de hik hebt?', ['Je ademspier', 'Je hart', 'Je knie'], 'Je middenrif is een grote spier onder je longen.'],
      ['Waar komt het geluid “hik” vandaan?', ['Een deurtje in je keel', 'Je navel', 'Je neus'], 'Je stembanden klappen dicht en dat hoor je.'],
      ['Wat kan helpen?', ['Kleine slokjes koud water', 'Heel snel eten', 'Nog meer prik'], 'Door slokjes adem je anders en kan de spier ontspannen.']
    ],
    adult: { tip: 'Maak er een proefje van: tel samen de hikjes en kijk hoeveel slokjes er nodig zijn. Vaak is die aandacht al genoeg.', help: 'Bel de huisarts als de hik langer dan 48 uur duurt, of steeds terugkomt en het eten of slapen stoort.', src: ['NHS: de hik (Engels)', 'https://www.nhs.uk/symptoms/hiccups/'] }
  },
  {
    id: 'goosebumps', group: 'body', spot: 'arm', short: 'Kippenvel',
    q: 'Waarom krijg ik kippenvel als ik het koud heb?',
    steps: [
      ['Brrr!', 'Je hebt het koud en er komen kleine bultjes op je armen.', 'Soms krijg je ze ook als je bang bent, of als je heel mooie muziek hoort.'],
      ['Elk haartje heeft een spiertje', 'Een heel klein spiertje trekt het haartje omhoog. Dan komt er een bultje in je huid.', 'Bijna overal op je lijf zitten haartjes, ook waar je ze amper ziet. Als het spiertje trekt, gaat het haartje rechtop staan en komt de huid eromheen omhoog.'],
      ['Een vacht is een deken', 'Een kat zet zijn haren op om warm te blijven. Wij doen dat ook, maar wij hebben bijna geen vacht!', 'Haren die rechtop staan, houden een laagje warme lucht vast. Bij een kat werkt dat goed. Heel lang geleden waren mensen veel hariger, en ons lijf kent het trucje nog.'],
      ['Doe dus een trui aan', 'Je jas doet voor jou wat een vacht voor dieren doet.', 'Je kleren houden warme lucht vast bij je huid. Heb je het nog steeds koud, dan ga je rillen: je spieren trillen om warmte te maken. Ga bewegen of ga naar binnen.']
    ],
    why: [
      ['Waarom ook als ik bang ben?', 'Een bange kat maakt zich groot om er gevaarlijk uit te zien. Jouw lijf doet dat ook, met je kleine haartjes.'],
      ['Waarom heet het kippenvel?', 'Omdat je huid eruitziet als die van een kip zonder veren. In het Engels heet het goosebumps: ganzenbultjes.'],
      ['Waarom klapperen mijn tanden?', 'Je kaakspieren rillen om warmte te maken. Daardoor tikken je tanden tegen elkaar.'],
      ['Waarom zie ik mijn adem?', 'Je adem is warm en nat. In de koude lucht worden dat kleine druppeltjes: je eigen wolkje.']
    ],
    quiz: [
      ['Wat trekt je haartjes omhoog?', ['Kleine spiertjes', 'De wind', 'Magneten'], 'Elk haartje heeft zijn eigen spiertje.'],
      ['Waarom zet een kat zijn vacht op?', ['Om warm te blijven', 'Om te vliegen', 'Om schoon te worden'], 'Een pluizige vacht houdt warme lucht vast. De kat lijkt er ook groter door.'],
      ['Wat hebben mensen in plaats van een vacht?', ['Kleren', 'Veren', 'Verf'], 'Een jas houdt de warme lucht dicht bij je.']
    ],
    adult: { tip: 'Bekijk samen een arm met een vergrootglas of de camera van je telefoon. Hou er een ijsblokje bij en zie de bultjes komen.', help: 'Kippenvel kan geen kwaad. Is een kind ijskoud en stopt het met rillen, of wordt het suf of verward, bel dan 112.', src: ['Ask Dr. Universe: kippenvel (Engels)', 'https://askdruniverse.wsu.edu/2021/03/09/why-do-we-get-goosebumps/'] }
  },
  {
    id: 'sleep', group: 'strong', spot: 'eyes', short: 'Gaan slapen',
    q: 'Waarom moet ik naar bed?',
    steps: [
      ['Gaaaap', 'Je ogen worden zwaar en je gaapt. Je lijf vraagt om rust.', 'Als het donker wordt, maken je hersenen een slaapstofje: melatonine. Door felle schermen komt dat stofje later.'],
      ['Je hersenen ruimen op', 'Terwijl jij slaapt, ruimen je hersenen op wat je vandaag hebt geleerd.', 'Ze bewaren wat belangrijk is en laten de rest los. Daarom kan iets dat gisteren moeilijk was, vandaag makkelijker gaan. Terwijl ze bezig zijn, droom je.'],
      ['Je groeit in de nacht', 'Je lijf groeit en repareert zichzelf terwijl je slaapt.', 'Als je diep slaapt, maakt je lijf veel groeihormoon. Dat bouwt botten en spieren en maakt schrammen beter. Ook je bewakers laden weer op.'],
      ['Elke avond hetzelfde', 'Wassen, poetsen, verhaaltje, licht uit. Welterusten!', 'Als je elke avond hetzelfde doet in dezelfde volgorde, weten je hersenen dat het slaaptijd is. Kinderen van 3 tot 5 hebben 10 tot 13 uur slaap nodig, met dutjes erbij. Van 6 tot 12 is het 9 tot 12 uur.']
    ],
    why: [
      ['Waarom mogen grote mensen langer opblijven?', 'Zij zijn klaar met groeien en hebben minder slaap nodig. Jij moet nog heel veel bouwen.'],
      ['Wat als ik niet kan slapen?', 'Dat geeft niet. Blijf rustig liggen, adem langzaam en denk aan iets fijns. Rusten is ook goed.'],
      ['Waarom droom ik soms eng?', 'Je hersenen spelen ’s nachts met gevoelens, en soms wordt dat eng. Het is niet echt. Vertel het aan iemand, dan wordt het kleiner.'],
      ['Waarom heb ik slaapzand in mijn ogen?', 'Dat zijn opgedroogde tranen en slijm. Overdag knipper je het weg, maar ’s nachts blijft het in het hoekje liggen.'],
      ['Is het voor mijn knuffels ook donker?', 'Ja. Je kamer is precies hetzelfde als overdag, alleen zonder licht.']
    ],
    quiz: [
      ['Wat doen je hersenen ’s nachts?', ['Opruimen wat je hebt geleerd', 'Helemaal uitgaan', 'Naar buiten gaan'], 'Je hersenen zijn druk met sorteren en bewaren.'],
      ['Wanneer groei je veel?', ['Als je slaapt', 'Als je tv kijkt', 'Als je tandenpoetst'], 'Als je diep slaapt, maakt je lijf veel groeihormoon.'],
      ['Wat helpt om in slaap te vallen?', ['Elke avond dezelfde stapjes', 'Een fel scherm', 'Cola'], 'Door vaste stapjes weten je hersenen dat het slaaptijd is.']
    ],
    adult: { tip: 'Zet schermen ongeveer een uur voor bedtijd uit. Geef een kleine keuze (“welk boekje?”) in plaats van te vragen “wil je naar bed?”.', help: 'Overleg met de huisarts bij hard snurken met adempauzes, overdag steeds moe zijn, of slaapproblemen die weken duren.', src: ['American Academy of Sleep Medicine (Engels)', 'https://aasm.org/advocacy/position-statements/child-sleep-duration-health-advisory/'] }
  },
  {
    id: 'vegetables', group: 'strong', spot: null, short: 'Groente eten',
    q: 'Waarom moet ik groente eten?',
    steps: [
      ['Eten is bouwmateriaal', 'Je lijf is gemaakt van wat je eet. Groente brengt kleine helpers mee.', 'Brood en rijst geven je energie. Bonen, eieren, vis en vlees helpen om spieren te bouwen. Groente en fruit brengen vitamines, mineralen en vezels.'],
      ['Elke kleur heeft een taak', 'Oranje helpt je ogen. Groen helpt je bloed. Rood helpt je bewakers.', 'Van het stofje in wortels maakt je lijf vitamine A, voor je ogen. In groene blaadjes zit vitamine K, die helpt om bloeden te stoppen. In paprika zit veel vitamine C, voor je huid en je bewakers.'],
      ['Vezels zijn een bezempje', 'Groente veegt door je darmen. Dan kun je makkelijk poepen.', 'Je lijf kan vezels niet verteren, en juist daarom zijn ze handig. Ze houden water vast, houden alles in beweging en geven de goede bacteriën in je darmen te eten.'],
      ['Proef één klein hapje', 'Een nieuwe smaak is eerst raar. Neem een klein hapje. De volgende keer is het al minder raar.', 'Kinderen proeven bittere dingen sterk, dus het is normaal als je iets niet meteen lekker vindt. Het kan wel tien keer proeven duren voor je tong eraan gewend is.']
    ],
    why: [
      ['Waarom mag ik niet alleen snoep eten?', 'Van snoep krijg je heel even energie, maar er zit niets in om mee te bouwen. Daarna ben je snel weer moe en hongerig.'],
      ['Kan ik van wortels in het donker zien?', 'Niet zoals een kat. Maar je ogen hebben vitamine A nodig om goed te zien als er weinig licht is, en wortels helpen daarbij.'],
      ['Is een aardappel ook groente?', 'Een aardappel geeft je energie, net als brood. Hij telt niet mee als groente.'],
      ['Word ik meteen sterk van spinazie?', 'Nee, het gaat langzamer dan in tekenfilms. Je wordt sterk als je heel veel dagen goed eet en veel speelt.']
    ],
    quiz: [
      ['Wat krijg je van groente en fruit?', ['Vitamines en vezels', 'Knikkers', 'Batterijen'], 'Dat zijn kleine helpers voor je hele lijf.'],
      ['Wat doen vezels?', ['Ze helpen je poepen', 'Je wordt er slaperig van', 'Je wordt er groen van'], 'Vezels werken als een bezempje in je darmen.'],
      ['Je vindt een nieuwe groente niet lekker. En nu?', ['Een andere dag weer een hapje', 'Nooit meer proeven', 'Ermee gooien'], 'Je tong heeft tijd nodig om te wennen.']
    ],
    adult: { tip: 'Richtlijn per dag: van 4 tot en met 9 jaar 100 tot 150 gram groente en 150 gram fruit, van 10 tot en met 12 jaar 150 tot 250 gram groente en 200 gram fruit. Jij kiest wat er op tafel komt, je kind hoeveel het eet. Laat het meehelpen en eet zelf met smaak.', help: 'Overleg met de huisarts of het consultatiebureau als je kind maar een paar dingen eet, vaak kokhalst, afvalt of steeds moe is. Snijd druiven en snoeptomaatjes voor jonge kinderen in de lengte in vieren.', src: ['Voedingscentrum: eten in de basisschoolleeftijd', 'https://webshop.voedingscentrum.nl/wp-content/uploads/2018/09/Gezond-eten-en-drinken-Basisschoolleeftijd_2026.pdf'] }
  },
  {
    id: 'sunscreen', group: 'strong', spot: 'shoulder', short: 'Zonnebrand',
    q: 'Waarom moet ik me insmeren?',
    steps: [
      ['De zon is fijn en sterk', 'De zon geeft licht en warmte. Maar ze stuurt ook stralen die je niet ziet.', 'Dat zijn uv-stralen. Je voelt ze niet, ook niet als ze op je huid komen. Ze gaan ook door wolken heen, dus op een bewolkte dag kun je ook verbranden.'],
      ['De stralen kunnen je huid pijn doen', 'Van te veel zon wordt je huid pijnlijk en heet. Dan ben je verbrand.', 'Uv-stralen maken cellen van je huid stuk. Je lijf stuurt extra bloed om ze te repareren, en daarom voelt het heet. Op een lichte huid zie je rood. Op een donkere huid voel je het soms alleen.'],
      ['Zonnebrand is een onzichtbaar schild', 'De crème houdt de stralen tegen voordat ze in je huid komen. Tik op de stralen om ze te stoppen!', 'Je huid heeft zelf ook een schild: een kleurstof die melanine heet. In een donkere huid zit daar meer van, maar iedereen kan verbranden. Dus iedereen moet smeren.'],
      ['Schaduw, pet, shirt, smeren', 'Speel in de schaduw als de zon hoog staat. Zet een hoedje op en smeer opnieuw na het zwemmen.', 'Gebruik factor 30 of hoger en smeer ongeveer elke twee uur opnieuw. Vergeet je oren, neus, nek en voeten niet.']
    ],
    why: [
      ['Waarom mag ik niet in de zon kijken?', 'Het licht is zo sterk dat het de achterkant van je oog voor altijd kan beschadigen, en dat voel je misschien niet. Kijk dus nooit recht in de zon.'],
      ['Waarom krijg ik sproeten?', 'Op sommige plekjes maakt je huid meer kleur. Door de zon worden ze donkerder. Het zijn stipjes melanine.'],
      ['Waarom vervelt mijn huid na verbranden?', 'Het bovenste laagje was te erg beschadigd. Je lijf laat het los en maakt er nieuwe huid voor in de plaats.'],
      ['Is de zon ook goed voor mij?', 'Ja! Met zonlicht maakt je huid vitamine D, voor sterke botten. En van buiten spelen word je blij.']
    ],
    quiz: [
      ['Kun je verbranden als het bewolkt is?', ['Ja', 'Nee, nooit', 'Alleen ’s nachts'], 'De onzichtbare stralen gaan door de wolken heen.'],
      ['Wanneer smeer je opnieuw?', ['Na het zwemmen', 'Volgend jaar', 'Alleen voor het slapen'], 'Door water en een handdoek gaat de crème eraf.'],
      ['Wie moet zich insmeren?', ['Iedereen', 'Alleen grote mensen', 'Alleen katten'], 'Elke huid kan beschadigen door te veel zon.']
    ],
    adult: { tip: 'Laat je kind eerst jouw arm “verven” en smeer daarna je kind in. Blijf tussen 12.00 en 15.00 uur zo veel mogelijk uit de zon. Hou baby’s onder 6 maanden helemaal uit de felle zon.', help: 'Koel een verbrande huid met koel (niet ijskoud) water en geef genoeg te drinken. Bel de huisarts bij blaren of een erg dikke huid, of als je kind ziek, koortsig, duizelig of misselijk is.', src: ['Jeroen Bosch Ziekenhuis: verstandig in de zon', 'https://www.jeroenboschziekenhuis.nl/verstandig-in-de-zon/pdf'] }
  },
  {
    id: 'injection', group: 'strong', spot: 'upperarm', short: 'Een prik krijgen',
    q: 'Waarom krijg ik een prik?',
    steps: [
      ['Eén klein prikje', 'De dokter of verpleegkundige geeft je een prik in je arm of been. Het prikt even en dan is het klaar.', 'De naald is heel dun. Zo’n prik heet een vaccinatie. Je krijgt hem als je gezond bent, zodat je later niet ziek wordt.'],
      ['Je bewakers krijgen les', 'De prik laat je bewakers zien hoe een gemeen virus eruitziet.', 'In een vaccin zit een stukje van een virus of bacterie, of een zwakke of dode versie, of een bouwplan voor een heel klein stukje. Het is een oefening voor je bewakers, niet de echte ziekte.'],
      ['Nu kennen ze hem', 'Komt het echte virus, dan herkennen je bewakers het meteen. Tik de virussen weg!', 'Je lijf maakt antistoffen die precies op dat ene virus passen, en geheugencellen die het lang onthouden. Daarom krijg je sommige prikken vaker: oefening baart kunst.'],
      ['Dapper is ook bang zijn', 'Je mag huilen, een hand vasthouden of wegkijken. Je arm kan een dag of twee zeer doen.', 'Langzaam blazen alsof je soep afkoelt, helpt echt. Als veel kinderen beschermd zijn, kan een ziekte niet makkelijk rondgaan. Zo bescherm je ook baby’s die nog te klein zijn voor de prik.']
    ],
    why: [
      ['Doet het pijn?', 'Een beetje, als een kneepje. Tel tot drie en het is voorbij.'],
      ['Waarom doet mijn arm daarna zeer?', 'Je bewakers zijn daar aan het oefenen. Daardoor kan het plekje een dag of twee rood, pijnlijk of een beetje dik zijn.'],
      ['Waarom krijg ik een prik als ik niet ziek ben?', 'Je bewakers hebben tijd nodig om te leren. Ze moeten klaar zijn vóórdat het virus komt.'],
      ['Kan ik niet gewoon een pilletje nemen?', 'Sommige vaccins zijn druppels of een neusspray. De meeste zouden stukgaan door je maagsap. Daarom gaan ze met een prik.']
    ],
    quiz: [
      ['Wie leert er van een prik?', ['Je bewakers', 'Je haar', 'Je schoenen'], 'Je bewakers leren een virus of bacterie herkennen.'],
      ['Wat helpt als je het eng vindt?', ['Langzaam uitblazen', 'Je arm heel stijf houden', 'Wegrennen'], 'Van rustig ademen wordt je arm slap, en dan doet het minder pijn.'],
      ['Mag je huilen?', ['Ja, natuurlijk', 'Nee, nooit', 'Alleen baby’s'], 'Huilen mag. Je kunt dapper én bang tegelijk zijn.']
    ],
    adult: { tip: 'Wees eerlijk: “het prikt even en dan is het klaar.” Beloof niet dat het geen pijn doet en gebruik een prik nooit als dreigement. Neem een knuffel mee, neem je kind op schoot en laat het bellen blazen.', help: 'Een pijnlijke arm, lichte uitslag of wat koorts komt vaak voor en gaat over. Bel de huisarts als je je zorgen maakt. Bel 112 als je kind kort na de prik een dik gezicht krijgt, benauwd wordt of flauwvalt; dat is zeldzaam.', src: ['CDC: voor, tijdens en na de prik (Engels)', 'https://www.cdc.gov/vaccines-children/before-during-after-shots/index.html'] }
  },
  {
    id: 'chickenpox', group: 'ill', spot: null, short: 'Waterpokken',
    q: 'Waarom heb ik overal jeukende bultjes?',
    steps: [
      ['Bultjes, bultjes, bultjes', 'Eerst voel je je een beetje ziek. Dan komen er rode bultjes, op je buik, je gezicht en zelfs tussen je haren.', 'Dit zijn waterpokken. Ze komen van een virus. De meeste kinderen krijgen ze één keer, vaak als ze nog klein zijn.'],
      ['De bultjes worden blaasjes', 'Op de bultjes komt een klein blaasje met water. En dat jeukt heel erg!', 'Het virus zit in je huid en je bewakers vechten er precies op die plek tegen. Van dat gevecht krijg je jeuk. In het water van de blaasjes zit veel virus, dus andere kinderen kunnen het ook krijgen.'],
      ['Daarna drogen ze op', 'De blaasjes worden korstjes. Vallen de korstjes eraf? Dan ben je klaar.', 'Er kunnen nieuwe bultjes komen terwijl oude al opdrogen. Na ongeveer een week heeft elk blaasje een korstje. Je bewakers onthouden dit virus, dus je krijgt bijna nooit nog een keer waterpokken.'],
      ['Koelen, niet krabben', 'Tik op de jeukende bultjes om er koele crème op te doen!', 'Door krabben gaan de blaasjes open. Dan kunnen er bacteriën in en kun je een littekentje krijgen. Korte nagels, een koel washandje en ruime kleren helpen tegen de jeuk.']
    ],
    why: [
      ['Waarom heten het waterpokken?', 'Pokken is een oud woord voor blaasjes op je huid. En in deze blaasjes zit een beetje water.'],
      ['Waarom mag ik niet krabben?', 'Een opengekrabd blaasje kan ontsteken en een litteken geven. Klop er zachtjes op of vraag om iets koels.'],
      ['Kan ik iemand anders aansteken?', 'Ja, heel makkelijk: door hoesten en door het water uit de blaasjes. Het stopt als alle blaasjes een korstje hebben.'],
      ['Blijven de bultjes altijd?', 'Nee. De korstjes vallen eraf en je huid geneest. Je kunt nog een tijdje lichte of donkere plekjes zien.']
    ],
    quiz: [
      ['Waar komen waterpokken van?', ['Van een virus', 'Van een glas water', 'Van te veel snoep'], 'Het is een virus dat makkelijk van kind naar kind springt.'],
      ['Wat helpt tegen de jeuk?', ['Iets koels', 'Hard krabben', 'Een wollen trui'], 'Koele crème maakt je huid rustig.'],
      ['Wanneer ben je bijna beter?', ['Als elk blaasje een korstje heeft', 'Als het eerste bultje komt', 'Als je blauw wordt'], 'Droge korstjes betekenen dat het virus uit je huid weg is.']
    ],
    adult: { tip: 'Hou nagels kort en gebruik een verkoelende gel of crème. Geef paracetamol als je kind er last van heeft, liever geen ibuprofen. Volgens het RIVM mag een kind dat zich goed voelt gewoon naar school; vertel het daar wel. Zwemmen kan beter even niet.', help: 'Bel de huisarts als de huid rond een blaasje rood, warm en pijnlijk wordt, of als je kind steeds zieker wordt, benauwd of suf is of te weinig drinkt. Bel ook als iemand die zwanger is, een pasgeboren baby of iemand met een slechte afweer contact heeft gehad.', src: ['RIVM: waterpokken', 'https://www.rivm.nl/waterpokken'] }
  },
  {
    id: 'earache', group: 'ill', spot: null, short: 'Oorpijn',
    q: 'Waarom doet mijn oor pijn?',
    steps: [
      ['Au, mijn oor!', 'Je oor doet vanbinnen pijn. Vaak is het erger als je ligt. Misschien hoor je ook minder goed.', 'Achter je trommelvlies zit een kamertje met lucht. Daar zit het probleem meestal, en van buiten kun je het niet zien.'],
      ['Het afvoertje zit dicht', 'Van je oor naar je neus loopt een dun buisje. Als je verkouden bent, raakt dat verstopt met snot.', 'Door het buisje komt er lucht in en kan vocht eruit. Bij kinderen is het kort, smal en bijna plat, dus het zit snel dicht. Daarom hebben kinderen vaker oorpijn dan grote mensen.'],
      ['Het duwt tegen je trommelvlies', 'Het snot vult het kamertje en duwt tegen je trommelvlies. Dat doet pijn!', 'Je trommelvlies is zo dun als papier en voelt alles. Soms komt er een gaatje in en loopt het vocht eruit. Dat klinkt eng, maar vaak zakt de pijn dan meteen. Het gaatje geneest meestal vanzelf.'],
      ['Rusten en wachten', 'Een groot mens kan je iets tegen de pijn geven. Na twee of drie dagen is het meestal over. Tik de beestjes weg!', 'Je bewakers lossen dit bijna altijd zelf op. Een medicijn tegen bacteriën is maar soms nodig. Dat beslist de dokter, die met een lampje in je oor kijkt.']
    ],
    why: [
      ['Waarom doet het in bed meer pijn?', 'Als je plat ligt, kan het vocht niet goed weglopen en duwt het harder. Voor grotere kinderen kan een extra kussen helpen.'],
      ['Wat ziet de dokter in mijn oor?', 'Met een lampje ziet de dokter je trommelvlies. Een gezond trommelvlies is glanzend en grijs. Een ziek trommelvlies is rood en staat bol.'],
      ['Kan ik er doof van worden?', 'Bijna nooit. Het kan klinken alsof er watten in je oor zitten, maar dat gaat over als het vocht weg is.'],
      ['Waar zijn buisjes voor?', 'Sommige kinderen hebben heel vaak oorpijn. De dokter kan dan een piepklein buisje in het trommelvlies zetten, zodat er lucht bij komt.']
    ],
    quiz: [
      ['Waar komt de pijn meestal van?', ['Vocht achter je trommelvlies', 'Een hard liedje', 'Je muts'], 'Het vocht vult het kamertje en duwt tegen je trommelvlies.'],
      ['Waar zit je oor aan vast met een buisje?', ['Je neus', 'Je knie', 'Je buik'], 'Er loopt een dun buisje van je oor naar achter in je neus.'],
      ['Wat stop je nooit in een ziek oor?', ['Een wattenstaafje', 'Geluid', 'Lucht'], 'Met dingen die je erin duwt, kun je je trommelvlies pijn doen.']
    ],
    adult: { tip: 'Pijnstilling met paracetamol is het belangrijkst; geef het op vaste tijden en volg de bijsluiter. Neusdruppels kunnen fijn zijn bij verkoudheid. Hou water en wattenstaafjes uit het oor.', help: 'Bel de huisarts bij oorpijn onder 2 jaar, oorpijn die erger wordt of na 3 dagen niet over is, een loopoor of roodheid achter het oor. Bel direct als je kind erg ziek of suf is of nauwelijks drinkt.', src: ['Thuisarts: Mijn kind heeft koorts', 'https://thuisarts.nl/sites/default/files/Mijn%20kind%20heeft%20koorts%20stoplichtboekje.pdf'] }
  },
  {
    id: 'hay-fever', group: 'ill', spot: null, short: 'Hooikoorts',
    q: 'Waarom moet ik niezen van bloemen en gras?',
    steps: [
      ['Buiten begint het te kriebelen', 'De zon schijnt, maar je neus loopt en je ogen jeuken. Je niest en niest.', 'Het lijkt op verkoudheid, maar je hebt geen koorts en het kan weken duren. Dit heet hooikoorts. Gek woord, want je krijgt er dus geen koorts van.'],
      ['Er zit plantenpoeder in de lucht', 'Bomen en gras laten heel fijn poeder los. Dat heet stuifmeel. Je ademt het in.', 'Planten hebben stuifmeel nodig om zaadjes te maken. De wind brengt het naar andere planten, en een beetje komt in je neus en ogen. De meeste mensen merken daar niets van.'],
      ['Je bewakers vergissen zich', 'Je bewakers denken dat het poeder een virus is. Ze slaan dus alarm voor niets!', 'Zo’n vergissing heet een allergie. Je lijf maakt een stofje dat histamine heet, en daarvan gaat je neus lopen en jeuken je ogen. Je bewakers bedoelen het goed, ze zijn alleen te ijverig.'],
      ['Spoel het weg', 'Was je gezicht en handen na het spelen. Tik het stuifmeel weg!', 'Met een zonnebril en een pet komt er minder stuifmeel in je ogen en je haar. Was je haar voor het slapen, dan komt het niet op je kussen. Er zijn ook medicijnen die het alarm zachter zetten.']
    ],
    why: [
      ['Kan ik iemand aansteken?', 'Nee. Het is geen virus, dus niemand kan het van jou krijgen.'],
      ['Waarom heb ik het en mijn vriend niet?', 'Allergieën zitten vaak in de familie. Als je vader of moeder er een heeft, heb jij ook meer kans.'],
      ['Wanneer houdt het op?', 'Als die plant klaar is met bloeien. Bij de een is dat de lente, bij de ander de zomer.'],
      ['Kun je ook allergisch zijn voor andere dingen?', 'Ja, bijvoorbeeld voor katten, huisstofmijt, pinda’s of een bijensteek. Het is altijd dezelfde vergissing van je bewakers.']
    ],
    quiz: [
      ['Wat is stuifmeel?', ['Fijn poeder van planten', 'Een soort virus', 'Zand'], 'Planten maken er zaadjes mee.'],
      ['Wat doen je bewakers verkeerd?', ['Ze slaan alarm voor niets', 'Ze vallen in slaap', 'Ze eten gras'], 'Ze denken dat onschuldig poeder een virus is.'],
      ['Wat helpt na het buitenspelen?', ['Je gezicht wassen', 'Door het gras rollen', 'In je ogen wrijven'], 'Dan spoel je het stuifmeel weg.']
    ],
    adult: { tip: 'Hou de ramen dicht op droge dagen met wind en droog de was binnen. Wat vaseline rond de neusgaten vangt stuifmeel. Vraag de apotheek welk middel past bij de leeftijd van je kind.', help: 'Bel de huisarts als je kind er slecht door slaapt, leert of speelt, als middelen van de apotheek niet helpen of als het piept bij het ademen. Bel 112 bij dikke lippen, tong of keel, of als je kind plotseling benauwd wordt.', src: ['NHS: hooikoorts (Engels)', 'https://www.nhs.uk/conditions/hay-fever/'] }
  },
  {
    id: 'insect-bite', group: 'ouch', spot: null, short: 'Insectenbeten',
    q: 'Waarom jeukt een muggenbult?',
    steps: [
      ['Zoem… au!', 'Er zat een mug op je arm. Je voelde er bijna niets van, maar nu heb je een bult die jeukt.', 'Alleen vrouwtjesmuggen steken. Ze hebben een klein beetje bloed nodig om eitjes te maken. Ze vinden je door je warmte, je geur en de lucht die je uitademt.'],
      ['Ze drinkt met een rietje', 'De mug steekt een heel dun rietje in je huid. Ze laat een beetje spuug achter.', 'Door haar spuug blijft je bloed dun, zodat ze makkelijk kan drinken. Ze neemt veel minder dan één druppel, dus je mist het niet.'],
      ['Je bewakers zien het spuug', 'Je lijf houdt niet van dat spuug. Het stuurt bewakers, en dan krijg je een bult die jeukt.', 'Je lijf maakt histamine, hetzelfde stofje als bij hooikoorts. Er komt meer vocht naar dat plekje, dus wordt het dik en roze. De jeuk is je eigen alarm en niet de steek zelf.'],
      ['Kou helpt, krabben niet', 'Leg er iets kouds op. Tik op de muggen om ze weg te jagen!', 'Van krabben gaat het juist meer jeuken, en een opengekrabde bult kan ontsteken. Met lange mouwen in de avond en een klamboe boven je bed blijven muggen weg.']
    ],
    why: [
      ['Bijten bijen ook?', 'Bijen en wespen steken, met een angel achter aan hun lijf. Dat doen ze als ze schrikken. Blijf dus rustig en zwaai niet met je armen.'],
      ['Waarom kiezen ze altijd mij?', 'Muggen vinden de ene geur lekkerder dan de andere. Het komt niet doordat je zoet bloed hebt.'],
      ['Wat is een teek?', 'Een klein beestje dat in hoog gras leeft en zich vastbijt in je huid. Laat een groot mens je nakijken als je in het bos hebt gespeeld. Een teek moet er snel en voorzichtig uit.'],
      ['Zijn insecten slecht?', 'Nee! Dankzij bijen groeien er appels en aardbeien, en vogels eten muggen. We hebben ze nodig, ook al kriebelt het.']
    ],
    quiz: [
      ['Waardoor jeukt de bult?', ['Door het spuug van de mug', 'Door haar vleugels', 'Door het zoemen'], 'Je bewakers reageren op het spuug, en dat jeukt.'],
      ['Wat helpt?', ['Iets kouds', 'Krabben', 'Schreeuwen'], 'Kou maakt je huid rustig.'],
      ['Wat doe je als er een wesp komt?', ['Rustig blijven', 'Ernaar slaan', 'Eromheen dansen'], 'Wespen steken als ze schrikken.']
    ],
    adult: { tip: 'Was de beet en koel hem maximaal 20 minuten. Schraap een angel er zijwaarts uit, niet knijpen. Controleer op teken na bos en hoog gras. Pak een teek dicht bij de huid, trek hem er rustig recht uit, en ontsmet pas daarna. Maak een foto en schrijf de datum op.', help: 'Bel de huisarts bij een steek in de mond of bij het oog, een beet die roder, warmer of pijnlijker wordt, of een groeiende vlek of ring of koorts na een tekenbeet (let 3 maanden op). Bel 112 bij een dik gezicht of dikke keel, benauwdheid, of als je kind slap of suf wordt of flauwvalt.', src: ['RIVM: teek verwijderen', 'https://www.rivm.nl/tekenbeten-en-lyme/tekenbeet/verwijderen-van-teek'] }
  },
  {
    id: 'burn', group: 'ouch', spot: null, short: 'Verbranden',
    q: 'Waarom mag ik niet aan hete dingen komen?',
    steps: [
      ['Heet! Pas op!', 'Thee, een pan, een oven of een strijkijzer kan heel heet zijn. Als je eraan komt, doet dat echt pijn.', 'Je kunt niet altijd zien dat iets heet is. Een pan die net op het vuur stond, ziet er hetzelfde uit als een koude. Vraag het dus altijd eerst.'],
      ['Je hand is sneller dan jij', 'Je trekt je hand al terug voordat je erover nadenkt. Dat doet je lijf vanzelf!', 'De pijnvoelertjes in je huid sturen een bericht naar je rug, en daar komt meteen het antwoord vandaan: trek terug! Pas daarna horen je hersenen ervan. Dat heet een reflex.'],
      ['Hitte maakt je huid stuk', 'Je huid wordt rood en pijnlijk. Soms komt er een blaar.', 'Hitte beschadigt de cellen van je huid. Een blaar is een kussentje water dat je lijf maakt om de nieuwe huid eronder te beschermen. Prik hem dus nooit door.'],
      ['Koel het onder de kraan', 'Roep een groot mens en hou het onder de kraan. Lauw, zacht water, en heel lang.', 'De hitte blijft in je huid zitten, ook als het hete ding weg is. Stromend water haalt die hitte eruit. Hou het lang vol: minstens een paar liedjes. Geen ijs, geen boter en geen tandpasta.']
    ],
    why: [
      ['Waarom geen ijs?', 'IJs is te koud en kan je huid nog een keer pijn doen. Zacht stromend water werkt het best.'],
      ['Waarom vervelt mijn huid daarna?', 'Het bovenste laagje was stuk. Je lijf heeft er nieuwe huid onder gemaakt en laat het oude stukje los.'],
      ['Is hete thee echt gevaarlijk?', 'Ja. Thee blijft na het inschenken nog lang heet genoeg om je te verbranden. Speel dus nooit vlak bij een kop thee.'],
      ['Wat doe ik als er brand is?', 'Ga naar buiten en roep een groot mens. Verstop je nooit. Je belt 112.']
    ],
    quiz: [
      ['Wat doe je eerst als je je verbrandt?', ['Onder de kraan houden', 'Boter erop doen', 'Even blazen en doorspelen'], 'Stromend water haalt de hitte uit je huid.'],
      ['Wat doe je met een blaar?', ['Met rust laten', 'Doorprikken', 'Erop tekenen'], 'Hij beschermt de nieuwe huid eronder.'],
      ['Kun je zien dat een pan heet is?', ['Niet altijd', 'Altijd', 'Alleen ’s nachts'], 'Een hete pan kan er net zo uitzien als een koude. Vraag het eerst.']
    ],
    adult: { tip: 'Koel 10 tot 20 minuten met lauw, zacht stromend water. Koel alleen de wond en hou de rest van je kind warm. Doe kleding, luier en sieraden bij de wond uit, behalve wat vastplakt. Dek een open wond of blaar af met plasticfolie of een schone doek. Geen zalf, boter of ijs.', help: 'Bel de huisarts of huisartsenpost bij blaren, een open wond, een plek groter dan de handpalm van je kind, een brandwond in het gezicht, aan handen, voeten, gewrichten of geslachtsdelen, of door stroom of een bijtend middel. Twijfel je? Bel ook. Bel 112 bij een grote of diepe brandwond of benauwdheid door rook.', src: ['Etos: brandwonden', 'https://www.etos.nl/advies/ehbo/brandwonden/'] }
  },
  {
    id: 'broken-bone', group: 'ouch', spot: null, short: 'Een gebroken arm',
    q: 'Waarom moet er gips om een gebroken arm?',
    steps: [
      ['Krak!', 'Je viel hard op je arm. Het doet veel pijn, hij wordt dik en je wilt hem niet bewegen.', 'Botten zijn sterk, maar bij een lelijke val kunnen ze breken. Kinderbotten zijn buigzaam. Soms knakt er maar één kant, zoals bij een vers takje.'],
      ['Een foto van je binnenkant', 'In het ziekenhuis maken ze een speciale foto. Daarop zie je je botten. Je voelt er niets van.', 'Dat heet een röntgenfoto. De stralen gaan makkelijk door je huid en spieren, maar niet zo makkelijk door bot. Daarom zijn botten wit. De dokter ziet precies waar de breuk zit.'],
      ['Het gips houdt alles stil', 'Er komt hard gips om je arm. Nu kan het bot stil liggen en weer aan elkaar groeien.', 'Als de stukjes blijven bewegen, kunnen ze niet vastgroeien. Het gips maakt je arm niet beter. Dat doet je lijf. Het gips houdt hem alleen op de goede plek.'],
      ['Je bot lijmt zichzelf', 'Je lijf maakt nieuw bot tussen de stukjes. Na een paar weken mag het gips eraf.', 'Eerst komt er een prop, dan een zacht bruggetje, en dat wordt langzaam hard bot. Helemaal sterk worden duurt maanden. Onder het gips wordt je arm wat dunner, want je spieren hadden niets te doen.']
    ],
    why: [
      ['Doet het pijn als het gips eraf gaat?', 'Nee. Het zaagje maakt veel lawaai, maar het trilt alleen. Het zaagt het harde gips door en niet je huid.'],
      ['Waarom jeukt het eronder?', 'Je huid is droog en krijgt geen lucht. Steek er niets in, want dan kun je een wondje krijgen.'],
      ['Kan het bot nog een keer breken?', 'Dat kan, maar als het goed genezen is, is het weer sterk. De dokter vertelt wanneer je weer mag klimmen.'],
      ['Hoeveel botten heb ik?', 'Grote mensen hebben er ongeveer 206. Baby’s hebben er meer, want sommige botten groeien later aan elkaar vast.']
    ],
    quiz: [
      ['Wie maakt het bot weer heel?', ['Je eigen lijf', 'Het gips', 'De foto'], 'Het gips houdt het bot alleen stil.'],
      ['Wat zie je op een röntgenfoto?', ['Je botten', 'Je gedachten', 'Je kleren'], 'Botten zijn wit op de foto.'],
      ['Wat mag er in het gips?', ['Niets', 'Een potlood', 'Zand'], 'Met prikken kun je een wondje maken dat niemand ziet.']
    ],
    adult: { tip: 'Ondersteun de arm met een kussen of mitella. Laat je kind niet eten of drinken tot een arts heeft gekeken, voor het geval er een narcose nodig is. Laat vriendjes op het gips tekenen.', help: 'Bel direct de huisarts of huisartsenpost bij een scheve arm of been, hevige pijn, zwelling, een doof gevoel, of als je kind de arm of het been niet gebruikt. Bel 112 en verplaats je kind niet als er bot door de huid steekt of bij mogelijk letsel aan hoofd, nek of rug. Bel met gips het ziekenhuis als vingers of tenen blauw, koud of gevoelloos worden of de pijn erger wordt.', src: ['KidsHealth: gebroken botten (Engels)', 'https://www.kidshealth.org/RadyChildrens/en/parents/b-bone.html'] }
  },
  {
    id: 'crying', group: 'body', spot: null, short: 'Huilen',
    q: 'Waarom komen er tranen als ik verdrietig ben?',
    steps: [
      ['Een groot gevoel', 'Je bent verdrietig, boos, bang of juist heel blij. En dan komen er tranen.', 'Gevoelens zitten in je hersenen. Als een gevoel heel groot wordt, sturen je hersenen een bericht naar je ogen. Iedereen huilt, grote mensen ook.'],
      ['Boven je oog zit een tranenmaker', 'Boven elk oog zit een piepklein douchekopje. Dat maakt altijd een beetje water.', 'Elke keer als je knippert, veeg je een dun laagje tranen over je oog, net als een ruitenwisser. Zo blijft je oog nat en schoon. Tranen van een ui of van stof spoelen je oog schoon.'],
      ['Het putje is vol', 'In het hoekje van je oog zit een klein putje. Zijn er te veel tranen, dan rollen ze over je wangen.', 'Dat putje komt uit in je neus. Daarom krijg je een snotneus als je huilt. Tranen smaken een beetje zout, net als zweet.'],
      ['Huilen geeft ruimte', 'Huilen mag. Vertel het aan iemand of ga knuffelen. Dan wordt het gevoel kleiner.', 'Met je tranen laat je zien dat je hulp of troost nodig hebt. Na het huilen ga je rustiger ademen. Veel mensen voelen zich dan lichter, en soms heel slaperig.']
    ],
    why: [
      ['Mogen jongens huilen?', 'Natuurlijk. Jongens, meisjes, papa’s en oma’s: iedereen heeft gevoelens en iedereen heeft tranen.'],
      ['Waarom huil ik als ik blij ben?', 'Een blij gevoel kan ook zo groot zijn dat het overloopt. Je hersenen doen dan hetzelfde.'],
      ['Waarom huilen baby’s zo veel?', 'Ze kunnen nog niet praten. Met huilen zeggen ze: ik heb honger, ik ben moe of ik ben alleen.'],
      ['Kunnen mijn tranen op raken?', 'Nee. Je ogen maken steeds nieuwe. Drink wel een beetje water als je lang hebt gehuild.']
    ],
    quiz: [
      ['Waar gaan tranen heen als je niet huilt?', ['Door een putje naar je neus', 'Naar je oren', 'Naar je buik'], 'Daarom krijg je een snotneus als je huilt.'],
      ['Wie mag er huilen?', ['Iedereen', 'Alleen baby’s', 'Niemand'], 'Iedereen heeft gevoelens.'],
      ['Wat helpt als je verdrietig bent?', ['Het aan iemand vertellen', 'Het verstoppen', 'Boos zijn op jezelf'], 'Een gevoel wordt kleiner als je het deelt.']
    ],
    adult: { tip: 'Benoem eerst het gevoel (“je bent verdrietig omdat het stuk is”) en blijf dichtbij. Troost komt voor een oplossing. Van “niet huilen” leert een kind het te verstoppen.', help: 'Praat met de huisarts, jeugdarts of school als je kind langer dan twee weken bijna elke dag verdrietig, bang of boos is, slecht slaapt of eet, of nergens meer plezier in heeft.', src: ['Cleveland Clinic: tranen (Engels)', 'https://health.clevelandclinic.org/tears-why-we-weep-and-more-infographic'] }
  },
  {
    id: 'heartbeat', group: 'body', spot: 'heart', short: 'Mijn hartslag',
    q: 'Waarom doet mijn hart boem-boem?',
    steps: [
      ['Boem-boem, boem-boem', 'Leg je hand op je borst. Voel je dat? Dat is je hart!', 'Je hart is een spier, ongeveer zo groot als je eigen vuist. Het zit midden in je borst, een beetje naar links. Het werkt de hele dag en de hele nacht, ook als je slaapt.'],
      ['Je hart is een pomp', 'Je hart knijpt en duwt bloed door je hele lijf. Daarna loopt het weer vol.', 'Het bloed haalt zuurstof op in je longen, gaat terug naar je hart en stroomt dan helemaal naar je tenen. Het brengt voedsel en zuurstof, en neemt afval mee terug.'],
      ['Je hoort deurtjes', 'Boem-boem is het geluid van deurtjes die dichtgaan in je hart.', 'Ze heten hartkleppen. Ze zorgen dat het bloed maar één kant op kan. Eerst gaan er twee deurtjes dicht, dan de andere twee. Daarom hoor je twee klopjes.'],
      ['Sneller als je rent', 'Als je rent, klopt je hart sneller. Als je uitrust, wordt het weer langzamer.', 'Je spieren hebben meer zuurstof nodig als ze hard werken. Je hart gaat ook sneller als je bang of opgewonden bent. Van spelen en rennen wordt je hart sterker, net als elke spier.']
    ],
    why: [
      ['Wordt mijn hart nooit moe?', 'Nee. Je hart is een speciale spier. Tussen twee kloppen rust het heel even uit.'],
      ['Ziet mijn hart eruit als een getekend hartje?', 'Niet echt. Het lijkt meer op een vuist of een peer op zijn kop.'],
      ['Waarom voel ik het in mijn hals?', 'Daar loopt een grote bloedbuis. Bij elke klop gaat er een golfje bloed door. Je voelt het ook in je pols.'],
      ['Waarom bonkt het als ik bang ben?', 'Je lijf maakt zich klaar om weg te rennen. Dat is handig bij een tijger, en minder handig als het alleen maar donker is.']
    ],
    quiz: [
      ['Hoe groot is je hart?', ['Zo groot als je vuist', 'Zo groot als een erwt', 'Zo groot als een voetbal'], 'Maak maar een vuist: zo groot ongeveer.'],
      ['Wanneer klopt je hart sneller?', ['Als je rent', 'Als je slaapt', 'Als je leest'], 'Je spieren hebben dan meer zuurstof nodig.'],
      ['Wat maakt het geluid boem-boem?', ['Deurtjes die dichtgaan', 'Een trommel', 'Je ribben'], 'Ze zorgen dat het bloed de goede kant op gaat.']
    ],
    adult: { tip: 'Luister bij elkaar aan de borst met een kartonnen kokertje. Tel 15 seconden de kloppen, spring 20 keer en tel opnieuw.', help: 'Bel de huisarts als je kind flauwvalt bij het sporten, pijn op de borst heeft bij inspanning, veel sneller moe is dan andere kinderen, of vaak hartkloppingen heeft in rust. Bel 112 als een kind in elkaar zakt of blauw wordt.', src: ['KidsHealth: je hart (Engels)', 'https://kidshealth.org/RadyChildrens/en/kids/heart.html'] }
  },
  {
    id: 'tummy-rumble', group: 'body', spot: null, short: 'Een rommelende buik',
    q: 'Waarom rommelt mijn buik?',
    steps: [
      ['Grrrr, zegt je buik', 'Opeens maakt je buik een grommend geluid. Zit er een beer in?', 'Nee, geen beer. Je maag en darmen zijn lange, buigzame buizen met spieren eromheen. Ze bewegen de hele dag, ook als je niet eet.'],
      ['Je buik is aan het kneden', 'Je maag knijpt om alles verder te duwen. Er zit ook lucht en water in, en dat borrelt.', 'Het is net als knijpen in een halfvolle fles. Lucht en water schuiven langs elkaar en maken geluid. Dat geluid heeft zelfs een grappige naam: borborygmus.'],
      ['Een lege buik klinkt harder', 'Als er eten in zit, hoor je bijna niets. Een lege buik galmt als een lege kamer.', 'Eten dempt het geluid, zoals een vloerkleed. Als je maag leeg is, maakt hij ook een boodschapper: ghreline. Die zegt tegen je hersenen: tijd om te eten!'],
      ['Tijd voor een hapje', 'Rommelt het en heb je honger? Eet dan iets lekkers en drink wat water.', 'Ook na het eten kan het rommelen, want dan zijn je darmen hard aan het werk. Eet rustig en kauw goed, dan slik je minder lucht in.']
    ],
    why: [
      ['Is het stout als mijn buik gromt?', 'Nee, dat doet iedereens buik, ook die van de juf of meester. Je mag er gewoon om lachen.'],
      ['Wat is honger?', 'Een bericht van je buik aan je hersenen dat je lijf nieuwe brandstof nodig heeft.'],
      ['Waarom komt eten er niet uit als ik op mijn kop sta?', 'Boven aan je maag zit een kringspier die dichtgaat, als een tasje met een koordje. En je slokdarm duwt het eten de goede kant op.'],
      ['Waarom moet ik boeren?', 'Je slikt lucht in bij het eten, en in prik zitten belletjes. Die lucht wil omhoog en eruit.']
    ],
    quiz: [
      ['Wat maakt het geluid?', ['Lucht en water die bewegen', 'Een beer', 'Je botten'], 'Je buik knijpt ze verder en dat borrelt.'],
      ['Wanneer klinkt je buik het hardst?', ['Als hij leeg is', 'Als hij vol is', 'Als je zingt'], 'Eten dempt het geluid.'],
      ['Wat vertelt je buik vaak?', ['Ik heb honger', 'Ik heb het koud', 'Ik wil dansen'], 'Een lege maag stuurt een bericht naar je hersenen.']
    ],
    adult: { tip: 'Laat je kind een oor op jouw buik leggen, voor en na het eten. Vaste eetmomenten en rustig kauwen helpen. Vraag “honger, dorst of verveling?”, dan leert je kind de signalen kennen.', help: 'Rommelen is normaal. Bel de huisarts bij buikpijn die steeds terugkomt, diarree die lang duurt, bloed in de poep of afvallen. Bel direct bij hevige buikpijn, of pijn rechtsonder die erger wordt.', src: ['Ask Dr. Universe: rommelende buik (Engels)', 'https://askdruniverse.wsu.edu/2025/10/16/tummy-rumble-im-hungry/'] }
  },
  {
    id: 'wobbly-tooth', group: 'body', spot: null, short: 'Een losse tand',
    q: 'Waarom wiebelt mijn tand?',
    steps: [
      ['Wiebel, wiebel', 'Er zit een tand los! Je kunt hem met je tong duwen.', 'De meeste kinderen raken hun eerste tand kwijt als ze ongeveer zes zijn. Soms is het eerder of later, en dat is prima. Meestal gaan de voorste ondertanden het eerst.'],
      ['Eronder wacht een grote tand', 'Onder je melktand zit een nieuwe, grote tand. Die duwt zich omhoog.', 'De grote tanden groeien al jaren in je kaak. Als de nieuwe tand omhoogkomt, lost je lijf langzaam de wortel van de melktand op. Zonder wortel kan die zich nergens meer aan vasthouden.'],
      ['Plop, daar gaat hij', 'De tand valt eruit. Er kan een beetje bloed komen. Bijt op een schone doek en het stopt.', 'Je mag zachtjes wiebelen, maar trek er niet hard aan. Als de wortel nog niet helemaal weg is, doet dat pijn. Het gaatje gaat snel dicht.'],
      ['De nieuwe is om te houden', 'In het gat groeit een grote tand. Wees er zuinig op, want je krijgt er geen nieuwe meer!', 'Je hebt 20 melktanden en later wel 32 grote. Nieuwe tanden zijn groter, wat geler en hebben een kartelrandje. Dat hoort zo. Tik de bacteriën weg om je nieuwe tanden te beschermen!']
    ],
    why: [
      ['Waarom groeien mijn tanden niet gewoon mee?', 'Een tand is hard en klaar als hij er eenmaal is. Als je mond groeit, heb je dus een groter setje nodig.'],
      ['Doet het pijn als hij eruit valt?', 'Bijna niet. Hij zit dan alleen nog aan een draadje tandvlees vast.'],
      ['Wat als ik hem doorslik?', 'Dat is niet erg. Hij komt er met je poep weer uit.'],
      ['Wat als ik een grote tand eruit stoot?', 'Roep meteen een groot mens en ga direct naar de tandarts. Een grote tand kan soms worden teruggezet, als je snel bent.']
    ],
    quiz: [
      ['Waarom gaat een melktand los?', ['Een grote tand duwt van onderen', 'Je hebt te veel gepoetst', 'Je hebt gelachen'], 'De wortel lost op en de nieuwe tand komt omhoog.'],
      ['Hoeveel melktanden heb je?', ['20', '5', '100'], 'Tien boven en tien onder.'],
      ['Hoe vaak krijg je nieuwe grote tanden?', ['Maar één keer', 'Elk jaar', 'Elke verjaardag'], 'Zorg er dus goed voor.']
    ],
    adult: { tip: 'Laat je kind zelf wiebelen en geef iets kouds en zachts te eten. Blijf rond de losse tand poetsen. Achter de laatste melkkiezen komen nieuwe grote kiezen zonder dat er iets uitvalt, dus poets ook daar.', help: 'Ga naar de tandarts als er een grote tand achter een vaste melktand doorkomt, als er rond 8 jaar nog niets los zit, of bij pijn of zwelling. Een uitgeslagen blijvende tand is spoed: pak hem bij de kroon, bewaar hem in melk of zet hem terug, en ga direct naar de tandarts. Zet een melktand nooit terug.', src: ['The Conversation: melktanden (Engels)', 'https://theconversation.com/curious-kids-why-do-we-lose-our-baby-teeth-111911'] }
  },
  {
    id: 'wet-bed', group: 'body', spot: null, short: 'Een nat bed',
    q: 'Waarom plas ik soms in bed?',
    steps: [
      ['O, het bed is nat', 'Je wordt wakker en alles is nat. Dat gebeurt bij heel veel kinderen. Je kunt er niets aan doen.', 'In bijna elke klas zitten kinderen die soms in bed plassen. Ze praten er vaak niet over. Het is niet stout en ook niet kinderachtig.'],
      ['Je blaas is een ballon', 'Je plas wordt bewaard in een soort ballon. Dat is je blaas. ’s Nachts loopt hij langzaam vol.', 'Je nieren maken je bloed schoon en maken er plas van. Als je blaas vol is, stuurt hij een bericht naar je hersenen: ik moet!'],
      ['Je hersenen slapen diep', 'Het bericht komt aan, maar je hersenen horen het niet. En dan laat je blaas los.', 'Je blaas en je hersenen moeten nog leren samenwerken in de nacht. Sommige lijven maken ’s nachts ook veel plas. Het zit vaak in de familie, dus vraag je ouders maar of zij het ook hadden.'],
      ['Het gaat over', 'Drink overdag genoeg en ga plassen voor het slapen. Droge lakens, een knuffel en weer slapen.', 'Bij bijna iedereen gaat het over als het lijf groeit. Ben je groter en vind je het vervelend? Dan zijn er trucjes, zoals een plaswekker die je wakker maakt bij de eerste druppel.']
    ],
    why: [
      ['Ben ik nog een baby?', 'Nee. Je lijf oefent iets moeilijks. Je kunt het niet leren door heel hard je best te doen, want je slaapt.'],
      ['Mag ik wel gaan logeren?', 'Tuurlijk! Vertel het stiekem aan het grote mens daar en neem een extra pyjama mee. Zij hebben het vaak al eerder meegemaakt.'],
      ['Moet ik ’s avonds niet meer drinken?', 'Jawel, drink gewoon als je dorst hebt. Overdag goed drinken helpt je blaas om groter te worden. Neem liever geen cola of thee.'],
      ['Waarom is het eerst warm en dan koud?', 'Je plas is net zo warm als jij. In de lakens koelt hij af.']
    ],
    quiz: [
      ['Wiens schuld is een nat bed?', ['Van niemand', 'Van jou', 'Van het matras'], 'Je slaapt, dus je kunt er niets aan doen.'],
      ['Wat is je blaas?', ['Een soort ballon voor plas', 'Een bot', 'Een spier in je arm'], 'Daar blijft je plas tot je gaat.'],
      ['Wat doe je voor het slapen?', ['Nog even plassen', 'Cola drinken', 'Op bed springen'], 'Dan begint je blaas de nacht leeg.']
    ],
    adult: { tip: 'Straf of plaag nooit. Prijs wat je kind zelf in de hand heeft: plassen voor het slapen of helpen met de lakens. Gebruik een matrashoes en een nachtlampje, en laat je kind overdag genoeg drinken.', help: 'Vraag de huisarts of jeugdarts om hulp als je kind 6 jaar of ouder is en er last van heeft, bijvoorbeeld voor een plaswekker. Bel de huisarts als een kind dat lang droog was opnieuw begint, veel dorst heeft en veel plast, pijn heeft bij het plassen, of ook verstopt is.', src: ['GGD Fryslân: bedplassen', 'https://www.ggdfryslan.nl/media/1716/3080-281_jgz_themaa4_bedplassen.pdf'] }
  },
  {
    id: 'glasses', group: 'strong', spot: null, short: 'Een bril dragen',
    q: 'Waarom dragen sommige kinderen een bril?',
    steps: [
      ['Alles is een beetje wazig', 'Het bord op school is wazig. Je knijpt je ogen samen en gaat heel dichtbij zitten.', 'Misschien merk je het zelf niet, want je denkt dat iedereen zo ziet. Daarom worden je ogen getest, ook als er niets mis lijkt.'],
      ['Je oog is een kleine camera', 'Door het zwarte stipje gaat licht naar binnen. Achter in je oog wordt dat een plaatje.', 'Het zwarte stipje heet je pupil, en het is een gaatje waar het licht door gaat. Daarachter zit een lens die het plaatje scherp maakt. Het plaatje staat ondersteboven, en je hersenen draaien het weer om!'],
      ['Het plaatje valt op de verkeerde plek', 'Bij sommige ogen valt het plaatje net voor of achter de achterkant. Dan is het wazig.', 'Vaak is de oogbol een beetje te lang gegroeid. Dan zie je dichtbij goed, maar ver weg niet. Dat heet bijziend. Verziend is precies andersom.'],
      ['Een bril zet het recht', 'Het glas buigt het licht een beetje. En alles is scherp! Kies een bril die jij mooi vindt.', 'Van een bril worden je ogen niet lui. Hij helpt je ogen juist om goed te leren zien. In de verte kijken en veel buiten spelen is ook goed voor je ogen.']
    ],
    why: [
      ['Worden mijn ogen slechter van een bril?', 'Nee. Je ogen groeien met je mee, dus soms heb je een nieuwe bril nodig. Dat komt niet door de bril.'],
      ['Waarom heeft een kind een pleister op zijn oog?', 'Eén oog is een beetje lui. Als je het sterke oog afplakt, moet het andere oefenen en wordt het beter.'],
      ['Waarom heb ik bruine ogen?', 'De kleur komt van hetzelfde stofje als in je huid: melanine. Van veel melanine worden ogen bruin, van weinig blauw of groen.'],
      ['Waarom knipper ik?', 'Zo veeg je je oog schoon en nat. Je doet het heel vaak per minuut zonder dat je het merkt.']
    ],
    quiz: [
      ['Wat is het zwarte stipje in je oog?', ['Een gaatje voor het licht', 'Een sproet', 'Een knoopje'], 'Door je pupil gaat het licht naar binnen.'],
      ['Wat doet een bril?', ['Hij maakt het plaatje scherp', 'Je gaat er harder van rennen', 'Je krijgt een andere oogkleur'], 'Het glas buigt het licht naar de goede plek.'],
      ['Wat is goed voor je ogen?', ['Veel buiten spelen', 'Een scherm heel dichtbij', 'In de zon kijken'], 'Je ogen houden van ver kijken en veel daglicht.']
    ],
    adult: { tip: 'Laat je kind zelf het montuur kiezen. Denk aan de 20-20-2-regel: na 20 minuten dichtbij kijken 20 seconden in de verte, en 2 uur per dag naar buiten.', help: 'Laat de ogen meten als je kind heel dicht op het scherm zit, de ogen samenknijpt, vaak hoofdpijn heeft of in de ogen wrijft, de regel kwijtraakt bij het lezen, of als een oog wegdraait. Bel direct bij plotseling slechter zien of een pijnlijk rood oog. Laat een witte gloed in de pupil op foto’s snel nakijken.', src: ['NHS: oogtest bij kinderen (Engels)', 'https://www.nhs.uk/tests-and-treatments/eye-tests-in-children'] }
  }
  ],
  labels: {
    nail: 'nagel', dirt: 'vuil', soap: 'zeep', oil: 'vet op je huid', hole: 'gaatje', enamel: 'glazuur', drum: 'trommelvlies', wax: 'oorsmeer',
    guard: 'bewaker', virus: 'virus', snot: 'snot', brain: 'hersenen', stomach: 'maag', louse: 'luis', nit: 'eitje (neet)', blood: 'bloed',
    helpers: 'helpertjes', scab: 'korstje', newskin: 'nieuwe huid', leak: 'lek', lungs: 'longen', muscle: 'ademspier', door: 'deurtje',
    tinymuscle: 'klein spiertje', hair: 'haar', fibre: 'vezels', cream: 'zonnebrand', practice: 'oefenvirus', pore: 'porie', gut: 'dunne darm',
    day1: 'vandaag', day3: 'dag 2', day7: 'een week', day12: '2 weken', eyes: 'ogen', skinl: 'bewakers', bloodl: 'bloed', pollen: 'stuifmeel', tube: 'dun buisje', room: 'kamertje', straw: 'rietje', blister: 'blaar', bone: 'bot', newbone: 'nieuw bot', tear: 'tranenmaker', drain: 'putje',
    heart: 'hart', valve: 'deurtje', full: 'vol', empty: 'leeg', big: 'grote tand', baby: 'melktand', bladder: 'blaas', kidney: 'nier', lens: 'lens', picture: 'plaatje', back: 'rug', grr: 'Grrr!', hic: 'Hik!'
  },
  ui: {
    parts: { hair: 'haar', eyes: 'ogen', ear: 'oor', mouth: 'mond', shoulder: 'schouder', upperarm: 'bovenarm', hand: 'hand', shin: 'scheen', forehead: 'hoofd', nails: 'nagels', nose: 'neus', arm: 'arm', armpit: 'oksel', heart: 'hart', tummy: 'buik', knee: 'knie' },
    name: 'Maar waarom?', lead: 'Tik op een plek van het lijf en ontdek hoe het zit.', me: 'Wie ben jij?', boy: 'Jongen', girl: 'Meisje', skin: 'Huid', hair: 'Haar', shirt: 'Shirt',
    level: 'Hoeveel uitleg?', young: '4 tot 6 jaar', old: '7 tot 10 jaar', search: 'Wat wil je weten?', hint: 'Bijvoorbeeld: snot, korstje, scheetjes', none: 'Dat weet ik nog niet. Vraag het samen aan een groot mens of aan de dokter.', all: 'Alle vragen',
    back: 'Alle vragen', next: 'Verder', prev: 'Terug', read: 'Lees voor', stop: 'Stop', step: 'Plaatje', of: 'van', whys: 'Ja maar, waarom?', quiz: 'Weet jij het nog?', good: 'Goed zo!', almost: 'Bijna! Probeer nog eens.', done: 'Knap! Je hebt een ster verdiend.', doneAll: 'Alle sterren verdiend!',
    adult: 'Voor grote mensen', tip: 'Zo leg je het uit', help: 'Wanneer hulp vragen', src: 'Bron', tapleft: 'Tik ze weg! Nog', tapdone: 'Allemaal weg. Goed gedaan!', tapname: 'Tik weg', again: 'Nog een keer', more: 'Volgende vraag', stars: 'sterren',
    note: 'Deze app legt dingen uit, maar is geen dokter. Maak je je zorgen? Bel de huisarts, of 112 als het levensgevaar is.', lang: 'Taal', move: 'Beweging', pause: 'Zet stil', play: 'Laat bewegen', q: 'Vraag', colour: 'kleur', remember: 'Je sterren en je figuurtje blijven alleen op dit apparaat staan.'
  }
};
