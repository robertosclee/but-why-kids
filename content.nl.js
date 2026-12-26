/* De Nederlandse tekst. Zelfde opbouw als content.en.js: pas je hier een uitleg aan,
   pas die dan ook daar aan. De medische adviezen volgen Nederlandse bronnen.        */
window.LANGS = window.LANGS || {};
window.LANGS.nl = {
  groups: [
    { id: 'clean', name: 'Lekker schoon' },
    { id: 'ill', name: 'Ziek zijn' },
    { id: 'ouch', name: 'Au!' },
    { id: 'body', name: 'Gekke dingen die mijn lijf doet' },
    { id: 'strong', name: 'Groot en sterk worden' },
    { id: 'habits', name: 'Handige gewoontes' },
    { id: 'feel', name: 'Wat ik voel' },
    { id: 'me', name: 'Iedereen is anders' }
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
    id: 'crying', group: 'feel', spot: null, short: 'Huilen',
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
    id: 'glasses', group: 'me', spot: null, short: 'Een bril dragen',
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
  },
  {
    id: 'smelly-feet', group: 'clean', spot: null, short: 'Stinkvoeten',
    q: 'Waarom stinken mijn voeten?',
    steps: [
      ['Poeh, wat is dat?', 'Je doet je schoenen uit en… poeh! Je voeten ruiken naar oude kaas.', 'In je voeten zitten heel veel zweetgaatjes, dichter op elkaar dan bijna overal op je lijf. Daarom zweten voeten veel, ook als je stilzit.'],
      ['Je schoen is een warme grot', 'In een schoen is het donker, warm en vochtig. Het zweet kan er niet uit.', 'Vers zweet ruikt bijna niet. Maar in een dichte schoen kan het niet drogen. Je sokken en schoenen zuigen het op.'],
      ['De beestjes vieren feest', 'Kleine bacteriën zijn dol op die grot. Ze eten het zweet en maken stinkend gas.', 'Die bacteriën wonen op de huid van iedereen. Ze knabbelen ook aan oude huid. Wat overblijft, ruikt zuur. Met zulke bacteriën wordt zelfs kaas gemaakt!'],
      ['Frisse voeten!', 'Tik de stinkbeestjes weg! Wassen, drogen tussen je tenen en schone sokken aan.', 'Tussen je tenen drogen is belangrijk, want natte huid gaat jeuken en pijn doen. Laat je schoenen een dag drogen voor je ze weer aandoet.']
    ],
    why: [
      ['Waarom moet ik elke dag schone sokken aan?', 'In de oude zitten nog het zweet en de bacteriën van gisteren.'],
      ['Hebben baby’s ook stinkvoeten?', 'Bijna niet. Zij lopen niet de hele dag in dichte schoenen.'],
      ['Waarom stinken regenlaarzen zo?', 'Er komt geen lucht in en het zweet kan er niet uit. Dat vinden bacteriën heerlijk.'],
      ['Is op blote voeten lopen slecht?', 'Nee, juist goed voor je voeten. Kijk wel uit voor scherpe dingen.']
    ],
    quiz: [
      ['Wat maakt de stank?', ['Bacteriën die zweet eten', 'Je tenen', 'Kaas in je schoen'], 'Bacteriën eten het zweet en maken stinkend gas.'],
      ['Wat helpt het best?', ['Voeten wassen en drogen', 'Dikkere laarzen', 'Je schoenen aanhouden'], 'Bacteriën houden niet van schone, droge voeten.'],
      ['Waar moet je extra goed drogen?', ['Tussen je tenen', 'Op je knie', 'Achter je oor'], 'Natte huid tussen je tenen gaat pijn doen.']
    ],
    adult: { tip: 'Laat je kind aan een schone en een gedragen sok ruiken en raden waarom ze anders ruiken. Katoenen sokken, elke dag schone en schoenen die kunnen drogen, lossen het meestal op.', help: 'Vraag de apotheek of huisarts om advies als de huid tussen de tenen kapot, wit of pijnlijk is of jeukt. Dat kan voetschimmel zijn. Dat is goed te behandelen.', src: ['KidsHealth: zweet (Engels)', 'https://kidshealth.org/RadyChildrens/en/kids/sweat.html'] }
  },
  {
    id: 'bad-breath', group: 'clean', spot: null, short: 'Ochtendadem',
    q: 'Waarom ruikt mijn adem ’s ochtends vies?',
    steps: [
      ['Goedemorgen… bah!', 'Je wordt wakker, je gaapt en je adem ruikt raar.', 'Bijna iedereen heeft een ochtendadem. Je hebt dus niets verkeerd gedaan.'],
      ['Je spuug gaat slapen', 'Overdag spoelt spuug je mond schoon. ’s Nachts maak je veel minder spuug.', 'Spuug is je eigen wasstraatje. Als je slaapt wordt je mond droog, vooral als je met je mond open slaapt.'],
      ['De mondbacteriën gaan aan de slag', 'Bacteriën in je mond eten kleine restjes eten. Ze maken stinkend gas.', 'Ze zitten tussen je tanden en achter op je tong. De hele nacht spoelt niemand ze weg, dus de geur wordt steeds sterker.'],
      ['Poets de geur weg', 'Tik de stinkbacteriën weg! Van poetsen en een slok water wordt je mond weer fris.', 'Poets twee keer per dag je tanden en ga ook zachtjes over je tong. Van je ontbijt gaat je spuug weer stromen.']
    ],
    why: [
      ['Hebben dieren ook een ochtendadem?', 'Ja, ruik maar eens aan een hond die gaapt!'],
      ['Waarom stink je van knoflook uit je mond?', 'Stukjes knoflook komen in je bloed en dan in je longen. Je ademt de geur uit.'],
      ['Kan ik mijn eigen adem ruiken?', 'Dat is lastig, want je neus is eraan gewend. Vraag het aan iemand die je vertrouwt.'],
      ['Helpt een snoepje?', 'Heel even. De suiker is eten voor de bacteriën, dus daarna wordt het erger.']
    ],
    quiz: [
      ['Wat spoelt de hele dag je mond?', ['Spuug', 'Tranen', 'Snot'], 'Spuug spoelt eten en bacteriën weg.'],
      ['Wanneer wordt je mond droog?', ['Als je slaapt', 'Als je zwemt', 'Als je soep eet'], '’s Nachts maak je minder spuug.'],
      ['Wat kun je poetsen behalve je tanden?', ['Je tong', 'Je neus', 'Je oren'], 'Op je tong wonen veel bacteriën.']
    ],
    adult: { tip: 'Doe samen een proefje: lik aan je pols, laat het drogen en ruik. Twee keer per dag twee minuten poetsen, met hulp van een ouder, helpt het best.', help: 'Ga naar de tandarts als de geur ondanks poetsen de hele dag blijft, als het tandvlees bloedt of als een tand pijn doet. Bel de huisarts bij stank met snot uit één neusgat: er kan iets in de neus zitten.', src: ['Ask Dr. Universe: ochtendadem (Engels)', 'https://askdruniverse.wsu.edu/2019/02/27/get-morning-breath/'] }
  },
  {
    id: 'wipe-bottom', group: 'clean', spot: null, short: 'Billen vegen',
    q: 'Waarom moet ik mijn billen zo goed afvegen?',
    steps: [
      ['Klaar… of nog niet?', 'Je hebt gepoept. Nu nog één klusje: vegen!', 'Er blijft altijd een beetje poep op je huid zitten. Dat is normaal, dat heeft iedereen.'],
      ['Poep zit vol bacteriën', 'In poep zitten heel veel bacteriën. In je buik helpen ze je. Op je huid niet.', 'Als er poep op je huid blijft, gaat het jeuken en wordt het rood. En bacteriën op je handen kunnen naar je mond reizen. Dan krijg je buikpijn.'],
      ['Van voor naar achter', 'Veeg van voor naar achter. Kijk naar het papier. Is het schoon? Dan ben je klaar.', 'Zo blijven de poepbacteriën weg van de plek waar je plas uit komt. Dat is vooral voor meisjes belangrijk, want daar zit het dicht bij elkaar.'],
      ['Doorspoelen en wassen', 'Tik de bacteriën weg! Deksel dicht, doorspoelen en handen wassen met zeep.', 'Bij het doorspoelen vliegen er kleine druppeltjes omhoog. Het deksel houdt er veel tegen. De zeep doet de rest.']
    ],
    why: [
      ['Hoeveel papier heb ik nodig?', 'Een paar velletjes per keer, gevouwen. Van te veel papier kan de wc verstopt raken.'],
      ['Waarom jeuken mijn billen?', 'Vaak omdat ze nog niet schoon of droog zijn. Jeukt het ’s nachts erg? Zeg het dan. Het kunnen kleine wormpjes zijn.'],
      ['Waarom moet ik mijn handen wassen als ze schoon lijken?', 'Bacteriën zijn veel te klein om te zien.'],
      ['Mag ik om hulp vragen?', 'Natuurlijk! Goed vegen is moeilijk. Iedereen heeft het moeten leren.']
    ],
    quiz: [
      ['Welke kant op veeg je?', ['Van voor naar achter', 'Van links naar rechts', 'In een rondje'], 'Zo blijven poepbacteriën weg van je plasgaatje.'],
      ['Hoe weet je dat je klaar bent?', ['Het papier blijft schoon', 'De rol is leeg', 'Je hebt tot drie geteld'], 'Kijk altijd even naar het papier.'],
      ['Wat doe je als laatste?', ['Handen wassen', 'Een koekje eten', 'In je ogen wrijven'], 'Zeep haalt de bacteriën van je handen.']
    ],
    adult: { tip: 'Oefen met pindakaas op een bord of ballon: “vegen tot het papier schoon is”. Veel kinderen hebben tot een jaar of 6 hulp nodig. Dep zachtjes of gebruik water als de huid pijn doet.', help: 'Bel de huisarts als plassen pijn doet of brandt, als je kind opeens heel vaak moet, of koorts heeft zonder verkoudheid. Het kan een blaasontsteking zijn.', src: ['NHS: blaasontsteking bij kinderen (Engels)', 'https://www.nhs.uk/conditions/urinary-tract-infections-utis-in-children'] }
  },
  {
    id: 'toilet-hands', group: 'clean', spot: null, short: 'Handen wassen na de wc',
    q: 'Waarom moet ik mijn handen wassen na de wc?',
    steps: [
      ['Snel weer spelen?', 'Je bent klaar op de wc en je wilt meteen verder spelen. Stop! Er zitten verstekelingen op je handen.', 'Papier is dun en je vingers komen heel dicht bij je billen. Zo komen er bacteriën van de poep op je handen. Je voelt en ziet er niets van.'],
      ['Piepklein en met heel veel', 'In een heel klein beetje poep zitten meer bacteriën dan je ooit kunt tellen.', 'In poep zo zwaar als een paperclip kunnen wel een biljoen bacteriën zitten. Dat is een 1 met twaalf nullen! De meeste zijn niet gevaarlijk, maar van sommige word je ziek. Ook virussen die buikgriep geven zitten in poep.'],
      ['Van de wc naar je boterham', 'Zonder wassen reizen ze mee: naar de deurklink, je speelgoed en je boterham. En dan naar je buik!', 'Een ander kind pakt daarna dezelfde klink of hetzelfde speelgoed. Zo kan iemand anders ook buikpijn of diarree krijgen. Met handen wassen stop je die reis, voor jou én voor je vrienden.'],
      ['Eerst wassen, dan spelen', 'Tik op alle beestjes om ze weg te spoelen! Zeep, 20 seconden wrijven, afspoelen en goed afdrogen.', 'Vergeet je vingertoppen, je duimen en de plekjes tussen je vingers niet. Droog ook tussen je vingers. Doe het elke keer, ook na een plas en ook op school.']
    ],
    why: [
      ['Moet het ook als ik alleen heb geplast?', 'Ja. Je hebt de bril, de spoelknop en de deur aangeraakt. Daar zitten bacteriën van iedereen die er eerder was.'],
      ['Mijn handen zijn niet vies. Moet het dan toch?', 'Ja, want je kunt bacteriën niet zien. Schone handen en vieze handen kunnen er precies hetzelfde uitzien.'],
      ['Is alleen water genoeg?', 'Nee. Bacteriën plakken aan het vet op je huid. Met zeep laten ze los en spoelt het water ze weg.'],
      ['Wat als er op school geen zeep is?', 'Zeg het tegen de juf of meester. Spoel en wrijf dan in elk geval goed met water, en was later nog een keer met zeep.']
    ],
    quiz: [
      ['Wat doe je na de wc?', ['Handen wassen met zeep', 'Meteen een koekje pakken', 'Je handen aan je broek afvegen'], 'Zeep en water halen de bacteriën van je handen.'],
      ['Hoe lang wrijf je met zeep?', ['20 seconden', '1 seconde', 'Tot het avondeten'], 'Dat is ongeveer een kort liedje.'],
      ['Wanneer was je je handen na de wc?', ['Elke keer', 'Alleen na poepen', 'Alleen als iemand kijkt'], 'Ook na een plas, want je hebt de spoelknop en de deur aangeraakt.']
    ],
    adult: { tip: 'Maak er een vast rijtje van: vegen, doorspoelen, wassen, drogen. Zing samen een liedje van 20 seconden. Zet een opstapje en een zeeppompje klaar, zodat je kind het zelf kan. Gewone zeep is genoeg, desinfecterende gel is thuis niet nodig.', help: 'Heeft je kind diarree of buikgriep? Laat iedereen in huis extra goed handen wassen, geef een eigen handdoek en maak de wc, spoelknop en deurklink elke dag schoon. Bel de huisarts als je kind suf is, bijna niet drinkt of nauwelijks plast, of als er bloed bij de poep zit.', src: ['RIVM: handen wassen', 'https://www.rivm.nl/hygiene/handen-wassen'] }
  },
  {
    id: 'nose-picking', group: 'habits', spot: null, short: 'Neuspeuteren',
    q: 'Waarom mag ik niet in mijn neus peuteren?',
    steps: [
      ['Er zit iets in!', 'Je voelt iets hards in je neus. Je vinger wil het pakken.', 'Dat harde ding is een snotje. Bijna iedereen peutert wel eens, ook grote mensen.'],
      ['Wat is een snotje?', 'Een snotje is opgedroogd snot. Er zitten stof, zand en bacteriën in.', 'Snot is expres plakkerig. Het pakt vuil op voordat het in je longen komt. Kleine haartjes duwen het naar buiten. Als het droogt, wordt het een snotje.'],
      ['Je vinger is een taxi voor bacteriën', 'Bacteriën van je vinger gaan je neus in. En die uit je neus komen op alles wat je aanraakt.', 'De huid in je neus is heel dun, met kleine bloedbuisjes er vlak onder. Een scherpe nagel maakt een krasje en dan krijg je een bloedneus.'],
      ['Pak een zakdoekje', 'Tik de snotjes weg! Snuit zachtjes, één kant tegelijk, en was je handen.', 'Zit het vast? Van een warm bad of een warme douche wordt een snotje zacht. Dan komt het er makkelijk uit.']
    ],
    why: [
      ['Wat gebeurt er als ik het opeet?', 'Meestal niets. Maar het zit vol vuil en bacteriën, dus de prullenbak is een betere plek.'],
      ['Waarom is snot soms groen?', 'Je bewakers gebruiken een groen stofje als ze vechten. Van veel bewakers wordt snot groen.'],
      ['Waarom heb ik haartjes in mijn neus?', 'Dat is een bezempje dat stof en beestjes tegenhoudt.'],
      ['Is mijn neus ooit leeg?', 'Nee. Je neus maakt de hele dag nieuw snot. Het meeste slik je door zonder dat je het merkt.']
    ],
    quiz: [
      ['Wat is een snotje?', ['Droog snot met stof', 'Een steentje', 'Een stukje hersenen'], 'Plakkerig snot vangt stof en droogt dan op.'],
      ['Wat kan er gebeuren als je peutert?', ['Je neus kan gaan bloeden', 'Je neus valt eraf', 'Je oren groeien'], 'De huid in je neus is dun.'],
      ['Wat is een goede manier?', ['Snuiten in een zakdoekje', 'Een potlood gebruiken', 'De hele dag ophalen'], 'Een zakdoekje vangt snot en bacteriën op.']
    ],
    adult: { tip: 'Straf het niet: het is een gewoonte. Houd zakdoekjes bij de hand, knip de nagels kort en geef de handen iets te doen. Zoutwaterdruppels helpen bij een droge neus.', help: 'Bel de huisarts als je kind iets in de neus heeft gestopt, als er uit één neusgat stinkend snot komt, of als een bloedneus na 10 tot 15 minuten dichtknijpen niet stopt.', src: ['Cleveland Clinic: neuspeuteren (Engels)', 'https://health.clevelandclinic.org/eating-boogers'] }
  },
  {
    id: 'wash-hair', group: 'clean', spot: null, short: 'Haren wassen',
    q: 'Waarom moet ik mijn haar wassen?',
    steps: [
      ['Niet in mijn ogen!', 'Haren wassen is niet leuk als er water in je ogen loopt.', 'Veel kinderen vinden het vervelend. Maar je haar verzamelt van alles in een paar dagen: zand, stof, zweet en misschien wat yoghurt.'],
      ['Elk haartje heeft een vetmakertje', 'Naast elke haar zit een heel klein vetmakertje. Het vet maakt je haar zacht en glanzend.', 'Je hebt ongeveer honderdduizend haren op je hoofd. Een haar zelf leeft niet. Alleen de wortel in je huid leeft, en daar groeit hij.'],
      ['Vet plakt', 'Stof en zand blijven aan het vet plakken. Na een paar dagen voelt je haar vettig en plat.', 'Water alleen krijgt vet niet weg. Shampoo pakt met de ene hand het vet en met de andere het water. Dan spoelt alles samen weg.'],
      ['Tijd voor shampoo', 'Tik het vuil uit het haar! Houd je hoofd achterover, dan blijven je ogen droog.', 'Een of twee keer per week is voor kinderen vaak genoeg. Krullen of heel droog haar was je minder vaak. Spoel goed uit, want shampoo die achterblijft, jeukt.']
    ],
    why: [
      ['Waarom doet haren knippen geen pijn?', 'Haar leeft niet en voelt niets. Trekken doet wel pijn, want de wortel zit in je huid.'],
      ['Hoe snel groeit haar?', 'Ongeveer een centimeter per maand. Dat is zo breed als je vinger.'],
      ['Waarom prikt shampoo?', 'Je ogen houden alleen van hun eigen tranen. Spoel met water, dan stopt het.'],
      ['Wat zijn witte vlokjes?', 'Kleine stukjes oude huid. Iedereen verliest die. Zijn het er veel, vraag dan om een speciale shampoo.']
    ],
    quiz: [
      ['Waar wordt haar vet van?', ['Vet uit je huid', 'Boter', 'Regen'], 'Elke haar heeft een eigen vetmakertje.'],
      ['Wat doet shampoo?', ['Het haalt het vet weg', 'Het verft je haar', 'Het maakt haar langer'], 'Water alleen krijgt vet niet weg.'],
      ['Waarom doet knippen geen pijn?', ['Haar leeft niet', 'De schaar is zacht', 'Je slaapt'], 'Alleen de wortel in je huid kan voelen.']
    ],
    adult: { tip: 'Geef je kind de regie: een droog washandje op de ogen, een shampooklepje, of eerst de pop wassen. Laat zien dat vette vingers vet blijven onder water, tot je zeep gebruikt.', help: 'Vraag de apotheek of huisarts om advies bij jeukende of kale plekken, dikke korsten of heel veel roos, of als je luizen vindt.', src: ['KidsHealth: je haar (Engels)', 'https://kidshealth.org/en/kids/hair.html'] }
  },
  {
    id: 'cut-nails', group: 'clean', spot: null, short: 'Nagels knippen',
    q: 'Waarom moeten mijn nagels geknipt worden?',
    steps: [
      ['Knip, knap', 'Daar komt papa of mama met het nagelschaartje. Alweer?', 'Je nagels groeien altijd door, dag en nacht. Vingernagels groeien ongeveer drie millimeter per maand. Teennagels zijn langzamer.'],
      ['Waar een nagel vandaan komt', 'Een nagel begint in een zakje onder je huid. Nieuwe nagel duwt de oude naar voren.', 'Nagels zijn van hetzelfde spul als haren en paardenhoeven. Het stuk dat je ziet, leeft niet. Daarom doet knippen geen pijn.'],
      ['Lange nagels zijn lastig', 'Lange nagels krassen, breken en verstoppen vuil.', 'Lange teennagels stoten bij elke stap tegen je schoen. En een nagel die bij de hoekjes te kort is, kan in je huid groeien. Dat doet pijn.'],
      ['Kort en glad', 'Tik op de lange nagels om ze te knippen!', 'Knip vingernagels in een klein boogje. Knip teennagels recht af. Na het bad zijn nagels zacht, dan gaat het makkelijker.']
    ],
    why: [
      ['Waar zijn nagels voor?', 'Ze beschermen je vingertoppen en helpen je om kleine dingen te pakken, te krabben en stickers los te peuteren.'],
      ['Wat zijn die witte vlekjes op mijn nagels?', 'Meestal een klein stootje van weken geleden. Ze groeien er vanzelf uit.'],
      ['Waarom mag ik niet nagelbijten?', 'Dan komen bacteriën van je nagels in je mond, en je vingertoppen gaan pijn doen.'],
      ['Groeit een nagel weer aan?', 'Bijna altijd. Een vingernagel doet er ongeveer een half jaar over.']
    ],
    quiz: [
      ['Waarom doet knippen geen pijn?', ['Het eind van je nagel leeft niet', 'Je nagel slaapt', 'De schaar kan toveren'], 'In dat stuk zit geen gevoel.'],
      ['Hoe knip je teennagels?', ['Recht af', 'In een puntje', 'Heel kort bij de hoekjes'], 'Dan groeien ze niet in je huid.'],
      ['Wanneer zijn nagels zacht?', ['Na het bad', 'Na het rennen', 'Na het ontbijt'], 'Water maakt nagels zachter.']
    ],
    adult: { tip: 'Laat je kind de eerste vinger kiezen, of knip tijdens het voorlezen. Nagelbijten stopt eerder met complimenten en bezige handen dan met straf.', help: 'Ga naar de huisarts als de huid naast een nagel rood, dik of warm is of als er pus in zit, of als een nagel dik, brokkelig of geel is.', src: ['CDC: nagels schoonhouden (Engels)', 'https://www.cdc.gov/hygiene/about/nail-hygiene.html'] }
  },
  {
    id: 'dentist', group: 'clean', spot: null, short: 'Naar de tandarts',
    q: 'Waarom moet ik naar de tandarts?',
    steps: [
      ['Mond wijd open!', 'De tandarts kijkt in je mond met een spiegeltje en een lamp.', 'De stoel gaat omhoog en omlaag. Met het spiegeltje kan de tandarts achter je tanden kijken. Dat kun je zelf niet zien.'],
      ['Op zoek naar kleine gaatjes', 'Een gaatje begint zo klein dat je het niet voelt. De tandarts ziet het wel.', 'Suiker is eten voor de bacteriën op je tanden. Zij maken zuur, en zuur maakt een zwakke plek. Op tijd ontdekt, kun je het vaak stoppen met goed poetsen.'],
      ['Als er een gaatje is', 'De tandarts maakt het gaatje schoon en vult het. Dan is je tand weer sterk.', 'Je tand kan eerst slapen, dan voel je er veel minder van. Spreek een teken af, zoals je hand opsteken. Dan stopt de tandarts even.'],
      ['Sterke tanden', 'Tik de suikerbeestjes weg! Dan zegt de tandarts: goed gedaan.', 'Poets twee keer per dag met fluoridetandpasta. Fluoride maakt de buitenkant van je tanden harder. Tot je tiende poetst een groot mens nog een keer na.']
    ],
    why: [
      ['Waarom draagt de tandarts een kapje en handschoenen?', 'Zo gaan er geen bacteriën van de tandarts naar jou, of van jou naar het volgende kind.'],
      ['Wat is dat ding met dat geluid?', 'Een borsteltje dat poetst, of een klein boortje. Het kietelt en zoemt.'],
      ['Waarom moet het, melktanden vallen toch uit?', 'Ze houden de plek vrij voor je grote tanden. En een gaatje doet in een melktand ook pijn.'],
      ['Mag mijn knuffel mee?', 'Ja! Misschien mag je knuffel wel eerst.']
    ],
    quiz: [
      ['Waarom gebruikt de tandarts een spiegeltje?', ['Om achter je tanden te kijken', 'Om haren te kammen', 'Om de zon te vangen'], 'Sommige plekjes zie je moeilijk.'],
      ['Wat eten de bacteriën op je tanden graag?', ['Suiker', 'Water', 'Lucht'], 'Van suiker maken bacteriën zuur.'],
      ['Wat doe je als je even pauze wilt?', ['Je hand opsteken', 'Bijten', 'Wegrennen'], 'Spreek van tevoren een teken af.']
    ],
    adult: { tip: 'Speel thuis tandartsje met een lepel en een zaklamp. Vertel wat er gaat gebeuren, zonder woorden als “prik” of “pijn”. Ga zo vaak op controle als je tandarts adviseert, meestal één of twee keer per jaar.', help: 'Bel de tandarts bij kiespijn, dik tandvlees of een afgebroken tand. Is er een grote-mensentand uit geslagen? Bewaar hem in melk en ga meteen. Zet een melktand nooit terug.', src: ['GGD Fryslân: naar de tandarts', 'https://www.ggdfryslan.nl/media/1730/folder_tandartsbezoek-2-jaar16.pdf'] }
  },
  {
    id: 'sore-throat', group: 'ill', spot: null, short: 'Keelpijn',
    q: 'Waarom doet mijn keel pijn?',
    steps: [
      ['Au, slikken doet pijn', 'Het voelt alsof er kleine prikkeltjes in je keel zitten.', 'Het begint vaak met een verkoudheid. Eerst doet je keel pijn en een dag later gaat je neus lopen.'],
      ['Gasten die niet zijn uitgenodigd', 'Er is een virus in je keel geland. Het wil daar wonen.', 'Je hebt het ingeademd, of het zat aan je vingers. De meeste keelpijn komt door een virus. Soms is het een bacterie.'],
      ['Je bewakers maken het rood', 'Je bewakers komen aanrennen. Daardoor wordt je keel rood, warm en dik.', 'Achter in je keel zitten twee bolletjes: je amandelen. Dat is een wachthuisje. Als er veel werk is, worden ze dik.'],
      ['Iets kouds of zachts', 'Tik de ziektemakers weg! Drink iets of neem een waterijsje.', 'Drinken houdt je keel nat en dat doet minder pijn. Keelpijn is meestal binnen een week over, zonder medicijn van de dokter.']
    ],
    why: [
      ['Wat zijn amandelen?', 'Twee bolletjes in je keel vol bewakers. Ze vangen ziektemakers die via je mond binnenkomen.'],
      ['Waarom voel ik bobbels in mijn hals?', 'Dat zijn klieren: nog meer wachthuisjes. Ze worden dik als de bewakers hard werken.'],
      ['Waarom klinkt mijn stem zo raar?', 'Je stembanden zijn ook dik. Geef ze rust en praat zachtjes.'],
      ['Mag ik naar school?', 'Ja, als je je goed genoeg voelt om mee te doen.']
    ],
    quiz: [
      ['Waardoor krijg je meestal keelpijn?', ['Een virus', 'Schreeuwen naar de maan', 'Koud water'], 'Virussen landen in je keel.'],
      ['Wat doen amandelen?', ['Ze vangen ziektemakers', 'Ze kauwen eten', 'Ze maken liedjes'], 'Het is een wachthuisje in je keel.'],
      ['Wat is lekker bij keelpijn?', ['Een waterijsje', 'Droge crackers', 'Zand'], 'Koud en nat verzacht.']
    ],
    adult: { tip: 'Kijk samen in de spiegel naar de amandelen. Geef kleine slokjes, zacht eten, ijs en zo nodig paracetamol naar gewicht. Antibiotica helpen zelden, want meestal is het een virus.', help: 'Bel direct als je kind moeilijk ademt, kwijlt of niet kan slikken. Bel de huisarts als je kind bijna niet drinkt, de mond niet open krijgt of erg ziek is, of als het langer dan een week duurt.', src: ['NHS: keelpijn (Engels)', 'https://www.nhs.uk/symptoms/sore-throat/'] }
  },
  {
    id: 'tummy-ache', group: 'ill', spot: null, short: 'Buikpijn',
    q: 'Waarom doet mijn buik pijn?',
    steps: [
      ['Au, mijn buik', 'Je buik doet pijn. Je wilt je oprollen als een egel.', 'Kinderen hebben best vaak buikpijn. Meestal gaat het in een paar uur vanzelf over.'],
      ['Een lange, drukke buis', 'In je buik ligt een heel lange buis. Die knijpt je eten verder, dag en nacht.', 'Uitgerold zijn je darmen langer dan een auto. Als er te veel lucht of harde poep in zit, rekken ze uit. En uitrekken doet pijn.'],
      ['Je hoofd praat met je buik', 'Ben je bang of vind je iets spannend? Dat kan je buik ook voelen.', 'Je hersenen en je darmen zitten aan elkaar met zenuwen, een soort telefoondraden. Door spanning wordt je buik extra gevoelig. De pijn is echt, niet verzonnen.'],
      ['Wat helpt?', 'Tik de luchtbellen weg! Warmte, een poep of een knuffel kan helpen.', 'Ga even naar de wc, lig met een warm kussen, of loop een stukje. En zeg het als je ergens over piekert.']
    ],
    why: [
      ['Waarom krijg ik buikpijn van veel snoep?', 'Suiker trekt water naar je darmen, en bacteriën maken er gas van. Dan krijg je krampen.'],
      ['Waar zit mijn maag?', 'Hoger dan je denkt: vlak onder je ribben, links. Rond je navel zitten je darmen.'],
      ['Kan ik buikpijn krijgen omdat ik bang ben?', 'Ja. Vertel het aan iemand. Door praten wordt de knoop in je buik losser.'],
      ['Wat is een blindedarmontsteking?', 'Een klein staartje aan je darm is dan ontstoken. Het doet steeds meer pijn, rechtsonder. Dan moet je snel naar de dokter.']
    ],
    quiz: [
      ['Wat kan je darmen uitrekken?', ['Lucht of harde poep', 'Een liedje', 'Je schoenen'], 'Van uitrekken krijg je krampen.'],
      ['Wie praat via zenuwen met je buik?', ['Je hersenen', 'Je haren', 'Je tanden'], 'Daarom kun je zorgen in je buik voelen.'],
      ['Wat kan helpen?', ['Naar de wc gaan', 'Meer snoep eten', 'Niets zeggen'], 'Na een poep is de pijn vaak weg.']
    ],
    adult: { tip: 'Neem de pijn serieus, maar vraag er niet steeds naar. Kijk: heeft je kind gepoept, gegeten, geslapen, zijn er zorgen op school? Vaste maaltijden, water en elke dag een uur bewegen helpen.', help: 'Bel direct bij hevige pijn of pijn die erger wordt, een harde buik, pijn rechtsonder, groen of bloederig braken, bloed in de poep of een suf kind. Maak een afspraak als de pijn steeds terugkomt.', src: ['Thuisarts: buikpijn bij kinderen', 'https://www.thuisarts.nl/buikpijn-bij-kinderen/mijn-kind-heeft-buikpijn-die-lang-duurt'] }
  },
  {
    id: 'diarrhoea', group: 'ill', spot: null, short: 'Diarree',
    q: 'Waarom is mijn poep zo dun als water?',
    steps: [
      ['Snel, naar de wc!', 'Je buik borrelt en je moet rennen. Je poep is dun, net soep.', 'Dunne poep heet diarree. Vaak is het buikgriep: een virus dat je darmen in de war maakt.'],
      ['Meestal drinkt je darm het water op', 'Etenspap is heel nat. Je darmen zuigen het water eruit en er blijft stevige poep over.', 'Elke dag stromen er liters water door je darmen. Bijna alles gaat terug je lijf in, zo wordt er niets verspild.'],
      ['Nu raast alles voorbij', 'Er zitten ziektemakers in. Je darmen willen ze eruit, snel! Er is geen tijd om het water op te zuigen.', 'Het lijkt op doorspoelen: vervelend, maar slim. Het virus gaat met de poep mee naar buiten. Daarom zit de poep vol virus en is handen wassen zo belangrijk.'],
      ['Kleine slokjes', 'Tik de ziektemakers weg! En drink heel vaak een klein slokje.', 'Je verliest veel water, dus je moet het weer bijdrinken. Eet als je trek hebt. Na een paar dagen wordt je poep weer stevig.']
    ],
    why: [
      ['Waarom prikken mijn billen?', 'Omdat je zo vaak moet en door de natte poep. Dep met water en vraag om een zalfje.'],
      ['Waarom moet ik drinken als alles eruit loopt?', 'Je lijf houdt van elke slok toch een deel vast. Zonder drinken word je slap.'],
      ['Wat als ik het niet kan ophouden?', 'Dat kan iedereen gebeuren met buikgriep. Het is niet jouw schuld.'],
      ['Wanneer mag ik weer naar school?', 'Als je je weer goed voelt. Was dan extra goed je handen na de wc.']
    ],
    quiz: [
      ['Waarom is de poep zo nat?', ['Hij gaat te snel voorbij', 'Je at soep', 'Je hebt gezwommen'], 'Er is geen tijd om het water op te zuigen.'],
      ['Wat is het belangrijkst?', ['Vaak drinken', 'Rennen', 'Snoep eten'], 'Je moet het water dat je verliest weer bijdrinken.'],
      ['Hoe bescherm je anderen?', ['Handen wassen', 'Je beker delen', 'Fluisteren'], 'In de poep zitten veel ziektemakers.']
    ],
    adult: { tip: 'Geef om de paar minuten een slokje water of slappe thee, en ORS als het erg is. Sap en frisdrank kunnen het erger maken. Maak de wc en de deurkruk elke dag schoon.', help: 'Bel dezelfde dag als je kind minder dan de helft drinkt van normaal, 12 uur niet heeft geplast, bloed in de poep heeft, erge buikpijn heeft of blijft overgeven. Bel direct als je kind suf of verward is of flauwvalt.', src: ['Thuisarts: mijn kind heeft diarree', 'https://www.thuisarts.nl/diarree/mijn-kind-heeft-diarree'] }
  },
  {
    id: 'constipation', group: 'ill', spot: null, short: 'Verstopping',
    q: 'Waarom komt mijn poep er niet uit?',
    steps: [
      ['Het komt niet', 'Je perst en perst, maar er gebeurt niets. En het doet pijn.', 'Dit heet verstopping. Heel veel kinderen hebben er wel eens last van.'],
      ['Een file in je buik', 'De poep wacht te lang in je darm. Je darm blijft er water uit drinken. De poep wordt droog en hard.', 'Nieuwe poep sluit achteraan in de rij. De file wordt langer en je buik voelt vol en pijnlijk.'],
      ['Ophouden maakt het erger', 'Deed het de vorige keer pijn? Dan wil je het ophouden. Maar dan wordt de poep nog harder.', 'Dat is een rondje: pijn, ophouden, hardere poep, meer pijn. Met wat hulp kom je daar weer uit.'],
      ['Zet het in beweging', 'Tik de poepfile weg! Drink genoeg, eet fruit en bruin brood, en ga lekker rennen.', 'Ga na elke maaltijd vijf minuten op de wc zitten, met je voeten op een krukje. Na het eten worden je darmen wakker, dus dat is het beste moment.']
    ],
    why: [
      ['Waarom moeten mijn voeten op een krukje?', 'Dan gaan je knieën omhoog en is de weg naar buiten rechter. De poep glijdt er makkelijker uit.'],
      ['Hoe vaak moet ik poepen?', 'Dat verschilt. Elke dag is goed, drie keer per week ook, als het maar zacht is.'],
      ['Waarom zit er dunne poep in mijn broek als ik verstopt ben?', 'Dunne poep kan langs de harde prop lekken. Daar kun jij niets aan doen.'],
      ['Wat doet dat speciale poeder?', 'Het houdt water vast in je poep. Dan wordt hij zacht.']
    ],
    quiz: [
      ['Waar wordt poep hard van?', ['Te lang wachten', 'Water drinken', 'Springen'], 'Je darm blijft er water uit drinken.'],
      ['Wanneer kun je het goed proberen?', ['Na het eten', 'Midden in de nacht', 'Tijdens een race'], 'Van eten worden je darmen wakker.'],
      ['Wat helpt je poep?', ['Water, fruit en rennen', 'Alleen wit brood', 'Ophouden'], 'Vezels, water en bewegen houden hem zacht.']
    ],
    adult: { tip: 'Maak er een rustig moment van: vijf minuten na ontbijt, lunch en avondeten, met een krukje en een boek. Prijs het zitten, niet het resultaat. Straf ongelukjes nooit.', help: 'Bel de huisarts als deze tips na twee weken niet helpen, bij bloed, veel pijn of poep in de broek. Bel eerder als je kind ook braakt, koorts heeft, een dikke buik heeft of afvalt.', src: ['Thuisarts: mijn kind heeft verstopping', 'https://www.thuisarts.nl/verstopping/mijn-kind-heeft-last-van-verstopping'] }
  },
  {
    id: 'headache', group: 'ill', spot: null, short: 'Hoofdpijn',
    q: 'Waarom doet mijn hoofd pijn?',
    steps: [
      ['Boem, boem in mijn hoofd', 'Het voelt als een trommel in je hoofd, of als een muts die te strak zit.', 'Veel kinderen hebben wel eens hoofdpijn. Meestal is het na een paar uur over.'],
      ['Je hersenen voelen zelf niets', 'Gek hè? Je hersenen kunnen geen pijn voelen. De huid, spieren en bloedbuisjes eromheen wel.', 'Als die gespannen of geprikkeld zijn, sturen ze een pijnbericht. Dan lijkt het of je hersenen pijn doen.'],
      ['Je hoofd vraagt ergens om', 'Misschien heb je dorst, honger of slaap. Of je keek lang naar een scherm.', 'Ook van lawaai, zorgen of een verkoudheid kun je hoofdpijn krijgen. Sommige kinderen hebben migraine: heftige hoofdpijn met misselijkheid, waarbij licht en geluid vervelend zijn.'],
      ['Geef je hoofd wat het nodig heeft', 'Tik de pijnwolkjes weg! Drink water, ga naar buiten of rust uit in een stille, donkere kamer.', 'Ontdek waar jouw hoofdpijn om vraagt. Schrijf op: wanneer begon het, wat had je gedaan, wat hielp?']
    ],
    why: [
      ['Kan mijn hoofd barsten?', 'Nee. Zo voelt het wel, maar je schedel is zo sterk als een helm.'],
      ['Waarom krijg ik hoofdpijn van ijs?', 'Je gehemelte wordt heel snel koud. Je hersenen denken dat de pijn in je voorhoofd zit. Na een minuutje is het over.'],
      ['Heb ik een bril nodig?', 'Soms krijg je hoofdpijn van vermoeide ogen. Een oogtest laat dat zien.'],
      ['Waarom moet ik slapen?', 'In je slaap ruimt je lijf op. Als je te weinig slaapt, krijg je sneller hoofdpijn.']
    ],
    quiz: [
      ['Wat kan geen pijn voelen?', ['Je hersenen zelf', 'Je huid', 'Je knie'], 'Wat eromheen zit, voelt het wel.'],
      ['Waar kan je hoofdpijn om vragen?', ['Water, eten of rust', 'Meer lawaai', 'Een strakkere muts'], 'Het is vaak een bericht van je lijf.'],
      ['Wat helpt?', ['Een stille, donkere kamer', 'Een harde trommel', 'Meer tv kijken'], 'Door rust wordt je hoofd kalm.']
    ],
    adult: { tip: 'Loop samen het lijstje na: gedronken, gegeten, geslapen, schermen, zorgen? Een vast ritme voorkomt veel hoofdpijn. Geef alleen paracetamol als het erg is, en niet te vaak.', help: 'Bel direct bij plotselinge, heel erge hoofdpijn, of hoofdpijn met koorts, een stijve nek, sufheid, vlekjes of braken, of na een klap op het hoofd. Maak een afspraak als je kind jonger is dan 6, of als het vaak terugkomt.', src: ['Thuisarts: mijn kind heeft hoofdpijn', 'https://www.thuisarts.nl/hoofdpijn/mijn-kind-heeft-hoofdpijn'] }
  },
  {
    id: 'car-sick', group: 'ill', spot: null, short: 'Wagenziek',
    q: 'Waarom word ik misselijk in de auto?',
    steps: [
      ['Stop de auto!', 'Je zit achterin met een boekje. Opeens voel je je raar.', 'Je wordt bleek, je gaat zweten en je mond loopt vol spuug. Veel kinderen hebben dit, ook in de bus of op een boot.'],
      ['Je oor voelt de bochten', 'Diep in je oor zit een evenwichtsmeter met water erin. In elke bocht beweegt het water.', 'Dus je oor meldt: we rijden! Bocht naar links! Remmen!'],
      ['Je ogen zeggen iets anders', 'Jij kijkt in je boek. Je ogen zeggen: we zitten stil.', 'Je hersenen krijgen twee verhalen die niet kloppen. Ze raken in de war en je maag wordt misselijk. Dokters denken dat het zo werkt.'],
      ['Kijk ver weg', 'Tik de duizelsterren weg! Kijk door de voorruit, naar iets ver weg.', 'Dan vertellen je ogen en oren weer hetzelfde verhaal. Frisse lucht, een pauze en slapen helpen ook. Laat je boek en tablet in de tas.']
    ],
    why: [
      ['Waarom is de bestuurder niet misselijk?', 'Die kijkt naar de weg en weet wanneer er een bocht komt.'],
      ['Gaat het over als ik groter word?', 'Vaak wel. Kinderen van ongeveer twee tot twaalf hebben er het meest last van.'],
      ['Moet ik met een lege buik reizen?', 'Nee, eet iets kleins. Te vol is ook niet fijn.'],
      ['Wat als ik moet overgeven?', 'Pak een zakje of een bakje. Daarna voel je je vaak beter.']
    ],
    quiz: [
      ['Waar zit je evenwichtsmeter?', ['Diep in je oor', 'In je tenen', 'In je neus'], 'Het zijn kleine buisjes met water.'],
      ['Waarom raken je hersenen in de war?', ['Ogen en oren vertellen iets anders', 'De auto is rood', 'Je bent te groot'], 'De een zegt rijden, de ander zegt stil.'],
      ['Waar kijk je naar?', ['Ver weg, vooruit', 'Je tablet', 'Je schoenen'], 'Dan zien je ogen de beweging ook.']
    ],
    adult: { tip: 'Laat je kind vooraf iets lichts eten, stop regelmatig, zet een raam open en doe luisterspelletjes. Pillen zijn bij kinderen niet goed bewezen en maken slaperig: overleg eerst met de apotheek.', help: 'Overleg met de huisarts als je kind ook zonder reizen duizelig of misselijk is, of als reizen ellendig blijft wat je ook probeert.', src: ['Thuisarts: reisziekte bij kinderen', 'https://www.thuisarts.nl/reisziekte/mijn-kind-heeft-last-van-reisziekte'] }
  },
  {
    id: 'pink-eye', group: 'ill', spot: null, short: 'Ontstoken ogen',
    q: 'Waarom zitten mijn ogen dichtgeplakt?',
    steps: [
      ['Mijn oog gaat niet open!', 'Je wordt wakker en je oog zit dicht met geel plaksel.', 'Je oog is ook roze of rood. Het voelt alsof er zand in zit.'],
      ['Bezoek in je oog', 'Er is een ziektemaker geland op het dunne vliesje van je oog. Misschien heb je gewreven met je hand.', 'Vaak is het hetzelfde virus als bij een verkoudheid, of een bacterie. Bij hooikoorts worden ogen ook rood, maar dan jeuken en tranen ze vooral.'],
      ['Het plaksel is een schoonmaker', 'Je oog maakt extra tranen en slijm om de ziektemakers weg te spoelen. ’s Nachts droogt dat op tot korstjes.', 'Je bloedbuisjes gaan wijd open om bewakers te brengen. Daarom lijkt je oogwit roze.'],
      ['Veeg zachtjes', 'Tik de korstjes weg! Neem een nat watje, voor elk oog een nieuw.', 'Meestal gaat het in een week of zo vanzelf over. Was vaak je handen en neem een eigen handdoek. Anders krijgt de rest van de familie het ook.']
    ],
    why: [
      ['Word ik hier blind van?', 'Nee. Het ziet er eng uit, maar het kan bijna nooit kwaad.'],
      ['Waarom mag ik niet wrijven?', 'Dan breng je de ziektemakers naar je andere oog en naar alles wat je aanraakt.'],
      ['Wat zijn slaapjes in mijn ogen?', 'Opgedroogde tranen en stof. Overdag knipper je die weg.'],
      ['Mag ik naar school?', 'Meestal wel, als je je goed voelt. Was dan vaak je handen.']
    ],
    quiz: [
      ['Waarom is je oog roze?', ['Extra bloed brengt bewakers', 'Iemand heeft het gekleurd', 'Je at rode bietjes'], 'De kleine bloedbuisjes gaan wijd open.'],
      ['Hoe maak je je oog schoon?', ['Met een nat watje', 'Met je mouw', 'Met zeep'], 'Gebruik voor elk oog een nieuw.'],
      ['Hoe steek je anderen niet aan?', ['Handen wassen, eigen handdoek', 'Je kussen delen', 'In allebei je ogen wrijven'], 'Ziektemakers reizen mee op handen en handdoeken.']
    ],
    adult: { tip: 'Veeg met gekookt, afgekoeld water, één watje per oog. Druppels van de dokter zijn vaak niet nodig. Je kind mag meestal gewoon naar school.', help: 'Bel de huisarts bij echte pijn in het oog, last van licht, wazig zien, een heel rood of dik oog, of een pasgeboren baby met rode plakogen. Maak een afspraak als het langer dan een week duurt.', src: ['NHS: ontstoken ogen (Engels)', 'https://www.nhs.uk/conditions/conjunctivitis/'] }
  },
  {
    id: 'asthma', group: 'ill', spot: null, short: 'Astma en pufjes',
    q: 'Waarom piept mijn adem?',
    steps: [
      ['Pieieiep', 'Je ademt uit en het piept. Je borst voelt strak.', 'Sommige kinderen hebben astma. Best veel zelfs: vaak zit er wel een in elke klas.'],
      ['Buisjes in je longen', 'Je longen zitten vol dunne buisjes, als een boom op zijn kop. Daardoor gaat de lucht in en uit.', 'Aan het eind van de takjes zitten miljoenen luchtzakjes. Daar gaat het goede uit de lucht je bloed in.'],
      ['De buisjes worden smal', 'Bij astma zijn de buisjes snel boos. Door een verkoudheid, rook, stuifmeel, stof of koude lucht. Dan knijpen ze een beetje dicht.', 'De binnenkant wordt ook dik en slijmerig. De lucht moet door een smal gaatje en dat piept, net als een fluit.'],
      ['Het pufje maakt de buisjes open', 'Tik de knellende ringen weg! Het pufje maakt de buisjes weer wijd.', 'Het pufje gaat meteen naar je longen. Met een grote buis erop werkt het beter. Sommige kinderen nemen ook elke dag een pufje om de buisjes rustig te houden.']
    ],
    why: [
      ['Kan ik astma van iemand krijgen?', 'Nee. Je kunt er niemand mee aansteken.'],
      ['Mag ik sporten?', 'Ja! Veel topsporters hebben astma. Soms neem je eerst een pufje.'],
      ['Gaat het over?', 'Bij sommige kinderen wordt het minder als ze groeien. Bij anderen blijft het, maar pufjes houden het rustig.'],
      ['Waarom zit er een grote buis op het pufje?', 'Die vangt het wolkje op, dan kun je het rustig inademen.']
    ],
    quiz: [
      ['Wat piept er?', ['Lucht in smalle buisjes', 'Een vogel in je buik', 'Je tanden'], 'Smalle buisjes klinken als een fluit.'],
      ['Wat doet het pufje?', ['Het maakt de buisjes open', 'Het maakt bellen', 'Het koelt je neus'], 'Dan kan de lucht weer stromen.'],
      ['Kun je iemand aansteken met astma?', ['Nee, nooit', 'Ja, met een hand geven', 'Alleen op maandag'], 'Het komt niet door een ziektemaker.']
    ],
    adult: { tip: 'Laat je kind even door een rietje ademen: zo voelen smalle buisjes. Ken het actieplan, houd de luchtwegverwijder bij de hand en zorg voor een rookvrij huis.', help: 'Benauwd? Blijf rustig, geef de luchtwegverwijder zoals afgesproken en bel de huisarts of huisartsenspoedpost. Bel 112 als je kind bijna niet kan praten, blauw wordt rond de mond of suf wordt.', src: ['Thuisarts: astma bij kinderen', 'https://www.thuisarts.nl/astma-bij-kinderen'] }
  },
  {
    id: 'eczema', group: 'ill', spot: null, short: 'Eczeem',
    q: 'Waarom jeukt mijn huid zo?',
    steps: [
      ['Jeuk, jeuk, jeuk', 'Je hebt rode, droge plekken, vaak in je ellebogen en in je knieholtes.', 'Dit is eczeem. Veel kinderen hebben het. Je bent geboren met een huid die snel uitdroogt.'],
      ['Je huid is een muur', 'Je huid is een muur van steentjes. Ertussen zit vet dat het water binnenhoudt.', 'Bij eczeem zitten er gaten in de muur. Er lekt water uit, en prikkelende dingen kunnen naar binnen.'],
      ['Krabben maakt de gaten groter', 'De bewakers worden boos en het jeukt. Jij krabt. Dan gaat de muur nog meer stuk.', 'Het gaat maar rond: jeuk, krabben, kapotte huid, meer jeuk. Krabben is even fijn, maar houdt de jeuk in leven.'],
      ['Repareer de muur', 'Tik om zalf op de droge plekken te smeren!', 'Zalf vult de gaten, zoals cement in een muur. Smeer elke dag, ook als je huid er goed uitziet. Kort en lauw douchen is beter dan een lang, heet bad.']
    ],
    why: [
      ['Is eczeem besmettelijk?', 'Nee. Je mag gewoon handen vasthouden, spelen en samen zwemmen.'],
      ['Krijg ik het van eten?', 'Meestal niet. Zo is jouw huid nu eenmaal gemaakt.'],
      ['Waarom jeukt het ’s nachts meer?', 'In bed is het warm, en je hebt niets anders om aan te denken.'],
      ['Gaat het over?', 'Bij veel kinderen wordt het veel minder als ze groter worden.']
    ],
    quiz: [
      ['Waar lijkt je huid op?', ['Een muur die water binnenhoudt', 'Een net', 'Een raam'], 'Bij eczeem zitten er gaten in de muur.'],
      ['Wat doet zalf?', ['Het vult de gaten', 'Het kleurt je huid', 'Er gaat haar van groeien'], 'Zo blijft het water in je huid.'],
      ['Is het besmettelijk?', ['Nee', 'Ja', 'Alleen door zwaaien'], 'Zo is je huid gewoon gemaakt.']
    ],
    adult: { tip: 'Smeer minstens één keer per dag vette zalf. Douche 5 tot 10 minuten, lauw, met weinig zeep, en dep droog. Korte nagels en katoen helpen. Gebruik hormoonzalf precies zoals de dokter uitlegt; dat is veilig.', help: 'Ga naar de huisarts als je kind niet slaapt van de jeuk, als vette zalf te weinig helpt, of bij gele korstjes of natte plekken. Bel dezelfde dag bij pijnlijke blaasjes of koorts met erg eczeem.', src: ['Thuisarts: mijn kind heeft eczeem', 'https://www.thuisarts.nl/eczeem/mijn-kind-heeft-eczeem'] }
  },
  {
    id: 'warts', group: 'ill', spot: null, short: 'Wratten',
    q: 'Waarom zit er een bobbel op mijn hand?',
    steps: [
      ['Een gek bobbeltje', 'Er zit een hard bobbeltje op je vinger. Het lijkt op een heel klein bloemkooltje.', 'Dat is een wrat. Heel veel schoolkinderen hebben er een, op hun handen of onder hun voeten.'],
      ['Een virus boven in je huid', 'Een piepklein virus is door een scheurtje naar binnen gekomen. Het zegt tegen je huid: groei, groei, groei!', 'Dus maakt je huid op één plek veel te veel huid. Dat wordt een hard bultje. Het kan maanden duren voor je iets ziet.'],
      ['Je bewakers zoeken het', 'Het virus verstopt zich goed. Soms zoeken je bewakers een jaar of langer.', 'Als ze het vinden, wordt de wrat kleiner en verdwijnt hij. Bij de helft van de kinderen gebeurt dat binnen een jaar.'],
      ['Dag wrat', 'Tik de wratten weg! In het echt heb je veel meer geduld nodig.', 'Je kunt een wrat gewoon laten zitten. Doet hij pijn, dan kan de dokter hem bevriezen of een zalf geven. Dat lukt niet altijd meteen.']
    ],
    why: [
      ['Krijg ik wratten van padden?', 'Nee, dat is een sprookje. Padden hebben gewoon een bobbelige huid.'],
      ['Waarom zitten er zwarte puntjes in?', 'Dat zijn piepkleine bloedbuisjes in de wrat.'],
      ['Mag ik eraan peuteren?', 'Liever niet. Hij kan gaan bloeden en het virus kan zich verspreiden.'],
      ['Mag ik zwemmen?', 'Ja hoor, dat mag gewoon.']
    ],
    quiz: [
      ['Waar krijg je een wrat van?', ['Een virus', 'Een pad', 'Een boze blik'], 'Het woont boven in je huid.'],
      ['Wat gebeurt er meestal met wratten?', ['Ze gaan vanzelf weg', 'Ze worden kikkers', 'Ze vallen in de soep'], 'Uiteindelijk vinden je bewakers het virus.'],
      ['Wat kun je beter niet doen?', ['Eraan peuteren', 'Hem laten zitten', 'Zwemmen'], 'Van peuteren kan het virus zich verspreiden.']
    ],
    adult: { tip: 'Afwachten is een prima aanpak. Middeltjes van de drogist duren weken en kunnen de huid irriteren; gebruik ze nooit in het gezicht. Bultjes met een kuiltje zijn iets anders: waterwratjes, ook onschuldig.', help: 'Ga naar de huisarts als je twijfelt of het een wrat is, als hij bloedt, verandert of veel pijn doet, bij wratten in het gezicht of bij de geslachtsdelen, of als er steeds meer komen.', src: ['Thuisarts: mijn kind heeft een wrat', 'https://www.thuisarts.nl/wratten-bij-kinderen/mijn-kind-heeft-wrat'] }
  },
  {
    id: 'worms', group: 'ill', spot: null, short: 'Wormpjes',
    q: 'Waarom jeuken mijn billen ’s nachts?',
    steps: [
      ['Jeukbillen!', 'Je ligt in bed en je billen jeuken. Heel erg.', 'Soms zie je witte draadjes in je poep, ongeveer een centimeter lang. Ze bewegen! Dit zijn wormpjes, ook wel aarsmaden.'],
      ['Hoe komen ze binnen?', 'Je hebt wormeitjes ingeslikt. Ze zijn zo klein dat je ze niet ziet.', 'De eitjes plakken aan handen, speelgoed, deurkrukken en zand. Vinger in je mond en hup, naar binnen. Dat gebeurt ook in heel schone gezinnen.'],
      ['De nachtploeg', '’s Nachts kruipt mama worm naar buiten. Ze legt eitjes bij je billen. Dat jeukt.', 'Jij krabt in je slaap. De eitjes komen onder je nagels en ’s ochtends in je mond. Dan begint het weer opnieuw.'],
      ['Weg met de wormpjes', 'Tik de wormpjes weg! Een tabletje, korte nagels en schone handen helpen.', 'Iedereen thuis doet mee: handen wassen, elke dag een schone onderbroek, schoon beddengoed. Na twee weken neem je nog een tabletje, voor de laatste eitjes.']
    ],
    why: [
      ['Zijn de wormpjes gevaarlijk?', 'Nee. Ze zijn alleen vervelend.'],
      ['Heb ik ze van een hond of kat?', 'Nee, deze wormpjes leven alleen in mensen.'],
      ['Zijn het regenwormen?', 'Nee, die wonen in de tuin. Deze zijn zo dun als een draadje.'],
      ['Komt het omdat ik vies ben?', 'Nee! Heel veel kinderen hebben ze wel eens.']
    ],
    quiz: [
      ['Hoe komen de wormpjes in je buik?', ['Je slikt kleine eitjes in', 'Ze springen erin', 'Via je oor'], 'De eitjes plakken aan je vingers.'],
      ['Wanneer jeukt het het meest?', ['’s Nachts', 'Tijdens de lunch', 'In de sneeuw'], 'Dan legt de worm haar eitjes.'],
      ['Wat helpt?', ['Handen wassen en korte nagels', 'Krabben', 'Snoep'], 'Dan komen er geen eitjes in je mond.']
    ],
    adult: { tip: 'Houd het luchtig: geen schaamte, geen schuld. Mebendazol koop je bij drogist of apotheek, vanaf 2 jaar, met een herhaling na twee weken. Was de handen voor het eten en beddengoed op 60 graden. Je kind mag naar school.', help: 'Overleg eerst met de huisarts of apotheek bij een kind jonger dan 2, of als je zwanger bent of borstvoeding geeft. Bel de huisarts als de wormpjes na twee kuren blijven of er anders uitzien.', src: ['Thuisarts: mijn kind heeft wormpjes', 'https://www.thuisarts.nl/wormpjes-aarsmaden/mijn-kind-heeft-wormpjes-aarsmaden'] }
  },
  {
    id: 'hand-foot-mouth', group: 'ill', spot: null, short: 'Hand-voet-mondziekte',
    q: 'Waarom heb ik blaasjes op mijn handen en voeten?',
    steps: [
      ['Vlekjes op drie plekken', 'Eerst heb je een beetje koorts. Dan komen er kleine blaasjes: in je mond, op je handen en op je voeten.', 'De naam zegt het al: hand-voet-mondziekte. Vooral kleine kinderen krijgen het.'],
      ['Een virus op reis', 'Het virus springt van kind naar kind, door hoesten, kwijl, speelgoed en handen.', 'Het zit ook in de blaasjes en in poep. Zo gaat het snel rond op de opvang of op school.'],
      ['Eten prikt', 'De blaasjes in je mond prikken als je eet, vooral bij sinaasappelsap.', 'Je bewakers zijn al bezig. Na een week, hooguit twee, is alles over. Er is geen medicijn voor en dat heb je ook niet nodig.'],
      ['Koud en zacht', 'Tik het virus weg! Koud water, vla of een waterijsje is fijn voor je mond.', 'Drinken is het belangrijkst. Eten kan wachten. Was vaak je handen, dan krijgt de baby van de buren het niet.']
    ],
    why: [
      ['Krijg ik dit van koeien?', 'Nee. Koeien hebben een andere ziekte die er een beetje op lijkt: mond-en-klauwzeer. Die krijg jij niet van een koe.'],
      ['Jeuken de blaasjes?', 'Meestal niet erg. Ze kunnen wel pijn doen. Laat ze dicht.'],
      ['Kunnen mijn nagels eraf vallen?', 'Soms laat een nagel na een paar weken los. Dat doet geen pijn en er groeit een nieuwe.'],
      ['Kan ik het nog een keer krijgen?', 'Ja, want er zijn verschillende virussen die het veroorzaken.']
    ],
    quiz: [
      ['Waar komen de blaasjes?', ['Mond, handen en voeten', 'Alleen op je haar', 'In je schoenen'], 'Zo komt de ziekte aan haar naam.'],
      ['Wat is fijn in je mond?', ['Een waterijsje', 'Sinaasappelsap', 'Chips'], 'Koud en zacht prikt niet.'],
      ['Wat is het belangrijkst?', ['Drinken', 'Rennen', 'Kleuren'], 'Door te drinken droog je niet uit.']
    ],
    adult: { tip: 'Geef koude drankjes met een rietje, yoghurt en ijs. Paracetamol helpt tegen de pijn. Een kind dat zich goed voelt, mag naar school of opvang; vertel het daar wel.', help: 'Bel de huisarts als je kind minder dan de helft drinkt van normaal, weinig plast, suf is of blijft huilen. Ben je zwanger en bijna uitgerekend? Vraag je verloskundige of huisarts om advies.', src: ['Thuisarts: hand-voet-mondziekte', 'https://www.thuisarts.nl/hand-voet-mondziekte/mijn-kind-heeft-hand-voet-mondziekte'] }
  },
  {
    id: 'impetigo', group: 'ill', spot: null, short: 'Krentenbaard',
    q: 'Waarom heb ik gele korstjes bij mijn mond?',
    steps: [
      ['Honing op mijn gezicht?', 'Er zitten korstjes bij je neus of mond. Ze lijken op opgedroogde honing.', 'Dit heet krentenbaard. De korstjes lijken een beetje op krenten, vandaar die gekke naam!'],
      ['Bacteriën onder een krasje', 'Op je huid wonen bacteriën. Door een krasje of een kapotte neus komen ze naar binnen.', 'Daar maken ze kleine blaasjes. De blaasjes gaan stuk, het vocht droogt op en dat wordt een gele korst.'],
      ['Je vingers nemen het mee', 'Het vocht zit vol bacteriën. Raak je het aan en dan je arm, dan kan daar een nieuwe plek komen.', 'Het kan ook naar andere kinderen, via handen, handdoeken en speelgoed. Dus: afblijven.'],
      ['Schoonmaken en klaar', 'Tik de bacteriën weg! Was je handen, houd je nagels kort en gebruik de zalf.', 'De zalf maakt de bacteriën dood. Zonder zalf duurt het een tot drie weken. Je houdt er bijna nooit een litteken van over.']
    ],
    why: [
      ['Doet het pijn?', 'Meestal niet. Het kan een beetje jeuken.'],
      ['Mag ik de korstjes eraf halen?', 'Nee, dan krijgen de bacteriën een nieuwe deur.'],
      ['Mag ik naar school?', 'Ja. Vertel het wel aan je juf of meester en was vaak je handen.'],
      ['Is het echte honing?', 'Nee! Niet aan likken, dus.']
    ],
    quiz: [
      ['Waardoor komen de korstjes?', ['Bacteriën in je huid', 'Honing', 'Krenten'], 'Ze komen binnen door een krasje.'],
      ['Hoe komt het op een nieuwe plek?', ['Met je vingers', 'Met het vliegtuig', 'Door te zingen'], 'Het vocht zit vol bacteriën.'],
      ['Wat helpt?', ['Zalf en schone handen', 'Peuteren', 'Handdoeken delen'], 'De zalf maakt de bacteriën dood.']
    ],
    adult: { tip: 'Geef je kind een eigen handdoek, was vaak de handen en houd de nagels kort. Gebruik geen alcohol, jodium of pleisters. Smeer de zalf en was daarna je eigen handen.', help: 'Neem contact op met de huisarts als je denkt aan krentenbaard; een foto sturen kan helpen. Bel ook als het na 3 dagen zalf niet beter gaat, en dezelfde dag als je kind ziek is of 38 graden koorts of meer heeft.', src: ['Thuisarts: mijn kind heeft krentenbaard', 'https://www.thuisarts.nl/krentenbaard/mijn-kind-heeft-krentenbaard'] }
  },
  {
    id: 'food-allergy', group: 'ill', spot: null, short: 'Voedselallergie',
    q: 'Waarom mag mijn vriendje geen pinda’s?',
    steps: [
      ['Geen noten, alsjeblieft', 'Op een feestje vraagt je vriendje altijd: zitten hier pinda’s in?', 'Sommige kinderen hebben een allergie. Voor pinda’s, noten, melk, ei, vis of iets anders.'],
      ['De bewakers vergissen zich', 'Pinda’s zijn niet gevaarlijk. Maar de bewakers van je vriendje denken: help, een vijand!', 'Ze onthouden het eten. Als ze het weer zien, slaan ze meteen groot alarm.'],
      ['Groot alarm', 'Dan krijg je jeuk, bulten, een dikke lip of buikpijn. Of je kunt moeilijk ademen.', 'Soms is het alarm zo groot dat het hele lijf meedoet. Dat is gevaarlijk, dus dan moet iedereen snel helpen.'],
      ['Hoe help jij?', 'Tik het eten met noten weg! Vraag het altijd voor je iets uitdeelt.', 'Sommige kinderen hebben een speciale pen met medicijn bij zich. Kan je vriendje niet goed ademen? Roep meteen een groot mens.']
    ],
    why: [
      ['Mag een heel klein beetje wel?', 'Nee. Voor sommige kinderen is een kruimel al te veel.'],
      ['Kan het overgaan?', 'Bij melk en ei vaak wel. Bij pinda’s en noten minder vaak.'],
      ['Is het hetzelfde als iets niet lusten?', 'Nee. Niet lusten is niet gevaarlijk. Een allergie kan dat wel zijn.'],
      ['Kan ik een allergie van iemand krijgen?', 'Nee, een allergie is niet besmettelijk.']
    ],
    quiz: [
      ['Wie vergissen zich?', ['De bewakers in het lijf', 'De kok', 'De pinda'], 'Ze denken dat het eten een vijand is.'],
      ['Wat doe je voor je eten deelt?', ['Eerst vragen', 'Je ogen dichtdoen', 'Het snel opeten'], 'Zo blijft je vriendje veilig.'],
      ['Je vriendje kan niet goed ademen. Wat nu?', ['Meteen een groot mens halen', 'Even wachten', 'Een grapje maken'], 'Elke minuut telt.']
    ],
    adult: { tip: 'Oefen het zinnetje “Stop, ik heb hulp nodig” en waar de pen ligt. Lees elke keer het etiket, want recepten veranderen. Vertel het op school, bij de club en op feestjes.', help: 'Moeilijk ademen, een hese stem, een dikke tong of keel, suf worden of flauwvallen? Prik meteen de allergie-pen in de buitenkant van het bovenbeen en bel daarna direct 112, ook als het beter lijkt te gaan.', src: ['Thuisarts: mijn kind heeft een voedselallergie', 'https://www.thuisarts.nl/overgevoelig-of-allergisch-voor-bepaald-voedsel/mijn-kind-heeft-voedsel-allergie'] }
  },
  {
    id: 'flu', group: 'ill', spot: null, short: 'Griep',
    q: 'Waarom doet alles pijn als ik griep heb?',
    steps: [
      ['Opeens heel ziek', '’s Ochtends was je nog aan het spelen. ’s Middags wil je alleen maar liggen.', 'Griep is anders dan een verkoudheid. Het komt snel en je voelt je ziek van top tot teen.'],
      ['Het griepvirus', 'Het griepvirus landt in je neus en keel. Daar maakt het duizenden kopieën.', 'Het draagt een jas die elk jaar verandert. Daarom herkennen je bewakers het niet en kun je weer griep krijgen.'],
      ['Van je bewakers krijg je spierpijn', 'Je bewakers roepen berichten door je hele lijf. Daardoor doen je armen en benen pijn en word je moe.', 'Dus het virus zit niet in je benen. Het is je eigen leger dat werkt. De berichten zetten ook de verwarming hoger: koorts.'],
      ['Rusten is jouw taak', 'Tik het virus weg! Slaap, drink en kruip onder een dekentje.', 'Je lijf heeft alle energie nodig voor het gevecht. De meeste kinderen zijn na een paar dagen tot een week beter. Je kunt nog wat langer moe zijn.']
    ],
    why: [
      ['Wat is het verschil met verkouden zijn?', 'Als je verkouden bent, heb je vooral een snotneus. Met griep ben je echt ziek.'],
      ['Waarom krijgen mensen een griepprik?', 'Die laat de nieuwe jas aan de bewakers zien. Dan zijn ze er klaar voor.'],
      ['Waarom heb ik geen trek?', 'Je lijf spaart zijn kracht. Drinken is nu belangrijker.'],
      ['Wanneer mag ik weer naar school?', 'Als de koorts weg is en je weer zin hebt om te spelen.']
    ],
    quiz: [
      ['Waarom doen je benen pijn?', ['Door de berichten van je bewakers', 'Door nieuwe schoenen', 'Door het bed'], 'Je leger roept door je hele lijf.'],
      ['Wat verandert het griepvirus elk jaar?', ['Zijn jas', 'Zijn schoenen', 'Zijn naambordje'], 'Daarom herkennen de bewakers het niet.'],
      ['Wat is nu jouw taak?', ['Rusten en drinken', 'Sporten', 'Opruimen'], 'Je lijf heeft zijn energie nodig.']
    ],
    adult: { tip: 'Laat je kind kiezen: bed, bank, verhaaltje. Geef vaak kleine slokjes. Paracetamol naar gewicht mag bij pijn of als je kind zich erg ziek voelt; de koorts zelf hoef je niet te verlagen. Geef kinderen nooit aspirine.', help: 'Bel direct als je kind snel of moeilijk ademt, moeilijk wakker wordt, een stijve nek heeft of vlekjes die je niet kunt wegdrukken, minder dan de helft drinkt, of na opknappen weer zieker wordt.', src: ['Thuisarts: mijn kind heeft koorts', 'https://www.thuisarts.nl/kind-met-koorts/mijn-kind-heeft-koorts'] }
  },
  {
    id: 'croup', group: 'ill', spot: null, short: 'Blafhoest',
    q: 'Waarom blaf ik ’s nachts als een hond?',
    steps: [
      ['Woef, woef!', 'Midden in de nacht word je wakker. Je hoest en het klinkt als een hond. Of een zeehond!', 'Dit heet pseudokroep. Vooral kleine kinderen krijgen het. Het klinkt enger dan het meestal is.'],
      ['Je strottenhoofd is dik', 'In je keel zit je strottenhoofd. Daar maak je je stem. Een verkoudheidsvirus heeft het dik gemaakt.', 'Kinderen hebben een smalle keel. Als het vel vanbinnen een klein beetje dik wordt, is er meteen veel minder plek voor lucht.'],
      ['Lucht door een klein gaatje', 'De lucht moet zich erdoor persen. Daardoor hoor je een ruw geluid als je inademt.', 'Als je huilt, adem je harder en knelt het nog meer. Rustig blijven helpt dus echt.'],
      ['Rustig en knus', 'Tik de enge wolkjes weg! Zit rechtop op schoot, met een verhaaltje en een slokje water.', 'Meestal is het na een paar uur over. De volgende nacht kan het terugkomen. Na twee of drie dagen is het echt weg.']
    ],
    why: [
      ['Waarom komt het ’s nachts?', 'Dan lig je plat en wordt je keel makkelijker dik. Je lijf maakt ’s nachts ook minder van zijn eigen medicijn tegen zwelling.'],
      ['Verander ik in een hond?', 'Nee! Als de zwelling weg is, komt je stem terug.'],
      ['Wat doet de dokter?', 'Als het nodig is, krijg je een drankje waardoor de zwelling minder wordt.'],
      ['Krijg ik het altijd?', 'Nee. Als je groeit, wordt je keel wijder. Na je zesde komt het bijna niet meer voor.']
    ],
    quiz: [
      ['Wat is er dik?', ['Je strottenhoofd', 'Je staart', 'Je tong'], 'Daardoor klinkt je hoest als blaffen.'],
      ['Waardoor adem je beter?', ['Rustig blijven', 'Hard huilen', 'Rennen'], 'Dan knelt de lucht minder.'],
      ['Hoe kun je het best zitten?', ['Rechtop op schoot', 'Op je kop', 'Onder het bed'], 'Rechtop is er meer plek.']
    ],
    adult: { tip: 'Jouw rust is het beste medicijn: til je kind op, praat zachtjes, kijk samen een filmpje. Van stomen is nooit bewezen dat het werkt. Gebruik nooit kokend water: dat geeft brandwonden.', help: 'Bel direct de huisarts of huisartsenspoedpost, of 112, als je kind erg moeilijk ademt, het vel tussen de ribben intrekt, piept bij het inademen, kwijlt, niet kan slikken, blauw of heel bleek wordt of suf is.', src: ['Thuisarts: mijn kind heeft pseudokroep', 'https://www.thuisarts.nl/pseudokroep/mijn-kind-heeft-pseudokroep'] }
  },
  {
    id: 'medicine', group: 'ill', spot: null, short: 'Medicijnen innemen',
    q: 'Waarom moet ik een medicijn nemen?',
    steps: [
      ['Bah, een lepel', 'Het drankje smaakt raar. Moet dat nou echt?', 'Medicijnen smaken vaak bitter. Daarom zit er soms aardbeiensmaak in.'],
      ['Een hulpje voor je bewakers', 'Meestal winnen je bewakers zelf. Soms kunnen ze een hulpje gebruiken.', 'Er zijn allerlei hulpjes: tegen pijn, tegen jeuk, tegen bacteriën. Elk hulpje heeft een eigen taak.'],
      ['Hoe weet het waar het heen moet?', 'Je slikt het door. Vanuit je buik gaat het in je bloed. En je bloed komt overal!', 'Het medicijn drijft langs elk stukje van je lijf. Alleen op de goede plek past het, zoals een sleutel in een slot.'],
      ['Slikken en klaar', 'Tik de bacteriën weg! Het medicijn helpt je bewakers.', 'Neem medicijnen altijd van een groot mens, nooit zelf. Te veel is gevaarlijk. Zegt de dokter een week, maak dan de week af.']
    ],
    why: [
      ['Waarom krijg ik geen medicijn als ik verkouden ben?', 'Dat komt door een virus. Antibiotica werken alleen tegen bacteriën. Je bewakers kunnen het zelf.'],
      ['Waarom mag ik het niet zelf pakken?', 'Hoeveel je krijgt, past bij je gewicht. Van te veel kun je heel ziek worden.'],
      ['Is een medicijn snoep?', 'Nee, nooit. Ook niet als het erop lijkt of zo smaakt.'],
      ['Wat als ik het heel vies vind?', 'Drink eerst iets kouds, of neem meteen daarna een hap van iets lekkers.']
    ],
    quiz: [
      ['Hoe reist een medicijn?', ['Door je bloed', 'Op de fiets', 'Door je haar'], 'Je bloed komt overal.'],
      ['Waartegen werken antibiotica?', ['Bacteriën', 'Virussen', 'Een slecht humeur'], 'Tegen een virus doen ze niets.'],
      ['Van wie krijg je medicijnen?', ['Van een groot mens', 'Van jezelf', 'Van je knuffel'], 'Te veel is gevaarlijk.']
    ],
    adult: { tip: 'Wees eerlijk: “het is vies en het duurt drie tellen”. Geef een keuze: lepel of spuitje, nu of na het verhaaltje. Meet af op gewicht met het bijgeleverde spuitje en berg alles veilig op.', help: 'Heeft je kind te veel genomen, of iets wat niet voor hem of haar was? Bel meteen de huisarts of huisartsenspoedpost, ook als er niets te zien is. Bel 112 bij sufheid of moeilijk ademen.', src: ['Thuisarts: mijn kind een pijnstiller geven', 'https://thuisarts.nl/pijn/ik-wil-mijn-kind-pijnstiller-geven'] }
  },
  {
    id: 'splinter', group: 'ouch', spot: null, short: 'Een splinter',
    q: 'Waarom doet een kleine splinter zo’n pijn?',
    steps: [
      ['Au, mijn vinger!', 'Je ging met je hand over het hout. Nu zit er iets in je vinger.', 'Een splinter is een klein scherp stukje hout. Het kan ook een doorn of een stukje glas zijn.'],
      ['Je vingers voelen alles', 'Je vingertoppen zitten vol voelertjes. Handig om te voelen, maar een splinter prikt daar flink.', 'In elke vingertop zitten duizenden voelertjes. Op je rug zijn het er veel minder. Daar zou een splinter minder pijn doen.'],
      ['De bewakers willen hem eruit', 'Je bewakers zien iets vreemds. Ze gaan eromheen staan en duwen.', 'Daardoor wordt het rood en dik. Blijft de splinter zitten, dan kan er wit pus komen. Vaak duwt je huid de splinter er uiteindelijk zelf uit.'],
      ['De pincet helpt', 'Tik de splinters eruit! Een groot mens trekt hem eruit met een schone pincet.', 'Trek rustig in de richting waarin hij erin ging. Spoel je vinger daarna met water en doe er een pleister op.']
    ],
    why: [
      ['Kan een splinter naar mijn hart reizen?', 'Nee, dat is een verhaaltje. Hij blijft op zijn plek tot hij eruit gaat.'],
      ['Waarom laten we hem niet zitten?', 'Er zitten bacteriën op. Je huid kan gaan ontsteken.'],
      ['Doet het pijn als hij eruit gaat?', 'Een klein prikje. Daarna voelt het meteen beter.'],
      ['Wat als hij te diep zit?', 'Dan haalt de dokter hem eruit. Die heeft daar goed gereedschap voor.']
    ],
    quiz: [
      ['Waarom doet een splinter in je vinger zo’n pijn?', ['Er zitten veel voelertjes', 'Je vinger is klein', 'Hout is heet'], 'Je vingertoppen voelen heel goed.'],
      ['Wat doen je bewakers?', ['Ze duwen hem eruit', 'Ze eten hout', 'Ze slapen'], 'Ze willen geen vreemde dingen in je lijf.'],
      ['Waarmee haal je hem eruit?', ['Een schone pincet', 'Je tanden', 'Een vork'], 'Met een schone pincet komen er geen bacteriën bij.']
    ],
    adult: { tip: 'Maak de pincet schoon met alcohol, zorg voor goed licht en laat je kind hardop tellen. Spoel daarna goed. Knijp niet: dan breekt de splinter of gaat hij dieper.', help: 'Ga naar de huisarts bij een diepe of grote splinter, glas, een splinter onder een nagel of bij het oog, of als de huid rood, warm of pusserig wordt. Vraag naar een tetanusprik als je kind niet alle prikken heeft gehad.', src: ['Etos: splinter in vinger of voet', 'https://www.etos.nl/advies/ehbo/splinter-in-vinger-of-voet/'] }
  },
  {
    id: 'blister', group: 'ouch', spot: null, short: 'Een blaar',
    q: 'Waarom zit er een bubbel op mijn hiel?',
    steps: [
      ['Nieuwe schoenen, lange wandeling', 'Je nieuwe schoenen zijn prachtig. Maar nu brandt je hiel.', 'Je krijgt een blaar als er iets steeds op dezelfde plek wrijft: een schoen, een hark, het klimrek.'],
      ['Twee laagjes laten los', 'Je huid heeft laagjes, net als een boterham met beleg. Door het wrijven laat het bovenste laagje los.', 'De bovenste laag gaat mee met je schoen en de laag eronder blijft bij je voet. Tot ze elkaar loslaten.'],
      ['Een waterkussentje', 'Je lijf vult het gat met water. Zo’n kussentje beschermt de nieuwe huid.', 'Onder het kussentje bouwt je lijf nieuwe huid, lekker schoon en nat. Na ongeveer een week droogt de oude huid en valt eraf.'],
      ['Laat hem dicht', 'Tik om pleisters op de blaren te plakken!', 'Het velletje is de beste pleister die er is. Prik het niet door. Plak er een zachte pleister op en draag een tijdje andere schoenen.']
    ],
    why: [
      ['Wat zit er in de bubbel?', 'Helder vocht uit je bloed. In een bloedblaar zit ook een beetje bloed.'],
      ['Waarom mag ik hem niet doorprikken?', 'Dan is er een gaatje waar bacteriën door kunnen. En het doet meer pijn.'],
      ['Wat als hij vanzelf opengaat?', 'Spoel met water, laat het losse vel zitten en plak er een pleister op.'],
      ['Waarom hebben gitaarspelers harde vingers?', 'Als je vaak wrijft, maakt je huid zichzelf dikker. Dat heet eelt.']
    ],
    quiz: [
      ['Hoe krijg je een blaar?', ['Door wrijven', 'Door slapen', 'Door lachen'], 'Door het wrijven laten de laagjes los.'],
      ['Wat doet het water?', ['Het beschermt de nieuwe huid', 'Het geeft plantjes water', 'Je krijgt er dorst van'], 'Het is een klein kussentje.'],
      ['Wat is het beste?', ['Hem dicht laten', 'Hem doorprikken', 'Het vel eraf trekken'], 'Het velletje is een pleister van jezelf.']
    ],
    adult: { tip: 'Wrijf twee lapjes over elkaar om te laten zien hoe laagjes schuiven. Voorkom blaren met schoenen die passen, droge sokken en een pleister vóór een lange wandeling.', help: 'Bel de huisarts als er pus in de blaar zit, als de huid eromheen rood en warm is, als er zomaar blaren komen, of na een verbranding, zonnebrand of allergische reactie.', src: ['NHS: blaren (Engels)', 'https://www.nhs.uk/conditions/blisters/'] }
  },
  {
    id: 'bumped-head', group: 'ouch', spot: null, short: 'Een bult op mijn hoofd',
    q: 'Waarom krijg ik een bult als ik mijn hoofd stoot?',
    steps: [
      ['Bonk!', 'Je rent tegen de tafel. Bonk! En daar is een bult, zo groot als een ei.', 'Het lijkt of er iets groeit. Maar het is alleen een zakje vocht onder je huid.'],
      ['Het kan nergens anders heen', 'Onder de huid van je hoofd zit hard bot. Kleine bloedbuisjes gaan stuk en het bloed kan alleen omhoog.', 'Op je bovenbeen zit een zachte spier. Daar verspreidt het bloed zich en krijg je een blauwe plek. Op je hoofd wordt het een bult.'],
      ['Je hersenen dragen een helm', 'Je schedel is een harde helm. Daarin drijven je hersenen in een laagje water.', 'Zo kunnen je hersenen tegen een stootje. Bij een harde klap kunnen ze door elkaar geschud worden. Dat heet een hersenschudding. Dan moet je rusten.'],
      ['Koelen', 'Tik de pijnsterren weg! Houd er iets kouds op, met een doekje ertussen.', 'Door de kou worden de buisjes smal en lekt er minder. Na een paar dagen is de bult weg. Vertel altijd aan een groot mens dat je je hoofd hebt gestoten.']
    ],
    why: [
      ['Zijn mijn hersenen stuk als ik een bult heb?', 'Meestal niet. De bult zit aan de buitenkant van je schedel.'],
      ['Waarom stellen ze me steeds vragen?', 'Ze willen zien of je hersenen goed werken. Geef maar gewoon antwoord.'],
      ['Mag ik gaan slapen?', 'Ja. Als je moe bent, mag je slapen. Een groot mens houdt je in de gaten.'],
      ['Waarom moet ik een fietshelm op?', 'De helm gaat stuk, zodat je hoofd heel blijft.']
    ],
    quiz: [
      ['Waarom komt de bult naar buiten?', ['Eronder zit hard bot', 'Hij wil de zon zien', 'Je hoofd is leeg'], 'Het bloed kan niet naar binnen.'],
      ['Wat beschermt je hersenen?', ['Je schedel', 'Je oren', 'Je muts'], 'Dat is een harde helm van bot.'],
      ['Wat houd je erop?', ['Iets kouds in een doek', 'Een hete pan', 'Een magneet'], 'Door kou stopt het lekken.']
    ],
    adult: { tip: 'Koel hooguit 10 minuten, met een doek ertussen. Let de eerste 2 uur goed op en laat je kind 24 uur niet alleen. Je hoeft je kind ’s nachts niet steeds wakker te maken.', help: 'Bel 112 als je kind bewusteloos is of schokt. Bel direct de huisarts bij braken, hoofdpijn die erger wordt, sufheid, vreemd gedrag, dubbel zien, vocht uit oor of neus, of een val van meer dan een meter.', src: ['Thuisarts: mijn kind is op het hoofd gevallen', 'https://www.thuisarts.nl/val-of-klap-op-hoofd/mijn-kind-is-op-hoofd-gevallen-of-heeft-klap-op-hoofd-gehad-tot-16-jaar'] }
  },
  {
    id: 'wasp-sting', group: 'ouch', spot: null, short: 'Een wespensteek',
    q: 'Waarom doet een wespensteek zo’n pijn?',
    steps: [
      ['Bzzz… AU!', 'Een wesp landt op je limonade. Je zwaait met je armen en… au!', 'Een wesp is niet boos op jou. Hij steekt als hij schrikt of vastzit.'],
      ['Een naald met gif', 'Achter aan een wesp zit een holle naald. Daardoor gaat een druppeltje gif in je huid.', 'Het gif laat je voelertjes “pijn!” roepen. Een bij heeft haakjes aan haar angel, dus die blijft in je huid zitten. Een wesp kan nog een keer steken.'],
      ['Rood en dik', 'Je bewakers rennen naar het gif. Je huid wordt rood, dik en gaat jeuken.', 'Na een paar uur is de pijn minder. De jeuk kan een paar dagen blijven. Dan hebben je bewakers al het gif opgeruimd.'],
      ['Angel eruit, dan koelen', 'Tik de wespen weg! Haal de angel er snel uit en leg er iets kouds op.', 'Volgende keer: blijf stil en loop rustig weg. Kijk in je beker voor je drinkt en gebruik een rietje.']
    ],
    why: [
      ['Gaan bijen dood als ze steken?', 'Honingbijen wel. Hun angel blijft achter. Wespen niet.'],
      ['Waarom houden wespen van limonade?', 'Ze zijn dol op suiker, vooral aan het eind van de zomer.'],
      ['Waar zijn wespen goed voor?', 'Ze vangen veel vliegen en muggen, en ze helpen bloemen.'],
      ['Waarom heeft mijn vriendin er een pen voor?', 'Sommige mensen zijn allergisch. In de pen zit een medicijn dat heel snel helpt.']
    ],
    quiz: [
      ['Waarom steekt een wesp?', ['Hij schrikt', 'Hij heeft honger', 'Hij wil spelen'], 'Hij denkt dat er gevaar is.'],
      ['Wat komt er in je huid?', ['Een druppeltje gif', 'Honing', 'Limonade'], 'Door het gif doet het pijn.'],
      ['Wat doe je als er een wesp komt?', ['Stil blijven en weglopen', 'Naar hem slaan', 'Gillen'], 'Dan schrikt hij niet.']
    ],
    adult: { tip: 'Haal een angel zo snel mogelijk weg, met je vingers, een pincet of door te schrapen. Koel ongeveer 10 minuten. Een gel tegen jeuk kan helpen. Controleer buiten bekers en blikjes.', help: 'Bel direct 112 bij moeilijk ademen, een dikke tong of keel, duizeligheid of flauwvallen, of bulten over het hele lijf. Bel ook meteen bij een steek in mond of keel, of bij heel veel steken.', src: ['Thuisarts: gestoken door een insect', 'https://www.thuisarts.nl/gestoken-door-insect/ik-ben-gestoken-door-insect'] }
  },
  {
    id: 'tick-bite', group: 'ouch', spot: null, short: 'Een teek',
    q: 'Waarom zoeken we teken na het buitenspelen?',
    steps: [
      ['Een verstekeling', 'Je hebt in het hoge gras gespeeld. Thuis kijkt iemand in je knieholtes.', 'We zoeken teken. Die zijn zo klein als een maanzaadje of een speldenknop.'],
      ['Een teek wacht in het gras', 'Een teek kan niet springen of vliegen. Hij zit op een grasspriet en pakt je vast als je langsloopt.', 'Hij kruipt naar een warm, zacht plekje: je knieholte, oksel of lies, achter je oor of op je hoofd.'],
      ['Hij drinkt en laat niet los', 'De teek bijt en drinkt bloed. Je voelt er niets van, want hij verdooft je huid.', 'In sommige teken zit een bacterie waar je ziek van wordt: de ziekte van Lyme. Hoe eerder de teek eruit is, hoe kleiner de kans.'],
      ['Eruit ermee!', 'Tik de teken weg! Een groot mens trekt hem er rustig uit met een pincet.', 'Pak hem vlak bij je huid vast en trek recht omhoog. Schrijf de datum op de kalender. Dan kijk je drie maanden lang af en toe naar de plek.']
    ],
    why: [
      ['Is een teek een insect?', 'Nee, hij heeft acht poten. Hij is familie van de spin.'],
      ['Waarom wordt hij zo dik?', 'Hij vult zich met bloed, als een ballon. Hij kan zo groot worden als een erwt.'],
      ['Mag ik nog in het bos spelen?', 'Ja, graag zelfs! Kijk jezelf daarna wel na.'],
      ['Wat als het kopje blijft zitten?', 'Dat is niet erg. Het komt er vanzelf uit, net als een splinter.']
    ],
    quiz: [
      ['Waar wachten teken?', ['In gras en struiken', 'In je bed', 'In de koelkast'], 'Ze pakken je vast als je langsloopt.'],
      ['Wanneer controleer je jezelf?', ['Na het buitenspelen', 'Met Kerst', 'Nooit'], 'Hoe eerder hij eruit is, hoe beter.'],
      ['Hoe haal je een teek eruit?', ['Rustig met een pincet', 'Met nagellak', 'Met boter'], 'Geen olie, alcohol of zeep op de teek.']
    ],
    adult: { tip: 'Maak er een spelletje van: de “tekencheck” van top tot teen, in bad. Gebruik geen olie, alcohol of zeep op de teek. Maak daarna de huid schoon, noteer de datum en maak een foto.', help: 'Bel de huisarts als de teek langer dan 24 uur vastzat of als weghalen niet lukt. Bel ook bij een rode ring of vlek die groeit, koorts, pijn in gewrichten of een scheef gezicht, tot drie maanden later.', src: ['Thuisarts: ik heb een teek', 'https://www.thuisarts.nl/teek/ik-heb-teek'] }
  },
  {
    id: 'sprained-ankle', group: 'ouch', spot: null, short: 'Een verzwikte enkel',
    q: 'Waarom is mijn enkel zo dik?',
    steps: [
      ['Oeps, verzwikt!', 'Je landt verkeerd en je voet klapt om. Au!', 'Je enkel verzwikken gebeurt bij sporten heel vaak.'],
      ['Elastieken om je botten', 'Je botten zitten aan elkaar met stevige banden. Als je je voet verdraait, rekt zo’n band te ver uit.', 'Die banden houden je enkel stevig, maar laten hem ook bewegen. Soms zit er een klein scheurtje in.'],
      ['Een dikke enkel is een bouwplaats', 'Er komt extra bloed en vocht om te repareren. Daarom wordt je enkel dik en warm, en later blauw.', 'De zwelling doet pijn, dus loop je voorzichtig. Precies wat de band nodig heeft om te genezen.'],
      ['Eerst rust, dan bewegen', 'Tik om de pijnlijke plekken te koelen!', 'Leg je voet hoog en koel hem met een doek ertussen. Doet het minder pijn, ga dan rustig lopen. Van bewegen wordt de band weer sterk.']
    ],
    why: [
      ['Is hij gebroken?', 'Meestal niet. Als je er helemaal niet op kunt staan, moet een dokter kijken.'],
      ['Waarom wordt mijn voet blauw?', 'Bloed uit kleine buisjes zakt naar je voet. Dat gaat vanzelf weg.'],
      ['Hoelang duurt het?', 'Lopen gaat vaak na een of twee weken weer goed. Echt sporten duurt langer.'],
      ['Waarom moet ik oefeningen doen?', 'Dan leert je enkel weer balanceren en verzwik je hem minder vaak.']
    ],
    quiz: [
      ['Wat wordt uitgerekt?', ['Een band tussen je botten', 'Je sok', 'Je veter'], 'Die banden houden je botten bij elkaar.'],
      ['Waarom wordt hij dik?', ['Er komt vocht om te repareren', 'Je hebt te veel gegeten', 'Je voet groeit'], 'Je lijf stuurt bloed en vocht.'],
      ['Wat doe je eerst?', ['Rusten en koelen', 'Erop springen', 'Dansen'], 'Dan komt de band tot rust.']
    ],
    adult: { tip: 'Leg de voet hoog, koel met een doek ertussen en geef paracetamol bij pijn. Laat je kind na een paar dagen weer gewoon lopen en oefen samen op één been staan.', help: 'Bel direct de huisarts als je kind geen vier stappen kan zetten, als de voet scheef staat, gevoelloos of koud is, of als drukken op het bot veel pijn doet. Bel ook als het na 4 dagen niet beter is.', src: ['Thuisarts: verzwikte enkel', 'https://www.thuisarts.nl/verzwikte-enkel/ik-heb-mijn-enkel-verzwikt'] }
  },
  {
    id: 'nettles', group: 'ouch', spot: null, short: 'Brandnetels',
    q: 'Waarom prikken brandnetels?',
    steps: [
      ['Au, die plant!', 'Je liep langs een groene plant. Nu prikt en brandt je been.', 'Dat was een brandnetel. Hij groeit vaak langs paadjes en sloten.'],
      ['Een plant met naalden', 'Op de blaadjes staan kleine haartjes van glas. Ze breken af als je ze aanraakt.', 'Elk haartje is een naaldje met sap erin. De brandnetel doet dat zodat dieren hem niet opeten.'],
      ['Van het sap krijg je bultjes', 'Het sap gaat je huid in. Je krijgt witte bultjes met rood eromheen, en die jeuken.', 'In het sap zit een stofje dat je bewakers ook gebruiken om alarm te slaan. Dus denkt je huid: gevaar!'],
      ['Water en wachten', 'Tik de brandharen weg! Spoel met koud water, niet wrijven.', 'Door wrijven gaan de naaldjes dieper. Na een paar uur, hooguit een dag, is het weg. Een weegbree- of zuringblad voelt koel, maar niemand heeft bewezen dat het echt werkt.']
    ],
    why: [
      ['Kun je brandnetels eten?', 'Ja! Gekookt zijn de naaldjes zacht. Grote mensen maken er soep van.'],
      ['Waarom houden vlinders van brandnetels?', 'Hun rupsen eten de blaadjes. Ze kruipen voorzichtig tussen de haartjes door.'],
      ['Waarom tintelt het de volgende dag nog?', 'Het sap werkt een tijdje door. Het gaat vanzelf weg.'],
      ['Prikken brandnetels door mijn broek?', 'Door een dikke bijna niet. Een lange broek is slim in hoog gras.']
    ],
    quiz: [
      ['Wat zit er op een brandnetelblad?', ['Kleine naaldjes', 'Tandjes', 'Heet water'], 'In elk haartje zit sap.'],
      ['Waarom prikt een brandnetel?', ['Zodat dieren hem niet eten', 'Voor de grap', 'Hij heeft het koud'], 'Zo beschermt hij zichzelf.'],
      ['Wat doe je eerst?', ['Spoelen met koud water', 'Hard wrijven', 'Meer brandnetels plukken'], 'Dan spoelen de haartjes weg.']
    ],
    adult: { tip: 'Spoel, dep droog en koel. Met plakband haal je de laatste haartjes eruit. Een gel tegen jeuk mag. Wijs de plant samen aan, dan herkent je kind hem de volgende keer.', help: 'Bel de huisarts als de uitslag over het hele lijf gaat of na een of twee dagen niet weg is. Bel 112 bij moeilijk ademen of een dik gezicht. Dat komt heel zelden voor.', src: ['Woodland Trust: brandnetels (Engels)', 'https://www.woodlandtrust.org.uk/blog/2019/05/why-do-nettles-sting/'] }
  },
  {
    id: 'mouth-ulcer', group: 'ouch', spot: null, short: 'Een aft in mijn mond',
    q: 'Waarom heb ik een zeer plekje in mijn mond?',
    steps: [
      ['Au, dat prikt!', 'Je hapt in een sinaasappel en… au! Er zit een zeer plekje in je wang.', 'Het is een wit plekje met een rode rand. Het heet een aft. Een op de vijf kinderen heeft er wel eens last van.'],
      ['Een gaatje in het velletje', 'In je mond zit een heel dun, zacht velletje. Op één plek is een stukje weg.', 'Misschien beet je op je wang of schoot je tandenborstel uit. Maar vaak weet niemand waar het van komt.'],
      ['Waarom het zo prikt', 'Het plekje is open. Zuur en zout eten komt meteen bij je voelertjes.', 'Op je knie komt een korstje. In je natte mond kan dat niet, dus blijft het plekje een tijdje open.'],
      ['Zacht en geduldig', 'Tik het prikkende eten weg! Eet iets zachts en drink met een rietje.', 'Het velletje in je mond groeit snel. Binnen twee weken is het genezen, zonder litteken.']
    ],
    why: [
      ['Kan ik er iemand mee aansteken?', 'Nee, dat kan niet. Het is geen koortslip.'],
      ['Moet ik toch mijn tanden poetsen?', 'Ja, maar zachtjes, met een zachte borstel.'],
      ['Waarom bijt ik steeds op dezelfde plek?', 'Hij is dik, dus steekt hij uit. Kauw een tijdje langzaam.'],
      ['Wat is een koortslip dan?', 'Dat is een blaasje op je lip, door een virus. Die is wel besmettelijk.']
    ],
    quiz: [
      ['Wat is een aft?', ['Een open plekje', 'Een tand', 'Een snoepje'], 'Er is een stukje dun vel weg.'],
      ['Wat prikt erg?', ['Sinaasappel', 'Yoghurt', 'Water'], 'Zuur eten komt bij je voelertjes.'],
      ['Hoelang duurt het?', ['Een tot twee weken', 'Een uur', 'Een jaar'], 'Het velletje in je mond groeit snel.']
    ],
    adult: { tip: 'Vermijd zuur, pittig en hard eten. Een verdovende mondgel (lidocaïne) van de apotheek kan voor het eten helpen; lees hoe vaak het mag. Kijk of een beugel of scherpe tand schuurt.', help: 'Bel de huisarts als de aft na 2 weken niet weg is, als er steeds nieuwe komen, als je kind ziek is met 38 graden koorts of meer, of bijna niet drinkt.', src: ['Thuisarts: mijn kind heeft aften', 'https://www.thuisarts.nl/aften/mijn-kind-heeft-aften'] }
  },
  {
    id: 'growing-pains', group: 'ouch', spot: null, short: 'Groeipijn',
    q: 'Waarom doen mijn benen ’s avonds pijn?',
    steps: [
      ['Wakker met zere benen', 'Je hebt de hele dag gerend. Nu lig je in bed en je benen doen pijn.', 'Het zit in allebei je benen, vaak in je kuiten, schenen of bovenbenen. Dat noemen we groeipijn.'],
      ['Komt het echt door groeien?', 'Dat is grappig: waarschijnlijk niet! Kinderen die snel groeien, hebben het niet vaker.', 'Niemand weet precies hoe het komt. Dokters denken dat benen moe worden van al dat rennen en springen.'],
      ['’s Ochtends is het weg', '’s Morgens spring je uit bed en is het over.', 'Zo weet je dat het groeipijn is: ’s avonds doet het pijn, overdag kun je alles.'],
      ['Wrijf het weg', 'Tik op de zere plekken om ze te masseren!', 'Masseren, een warm kussen en een knuffel helpen het best. Het kan een paar jaar komen en gaan. Dan stopt het vanzelf.']
    ],
    why: [
      ['Kan ik mijn botten horen groeien?', 'Nee, daarvoor groeien ze veel te langzaam en te stil.'],
      ['Word ik dan heel lang?', 'Nee. Hoe lang je wordt, hangt vooral af van je ouders.'],
      ['Mag ik gewoon sporten?', 'Ja! Sporten is niet slecht voor je benen.'],
      ['Waarom helpt wrijven?', 'Je huid stuurt een fijn bericht, en dat duwt het pijnbericht opzij.']
    ],
    quiz: [
      ['Wanneer komt groeipijn?', ['’s Avonds en ’s nachts', 'Tijdens het ontbijt', 'Alleen als het regent'], '’s Ochtends is het weg.'],
      ['Wat helpt?', ['Wrijven en warmte', 'Springen', 'Helemaal niets'], 'Warm en zacht maakt de pijn rustig.'],
      ['Waar voel je het?', ['In allebei je benen', 'In je haar', 'In één oor'], 'Het zit altijd in allebei je benen.']
    ],
    adult: { tip: 'Neem het serieus, maar blijf rustig: wrijven, warm kussen, verhaaltje. Af en toe paracetamol mag. Een vast ritueel voor het slapen helpt om weer in slaap te vallen.', help: 'Ga naar de huisarts als de pijn maar in één been zit, als hij er overdag of ’s ochtends ook is, als je kind mank loopt, of bij zwelling, roodheid, vlekjes, koorts, moeheid of afvallen.', src: ['Thuisarts: groeipijn', 'https://www.thuisarts.nl/groeipijn'] }
  },
  {
    id: 'side-stitch', group: 'ouch', spot: null, short: 'Steken in mijn zij',
    q: 'Waarom krijg ik steken in mijn zij als ik ren?',
    steps: [
      ['Au, mijn zij!', 'Je rent hard en opeens voel je een steek in je zij.', 'Kinderen krijgen vaker steken dan grote mensen. Het is vervelend, maar niet gevaarlijk.'],
      ['Schudden in je buik', 'Als je rent, hotst alles in je buik mee. Vooral als je net hebt gegeten.', 'Je maag, je lever en je darmen hangen in je buik. Een volle maag is zwaar en zwiept harder.'],
      ['Een dun vlies dat wrijft', 'Om je buik zit een dun, glad vlies. Dokters denken dat daar iets langs wrijft en dat het dan steekt.', 'Niemand weet het zeker. Het is zo’n gewoon ding dat de wetenschap nog niet helemaal heeft opgelost.'],
      ['Adem en doe rustig aan', 'Tik de stekende pijltjes weg! Loop een stukje, adem diep en druk met je hand op de plek.', 'Na een paar minuten is het weg. Wacht de volgende keer een uur of twee na een grote maaltijd en drink kleine slokjes in plaats van een vol glas.']
    ],
    why: [
      ['Is er iets stuk?', 'Nee, er is niets stuk. Het gaat helemaal weg.'],
      ['Waarom heb ik het niet als ik fiets?', 'Op de fiets hotst je buik minder.'],
      ['Hebben topsporters het ook?', 'Ja! De meeste hardlopers hebben het wel eens.'],
      ['Helpt het om te trainen?', 'Ja. Als je vaker rent, krijg je het meestal minder.']
    ],
    quiz: [
      ['Wat hotst mee als je rent?', ['Alles in je buik', 'Je oren', 'Je schaduw'], 'Vooral als je maag vol is.'],
      ['Wat helpt?', ['Wandelen en diep ademen', 'Harder rennen', 'Een groot glas drinken'], 'Dan komt je buik tot rust.'],
      ['Wanneer krijg je het eerder?', ['Vlak na het eten', 'Na het slapen', 'In bad'], 'Een volle maag is zwaar.']
    ],
    adult: { tip: 'Oefen samen: langzaam uitademen terwijl je naar de zere kant buigt. Begin rustig en plan een maaltijd twee uur voor het sporten, met hooguit iets kleins ertussen.', help: 'Ga naar de huisarts als de pijn na rusten blijft, komt zonder rennen, heel hevig is, of samengaat met koorts, braken, pijn op de borst, benauwdheid of flauwvallen.', src: ['The Conversation: steken in je zij (Engels)', 'https://theconversation.com/where-do-side-stitches-come-from-234111'] }
  },
  {
    id: 'muscle-ache', group: 'ouch', spot: null, short: 'Spierpijn',
    q: 'Waarom zijn mijn benen stijf na de sportdag?',
    steps: [
      ['Lopen als een robot', 'Gisteren was het sportdag. Vandaag ga je de trap af als een robot.', 'Spierpijn begint vaak pas de volgende dag. De tweede dag is meestal het ergst.'],
      ['Spieren zijn bundels draadjes', 'Een spier is een bundel van duizenden draadjes. Ze trekken aan je botten, zoals de touwtjes van een marionet.', 'Je hebt meer dan zeshonderd spieren. Zelfs om te lachen gebruik je er een paar.'],
      ['Piepkleine scheurtjes', 'Als je veel meer doet dan normaal, komen er piepkleine scheurtjes in de draadjes.', 'Dat klinkt erg, maar het is normaal. Je lijf repareert ze en maakt de draadjes meteen een beetje dikker.'],
      ['Sterker dan eerst', 'Tik om de draadjes te repareren!', 'Rustig bewegen, een warm bad en slaap helpen. Na een paar dagen is het over en kan je spier meer dan eerst.']
    ],
    why: [
      ['Is spierpijn slecht?', 'Nee. Je lijf is aan het bouwen. Doe wel een paar dagen rustig aan.'],
      ['Waarom doet het niet meteen pijn?', 'De reparatieploeg moet eerst komen. Daarvan wordt het stijf en pijnlijk.'],
      ['Helpt rekken?', 'Het voelt fijn, maar het gaat er niet sneller van over.'],
      ['Wat is kramp?', 'Dan knijpt een spier en laat hij niet los. Trek je tenen omhoog, dan ontspant hij.']
    ],
    quiz: [
      ['Wanneer doet het het meest pijn?', ['Een dag of twee later', 'Tijdens de race', 'Een maand later'], 'De reparatieploeg heeft tijd nodig.'],
      ['Waar is een spier van gemaakt?', ['Bundels draadjes', 'Rubberballen', 'Zand'], 'De draadjes trekken aan je botten.'],
      ['Wat gebeurt er na de reparatie?', ['De spier is sterker', 'Hij is weg', 'Hij wordt blauw'], 'Zo werkt trainen.']
    ],
    adult: { tip: 'Bekijk samen een stukje gekookte kip: je ziet de draadjes. Blijf rustig bewegen, neem een warme douche en bouw langzaam op. Een pijnstiller is zelden nodig.', help: 'Bel de huisarts bij hevige pijn, een dikke of harde spier, donkerbruine plas, een kind dat niet wil lopen, of pijn met koorts. Ga ook als het na een week niet over is.', src: ['The Conversation: spierpijn (Engels)', 'https://theconversation.com/why-do-our-muscles-ache-after-a-workout-236280'] }
  },
  {
    id: 'dry-lips', group: 'ouch', spot: null, short: 'Droge lippen',
    q: 'Waarom zijn mijn lippen kapot?',
    steps: [
      ['Lachen doet pijn', 'Het is winter. Je lacht en… au, je lip scheurt.', 'Misschien heb je ook een rode rand om je mond. Dat hebben veel kinderen als het koud is.'],
      ['Lippen hebben geen vetmakertjes', 'De huid van je lippen is heel dun. Er zitten geen vetmakertjes in, dus hij droogt snel uit.', 'Op andere plekken smeert je huid zichzelf in. Je lippen kunnen dat niet. Wind, kou en de verwarming halen het water eruit.'],
      ['Van likken wordt het erger', 'Je lippen voelen droog, dus je likt eraan. Dat is even fijn. Dan droogt het spuug op en neemt nog meer water mee.', 'Spuug is gemaakt om eten te verteren. Het prikkelt ook de dunne huid van je lippen.'],
      ['Een jasje voor je lippen', 'Tik om lippenbalsem op de scheurtjes te smeren!', 'Vette balsem zonder geur of smaak is het best. Smaakt hij naar aardbei, dan ga je weer likken! Drink genoeg en draag buiten een sjaal.']
    ],
    why: [
      ['Waarom zijn lippen rood?', 'De huid is zo dun dat je het bloed erdoorheen ziet.'],
      ['Mag ik de velletjes eraf trekken?', 'Nee, dan wordt het scheurtje groter. Van balsem wordt het zacht en dan laat het vanzelf los.'],
      ['Waarom prikt mijn lip van zoute chips?', 'Het zout komt in het scheurtje, bij je voelertjes.'],
      ['Kunnen mijn lippen verbranden in de zon?', 'Ja. Neem in de zon en in de sneeuw een balsem met zonnefilter.']
    ],
    quiz: [
      ['Wat hebben je lippen niet?', ['Vetmakertjes', 'Kleur', 'Gevoel'], 'Daarom kunnen ze zichzelf niet insmeren.'],
      ['Wat gebeurt er als je likt?', ['Ze worden nog droger', 'Ze worden blauw', 'Ze groeien'], 'Het spuug droogt op en neemt water mee.'],
      ['Wat helpt?', ['Vette balsem', 'Citroen', 'Wind'], 'Een laagje vet houdt het water binnen.']
    ],
    adult: { tip: 'Zet een potje gewone vaseline bij het bed en in de jaszak. Vaak smeren werkt beter dan “niet likken” zeggen. Leid af met een slokje water.', help: 'Vraag de apotheek of huisarts om advies als het na twee weken niet beter is, bij gele korstjes of blaasjes, of als de mondhoeken kapot blijven.', src: ['Cleveland Clinic: droge lippen (Engels)', 'https://my.clevelandclinic.org/health/diseases/22005-chapped-lips'] }
  },
  {
    id: 'farts', group: 'body', spot: null, short: 'Scheten',
    q: 'Waarom laat ik scheten?',
    steps: [
      ['Prrrt!', 'Daar gaat er een: een scheet. Iedereen lacht. Maar iedereen doet het!', 'Koningen, juffen en zelfs je oma laten scheten. De meeste mensen doen dat tien tot twintig keer per dag.'],
      ['Waar de lucht vandaan komt', 'Als je eet, slik je lucht in. En in je darmen maken kleine helpers gas.', 'In je darmen wonen miljarden goede bacteriën. Ze eten wat jij niet kunt verteren, zoals het velletje van een boon. Er blijft gas over.'],
      ['Waarom het stinkt en geluid maakt', 'Het meeste gas ruikt nergens naar. Een heel klein beetje ruikt naar rotte eieren.', 'Het geluid komt doordat het gas langs een kringspiertje moet. Dat gaat trillen, net als het tuitje van een ballon.'],
      ['Laat maar gaan', 'Tik op de gasbellen! Een scheet laten is gezond.', 'Als je hem ophoudt, kun je buikpijn krijgen. Doe het op de wc of een stukje verderop, dat is beleefd. En glipt er een uit: zeg gewoon sorry.']
    ],
    why: [
      ['Laten dieren ook scheten?', 'Heel veel dieren wel. Koeien en honden zijn er goed in.'],
      ['Waarom moet ik scheten laten van bonen?', 'In bonen zit een soort suiker die alleen je bacteriën kunnen eten. Daar maken ze veel gas van.'],
      ['Kun je een scheet zien?', 'Alleen in bad. Dan worden het bubbels.'],
      ['Is het stout?', 'Nee, het hoort bij je lijf. Maar het is aardig om het te doen waar niemand het hoeft te ruiken.']
    ],
    quiz: [
      ['Wie maken het gas in je darmen?', ['Goede bacteriën', 'Ballonnetjes', 'Kikkers'], 'Ze eten wat er van je eten over is.'],
      ['Waarom maakt een scheet geluid?', ['Een kringspiertje trilt', 'Er zit een trompet in', 'De lucht is boos'], 'Net als het tuitje van een ballon.'],
      ['Wie laten er scheten?', ['Iedereen', 'Alleen jongens', 'Niemand'], 'Ook de juf en je oma.']
    ],
    adult: { tip: 'Lach er samen om en spreek iets af: “op de wc, of sorry zeggen”. Rustig eten en minder prik geven minder gas. Van gezonde vezels kan het in het begin juist wat meer zijn.', help: 'Ga naar de huisarts bij veel gas met steeds terugkerende buikpijn, een dikke buik, bloed in de poep, langdurige diarree of slecht groeien.', src: ['KidsHealth: scheten (Engels)', 'https://kidshealth.org/NortonChildrens/en/kids/fart.html'] }
  },
  {
    id: 'burps', group: 'body', spot: null, short: 'Boeren',
    q: 'Waarom moet ik boeren?',
    steps: [
      ['Buuurp!', 'Je drinkt limonade met prik en… boer! Die was hard.', 'Een boer is lucht die uit je maag terug naar boven komt.'],
      ['Je slikt lucht in', 'Bij elke hap en slok slik je een beetje lucht in. In prik zitten ook belletjes.', 'Als je schrokt, praat of lacht onder het eten, slik je nog meer in. De lucht verzamelt zich boven in je maag, want lucht is licht.'],
      ['Het luikje gaat open', 'Boven aan je maag zit een deurtje. Als er te veel lucht is, gaat het even open.', 'De lucht schiet omhoog langs je keel. Je keel gaat trillen en dan hoor je het: boer!'],
      ['Minder boeren', 'Tik de luchtbellen weg! Eet rustig en drink zonder prik.', 'Een boer lucht op, want er komt ruimte. In sommige landen is een boer na het eten een compliment. Hier zeggen we: pardon!']
    ],
    why: [
      ['Waarom moeten baby’s een boertje doen?', 'Ze slikken veel lucht in bij het drinken. Ze kunnen nog niet rechtop zitten, dus een groot mens helpt.'],
      ['Waarom smaakt een boer soms zuur?', 'Er kwam een beetje maagsap mee omhoog. Dat sap is zuur.'],
      ['Kunnen astronauten boeren?', 'Ja, maar in de ruimte drijft lucht niet naar boven. Dus komt er eten mee, een natte boer. Bah!'],
      ['Wat is het verschil met een scheet?', 'Een boer gaat omhoog, een scheet omlaag. Een boer is vooral lucht die je hebt ingeslikt.']
    ],
    quiz: [
      ['Wat is een boer?', ['Lucht uit je maag', 'Een kikker', 'Een hoestje'], 'Die lucht slikte je eerst in.'],
      ['Waar moet je meer van boeren?', ['Drinken met prik', 'Water uit de kraan', 'Slapen'], 'Er zitten veel belletjes in.'],
      ['Wat zeg je na een boer?', ['Pardon', 'Gefeliciteerd', 'Welterusten'], 'Dat is beleefd.']
    ],
    adult: { tip: 'Schud een flesje bruiswater en draai het open: zo gaat het in je maag. Rustig aan tafel eten en geen rietjes of kauwgom geeft minder lucht.', help: 'Ga naar de huisarts als boeren samengaat met pijn, vaak overgeven, moeite met slikken of afvallen.', src: ['KidsHealth: boeren (Engels)', 'https://kidshealth.org/en/kids/burp.html'] }
  },
  {
    id: 'pee', group: 'body', spot: null, short: 'Plassen',
    q: 'Waarom moet ik plassen, en waarom is het geel?',
    steps: [
      ['Ik moet plassen!', 'Je wiebelt van het ene been op het andere. Je moet naar de wc, nu!', 'Je plast zo’n vier tot zeven keer per dag. Het is water dat je lijf niet meer nodig heeft.'],
      ['Twee wasmachines', 'In je rug zitten twee nieren. Ze wassen je bloed, de hele dag door.', 'Al je bloed gaat er elke dag heel vaak doorheen. Wat goed is, gaat terug. Wat afval is, gaat er met water uit: plas.'],
      ['Een ballon die volloopt', 'De plas druppelt in je blaas. Als die vol is, stuurt hij een bericht: ga!', 'Je blaas is een rekbare ballon. Het bericht gaat naar je hersenen. Die beslissen wanneer het kraantje opengaat.'],
      ['Waarom geel?', 'Oud bloed maakt een gele kleurstof. Tik op de druppels en drink wat!', 'Als je veel drinkt, is je plas lichtgeel, als limonade. Drink je te weinig, dan is hij donker, als appelsap. Dan is het tijd voor water.']
    ],
    why: [
      ['Waarom ruikt plas anders na asperges?', 'In asperges zit een stofje. Je lijf maakt daar een gek geurtje van.'],
      ['Waarom was mijn plas roze?', 'Van rode bietjes misschien? Heb je die niet gegeten, zeg het dan tegen een groot mens.'],
      ['Waarom moet ik plassen als ik water hoor?', 'Je hersenen denken bij dat geluid aan plassen. Grappig hè?'],
      ['Is ophouden slecht?', 'Een keertje kan best. Niet de hele dag, want dan kunnen er bacteriën groeien.']
    ],
    quiz: [
      ['Wat wast je bloed?', ['Je nieren', 'Je maag', 'Je hart'], 'Ze zitten in je rug.'],
      ['Wat betekent donkergele plas?', ['Meer drinken', 'Meer slapen', 'Meer rennen'], 'Er zit te weinig water in.'],
      ['Waar wacht je plas?', ['In je blaas', 'In je knie', 'In je maag'], 'Dat is een rekbare ballon.']
    ],
    adult: { tip: 'Laat je kind de kleur bekijken: lichtgeel is goed. Ga op vaste tijden naar de wc, voeten plat, zonder haast. Laat een druk spelend kind het niet urenlang ophouden.', help: 'Bel de huisarts als plassen pijn doet, als de plas rood of bruin is zonder bietjes, bij koorts erbij, als je kind 12 uur niet heeft geplast, of opeens heel veel drinkt en plast.', src: ['Ask Dr. Universe: plassen (Engels)', 'https://askdruniverse.wsu.edu/2024/10/24/makes-pee-bad-get-rid/'] }
  },
  {
    id: 'yawning', group: 'body', spot: null, short: 'Gapen',
    q: 'Waarom moet ik gapen als jij gaapt?',
    steps: [
      ['Aaaah…', 'Je mond gaat wijd open, je ademt diep in en je ogen gaan tranen.', 'Een gaap duurt ongeveer zes tellen. Als hij begint, kun je hem bijna niet meer stoppen.'],
      ['Moe of verveeld', 'Je gaapt vaak als je slaap hebt, net wakker bent of je verveelt.', 'Wetenschappers weten niet zeker waarom. Misschien koelt een gaap je hersenen, of helpt hij om wakker te worden en op te letten.'],
      ['Een gaap springt over', 'Als je iemand ziet gapen, doe jij het ook! Zelfs als je erover leest.', 'Kleine kinderen hebben dat nog niet. Het begint als je een jaar of vier, vijf bent. Dan leer je voelen wat anderen voelen. Je krijgt het het snelst van mensen van wie je houdt.'],
      ['Vang de gapen', 'Tik op de gapers! Moest jij ook gapen?', 'Gaap je ’s avonds veel? Dan zegt je lijf iets: tijd om naar bed te gaan.']
    ],
    why: [
      ['Gapen dieren ook?', 'Ja: honden, katten, vissen en zelfs slangen. Honden kunnen het van mensen overnemen!'],
      ['Gapen baby’s in de buik?', 'Ja, dat kun je zien op een echo.'],
      ['Waarom gaan mijn ogen tranen?', 'Je wangen drukken op de tranenmakertjes.'],
      ['Waarom moet ik een hand voor mijn mond doen?', 'Dat is beleefd. En niemand hoeft naar je amandelen te kijken.']
    ],
    quiz: [
      ['Wanneer gaap je vaak?', ['Als je slaap hebt', 'Als je niest', 'Als je zwemt'], 'Een gaap hoort vaak bij moe zijn.'],
      ['Wat is er bijzonder aan gapen?', ['Het springt over op anderen', 'Het is blauw', 'Het heeft een smaak'], 'Je gaapt als je iemand ziet gapen.'],
      ['Wie gapen er nog meer?', ['Honden en katten', 'Stoelen', 'Bomen'], 'Heel veel dieren gapen.']
    ],
    adult: { tip: 'Doe een proefje aan tafel: doe alsof je gaapt en tel wie er meedoet. De hele ochtend gapen betekent vaak te weinig slaap. Kinderen van 6 tot 12 hebben 9 tot 12 uur nodig, jongere meer.', help: 'Gapen kan geen kwaad. Ga naar de huisarts als je kind overdag heel slaperig blijft ondanks genoeg slaap, of hard snurkt met stiltes in de ademhaling.', src: ['The Conversation: gapen (Engels)', 'https://theconversation.com/curious-kids-why-do-i-need-to-yawn-when-someone-else-yawns-235040'] }
  },
  {
    id: 'dizzy', group: 'body', spot: null, short: 'Duizelig zijn',
    q: 'Waarom word ik duizelig als ik rondjes draai?',
    steps: [
      ['Draai maar rond', 'Je draait tot je in het gras valt. En de wereld draait gewoon door!', 'Dat is gek, want jij ligt helemaal stil.'],
      ['Drie hoepeltjes in je oor', 'Diep in je oor zitten drie kleine hoepeltjes met water erin. Die voelen hoe je hoofd beweegt.', 'In het water staan haartjes. Als je draait, buigt het water de haartjes om. Dan weten je hersenen: we draaien.'],
      ['Het water stopt niet', 'Jij stopt, maar het water draait nog even door. Net als in een kopje waarin je hebt geroerd.', 'Je hersenen krijgen het bericht “we draaien nog!”. Je ogen zeggen “nee, we liggen stil”. Van die warboel word je duizelig.'],
      ['Wacht en kijk', 'Tik de duizelsterren weg! Kijk naar één plekje dat stilstaat.', 'Na zo’n twintig tellen is het water weer rustig. Dansers draaien hun hoofd steeds snel naar één vast punt. Dat is hun trucje.']
    ],
    why: [
      ['Waarom word ik soms duizelig als ik opsta?', 'Je bloed moet even omhoogklimmen naar je hoofd. Sta wat langzamer op en drink genoeg.'],
      ['Worden schaatsers duizelig?', 'Ja, maar ze hebben zo veel geoefend dat hun hersenen er bijna geen last van hebben.'],
      ['Kunnen katten duizelig worden?', 'Ja. Zij hebben dezelfde hoepeltjes.'],
      ['Waarom word ik misselijk van draaien?', 'De warboel in je hersenen maakt ook je maag in de war.']
    ],
    quiz: [
      ['Waar zitten de hoepeltjes?', ['In je oor', 'In je buik', 'In je voeten'], 'Ze zitten er diep in, met water erin.'],
      ['Wat draait er door?', ['Het water in de hoepeltjes', 'Het gras', 'Je neus'], 'Net als thee in een kopje.'],
      ['Wat helpt?', ['Naar één plek kijken', 'Nog een keer draaien', 'Springen'], 'Dan komen je hersenen tot rust.']
    ],
    adult: { tip: 'Roer in een kop thee met een paar blaadjes en stop: het water gaat door. Draai alleen op gras, niet bij een tafel. Heeft je kind genoeg gegeten en gedronken?', help: 'Ga naar de huisarts bij duizeligheid die steeds terugkomt zonder draaien, of met slechter horen of flauwvallen. Bel direct bij hevige hoofdpijn, moeite met lopen of praten, of na een klap op het hoofd.', src: ['The Conversation: duizelig na draaien (Engels)', 'https://theconversation.com/curious-kids-when-i-stop-spinning-why-do-i-feel-dizzy-and-the-world-looks-like-its-tilting-154559'] }
  },
  {
    id: 'belly-button', group: 'body', spot: null, short: 'Mijn navel',
    q: 'Waarom heb ik een navel?',
    steps: [
      ['Een kuiltje', 'Midden op je buik zit een grappig kuiltje. Waar is dat voor?', 'Je gebruikt het nergens meer voor. Het is een aandenken aan de tijd dat je in mama’s buik zat.'],
      ['Een rietje naar mama', 'In de buik kon je niet eten. Eten en lucht kwamen door een koord.', 'Dat is de navelstreng. Het ene eind zat aan jouw buik. Het andere aan de placenta, een soort koek vol bloed die de baby voedt.'],
      ['Knip!', 'Toen je geboren was, kon je ademen en drinken. Het koord was niet meer nodig en werd doorgeknipt.', 'Jij voelde er niets van en mama ook niet. In het koord zit geen gevoel. Het stompje droogde op en viel er na een of twee weken af.'],
      ['Iedereen heeft er een', 'Tik de pluisjes uit de navel! Ik, jij en de hond hebben er een.', 'Bij sommigen zit hij naar binnen, bij anderen naar buiten. Zo is je huid genezen. Maak hem in bad zachtjes schoon en droog hem goed.']
    ],
    why: [
      ['Waar komt navelpluis vandaan?', 'Van je kleren. Kleine haartjes duwen de draadjes het kuiltje in.'],
      ['Kan mijn navel losgaan?', 'Nee, hij zit stevig dicht. Er kan niets uit vallen.'],
      ['Hebben dieren een navel?', 'Ja, als ze in een buik zijn gegroeid: honden, katten en walvissen. Door de vacht zie je hem bijna niet.'],
      ['Hebben vogels een navel?', 'Bijna niet. Een kuiken groeit in een ei met zijn eten ernaast. Het heeft maar even een klein plekje.']
    ],
    quiz: [
      ['Wat is je navel?', ['Een litteken van de navelstreng', 'Een knoop', 'Een muggenbult'], 'Daar zat je koord vast.'],
      ['Wat kwam er door het koord?', ['Eten en zuurstof', 'Speelgoed', 'Muziek'], 'Zo kan een baby groeien.'],
      ['Deed het knippen pijn?', ['Nee', 'Ja, heel erg', 'Alleen ’s nachts'], 'In het koord zit geen gevoel.']
    ],
    adult: { tip: 'Bekijk samen een babyfoto of echo. Een vraag over de navel wordt vaak “waar komen baby’s vandaan?”. Antwoord kort en eerlijk, en wacht op de volgende vraag.', help: 'Ga naar de huisarts als de navel rood, nat of pijnlijk is of stinkt, of als er een bobbel zit die hard is en pijn doet.', src: ['KidsHealth: je navel (Engels)', 'https://kidshealth.org/en/kids/navel.html'] }
  },
  {
    id: 'wrinkly-fingers', group: 'body', spot: null, short: 'Rimpelvingers',
    q: 'Waarom krijg ik rimpelvingers in bad?',
    steps: [
      ['Omavingers!', 'Je zit al heel lang in bad. Kijk, je vingertoppen zijn gerimpeld als rozijnen.', 'Het begint na een minuut of vijf, of iets later. Het gebeurt alleen bij je vingers en je tenen.'],
      ['Niet door water op te zuigen', 'Vroeger dachten mensen dat je huid water opzuigt. Maar je lijf doet het expres!', 'Hoe we dat weten? Als de zenuw naar een vinger kapot is, rimpelt die vinger niet in het water.'],
      ['De buisjes worden smal', 'Je zenuwen zeggen: knijpen! De bloedbuisjes in je vingertoppen worden smal en de huid zakt in.', 'Dan komen er plooien, zoals in een ballon die leegloopt. Je hersenen en zenuwen regelen dat dus helemaal zelf.'],
      ['Grip als een autoband', 'Tik op de natte knikkers! Met rimpels pak je natte dingen beter vast.', 'Door de plooien kan het water weglopen, net als door de groeven in een band of onder je schoen. Dat was vroeger waarschijnlijk handig om eten uit het water te pakken.']
    ],
    why: [
      ['Gaat het weer weg?', 'Ja, zo’n twintig minuten na je bad zijn ze weer glad.'],
      ['Waarom rimpelt mijn buik niet?', 'Alleen de huid van vingers en tenen kan dit trucje.'],
      ['Doet het pijn?', 'Nee. Je huid is alleen wat zachter. Smeer wat crème als hij droog voelt.'],
      ['Hebben apen het ook?', 'Ja, bij sommige apen rimpelen de vingers in water ook.']
    ],
    quiz: [
      ['Wie regelt de rimpels?', ['Je zenuwen', 'De zeep', 'Het badeendje'], 'Ze maken de bloedbuisjes smal.'],
      ['Waar zijn de rimpels goed voor?', ['Meer grip op natte dingen', 'Oud lijken', 'Sneller zwemmen'], 'Ze werken als de groeven in een band.'],
      ['Waar krijg je ze?', ['Aan vingers en tenen', 'Op je neus', 'Op je buik'], 'Alleen die huid kan het.']
    ],
    adult: { tip: 'Doe de test: pak knikkers uit een bak water, eerst met gladde en dan met gerimpelde vingers. Wat gaat sneller? Na een lang bad is een beetje crème fijn voor de huid.', help: 'Dit is heel normaal. Overleg met de huisarts als vingers in de kou vaak wit, blauw of pijnlijk worden, of als de huid kapotgaat en open blijft.', src: ['Scientific American: rimpelvingers (Engels)', 'https://www.scientificamerican.com/article/why-do-our-fingers-and-toes-wrinkle-during-a-bath/'] }
  },
  {
    id: 'snoring', group: 'body', spot: null, short: 'Snurken',
    q: 'Waarom snurkt papa?',
    steps: [
      ['Grrr… zzz…', 'Een zaag? Een beer? Nee, het is papa. Hij slaapt.', 'Heel veel mensen snurken. Kinderen ook, vooral als ze verkouden zijn.'],
      ['Je keel wordt slap', 'Als je slaapt, rusten al je spieren. De zachte stukjes in je keel hangen dan ook slap.', 'Achter in je mond hangt een zacht flapje met een staartje: de huig. Zoek hem maar eens in de spiegel!'],
      ['Ze wapperen in de wind', 'De lucht gaat in en uit. De zachte stukjes wapperen, als een vlag in de wind. Dat is snurken.', 'Hoe smaller de weg, hoe harder het geluid. Van een verstopte neus, dikke amandelen of op je rug liggen wordt de weg smaller.'],
      ['Wat helpt?', 'Tik de snurken weg! Draai je op je zij.', 'Op je zij zakt je tong niet zo snel naar achteren. Ben je verkouden, snuit dan eerst je neus. Grote mensen snurken minder zonder bier of wijn.']
    ],
    why: [
      ['Waarom hoort papa zichzelf niet?', 'Zijn hersenen zetten geluiden uit die ze kennen. En hij slaapt echt.'],
      ['Snurken dieren?', 'Ja, honden met een platte neus zijn kampioen.'],
      ['Kun je snurken als je wakker bent?', 'Voor de grap wel. Maar vanzelf gebeurt het alleen in je slaap.'],
      ['Is snurken gevaarlijk?', 'Meestal niet. Stopt iemand steeds even met ademen, dan moet een dokter kijken.']
    ],
    quiz: [
      ['Wat wappert er als je snurkt?', ['Zachte stukjes in je keel', 'Je oren', 'De gordijnen'], 'Ze wapperen als een vlag.'],
      ['Wanneer snurken kinderen vaak?', ['Als ze verkouden zijn', 'Als ze blij zijn', 'Op school'], 'Dan is de weg smaller.'],
      ['Wat kan helpen?', ['Op je zij liggen', 'Op je rug liggen', 'Slapen met een muts'], 'Dan zakt je tong niet naar achteren.']
    ],
    adult: { tip: 'Af en toe snurken bij een verkoudheid is normaal. Spoel een verstopte neus met zout water en laat je kind op de zij slapen. Rook in huis maakt het erger.', help: 'Ga naar de huisarts als je kind de meeste nachten hard snurkt, stopt met ademen of naar lucht hapt, onrustig slaapt, of overdag moe, boos of afgeleid is. Een filmpje van de slaap helpt de dokter.', src: ['NHS: snurken bij kinderen (Engels)', 'https://www.what0-18.nhs.uk/parentscarers/common-health-conditions/snoringobstructive-sleep-apnoea'] }
  },
  {
    id: 'shivering', group: 'body', spot: null, short: 'Rillen',
    q: 'Waarom ril ik als ik het koud heb?',
    steps: [
      ['Brrrr!', 'Je komt uit het zwembad. Je tanden klapperen en je hele lijf trilt.', 'Dat doe je niet expres. Je kunt er ook niet zomaar mee stoppen.'],
      ['Een thermometer in je hoofd', 'In je hersenen zit een kleine thermostaat. Die wil dat je lijf 37 graden blijft.', 'Net als de verwarming thuis. Wordt het binnen te koud, dan moet er iets gebeuren.'],
      ['Trillen maakt warmte', 'Je spieren knijpen heel snel: aan, uit, aan, uit. Daar word je warm van.', 'Spieren die werken, maken warmte. Daarom krijg je het ook warm van rennen. Als je rilt, ren je eigenlijk op de plaats!'],
      ['Weer warm worden', 'Tik de ijskristallen weg! Afdrogen, aankleden, muts op, bewegen.', 'Natte huid wordt veel sneller koud dan droge. Dus eerst afdrogen, dan kleren aan en iets warms drinken.']
    ],
    why: [
      ['Waarom ril ik als ik koorts heb?', 'Je thermostaat staat dan hoger. Je lijf denkt dat het te koud is en gaat trillen.'],
      ['Waarom worden mijn lippen blauw?', 'Je bloed gaat naar binnen, om je hart en buik warm te houden.'],
      ['Waarom hebben pinguïns het niet koud?', 'Ze hebben een dikke laag vet en dichte veren, en ze kruipen lekker bij elkaar.'],
      ['Waarom ril ik als iets eng is?', 'Dan spannen je spieren zich, klaar om te rennen.']
    ],
    quiz: [
      ['Waarom ril je?', ['Om warm te worden', 'Voor de lol', 'Om in slaap te vallen'], 'Spieren die werken, maken warmte.'],
      ['Hoe warm wil je lijf zijn?', ['Ongeveer 37 graden', 'Ongeveer 5 graden', 'Ongeveer 100 graden'], 'Daar zorgt je thermostaat voor.'],
      ['Wat doe je eerst na het zwemmen?', ['Afdrogen', 'IJs eten', 'In de wind liggen'], 'Natte huid wordt snel koud.']
    ],
    adult: { tip: 'Spring samen een minuut op en neer en voel hoe warm je wordt. Bij kou zijn een paar dunne laagjes beter dan één dikke, met een muts en droge sokken.', help: 'Bel 112 als een heel koud kind ophoudt met rillen, suf wordt, onduidelijk praat of struikelt. Trek natte kleren uit en pak je kind warm in. Bel de huisarts bij rillen met koorts als je kind erg ziek is.', src: ['The Conversation: rillen (Engels)', 'https://theconversation.com/curious-kids-why-do-we-shiver-when-we-feel-cold-222863'] }
  },
  {
    id: 'blushing', group: 'body', spot: null, short: 'Blozen',
    q: 'Waarom word ik rood als iedereen kijkt?',
    steps: [
      ['Iedereen kijkt!', 'De juf zegt je naam en opeens gloeien je wangen.', 'Je wordt rood als je verlegen of trots bent, of betrapt wordt. Alleen mensen blozen. Geen enkel dier doet dat.'],
      ['Je lijf wordt wakker', 'Je hersenen denken: o jee, iedereen ziet me! Ze sturen een stofje waar je klaarwakker van wordt.', 'Dat heet adrenaline. Je hart gaat sneller kloppen en misschien voel je het ook in je buik.'],
      ['De bloedbuisjes gaan open', 'De bloedbuisjes in je wangen gaan wijd open. Er stroomt meer warm bloed in en dat zie je.', 'In je gezicht zitten veel buisjes vlak onder de huid. Bij een donkere huid zie je het minder, maar je voelt de warmte net zo goed.'],
      ['Het gaat weer weg', 'Tik de rode vlekken weg! Adem langzaam uit en ga gewoon door.', 'Na een paar minuten zijn je wangen weer gewoon. Hoe minder je erover piekert, hoe sneller het gaat.']
    ],
    why: [
      ['Kan ik het stoppen?', 'Niet expres. Je lijf doet het vanzelf. Diep ademhalen helpt om rustig te worden.'],
      ['Vinden anderen het erg?', 'Nee. Mensen vinden iemand die bloost vaak juist extra aardig en eerlijk.'],
      ['Waarom word ik rood van rennen?', 'Dat is iets anders. Je lijf laat dan warmte weg door je huid.'],
      ['Blozen baby’s?', 'Niet van verlegenheid. Dat begint als je weet wat anderen kunnen denken, rond je vierde of vijfde.']
    ],
    quiz: [
      ['Waarom worden je wangen rood?', ['Er stroomt meer bloed door', 'Iemand heeft ze geverfd', 'Je at tomaten'], 'De buisjes gaan wijd open.'],
      ['Wie kunnen er blozen?', ['Alleen mensen', 'Alleen honden', 'Vissen'], 'Geen enkel dier doet het.'],
      ['Wat helpt?', ['Langzaam uitademen', 'Je adem inhouden', 'Wegrennen'], 'Dan komt je lijf tot rust.']
    ],
    adult: { tip: 'Zeg niet “kijk, je bloost!”: dan wordt het erger. Vertel over een keer dat jij zelf rood werd. Oefen kleine dappere dingen, zoals zelf een ijsje bestellen.', help: 'Praat met de huisarts of school als je kind school, vriendjes of feestjes vermijdt uit verlegenheid of angst. Rode vlekken met jeuk, zwelling of benauwdheid zijn iets anders: dat kan een allergie zijn.', src: ['The Conversation: blozen (Engels)', 'https://theconversation.com/explainer-why-do-we-blush-25827'] }
  },
  {
    id: 'pins-needles', group: 'body', spot: null, short: 'Een slapende voet',
    q: 'Waarom slaapt mijn voet?',
    steps: [
      ['Mijn voet is weg!', 'Je zat lang op je voet. Je staat op en hij voelt als een blok hout.', 'En dan komt het: duizenden kleine prikjes! We zeggen dat je voet “slaapt”. Maar slapen doet hij niet echt.'],
      ['Draden in je been', 'Door je been lopen draden naar je hersenen. Dat zijn zenuwen. Ze vertellen wat je voet voelt.', 'Overal in je lijf zitten zenuwen. De langste loopt van je rug naar je teen.'],
      ['De draad zit klem', 'Je zit op de draad. De berichten kunnen er niet goed door.', 'Het is net als op een tuinslang staan. Als je opstaat, gaat de draad weer werken, een beetje rommelig. Dat geeft die prikjes.'],
      ['Maak hem wakker', 'Tik de prikjes weg! Wiebel met je tenen en stamp zachtjes.', 'Na een minuut of twee doet alles het weer. De prikjes zijn een handige waarschuwing: ga anders zitten!']
    ],
    why: [
      ['Is het gevaarlijk?', 'Nee, niet als het binnen een paar minuten weg is.'],
      ['Waarom heb ik het ’s nachts in mijn arm?', 'Je lag op je arm. Schud ermee en het gaat over.'],
      ['Waarom moet ik voorzichtig opstaan?', 'Je voelt je voet niet goed, dus je kunt struikelen.'],
      ['Wat is het telefoonbotje?', 'Een zenuw in je elleboog, vlak onder je huid. Als je hem stoot, tintelt het tot in je pink.']
    ],
    quiz: [
      ['Wat zit er klem?', ['Een zenuw', 'Een sok', 'Een teen'], 'Een zenuw is een draad voor berichten.'],
      ['Wat helpt?', ['Bewegen', 'Langer stilzitten', 'Roepen'], 'Dan kunnen de berichten er weer door.'],
      ['Wat vertellen de prikjes?', ['Ga anders zitten', 'Ga slapen', 'Eet iets'], 'Het is een handige waarschuwing.']
    ],
    adult: { tip: 'Knik een tuinslang om te laten zien wat er gebeurt. Laat je kind vaak anders gaan zitten en niet lang op de voeten. Wacht met lopen of fietsen tot het gevoel terug is.', help: 'Ga naar de huisarts als het vaak zomaar gebeurt of niet weggaat. Bel 112 bij plotselinge gevoelloosheid of slapte aan één kant, een scheve mond of moeite met praten.', src: ['Ask Dr. Universe: een slapende voet (Engels)', 'https://askdruniverse.wsu.edu/2020/10/02/why-do-we-get-pins-and-needles-when-we-dont-move-for-a-long-time/'] }
  },
  {
    id: 'tickle', group: 'body', spot: null, short: 'Kietelen',
    q: 'Waarom kan ik mezelf niet kietelen?',
    steps: [
      ['Hahaha, stop!', 'Iemand kietelt je buik en je rolt over de grond van het lachen.', 'Je lacht, maar je trekt ook weg. Kietelen is leuk en vervelend tegelijk.'],
      ['Je huid houdt de wacht', 'Overal in je huid zitten voelertjes. Een zachte aanraking kan een beestje zijn!', 'Je kunt het slechtst tegen kietelen op zachte plekken: onder je voeten, in je oksels, op je buik en in je nek. Die plekken moet je beschermen.'],
      ['Je hersenen weten het al', 'Probeer het maar bij jezelf. Er gebeurt niets! Je hersenen weten al wat je hand gaat doen.', 'Achter in je hoofd zit een stukje hersenen dat alles voorspelt wat je doet. Het zegt: dat ben ik zelf maar. En dan gaat de kietel uit.'],
      ['Het kietelspel', 'Tik de kietelveren weg! En stop meteen als iemand stop zegt.', 'Voor kietelen heb je een verrassing nodig. Dus altijd twee mensen. Je lijf is van jou: jij zegt wanneer het genoeg is.']
    ],
    why: [
      ['Waarom lach ik als ik het niet leuk vind?', 'Lachen gaat vanzelf als je gekieteld wordt. Daarom telt “stop” altijd, ook als je lacht.'],
      ['Kun je dieren kietelen?', 'Ja, apen gaan lachen, en ratten piepen zo hoog dat wij het niet horen.'],
      ['Waarom kunnen sommige mensen er goed tegen?', 'Ieders huid en hersenen zijn anders. En als je chagrijnig bent, voel je het minder.'],
      ['Kan ik mijn gehemelte kietelen?', 'Een beetje, met je tong! Dat lukt vaak beter dan bij je buik.']
    ],
    quiz: [
      ['Waarom kun je jezelf niet kietelen?', ['Je hersenen weten wat er komt', 'Je handen zijn te klein', 'Je slaapt'], 'Er is geen verrassing.'],
      ['Waar kietelt het vaak?', ['Onder je voeten', 'Op je nagels', 'In je haarpunten'], 'Dat is zachte, gevoelige huid.'],
      ['Wat doe je als iemand stop zegt?', ['Meteen stoppen', 'Nog even doorgaan', 'Harder lachen'], 'Iedereen is baas over zijn eigen lijf.']
    ],
    adult: { tip: 'Spreek een stopwoord af en houd je eraan, ook als je kind lacht. Zo leer je op een makkelijke manier dat je kind baas is over het eigen lijf.', help: 'Tegen kietelen niet kunnen is gezond. Ga naar de huisarts als een stuk huid niets voelt, blijft tintelen, of als zachtjes aanraken echt pijn doet.', src: ['Ask Dr. Universe: kietelen (Engels)', 'https://askdruniverse.wsu.edu/2024/10/31/why-cant-we-tickle-ourselves/'] }
  },
  {
    id: 'blinking', group: 'body', spot: null, short: 'Knipperen',
    q: 'Waarom knipperen mijn ogen?',
    steps: [
      ['Knipper, knipper', 'Kijk eens naar iemand. Om de paar tellen gaan de ogen heel even dicht.', 'Je knippert ongeveer vijftien tot twintig keer per minuut. Dat is duizenden keren per dag en je merkt het niet eens.'],
      ['Ruitenwissers', 'Je oogleden zijn de ruitenwissers van je ogen. Ze smeren tranen uit en vegen stof weg.', 'Tranen zijn niet alleen om te huilen. Er zit altijd een dun laagje op je oog. Dat houdt je oog nat, schoon en glad.'],
      ['Als je niet knippert', 'Je oog droogt uit. Het prikt en alles wordt wazig.', 'Doe maar eens wie het langst kan staren! Na een halve minuut prikken je ogen en wint je lijf: knipper.'],
      ['Geef je ogen pauze', 'Tik het stof weg! Kijk af en toe ver weg.', 'Als je naar een scherm kijkt, knipper je veel minder. Daar worden je ogen moe van. Kijk even naar buiten en knipper expres.']
    ],
    why: [
      ['Waarom zie ik geen zwart als ik knipper?', 'Je hersenen vullen het gat op. Ze doen alsof er niets gebeurde.'],
      ['Waar zijn wimpers voor?', 'Ze vangen stof en zand en waarschuwen als er iets dichtbij komt.'],
      ['Knipperen vissen?', 'De meeste niet. Hun ogen zijn al nat. Veel haaien hebben wel een speciaal ooglid.'],
      ['Waarom knipper ik als er een bal komt?', 'Dat is een reflex. Je lijf beschermt je oog sneller dan jij kunt denken.']
    ],
    quiz: [
      ['Wat doen je oogleden?', ['Ze smeren tranen uit', 'Ze maken licht', 'Ze luisteren'], 'Het zijn de ruitenwissers van je ogen.'],
      ['Wanneer knipper je minder?', ['Als je naar een scherm kijkt', 'Als je zwemt', 'Als je lacht'], 'Daarom worden je ogen moe.'],
      ['Wat gebeurt er zonder knipperen?', ['Je oog droogt uit', 'Je wordt langer', 'Je hoort beter'], 'Dan gaat het prikken.']
    ],
    adult: { tip: 'Doe een staarwedstrijd en tel het knipperen. Las schermpauzes in en ga elke dag naar buiten: daglicht en ver kijken helpen ook tegen bijziend worden.', help: 'Ga naar de huisarts of opticien als je kind wekenlang de ogen dichtknijpt of veel knippert, overal dicht op zit, of rode, pijnlijke ogen heeft. Tics met de ogen komen veel voor en gaan meestal vanzelf over.', src: ['Ask Dr. Universe: knipperen (Engels)', 'https://askdruniverse.wsu.edu/2021/06/25/why-do-we-have-to-blink/'] }
  },
  {
    id: 'spit', group: 'body', spot: null, short: 'Spuug',
    q: 'Waarom zit er spuug in mijn mond?',
    steps: [
      ['Een mond vol water', 'Denk aan een citroen. Een grote, zure citroen. Loopt je mond al vol?', 'Je maakt ongeveer een liter spuug per dag. Dat is een heel pak melk!'],
      ['Kraantjes in je mond', 'In je wangen en onder je tong zitten spuugmakers. Als je eten ruikt, gaan de kraantjes open.', 'Je hersenen weten al dat er eten komt. Dus maakt je mond zich klaar.'],
      ['Spuug maakt eten glad', 'Zonder spuug zou een cracker net zand zijn. Spuug maakt hem zacht en glad.', 'Het begint ook al met verteren. Kauw maar eens lang op een stukje brood: het wordt zoet. Je spuug maakt suiker van zetmeel.'],
      ['Een lijfwacht voor je tanden', 'Tik de bacteriën weg! Spuug spoelt je mond en beschermt je tanden.', 'Er zitten stofjes in die bacteriën doden. Ook daarom geneest een beet in je tong zo snel.']
    ],
    why: [
      ['Waarom kwijlen baby’s?', 'Ze maken veel spuug, maar kunnen het nog niet goed doorslikken.'],
      ['Waarom is mijn mond droog als ik zenuwachtig ben?', 'Je lijf zet de kraantjes even uit. Het heeft iets anders aan zijn hoofd.'],
      ['Waarom mag ik niet naar iemand spugen?', 'Dat is onaardig, en er zitten ziektemakers in waar anderen ziek van worden.'],
      ['Kan ik proeven zonder spuug?', 'Bijna niet! Droog je tong af en leg er suiker op. Je proeft pas iets als het nat wordt.']
    ],
    quiz: [
      ['Wanneer gaan de kraantjes open?', ['Als je eten ruikt', 'Als je slaapt', 'Als je springt'], 'Je mond maakt zich klaar om te eten.'],
      ['Wat doet spuug met eten?', ['Het maakt het zacht', 'Het maakt het koud', 'Het kleurt het'], 'Dan glijdt het makkelijk naar beneden.'],
      ['Hoeveel spuug maak je op een dag?', ['Ongeveer een liter', 'Eén druppel', 'Een badkuip vol'], 'Dat is een heel pak melk.']
    ],
    adult: { tip: 'Doe de broodproef: kauw een minuut op een stukje brood zonder te slikken. Water drinken en goed kauwen houden de mond gezond.', help: 'Bel direct als je kind opeens kwijlt en niet goed kan slikken of ademen. Ga naar de huisarts of tandarts als de mond steeds droog is, of als een ouder kind blijft kwijlen.', src: ['KidsHealth: spuug (Engels)', 'https://kidshealth.org/NAPNAP/en/kids/spit.html'] }
  },
  {
    id: 'skin-colour', group: 'me', spot: null, short: 'Huidskleuren',
    q: 'Waarom hebben mensen verschillende huidskleuren?',
    steps: [
      ['Zo veel kleuren', 'Kijk eens om je heen. Lichtbruin, donkerbruin, roze, goudkleurig. Niemand heeft precies dezelfde kleur.', 'En toch zijn we vanbinnen hetzelfde: hetzelfde bloed, dezelfde botten, hetzelfde hart.'],
      ['Kleine verfmakertjes', 'In je huid zitten kleine verfmakertjes. Ze maken een bruine kleur: melanine.', 'Iedereen heeft ongeveer evenveel verfmakertjes. In een donkere huid werken ze harder en maken ze meer kleur. In een lichte huid maken ze minder.'],
      ['Een parasol in je huid', 'De bruine kleur beschermt tegen de zon. Hij houdt een parasolletje boven je huid.', 'Heel lang geleden kregen mensen op zonnige plekken een donkere huid. Waar de zon minder scheen, werd de huid lichter. Zo paste iedereen goed bij de plek waar hij woonde.'],
      ['Van je ouders', 'Tik op de kinderen om hallo te zeggen! Je krijgt je kleur van je vader en je moeder.', 'Vaak is het een mengsel van die twee. Broertjes en zusjes kunnen ook best verschillen. Geen enkele kleur is beter of slechter. Er gemeen over doen mag nooit.']
    ],
    why: [
      ['Verbrandt een donkere huid in de zon?', 'Ja, alleen minder snel. Dus iedereen heeft zonnebrand nodig.'],
      ['Waarom zijn mijn handpalmen lichter?', 'Daar doen de verfmakertjes minder. Dat heeft iedereen.'],
      ['Kan de kleur eraf gaan?', 'Nee. Je kleur zit in je huid en hoort bij jou.'],
      ['Wat doe ik als iemand er iets gemeens over zegt?', 'Zeg “stop, dat is niet aardig” en vertel het aan een groot mens. Het is niet jouw schuld.']
    ],
    quiz: [
      ['Wat geeft je huid kleur?', ['Melanine', 'Chocola', 'Verf'], 'Je huid maakt het zelf.'],
      ['Wat doet de bruine kleur?', ['Hij beschermt tegen de zon', 'Je rent er sneller van', 'Hij ruikt lekker'], 'Het is een parasol in je huid.'],
      ['Van wie krijg je je kleur?', ['Van je ouders', 'Van de kapper', 'Van de maan'], 'Vaak is het een mengsel van die twee.']
    ],
    adult: { tip: 'Kinderen zien verschillen al vroeg en mogen er gewoon over praten. Noem kleuren normaal, kies boeken met allerlei kinderen en zeg duidelijk dat er gemeen over doen niet mag.', help: 'Ga naar de huisarts met een plek die opeens lichter of donkerder wordt, of een moedervlek die verandert. Wordt je kind gepest of oneerlijk behandeld om huidskleur, praat dan meteen met school.', src: ['Cleveland Clinic: melanine (Engels)', 'https://my.clevelandclinic.org/health/body/22615-melanin'] }
  },
  {
    id: 'freckles', group: 'me', spot: null, short: 'Sproeten',
    q: 'Waarom heb ik sproeten?',
    steps: [
      ['Stipjes op je neus', 'Een, twee, drie… honderd stipjes! Wie heeft er op jou getekend?', 'Niemand. Dat zijn sproeten. Veel mensen hebben ze, vooral mensen met rood of blond haar.'],
      ['De verf zit niet overal', 'Je huid maakt een bruine kleur. In sproeten zit die op hoopjes.', 'Bij andere mensen is de kleur netjes uitgesmeerd. Bij jou zit hij in stipjes. Net hagelslag in plaats van chocoladepasta.'],
      ['De zon maakt ze wakker', 'In de zomer krijg je er meer en worden ze donkerder. In de winter vervagen ze.', 'Zonlicht zegt tegen de verfmakertjes: aan het werk! De stipjes reageren sterker dan de huid ertussen.'],
      ['Bescherm ze goed', 'Tik op de sproeten om ze te tellen! En smeer je goed in.', 'Een huid met sproeten verbrandt vaak snel. Schaduw, een petje en zonnebrand zijn voor jou dus extra belangrijk.']
    ],
    why: [
      ['Kunnen sproeten weggaan?', 'In de winter worden ze vaak lichter. Ze horen bij jou en kunnen geen kwaad.'],
      ['Worden baby’s ermee geboren?', 'Nee. Ze komen pas als je in de zon bent geweest, vanaf een jaar of twee, drie.'],
      ['Wat is een moedervlek?', 'Een donkerder plekje dat in de winter hetzelfde blijft. Bijna iedereen heeft er een paar.'],
      ['Wat zeg ik als iemand me plaagt?', 'Bijvoorbeeld: “Ik vind ze leuk!” Heel veel mensen vinden sproeten prachtig.']
    ],
    quiz: [
      ['Wat zijn sproeten?', ['Hoopjes bruine kleur', 'Modder', 'Chocola'], 'Je eigen huid maakt de kleur.'],
      ['Wanneer krijg je meer sproeten?', ['In de zomer', 'In de winter', '’s Nachts'], 'De zon maakt ze wakker.'],
      ['Wat heb je nodig in de zon?', ['Zonnebrand', 'Lijm', 'Verf'], 'Een huid met sproeten verbrandt snel.']
    ],
    adult: { tip: 'Zeg iets aardigs over de sproeten, want kinderen horen plagerijtjes snel. Vanaf zonkracht 3: schaduw, kleding, petje en factor 30 of hoger, en elke twee uur opnieuw smeren.', help: 'Ga naar de huisarts met een plekje dat groeit, van vorm of kleur verandert, bloedt of jeukt, of er heel anders uitziet dan de rest.', src: ['Cleveland Clinic: sproeten (Engels)', 'https://my.clevelandclinic.org/health/articles/23091-freckles'] }
  },
  {
    id: 'curly-hair', group: 'me', spot: null, short: 'Krullen en steil haar',
    q: 'Waarom heb ik krullen en jij niet?',
    steps: [
      ['Krullen en sprietjes', 'Het ene kind heeft haar als veertjes, het andere als spaghetti.', 'Al het haar is van hetzelfde spul gemaakt. Alleen de vorm verschilt.'],
      ['Het zit in het buisje', 'Elke haar groeit uit een klein buisje in je huid. De vorm van het buisje bepaalt de vorm van de haar.', 'Uit een rond, recht buisje komt steil haar. Uit een krom, plat buisje komt een krul. Net als slagroom uit een spuitzak!'],
      ['Van je familie gekregen', 'Het bouwplan voor je haar komt van je vader en je moeder.', 'Je krijgt van elk de helft. Dus jij kunt krullen hebben en je zus niet. Soms verandert je haar als je groter wordt.'],
      ['Zorg voor je haar', 'Tik de klitten eruit! Elk soort haar wil iets anders.', 'Krullen drogen sneller uit, want het vet glijdt er niet zo makkelijk langs. Kam ze als ze nat zijn, met veel conditioner. Steil haar wordt eerder vet.']
    ],
    why: [
      ['Waarom heeft mijn haar een kleur?', 'Door dezelfde kleurstof als in je huid, melanine. Veel geeft zwart haar, weinig geeft blond.'],
      ['Waarom gaat mijn haar pluizen in de regen?', 'Haar zuigt water uit de lucht op. Dan zet het uit en krult het meer.'],
      ['Mogen anderen aan mijn haar zitten?', 'Alleen als jij dat fijn vindt. Ze moeten het eerst vragen.'],
      ['Groeit haar sneller als je het knipt?', 'Nee. Het groeit bij de wortel, niet bij de punt.']
    ],
    quiz: [
      ['Waardoor krult haar?', ['De vorm van het buisje', 'De wind', 'Broodkorstjes eten'], 'Uit een krom buisje komt een krul.'],
      ['Van wie heb je je haar?', ['Van je ouders', 'Van de kapper', 'Van de juf'], 'Zij gaven het bouwplan door.'],
      ['Wat vinden krullen fijn?', ['Conditioner', 'Zand', 'Lijm'], 'Krullen drogen sneller uit.']
    ],
    adult: { tip: 'Zoek op familiefoto’s wie hetzelfde haar heeft. Ontklit van onder naar boven met een grove kam. Laat je kind zelf bepalen wie aan het haar mag zitten. Dat geeft zelfvertrouwen.', help: 'Ga naar de huisarts bij kale plekken, veel haaruitval, of een hoofdhuid met korsten en jeuk.', src: ['The Conversation: huidskleur, ogen en krullen (Engels)', 'https://theconversation.com/how-light-helped-shape-our-skin-colour-eyes-and-curly-hair-237240'] }
  },
  {
    id: 'look-like', group: 'me', spot: null, short: 'Op papa of mama lijken',
    q: 'Waarom lijk ik op mijn familie?',
    steps: [
      ['Je hebt oma’s neus!', 'Iedereen zegt het. Dezelfde neus, dezelfde lach, dezelfde oren.', 'En toch ben jij de enige die precies jij is.'],
      ['Een receptenboek in je lijf', 'In elk piepklein stukje van je lijf zit een receptenboek. Daarin staat hoe je jou maakt.', 'De recepten heten genen. Er staat: bruine ogen, grote voeten, krullen. Het boek is zo lang dat het heel strak is opgerold.'],
      ['Van elk de helft', 'Je kreeg de helft van het boek van je moeder en de helft van je vader.', 'Dat zijn de twee mensen uit wie jij gemaakt bent. Welke helft je krijgt, is net als kaarten schudden. Daarom is je broer anders dan jij.'],
      ['En de rest maak je zelf', 'Tik op de paren die op elkaar lijken! Je leert veel van wie er voor je zorgen.', 'Hoe je lacht, praat of kookt, neem je over van de mensen bij wie je woont. Ook als je geadopteerd bent, of een pleegkind of stiefkind.']
    ],
    why: [
      ['Waarom lijken tweelingen zo op elkaar?', 'Een eeneiige tweeling heeft hetzelfde receptenboek. Andere tweelingen zijn gewoon broer of zus van dezelfde leeftijd.'],
      ['Wat als ik niet op mijn ouders lijk?', 'Dat komt vaak voor. Misschien lijk je op een overgrootvader. Of jullie zijn geen familie van bloed. Familie is veel meer dan hoe je eruitziet.'],
      ['Heb ik dezelfde vingerafdruk als mama?', 'Nee, niemand heeft die van jou. Zelfs je tweelingzus niet.'],
      ['Kan ik kiezen hoe ik eruitzie?', 'Je haar en je kleren wel. Je neus komt uit het receptenboek.']
    ],
    quiz: [
      ['Waar staat in hoe je jou maakt?', ['In je genen', 'In een schoolboek', 'Op je sok'], 'Het is een receptenboek in je lijf.'],
      ['Hoeveel krijg je van je moeder?', ['De helft', 'Alles', 'Niets'], 'De andere helft komt van je vader.'],
      ['Wie hebben hetzelfde receptenboek?', ['Een eeneiige tweeling', 'Alle buren', 'Jij en je kat'], 'Daarom lijken ze zo op elkaar.']
    ],
    adult: { tip: 'Doe een spel met familiefoto’s: wie heeft dezelfde oren? Families zijn er in alle soorten, dus praat open over een donor, adoptie of twee moeders of vaders. Antwoord kort en eerlijk op wat je kind vraagt.', help: 'Is er een ziekte in de familie waar je je zorgen over maakt? De huisarts kan zeggen of een gesprek met een specialist in erfelijkheid zinvol is.', src: ['KidsHealth: genen (Engels)', 'https://kidshealth.org/en/kids/what-is-gene.html'] }
  },
  {
    id: 'babies', group: 'me', spot: null, short: 'Een baby in de buik',
    q: 'Hoe komt een baby in de buik?',
    steps: [
      ['Er zit een baby in', 'Een grote, ronde buik! Daarbinnen zwemt een baby in warm water.', 'Hij zit niet in de buik waar het eten naartoe gaat. Hij zit in een eigen kamertje: de baarmoeder. Die zit in het lijf van vrouwen.'],
      ['Het begint piepklein', 'Een eitje van een vrouw en een zaadje van een man komen bij elkaar. Samen zijn ze kleiner dan een stip.', 'De stip wordt twee stukjes, dan vier, dan acht. Na een paar weken klopt er al een hartje.'],
      ['Negen maanden groeien', 'Eerst zo klein als een erwt, dan een citroen en op het laatst een watermeloen.', 'Eten en zuurstof komen door de navelstreng. De baby zuigt op zijn duim, schopt en hoort stemmen. Als hij geboren wordt, kent hij jouw stem al!'],
      ['Hallo, wereld!', 'Tik op de hartjes! Na ongeveer negen maanden wil de baby eruit.', 'De baarmoeder knijpt, en meestal komt de baby door een opening tussen de benen van de moeder. Soms helpt een dokter, via een snee in de buik.']
    ],
    why: [
      ['Hoe komt het zaadje bij het eitje?', 'Dat gebeurt vaak als twee grote mensen vrijen. Soms helpt een dokter. Het is alleen voor grote mensen.'],
      ['Moet de baby daar poepen?', 'Hij plast wel een beetje. De poep bewaart hij tot na de geboorte.'],
      ['Kan de baby mij horen?', 'Ja, vanaf ongeveer halverwege. Zing maar eens iets!'],
      ['Kan een man een baby in zijn buik krijgen?', 'Een baby heeft een baarmoeder nodig om in te groeien, en de meeste mannen hebben die niet. Vaders kunnen natuurlijk wel helpen en voor de baby zorgen.']
    ],
    quiz: [
      ['Waar groeit een baby?', ['In de baarmoeder', 'In de maag', 'In een kool'], 'Dat is een eigen kamertje.'],
      ['Hoelang duurt het?', ['Ongeveer negen maanden', 'Een week', 'Vijf jaar'], 'Van een stip tot een baby.'],
      ['Hoe krijgt de baby eten?', ['Door de navelstreng', 'Met een lepel', 'Uit de winkel'], 'Die zit vast aan zijn buik.']
    ],
    adult: { tip: 'Vraag eerst “wat denk jij?”. Geef een kort en eerlijk antwoord en gebruik de echte namen voor lichaamsdelen. Voor kleine kinderen is “een eitje en een zaadje” vaak genoeg. Eén groot gesprek hoeft niet.', help: 'Ben je zwanger? Bel meteen je verloskundige bij bloedverlies, erge buikpijn, hoofdpijn met wazig zien, of als je de baby minder voelt bewegen.', src: ['KidsHealth: de navelstreng (Engels)', 'https://kidshealth.org/en/kids/word-umbilical-cord.html'] }
  },
  {
    id: 'getting-old', group: 'me', spot: null, short: 'Oud worden',
    q: 'Waarom heeft oma rimpels en grijs haar?',
    steps: [
      ['Lijntjes en zilveren haar', 'Oma’s gezicht heeft zachte lijntjes en haar haar is als zilver.', 'Iedereen die lang leeft, krijgt dat. Het laat zien dat iemand veel heeft gelachen en veel heeft meegemaakt.'],
      ['De verf raakt op', 'Elke haar heeft een klein verfpotje. Is het potje leeg, dan komt de haar er wit uit.', 'Eén haartje per keer. Witte en donkere haren samen lijken grijs. Bij de een begint het vroeg, bij de ander laat. Dat zit in de familie.'],
      ['Het elastiek wordt slap', 'In je huid zitten elastiekjes. Als je oud bent, veren ze minder goed terug.', 'Knijp maar in de bovenkant van je hand: hij springt meteen terug. Bij oma gaat dat langzaam. Van zon en roken krijg je sneller rimpels.'],
      ['Wat blijft jong?', 'Tik op de hartjes! Oma kan nog lachen, vertellen en knuffelen.', 'Sommige dingen worden moeilijker: rennen, horen, dichtbij kijken. Dus praat duidelijk en heb geduld. Zij kent heel veel verhalen die jij niet kent.']
    ],
    why: [
      ['Kan oma weer jong worden?', 'Nee, de tijd gaat maar één kant op. Maar ze kan wel fit blijven door te bewegen en vrienden te zien.'],
      ['Doet oud zijn pijn?', 'Rimpels en grijs haar niet. Sommige gewrichten worden wel stijf.'],
      ['Word ik ook oud?', 'Als alles goed gaat wel. Maar dat duurt nog heel, heel lang.'],
      ['Gaat oma snel dood?', 'Dat weet niemand. De meeste mensen leven lang. Maak je je zorgen, praat er dan over met iemand.']
    ],
    quiz: [
      ['Waarom wordt haar grijs?', ['De kleur raakt op', 'Het is koud', 'Door meel'], 'Het verfpotje is leeg.'],
      ['Waar krijg je sneller rimpels van?', ['Veel zon', 'Lachen', 'Lezen'], 'Van de zon slijten de elastiekjes.'],
      ['Wat is leuk om met oma te doen?', ['Naar haar verhalen luisteren', 'Hardop haar rimpels tellen', 'Heel hard rennen'], 'Zij weet veel wat jij niet weet.']
    ],
    adult: { tip: 'Bekijk samen oude foto’s, van baby tot nu. Achter vragen over oud zijn zit vaak een vraag over doodgaan. Antwoord rustig en eerlijk, zonder “ingeslapen”, want dan wordt slapen eng.', help: 'Overleg met de huisarts als een ouder iemand opeens verward is, vaak valt of afvalt. Bel 112 bij een scheve mond, onduidelijk praten of een slappe arm.', src: ['KidsHealth: grijs haar (Engels)', 'https://kidshealth.org/en/kids/gray-hair.html'] }
  },
  {
    id: 'hearing-aid', group: 'me', spot: null, short: 'Een hoortoestel',
    q: 'Waarom heeft mijn vriend iets in zijn oor?',
    steps: [
      ['Een slim dingetje', 'Achter het oor van je vriend zit een klein dingetje met een vrolijke kleur. Het is een hoortoestel.', 'Sommige kinderen horen slecht vanaf hun geboorte. Bij anderen komt het later, bijvoorbeeld na een ziekte.'],
      ['Hoe horen werkt', 'Geluid is lucht die trilt. Je trommelvlies trilt mee, en diep vanbinnen gaan haartjes wiegen.', 'Die haartjes sturen een bericht naar je hersenen. En dan hoor je: een vogel! Werken de haartjes niet goed, dan is het bericht te zacht.'],
      ['Een piepkleine luidspreker', 'Het hoortoestel vangt het geluid, maakt het harder en stuurt het je oor in.', 'Sommige kinderen hebben een CI. Dat geeft het geluid meteen door aan de gehoorzenuw. En sommige kinderen praten met hun handen: gebarentaal.'],
      ['Hoe kun jij helpen?', 'Tik het lawaai weg! Dan kan je vriend je beter horen.', 'Kijk je vriend aan als je praat. Praat duidelijk, maar schreeuw niet. Eén tegelijk. En was iets niet duidelijk: zeg het gewoon nog eens.']
    ],
    why: [
      ['Doet het pijn?', 'Nee. Het zit als een schelpje in je oor.'],
      ['Mag het nat worden?', 'Meestal niet. Daarom gaat het uit bij zwemmen en douchen.'],
      ['Hoor je er alles mee?', 'Niet alles. In een drukke klas is het nog steeds hard werken, en ook vermoeiend.'],
      ['Mag ik het passen?', 'Nee, het is precies voor je vriend gemaakt. Maar je mag er wel vragen over stellen!']
    ],
    quiz: [
      ['Wat doet een hoortoestel?', ['Het maakt geluid harder', 'Je kunt er spelletjes op doen', 'Het houdt je oor warm'], 'Dan is het bericht beter te horen.'],
      ['Hoe praat je met je vriend?', ['Aankijken en duidelijk praten', 'Van achteren schreeuwen', 'Fluisteren'], 'Dan ziet je vriend ook je mond.'],
      ['Wat is geluid?', ['Lucht die trilt', 'Licht', 'Water'], 'Je trommelvlies trilt mee.']
    ],
    adult: { tip: 'Houd je handen over je oren en laat je kind praten: zo is het een beetje. Bescherm ook het eigen gehoor: zet het geluid zachter, neem pauzes en gebruik oorkappen bij harde muziek.', help: 'Ga naar de huisarts als je kind vaak “wat?” zegt, het geluid hard zet, niet reageert of onduidelijk praat. Bel dezelfde dag als je kind opeens slecht hoort.', src: ['KidsHealth: hoortoestellen (Engels)', 'https://kidshealth.org/RadyChildrens/en/parents/hearing-aids.html'] }
  },
  {
    id: 'wheelchair', group: 'me', spot: null, short: 'Een rolstoel',
    q: 'Waarom zit dat kind in een rolstoel?',
    steps: [
      ['Wielen in plaats van benen', 'In de speeltuin is een kind in een stoere stoel met grote wielen.', 'Met een rolstoel kom je waar je wilt zijn, net als met schoenen of een fiets.'],
      ['Waarom doen de benen het niet?', 'Om te lopen sturen je hersenen een bericht naar je benen, door een lange draad in je rug.', 'Soms is die draad stuk, zijn de spieren zwak of sturen de hersenen rommelige berichten. Dat kan vanaf de geboorte zijn, of door een ongeluk of ziekte.'],
      ['Niet alles is anders', 'Rekenen, lachen, boos worden, van friet houden. Precies zoals jij.', 'Sommige kinderen kunnen een stukje lopen, maar worden moe. Anderen gebruiken altijd de stoel. Er is zelfs rolstoelbasketbal, dansen en racen!'],
      ['Samen spelen', 'Tik de obstakels weg! Dan kan iedereen meedoen.', 'Vraag eerst: “Wil je hulp?” Duw niet zomaar, want de stoel is net een deel van het lijf. En bedenk een spel waaraan iedereen mee kan doen.']
    ],
    why: [
      ['Mag ik vragen waarom iemand in een rolstoel zit?', 'Je mag het aardig vragen. En de ander mag zeggen dat hij het niet wil vertellen.'],
      ['Is het besmettelijk?', 'Nee, helemaal niet.'],
      ['Hoe ga je dan de trap op?', 'Met een lift of een helling. Daarom is het vervelend als die er niet is, of als er een fiets voor staat.'],
      ['Kan het overgaan?', 'Soms wel, soms niet. Maar met een rolstoel kun je een heel fijn leven hebben.']
    ],
    quiz: [
      ['Waar is een rolstoel voor?', ['Om te komen waar je wilt', 'Om in te slapen', 'Voor luie mensen'], 'Net als schoenen of een fiets.'],
      ['Wat doe je voor je helpt?', ['Eerst vragen', 'Gewoon duwen', 'De rem eraf halen'], 'De stoel hoort bij die persoon.'],
      ['Wat helpt bij een deur?', ['Een helling', 'Een trapje', 'Een geparkeerde fiets'], 'Dan kunnen de wielen naar binnen.']
    ],
    adult: { tip: 'Wijst je kind en vraagt het hardop iets? Sus het niet. Zeg: “Dat kind gebruikt een rolstoel om ergens te komen. Zullen we hallo zeggen?” Praat met het kind, niet met de ouder erachter.', help: 'Ga naar de huisarts als je eigen kind later of anders gaat lopen, veel valt, kracht verliest of opeens iets niet meer kan. Bel direct bij plotselinge verlamming.', src: ['Ouders van Nu: kinderen met een handicap', 'https://www.oudersvannu.nl/voor-ouders/zo-help-je-kinderen-met-een-handicap-zeg-liever-iets-geks-dan-niets~e87ce65'] }
  },
  {
    id: 'angry', group: 'feel', spot: null, short: 'Boos zijn',
    q: 'Waarom word ik zo boos?',
    steps: [
      ['GRRRR!', 'Je toren is omgegooid. Je wilt schreeuwen, stampen en gooien!', 'Iedereen wordt wel eens boos. Boos zijn is niet stout. Het vertelt je: iets is niet eerlijk, of iets is belangrijk voor mij.'],
      ['Een brandalarm in je hoofd', 'In je hersenen zit een klein alarm. Het gaat af voordat je kunt nadenken.', 'Je hart bonkt, je gezicht wordt warm en je maakt vuisten. Je lijf wil vechten. Dat was vroeger handig, toen er wilde dieren waren.'],
      ['De denker is even weg', 'Voor in je hoofd zit de denker. Als het alarm hard gaat, kan hij zichzelf niet horen.', 'De denker is pas af als je ongeveer vijfentwintig bent! Dus het is heel normaal dat dit moeilijk voor je is.'],
      ['Blus het vuur', 'Tik de vlammen uit! Adem in door je neus en blaas langzaam uit, alsof je een kaars uitblaast.', 'Stamp op de vloer, knijp in een kussen of ga naar buiten. Ben je rustig, vertel dan wat er was: “Ik ben boos omdat…”. Boos zijn mag, iemand pijn doen niet.']
    ],
    why: [
      ['Ben ik stout als ik boos ben?', 'Nee. Een gevoel is nooit stout. Wat je ermee doet, kun je leren.'],
      ['Waarom moet ik huilen als ik boos ben?', 'Het alarm zet ook de tranenkraan open. Boos en verdrietig zitten vaak dicht bij elkaar.'],
      ['Waarom ben ik sneller boos als ik honger heb?', 'Zonder brandstof en slaap is je denker zwakker.'],
      ['Worden grote mensen ook boos?', 'Ja. En ook zij moeten soms afkoelen en sorry zeggen.']
    ],
    quiz: [
      ['Wat gaat er af als je boos bent?', ['Een alarm in je hersenen', 'De deurbel', 'Je neus'], 'Het gaat af voordat je nadenkt.'],
      ['Waar word je rustig van?', ['Langzaam uitblazen', 'Slaan', 'Harder schreeuwen'], 'Dan wordt het alarm stil.'],
      ['Wat mag je nooit doen?', ['Iemand pijn doen', 'Boos zijn', 'Op de vloer stampen'], 'Boos zijn mag, pijn doen niet.']
    ],
    adult: { tip: 'Eerst rustig, dan praten: een woedend kind kan niet luisteren. Benoem het: “Je bent boos omdat de toren omviel.” Oefen het kaarsblazen als niemand boos is. Zeg sorry als je zelf ontplofte.', help: 'Vraag hulp aan huisarts, school of jeugdarts als er elke dag woedebuien zijn, als je kind zichzelf of anderen pijn doet, of als je het niet meer weet. Dat is geen falen.', src: ['NHS: je kind helpen met boosheid (Engels)', 'https://www.nhs.uk/mental-health/children-and-young-adults/advice-for-parents/help-your-child-with-anger-issues/'] }
  },
  {
    id: 'scared', group: 'feel', spot: null, short: 'Bang zijn',
    q: 'Waarom ben ik bang in het donker?',
    steps: [
      ['Wat was dat?', 'Het licht is uit. Je hoort iets kraken. Zit er iets onder je bed?', 'Bijna alle kinderen zijn wel ergens bang voor: het donker, honden, onweer of alleen zijn. Grote mensen ook.'],
      ['Je hersenen maken een film', 'In het donker zie je weinig. Dus vullen je hersenen het in. Een jas wordt een monster!', 'Als je een jaar of vier bent, wordt je fantasie heel sterk. Dat is heerlijk bij het spelen, maar ’s nachts soms lastig.'],
      ['Je lijfwacht wordt wakker', 'Angst is je lijfwacht. Hij laat je hart sneller kloppen, zodat je weg kunt rennen.', 'Hij waarschuwt liever honderd keer voor niets dan dat hij één echt gevaar mist. Het alarm heeft dus niet altijd gelijk.'],
      ['Schijn er een lamp op', 'Tik op de monsters! Kijk: het is maar een jas, een kat en een stoel.', 'Word dapper in kleine stapjes: eerst de deur open, dan een nachtlampje, dan een kleintje. Dapper zijn is iets doen terwijl je het eng vindt.']
    ],
    why: [
      ['Bestaan monsters echt?', 'Nee. Alleen in boeken, films en je fantasie.'],
      ['Is het kinderachtig om bang te zijn?', 'Nee. Brandweermensen zijn ook wel eens bang.'],
      ['Waarom helpt mijn knuffel?', 'Iets zachts vertelt je lijf: hier is het veilig.'],
      ['Waarom zijn films zo eng?', 'Je hersenen doen alsof het echt is. Je mag altijd zeggen: zet maar uit.']
    ],
    quiz: [
      ['Wat is angst?', ['Je lijfwacht', 'Een monster', 'Een ziekte'], 'Hij wil je beschermen.'],
      ['Wat doen je hersenen in het donker?', ['Ze vullen dingen in', 'Ze gaan naar huis', 'Ze doen het licht aan'], 'Ze maken een film in je hoofd.'],
      ['Wat is dapper?', ['Het doen terwijl je bang bent', 'Nooit bang zijn', 'Hard roepen'], 'In kleine stapjes word je dapperder.']
    ],
    adult: { tip: 'Neem de angst serieus, maar zoek niet elke avond naar monsters: dan lijkt het alsof ze er kunnen zijn. Bekijk de vormen samen met het licht aan. Maak een trapje met kleine stappen en prijs elke stap.', help: 'Vraag hulp aan huisarts, school of jeugdarts als de angst weken duurt en slapen, school of spelen in de weg zit, of als het begon na iets ergs.', src: ['Thuisarts: mijn kind is vaak bang', 'https://www.thuisarts.nl/angst-bij-kinderen/mijn-kind-is-vaak-bang'] }
  },
  {
    id: 'nightmare', group: 'feel', spot: null, short: 'Nare dromen',
    q: 'Waarom heb ik nare dromen?',
    steps: [
      ['Help!', 'Je schrikt wakker. Je hart bonkt. Er zat iets achter je aan!', 'Het was niet echt, maar het voelde wel echt. Bijna alle kinderen hebben wel eens een nachtmerrie.'],
      ['Je hersenen ruimen op', '’s Nachts ruimen je hersenen alles van de dag op. Ondertussen zie jij een film.', 'Ze gooien alles door elkaar: je juf, een dinosaurus en de supermarkt. Dat is een droom. Je hebt er elke nacht een paar, maar de meeste vergeet je.'],
      ['Soms wordt de film eng', 'Was je bang, moe of ziek, of zag je een spannende film? Dan kan de droom naar worden.', 'Dromen doe je vooral tegen de ochtend. Je spieren staan dan uit, zodat je niet echt wegrent.'],
      ['Bedenk een nieuw einde', 'Tik de enge wolken weg! In je hoofd kun je het einde van de film veranderen.', 'Vertel je droom of teken hem. Bedenk dan iets grappigs: het monster krijgt de hik, of jij kunt vliegen. Je hersenen leren het nieuwe einde.']
    ],
    why: [
      ['Komen dromen uit?', 'Nee. Een droom is een verzonnen film.'],
      ['Waarom vergeet ik mijn dromen?', 'Je hersenen bewaren ze niet. Als je het meteen vertelt, onthoud je het beter.'],
      ['Dromen dieren?', 'Honden en katten waarschijnlijk wel. Soms zie je hun pootjes rennen.'],
      ['Wat als ik gil maar niet wakker word?', 'Dat heet nachtangst. Je slaapt heel diep en weet er ’s ochtends niets meer van.']
    ],
    quiz: [
      ['Wat doen je hersenen ’s nachts?', ['Ze ruimen de dag op', 'Ze doen boodschappen', 'Niets'], 'Dan zie je dromen.'],
      ['Wat kun je doen tegen een nare droom?', ['Een grappig einde bedenken', 'Nooit meer slapen', 'Een enge film kijken'], 'Je hersenen leren het nieuwe einde.'],
      ['Wanneer krijg je eerder nachtmerries?', ['Als je moe of gespannen bent', 'Als je een appel eet', 'Op je verjaardag'], 'Rust en een kalme avond helpen.']
    ],
    adult: { tip: 'Troost kort, blijf dichtbij en praat overdag over het nieuwe einde. Een rustig ritueel, geen spannende schermen voor het slapen en genoeg slaap helpen het meest. Maak een kind met nachtangst niet wakker; houd het veilig.', help: 'Ga naar de huisarts als er meerdere nachtmerries per week zijn, als je kind bang is om te slapen of overdag moe is, of als ze begonnen na iets ergs.', src: ['NHS: nachtmerries en nachtangst (Engels)', 'https://www.nhs.uk/conditions/night-terrors/'] }
  },
  {
    id: 'butterflies', group: 'feel', spot: null, short: 'Vlinders in mijn buik',
    q: 'Waarom heb ik vlinders in mijn buik?',
    steps: [
      ['Fladder, fladder', 'Morgen moet je afzwemmen. Het fladdert in je buik!', 'Je krijgt het ook bij leuke dingen: je verjaardag, een logeerpartij, een toneelstuk op school.'],
      ['Je lijf maakt zich klaar', 'Je hersenen denken: er gaat iets groots gebeuren! Ze sturen adrenaline door je lijf.', 'Je hart klopt sneller, je handen worden klam en je moet plassen. Allemaal om extra sterk en wakker te zijn.'],
      ['Minder bloed voor je buik', 'Je bloed gaat naar je armen en benen. Je buik krijgt even minder en dat voelt als gefladder.', 'Eten verteren kan wachten. Daarom heb je vaak geen trek als je zenuwachtig bent.'],
      ['Laat ze vliegen', 'Tik op de vlinders om ze los te laten! Adem vier tellen in en zes tellen uit.', 'Zeg tegen jezelf: “Mijn lijf helpt me.” Zenuwachtig en opgewonden voelen bijna hetzelfde. Zodra je begint, zakt het meestal vanzelf.']
    ],
    why: [
      ['Zitten er echte vlinders in mijn buik?', 'Nee, gelukkig niet. Zo voelt het alleen.'],
      ['Waarom moet ik zo vaak plassen?', 'Je lijf wil licht zijn en klaar om te rennen.'],
      ['Hebben beroemde zangers het ook?', 'Ja! Veel zangers hebben het voor elk optreden.'],
      ['Wat als ik een fout maak?', 'Dat gebeurt iedereen. Van fouten leer je.']
    ],
    quiz: [
      ['Wat fladdert er in je buik?', ['Zenuwen', 'Echte vlinders', 'Honger'], 'Je lijf maakt zich klaar.'],
      ['Waar gaat je bloed naartoe?', ['Naar je armen en benen', 'Naar je haar', 'Het raam uit'], 'Dan ben je sterk en snel.'],
      ['Wat helpt?', ['Langzaam uitademen', 'Het aan niemand vertellen', 'Je adem inhouden'], 'Dan wordt je lijf rustig.']
    ],
    adult: { tip: 'Zeg niet “je hoeft niet zenuwachtig te zijn”, maar “het hoort erbij en je kunt het”. Oefen wat er gaat gebeuren, maak het klein en voorspelbaar, en vertel over je eigen vlinders.', help: 'Vraag hulp aan huisarts of school als je kind vaak buikpijn of hoofdpijn heeft van de zenuwen, niet meer naar school durft, of wekenlang elke dag piekert.', src: ['Thuisarts: mijn kind is vaak bang', 'https://www.thuisarts.nl/angst-bij-kinderen/mijn-kind-is-vaak-bang'] }
  },
  {
    id: 'sit-still', group: 'feel', spot: null, short: 'Stilzitten',
    q: 'Waarom kan ik niet stilzitten?',
    steps: [
      ['Wiebel, wiebel', 'Je moet stilzitten. Maar je benen willen dansen en je billen schuiven heen en weer.', 'Kinderen zijn gemaakt om te bewegen. Lang stilzitten is echt hard werken.'],
      ['In je hoofd zit een rem', 'In je hersenen zit een rem. Die zegt: wacht even, blijf zitten. Die rem groeit nog.', 'Bij een kind van vijf is de rem klein. Hoe ouder je wordt, hoe beter hij werkt. Bij de een gaat dat sneller dan bij de ander.'],
      ['Sommige hersenen zijn extra druk', 'Sommige kinderen horen en zien alles tegelijk. Dan is het kermis in je hoofd.', 'Als het echt heel veel is en altijd zo blijft, kan het ADHD zijn. Dat is niet stout zijn. Die hersenen zitten vaak ook vol ideeën en energie.'],
      ['Eerst bewegen, dan zitten', 'Tik op de drukke gedachten en stop ze in de doos!', 'Ren een rondje voordat je stil moet zitten. Doe één ding tegelijk. Een friemelding of wiebelkussen kan helpen. En vraag om een korte pauze.']
    ],
    why: [
      ['Ben ik stout als ik niet stil kan zitten?', 'Nee. Je lijf vraagt om beweging. Je kunt leren wanneer dat kan.'],
      ['Waarom kan ik wel stilzitten bij een game?', 'Een game geeft steeds een beloning. Daar blijven je hersenen aan plakken.'],
      ['Neemt iedereen met ADHD pillen?', 'Nee. Sommige kinderen wel, anderen krijgen op een andere manier hulp.'],
      ['Word ik druk van snoep?', 'Wetenschappers hebben dat vaak getest: nee. Van feestjes word je druk!']
    ],
    quiz: [
      ['Wat groeit er nog in je hoofd?', ['De rem', 'Een boom', 'Het gaspedaal'], 'Hij helpt je om te wachten.'],
      ['Wat helpt voor het stilzitten?', ['Eerst bewegen', 'Snoep', 'Nog langer stilzitten'], 'Dan heeft je lijf al gerend.'],
      ['Is ADHD stout zijn?', ['Nee', 'Ja', 'Alleen op vrijdag'], 'Die hersenen werken gewoon anders.']
    ],
    adult: { tip: 'Plan beweging voor rust, geef één korte opdracht tegelijk en prijs wat goed gaat. Reken op de basisschool op zo’n 10 tot 20 minuten aandacht. Genoeg slaap maakt veel verschil.', help: 'Praat met school en huisarts als druk of afgeleid zijn langer dan een half jaar problemen geeft, thuis én op school. Doe dat ook als je kind zich er dom of verdrietig door voelt.', src: ['Thuisarts: mijn kind heeft ADHD', 'https://www.thuisarts.nl/adhd/mijn-kind-heeft-adhd'] }
  },
  {
    id: 'drink-water', group: 'strong', spot: null, short: 'Water drinken',
    q: 'Waarom moet ik genoeg drinken?',
    steps: [
      ['Dorst!', 'Je hebt gerend. Je mond is droog en je wilt drinken.', 'Dorst is een bericht van je hersenen: bijvullen, alsjeblieft!'],
      ['Je bent van water gemaakt', 'Meer dan de helft van jou is water. In je bloed, je tranen en zelfs in je botten.', 'Water is de bezorgdienst van je lijf. Het brengt voeding overal naartoe en neemt het afval mee.'],
      ['Je verliest de hele dag water', 'Door plassen, zweten, huilen en zelfs door ademen. Adem maar tegen een raam: je ziet het!', 'Als je niet bijvult, word je moe, kun je minder goed denken en krijg je misschien hoofdpijn. Je plas wordt donkergeel.'],
      ['Vul maar bij', 'Tik op de druppels! Een glas bij elke maaltijd, en meer als het warm is of als je sport.', 'Water uit de kraan is het best voor je. Melk is ook goed. Limonade en sap zitten vol suiker, dus die zijn voor een feestje.']
    ],
    why: [
      ['Hoeveel moet ik drinken?', 'Ongeveer zes glazen per dag. Meer als het warm is en na het sporten.'],
      ['Kan ik te veel drinken?', 'Dan moet je heel veel heel snel drinken. Af en toe een gewoon glas is altijd goed.'],
      ['Waarom is zeewater niet goed?', 'Er zit zo veel zout in dat je er nog meer dorst van krijgt.'],
      ['Telt soep ook mee?', 'Ja! Ook in soep, fruit en yoghurt zit water.']
    ],
    quiz: [
      ['Waar ben je vooral van gemaakt?', ['Water', 'Zand', 'Suiker'], 'Meer dan de helft van jou is water.'],
      ['Wat is de beste dorstlesser?', ['Water', 'Cola', 'Zeewater'], 'Er zit geen suiker in.'],
      ['Wanneer heb je meer nodig?', ['Als het warm is', 'Als je slaapt', 'Als je leest'], 'Dan verlies je meer door zweten.']
    ],
    adult: { tip: 'Zet een leuke fles of kan in het zicht en drink zelf mee. Voor 4 tot 9 jaar adviseert het Voedingscentrum 1,2 tot 1,4 liter per dag, melk meegerekend. Zoete drankjes hooguit één keer per week.', help: 'Bel de huisarts bij tekenen van uitdroging: 12 uur bijna niet plassen, een droge mond, geen tranen, erg suf. Ga ook als je kind opeens altijd dorst heeft en veel plast: dat kan diabetes zijn.', src: ['Voedingscentrum: wat geef ik mijn kind te drinken?', 'https://www.voedingscentrum.nl/nl/zwanger-en-kind/eten-4-12/wat-geef-ik-mijn-kind-te-drinken-4-13-jaar-.aspx'] }
  },
  {
    id: 'exercise', group: 'strong', spot: null, short: 'Spelen en bewegen',
    q: 'Waarom is rennen en spelen goed voor mij?',
    steps: [
      ['Kom je buiten spelen?', 'Klimmen, rennen, tikkertje. Je lijf is ervoor gemaakt.', 'Kinderen die veel bewegen, zijn vaak vrolijker, slapen beter en zijn minder vaak ziek.'],
      ['Spieren en botten worden sterker', 'Als je een spier gebruikt, groeit hij. En van springen worden je botten harder.', 'Je lijf denkt: aha, die heb ik nodig, die maak ik sterker. Wat je niet gebruikt, daar doet je lijf geen moeite voor.'],
      ['Je hart traint mee', 'Je hart is ook een spier. Als je rent, pompt het sneller en wordt het sterker.', 'Een sterk hart pompt met elke klop meer bloed. Dan kun je langer tikkertje spelen voor je buiten adem bent.'],
      ['Elke dag een uur', 'Tik op de ballen! Alles telt mee: fietsen, dansen, buiten spelen.', 'Minstens een uur per dag is het advies. Dat hoeft niet in één keer. En drie keer per week iets waarbij je springt of klimt.']
    ],
    why: [
      ['Waarom ga ik hijgen?', 'Je spieren hebben meer zuurstof nodig. Dus adem je sneller.'],
      ['Waarom word ik blij van bewegen?', 'Je hersenen maken blije stofjes als je beweegt.'],
      ['Wat als ik sport niet leuk vind?', 'Ga dansen, in bomen klimmen of een hond uitlaten. Spelen is ook bewegen.'],
      ['Waarom ga ik zweten?', 'Je lijf koelt zichzelf af. Dat is gezond.']
    ],
    quiz: [
      ['Wat wordt sterker als je springt?', ['Je botten', 'Je haar', 'Je schoenen'], 'Je lijf maakt ze harder.'],
      ['Wat is je hart?', ['Een spier', 'Een bot', 'Een ballon'], 'Je kunt het trainen.'],
      ['Hoelang moet je elke dag bewegen?', ['Minstens een uur', 'Eén minuut', 'Tien uur'], 'Het mag in kleine stukjes.']
    ],
    adult: { tip: 'Doe mee: kinderen bewegen meer als hun ouders dat ook doen. Loop of fiets naar school en ga na school eerst naar buiten, dan pas een scherm. Plezier is belangrijker dan winnen.', help: 'Ga naar de huisarts als je kind flauwvalt, pijn op de borst heeft of heel benauwd wordt bij sporten, of als pijn niet weggaat of je kind er mank van loopt.', src: ['Rijksoverheid: bewegen voor kinderen', 'https://www.rijksoverheid.nl/onderwerpen/sport-en-bewegen/sporten-en-bewegen-voor-kinderen'] }
  },
  {
    id: 'sweets', group: 'strong', spot: null, short: 'Snoep en suiker',
    q: 'Waarom mag ik niet de hele dag snoepen?',
    steps: [
      ['Mmm, snoep!', 'Zoet is heerlijk. Zelfs baby’s zijn er dol op.', 'Vroeger was dat handig: zoet fruit is rijp en geeft energie. Maar in het bos was geen snoepwinkel!'],
      ['Snelle brandstof', 'Suiker is snelle brandstof. Je krijgt even een duwtje, maar het is zo weer op.', 'Je lijf haalt ook brandstof uit brood, fruit en aardappels, langzaam en langer. Daar zitten ook vitamines in. In snoep niet.'],
      ['Feest voor de tandbeestjes', 'Bacteriën op je tanden eten de suiker en maken zuur. Daar komen gaatjes van.', 'Na elk snoepje blijft het zuur ongeveer een half uur. Als je de hele dag snoept, krijgen je tanden nooit rust. Alles in één keer is beter.'],
      ['Soms mag best', 'Tik op de verstopte suikerklontjes! Ze zitten in drankjes, koekjes en sausjes.', 'Snoep is niet verboden. Een beetje na het eten of op een feestje is lekker. Heb je dorst, drink dan water. Heb je trek, neem dan iets met vezels.']
    ],
    why: [
      ['Zit er suiker in fruit?', 'Ja, maar met vezels en vitamines erbij. Een stuk fruit is dus een goed tussendoortje.'],
      ['Is honing gezonder?', 'Nee, voor je tanden is honing ook suiker.'],
      ['Kan ik ziek worden van snoep?', 'Van te veel krijg je buikpijn. Lange tijd elke dag veel snoepen is niet gezond voor je lijf.'],
      ['Waarom wil ik altijd meer?', 'Je hersenen vinden suiker lekker en roepen: meer! Als je het een tijdje laat staan, wordt dat minder.']
    ],
    quiz: [
      ['Wat maken tandbeestjes van suiker?', ['Zuur', 'Goud', 'Water'], 'Van dat zuur krijg je gaatjes.'],
      ['Wanneer kun je het best snoepen?', ['Af en toe, in één keer', 'De hele dag door', 'In bed'], 'Dan kunnen je tanden herstellen.'],
      ['Waar zit suiker verstopt?', ['In limonade', 'In water', 'In een ei'], 'Er zitten best veel klontjes in.']
    ],
    adult: { tip: 'Stapel suikerklontjes naast een pakje sap: dat zegt meer dan een preek. Houd eten en drinken op vaste momenten op de dag. Gebruik snoep niet als beloning of troost.', help: 'Ga naar de tandarts als je bruine of witte vlekken op de tanden ziet of als kauwen pijn doet. Overleg met de huisarts als je je zorgen maakt over het gewicht, of als je kind opeens veel dorst heeft, moe is en afvalt.', src: ['Voedingscentrum: gezond eten in de basisschoolleeftijd', 'https://webshop.voedingscentrum.nl/wp-content/uploads/2018/09/Gezond-eten-en-drinken-Basisschoolleeftijd_2026.pdf'] }
  },
  {
    id: 'screens', group: 'strong', spot: null, short: 'Schermtijd',
    q: 'Waarom moet ik stoppen met de tablet?',
    steps: [
      ['Nog eentje!', 'Je speelt een heel leuk spel. “Nu stoppen!” Maar het wordt net spannend.', 'Stoppen is moeilijk. Dat is niet jouw schuld: de makers hebben het zo gemaakt dat je door wilt gaan.'],
      ['Je hersenen krijgen cadeautjes', 'Voor elke ster of elk level krijgen je hersenen een klein cadeautje. Ze willen steeds meer.', 'Na een filmpje komt meteen het volgende. Er is geen einde, dus dat einde moet je zelf maken.'],
      ['Je ogen en je lijf worden stijf', 'Als je lang dichtbij kijkt, worden je ogen moe. En je benen zitten stil.', 'Kinderen die veel dichtbij kijken, kunnen bijziend worden. Dan zie je in de verte slecht. Daglicht en ver kijken helpen daartegen.'],
      ['En nu iets anders', 'Tik de schermen uit! Naar buiten, bouwen, spelen, lezen.', 'Kijk na twintig minuten dichtbij even in de verte. Ga ongeveer twee uur per dag naar buiten. En geen scherm in het laatste uur voor het slapen, dan slaap je makkelijker in.']
    ],
    why: [
      ['Zijn schermen slecht?', 'Nee. Je kunt ermee leren, lachen en oma bellen. Het gaat erom hoelang en wat.'],
      ['Waarom mag papa wel op zijn telefoon?', 'Goede vraag! Grote mensen moeten ook oefenen om hem weg te leggen. Spreek regels af voor iedereen.'],
      ['Waarom word ik boos als ik moet stoppen?', 'Je hersenen missen de cadeautjes. Na een paar minuten is dat over.'],
      ['Krijg ik vierkante ogen?', 'Nee, gelukkig niet! Ze worden alleen moe en droog.']
    ],
    quiz: [
      ['Waarom is stoppen zo moeilijk?', ['Je hersenen willen meer cadeautjes', 'De tablet zit vastgelijmd', 'Je bent lui'], 'De makers hebben het zo gemaakt.'],
      ['Wat is goed voor je ogen?', ['Buiten spelen', 'Dichterbij zitten', 'Een donkere kamer'], 'Daglicht en ver kijken helpen.'],
      ['Wanneer kun je het best uitzetten?', ['Een uur voor het slapen', 'Om middernacht', 'Nooit'], 'Dan val je makkelijker in slaap.']
    ],
    adult: { tip: 'Spreek vooraf af wanneer het stopt (“na dit filmpje”) en waarschuw vijf minuten van tevoren. Geen schermen aan tafel of in de slaapkamer. Kijk vaak samen en geef het goede voorbeeld.', help: 'Vraag de opticien of huisarts om advies als je kind de ogen dichtknijpt, er heel dicht op zit of vaak hoofdpijn heeft. Zoek hulp als schermen slaap, school of vrienden verdringen, of als stoppen altijd ruzie wordt.', src: ['NJi: wat is goede schermtijd voor mijn kind?', 'https://www.nji.nl/kennis/mediaopvoeding/wat-is-goede-schermtijd-mijn-kind'] }
  },
  {
    id: 'growing', group: 'strong', spot: null, short: 'Groeien',
    q: 'Hoe word ik groter?',
    steps: [
      ['De streepjes op de deur', 'Ga eens rechtop staan! Je bent langer dan vorig jaar.', 'Je groeit ongeveer vijf tot zes centimeter per jaar. Dat is zo lang als je vinger.'],
      ['Groeiplekken in je botten', 'Aan het eind van je botten zit een zacht randje. Daar wordt nieuw bot gemaakt.', 'Miljoenen kleine bouwertjes zetten er nieuwe stukjes bij. Als je volwassen bent, wordt het randje hard. Dan stop je met groeien.'],
      ['De baas zit in je hoofd', 'Een piepklein kliertje onder je hersenen geeft de opdracht. Het is zo klein als een erwt.', 'Het stuurt een boodschapper door je bloed: groeihormoon. Daar maak je het meest van als je diep slaapt. Dus van slapen groei je!'],
      ['Wat heb je nodig?', 'Tik op de bouwstenen! Eten, drinken, slapen en spelen.', 'Melk, kaas of yoghurt, bonen, brood en groente zijn bouwstenen. Hoe lang je wordt, staat vooral in het receptenboek van je ouders.']
    ],
    why: [
      ['Waarom is mijn vriend langer?', 'Iedereen heeft zijn eigen klok. De een groeit vroeg, de ander laat.'],
      ['Kan ik sneller groeien?', 'Nee, ook niet door aan een stang te hangen. Je lijf heeft zijn eigen plan.'],
      ['Waarom groeien grote mensen niet?', 'De randjes in hun botten zijn hard geworden.'],
      ['Blijven mijn oren groeien?', 'Ze worden een beetje groter als je oud bent. Kijk maar naar opa!']
    ],
    quiz: [
      ['Waar groeien je botten?', ['Aan de uiteinden', 'In de winkel', 'Bij de kapper'], 'Daar zit een zacht randje.'],
      ['Wanneer maak je het meeste groeihormoon?', ['Als je slaapt', 'Op de schommel', 'Aan tafel'], 'Dus van slapen groei je.'],
      ['Wat bepaalt vooral hoe lang je wordt?', ['Het receptenboek van je ouders', 'Je schoenen', 'Aan een stang hangen'], 'Het zit vooral in je genen.']
    ],
    adult: { tip: 'Meet op een vaste dag, bijvoorbeeld de verjaardag, en zet een streepje op de deurpost. Prijs wat je kind kan, niet hoe groot het is. Geef geen “groeipillen”.', help: 'Ga naar de huisarts of jeugdarts als je kind een jaar bijna niet groeit, veel kleinere of grotere maten heeft dan leeftijdgenoten, of als de puberteit heel vroeg begint (meisjes voor 8, jongens voor 9 jaar).', src: ['The Conversation: groeien (Engels)', 'https://theconversation.com/curious-kids-why-do-people-grow-to-certain-sizes-105131'] }
  },
  {
    id: 'fruit', group: 'strong', spot: null, short: 'Fruit eten',
    q: 'Waarom moet ik fruit eten?',
    steps: [
      ['Snoep van een boom', 'Aardbeien, appels, bananen. Fruit is zoet en sappig, en het groeit vanzelf!', 'Planten maken fruit expres lekker. Dieren eten het op en nemen de pitjes mee. Dan kan ergens anders een nieuwe boom groeien.'],
      ['Kleine helpers erin', 'In fruit zitten vitamines. Dat zijn kleine helpers voor je lijf.', 'Vitamine C uit een sinaasappel of aardbei helpt je bewakers en helpt om wondjes te sluiten. Je lijf kan het niet zelf maken, dus moet je het eten.'],
      ['Een bezem voor je darmen', 'In fruit zitten vezels. Dat is een soort bezem die je darmen schoonveegt.', 'De goede bacteriën in je darmen eten de vezels op. Je poep wordt er zacht van en je zit langer vol.'],
      ['Eet een regenboog', 'Tik op het fruit om het te verzamelen! In elke kleur zitten andere helpers.', 'Tot en met negen jaar is anderhalf stuk per dag genoeg. Vanaf tien zijn het er twee. Heel fruit is beter dan sap, want in sap zit veel suiker en bijna geen vezels.']
    ],
    why: [
      ['Is sap net zo goed als fruit?', 'Nee. In één glas zit de suiker van een paar sinaasappels, maar de bezem is weg.'],
      ['Moet ik de schil opeten?', 'Van een appel of peer mag dat, als je hem wast. Niet van een banaan of een sinaasappel!'],
      ['Waarom wordt een banaan bruin?', 'Hij wordt zoeter en de schil wordt oud. Je kunt hem nog gewoon eten.'],
      ['Wat als ik een pitje inslik?', 'Dat komt er met je poep weer uit. Er groeit geen boom in je buik!']
    ],
    quiz: [
      ['Wat zit er in fruit?', ['Vitamines', 'Botten', 'Batterijen'], 'Die helpen je lijf.'],
      ['Wat doen de vezels?', ['Ze vegen je darmen schoon', 'Je wordt er slaperig van', 'Ze kleuren je haar'], 'Je poep wordt er zacht van.'],
      ['Wat is beter?', ['Een hele sinaasappel', 'Een glas sinaasappelsap', 'Snoep met sinaasappelsmaak'], 'In een hele sinaasappel zitten de vezels nog.']
    ],
    adult: { tip: 'Zet gesneden fruit op tafel als je kind trek heeft, voor het eten of na school. Laat kiezen uit twee soorten. Een nieuwe smaak moet je soms tien keer proeven. Snijd druiven voor kleine kinderen in de lengte.', help: 'Overleg met de huisarts als je kind bijna geen fruit en groente eet en vaak moe of verstopt is of afvalt, of als het van fruit jeuk of zwelling in de mond krijgt.', src: ['Voedingscentrum: gezond eten in de basisschoolleeftijd', 'https://webshop.voedingscentrum.nl/wp-content/uploads/2018/09/Gezond-eten-en-drinken-Basisschoolleeftijd_2026.pdf'] }
  },
  {
    id: 'eat-sand', group: 'habits', spot: null, short: 'Zand eten',
    q: 'Waarom mag ik geen zand eten?',
    steps: [
      ['Het lijkt wel suiker', 'In de zandbak bak je een taart. Hij ziet er heerlijk uit! Mag je een hap nemen?', 'Baby’s stoppen alles in hun mond om te ontdekken wat het is. Jij bent groot: jij kunt kijken en voelen.'],
      ['Zand is gemaakt van steen', 'Zand is heel fijn steen. Je buik kan er niets mee.', 'Het schuurt over je tanden als schuurpapier. Als je veel eet, plakt het samen in je darmen en blijft je poep vastzitten.'],
      ['Wie was er nog meer in je zandbak?', 'Katten denken dat een zandbak een wc is! In het zand kunnen ziektemakers en wormeitjes zitten.', 'Vogels, honden en vieze schoenen laten ook van alles achter. Je ziet het niet, maar je kunt er buikpijn van krijgen.'],
      ['Wel bakken, niet happen', 'Tik het vuil uit het zand! Eet je taart voor de grap en was daarna je handen.', 'Doe het deksel op de zandbak als je klaar bent. Dan moet de kat een andere wc zoeken. En eet je echte koekje pas met schone handen.']
    ],
    why: [
      ['Ik heb een beetje ingeslikt. Is dat erg?', 'Nee. Een hapje komt er met je poep weer uit. Spoel je mond en drink wat water.'],
      ['Mag ik wel met zand spelen?', 'Ja, heerlijk! Spelen met zand is goed voor je. Alleen niet opeten.'],
      ['Wat als er zand in mijn oog zit?', 'Niet wrijven. Knipper veel en spoel met water.'],
      ['Waarom eten kippen steentjes?', 'Ze hebben geen tanden. De steentjes malen het eten in hun maag.']
    ],
    quiz: [
      ['Waar is zand van gemaakt?', ['Kleine steentjes', 'Suiker', 'Meel'], 'Je buik kan steen niet verteren.'],
      ['Wie gebruikt een zandbak als wc?', ['De kat', 'De juf', 'Een vis'], 'Daarom is een deksel handig.'],
      ['Wat doe je na het spelen?', ['Handen wassen', 'Je vingers aflikken', 'In je ogen wrijven'], 'Dan komen er geen ziektemakers in je mond.']
    ],
    adult: { tip: 'Geef een duidelijke regel én iets anders: “zand is om te bakken, je koekje is om te eten”. Dek de zandbak af, schep poep van dieren weg met wat zand eromheen en ververs het zand af en toe.', help: 'Ga naar de huisarts als je kind een maand of langer steeds zand, aarde of andere dingen eet die geen eten zijn: dat kan bij een ijzertekort horen. Bel bij hevige buikpijn, braken of geen poep na veel zand.', src: ['RIVM: toxoplasmose voorkomen', 'https://www.rivm.nl/toxoplasmose/preventie'] }
  },
  {
    id: 'learn-to-swim', group: 'strong', spot: null, short: 'Leren zwemmen',
    q: 'Waarom moet ik leren zwemmen?',
    steps: [
      ['Overal water!', 'In Nederland is overal water: sloten, grachten, meren en de zee.', 'Een groot stuk van ons land ligt zelfs lager dan de zee. Bij je huis, school of speeltuin is bijna altijd wel een sloot of gracht.'],
      ['Water is sterker dan je denkt', 'Als je in diep water valt, kun je niet staan. En je kleren worden zwaar.', 'Iemand die verdrinkt, roept en spettert vaak niet. Het gaat stil en snel. Daarom moet er altijd een groot mens dichtbij zijn, ook als je kunt zwemmen.'],
      ['Drijven kun je leren', 'In je longen zit lucht. Daardoor drijf je, net als een bal. Ga op je rug liggen en blijf rustig.', 'Bij zwemles leer je erin gaan, drijven, draaien, onder water zwemmen en eruit klimmen. Ook met kleren aan, want in een sloot val je niet in je zwembroek!'],
      ['A, B en C', 'Tik op de zwemdiploma’s! Met drie diploma’s kun je jezelf goed redden in het water.', 'In Nederland heb je zwemdiploma A, B en C. Met alle drie voldoe je aan de landelijke norm voor zwemveiligheid. Blijf daarna zwemmen, anders verleer je het.']
    ],
    why: [
      ['Ik ben bang voor water. Wat nu?', 'Dat mag. Begin met je voeten, dan je buik, en dan bellen blazen. De badmeester of badjuf helpt je.'],
      ['Mag ik alleen het water in als ik kan zwemmen?', 'Nee, altijd met een groot mens. In zee en meren zijn stromingen en koude plekken.'],
      ['Waarom heb ik het koud bij zwemles?', 'Water neemt je warmte sneller mee dan lucht. Veel bewegen helpt, en daarna een warme handdoek.'],
      ['Wat doe ik als iemand in het water valt?', 'Roep hulp en bel 112. Gooi iets wat drijft. Spring er niet achteraan.']
    ],
    quiz: [
      ['Waarom is zwemmen in Nederland zo belangrijk?', ['Er is overal water', 'Het regent limonade', 'Iedereen is een vis'], 'Er is bijna altijd een sloot dichtbij.'],
      ['Wat doe je als je erin valt?', ['Op je rug draaien en drijven', 'Onder water roepen', 'Een dutje doen'], 'De lucht in je longen houdt je boven.'],
      ['Iemand valt in het water. Wat doe je?', ['Hulp halen', 'Erachteraan springen', 'Doorlopen'], 'Gooi ook iets wat drijft.']
    ],
    adult: { tip: 'Veel kinderen beginnen met zwemles rond hun vierde of vijfde. Ga ook na de diploma’s regelmatig zwemmen. Houd een kind dat niet goed zwemt bij water binnen handbereik, zonder op je telefoon te kijken.', help: 'Was je kind onder water? Haal het eruit, bel 112 en begin met reanimeren als het niet ademt. Bel ook als je kind daarna blijft hoesten, snel ademt of suf wordt.', src: ['VeiligheidNL: zwemveiligheid', 'https://www.veiligheid.nl/sites/default/files/2025-06/handreiking_zwemveiligheid_nieuwkomers_juni_2025.pdf'] }
  },
  {
    id: 'toe-skin', group: 'habits', spot: null, short: 'Velletjes van mijn teen trekken',
    q: 'Waarom mag ik geen vel van mijn grote teen trekken?',
    steps: [
      ['Een los velletje', 'Aan je grote teen zit een los velletje. Je vingers willen eraan trekken!', 'Heel veel mensen peuteren graag. Vaak doe je het zonder het te merken: als je je verveelt, gespannen bent of tv kijkt.'],
      ['Je huid is een jas', 'Je huid is een jas die ziektemakers buiten houdt. De bovenkant is oud en dood. Eronder leeft hij.', 'Het vel op je grote teen is extra dik, want met die teen zet je je bij elke stap af. Het beschermt je.'],
      ['Rits! Te diep', 'Als je trekt, scheurt het vel vaak door tot in het levende stuk. Dan doet het pijn en bloedt het.', 'Nu zit er een gat in je jas. Schoenen en sokken zijn vochtig en zitten vol bacteriën. Die kunnen naar binnen. Dan wordt je teen rood, dik en pijnlijk.'],
      ['Doe liever dit', 'Tik om crème en pleisters op de zere plekken te doen!', 'Steekt er een velletje uit? Vraag een groot mens om het af te knippen met een schoon nagelschaartje. Smeer er crème op en doe je sokken aan. Geef je vingers iets anders, zoals een knijpbal.']
    ],
    why: [
      ['Waarom laat mijn vel los?', 'Oude huid gaat eraf en eronder zit nieuwe. Waren je voeten nat of zweterig, dan komt het er in grotere stukken af.'],
      ['Wat als het al bloedt?', 'Spoel het met water, dep het droog en plak er een pleister op.'],
      ['Waarom vind ik het fijn om te doen?', 'Je hersenen worden er even rustig van. Je kunt ze iets anders leren.'],
      ['Groeit het vel weer aan?', 'Ja, in een of twee weken, als je ervan afblijft.']
    ],
    quiz: [
      ['Waar is je huid voor?', ['Hij houdt ziektemakers buiten', 'Hij maakt geluid', 'Hij houdt je tenen bij elkaar'], 'Het is een jas om je heen.'],
      ['Wat kan er gebeuren als je trekt?', ['Het scheurt en bloedt', 'Je teen wordt langer', 'Je wordt sneller'], 'Het vel scheurt door tot in het levende stuk.'],
      ['Wat doe je met een los velletje?', ['Laten afknippen', 'Eraan trekken', 'Erop bijten'], 'Een schone schaar scheurt niet.']
    ],
    adult: { tip: 'Word niet boos, maar let op wanneer het gebeurt: verveeld, gespannen, moe? Spreek een geheim teken af en geef de handen iets te doen. Was, droog en smeer de voeten elke avond. Op blote voeten is de verleiding groter.', help: 'Ga naar de huisarts als de teen rood, warm of dik is, als er pus of rode strepen zijn, of als lopen pijn doet. Ook als het vel tussen de tenen schilfert en jeukt, of als je kind niet kan stoppen en vaak wondjes maakt.', src: ['KidsHealth: ontstoken nagelriem (Engels)', 'https://kidshealth.org/RadyChildrens/en/parents/paronychia.html'] }
  },
  {
    id: 'clean-nose', group: 'habits', spot: null, short: 'Mijn neus schoonmaken',
    q: 'Hoe maak ik mijn neus schoon?',
    steps: [
      ['Een volle neus', 'Je neus zit vol. Je haalt op en haalt op, maar hij blijft lopen.', 'Een verstopte neus is vervelend: je ruikt en proeft minder en je slaapt slecht. Eruit ermee, dus!'],
      ['Eerst blazen oefenen', 'Doe je mond dicht. Houd een veertje onder je neus. Kun je het met je neus wegblazen?', 'Dat is precies het trucje dat je nodig hebt om te snuiten. Blaas eerst door je mond en dan door je neus. Dan voel je het verschil.'],
      ['Eén kant tegelijk', 'Pak een zakdoekje. Druk één kant dicht en blaas zachtjes door de andere. Dan wisselen.', 'Snuit niet te hard. Anders kan het snot naar je oren schieten, of in de holtes achter je neus. Zachtjes, twee of drie keer, werkt beter.'],
      ['Opruimen', 'Tik het snot weg! Vouw het zakdoekje dicht, gooi het weg en was je handen.', 'Is het snot dik of droog? Van een paar druppels zout water of een warme douche wordt het zacht. Veeg de buitenkant schoon en smeer wat crème als het zeer doet.']
    ],
    why: [
      ['Mag ik mijn neus ophalen?', 'Een keertje kan geen kwaad. Maar met snuiten raak je meer kwijt.'],
      ['Mag het aan mijn mouw?', 'Liever niet. Dan reizen de ziektemakers de hele dag mee op je mouw.'],
      ['Waarom zit er altijd één kant dicht?', 'Je neus werkt om de beurt! De ene kant rust en de andere werkt. Om de paar uur wisselen ze.'],
      ['Hoe gebruik ik zout water?', 'Een groot mens spuit het erin terwijl jij boven de wasbak hangt. Het voelt gek, maar het doet geen pijn.']
    ],
    quiz: [
      ['Hoe snuit je je neus?', ['Eén kant tegelijk, zachtjes', 'Twee kanten, heel hard', 'Met je mond vol'], 'Dan schiet er niets naar je oren.'],
      ['Wat doe je met het zakdoekje?', ['In de prullenbak', 'Aan een vriendje geven', 'Onder je kussen bewaren'], 'Het zit vol ziektemakers.'],
      ['Waar wordt hard snot zacht van?', ['Zout water of een warme douche', 'Lijm', 'Koude wind'], 'Dan komt het er makkelijk uit.']
    ],
    adult: { tip: 'Oefen het als spelletje: blaas met je neus een veertje of watje over de tafel. De meeste kinderen kunnen het vanaf 3 of 4 jaar. Druppels of spray met zout water zijn veilig en mogen een paar keer per dag.', help: 'Ga naar de huisarts als er uit één neusgat steeds stinkend snot komt (er kan iets in zitten), als de neus weken verstopt blijft, of als er ook koorts, pijn in het gezicht of oorpijn is.', src: ['Etos: neus spoelen', 'https://www.etos.nl/advies/ziek/neus-spoelen'] }
  },
  {
    id: 'use-straw', group: 'habits', spot: null, short: 'Drinken met een rietje',
    q: 'Hoe drink ik met een rietje?',
    steps: [
      ['Een buisje in je beker', 'Een rietje is een buisje. Maar hoe klimt de limonade omhoog?', 'Limonade kan niet vanzelf klimmen. Je moet haar een beetje helpen!'],
      ['Lippen dicht, wangen in', 'Doe je lippen dicht om het rietje. Zuig, en je wangen gaan naar binnen.', 'Bijt niet op het rietje, anders is de weg dicht. Leg het voor op je tong, niet diep in je mond.'],
      ['De lucht duwt mee', 'Jij zuigt de lucht uit het rietje. Dan duwt de lucht buiten het drinken omhoog. Slim!', 'Wij wonen op de bodem van een zee van lucht. Die lucht drukt op het drinken in je beker. Is er minder lucht in het rietje, dan gaat het omhoog. Zit er een gaatje in het rietje, dan lukt het niet.'],
      ['Kleine slokjes', 'Tik de bellen weg! Zuigen, stoppen, slikken, ademen.', 'Zuig niet meer op dan je kunt doorslikken. Zit stil met een rietje, want als je loopt of struikelt, kan het in je mond prikken. En bellen blazen is leuk, maar alleen als het aan tafel mag.']
    ],
    why: [
      ['Het lukt niet. Wat nu?', 'Neem een kort, dik rietje. Zit er een gaatje in, of staan je lippen een beetje open?'],
      ['Wanneer is een rietje handig?', 'Als je een zere mond of een losse tand hebt, of bij een beker die snel knoeit.'],
      ['Waarom zijn rietjes nu van papier of metaal?', 'Plastic rietjes komen in zee en dan slikken dieren ze in. Eentje die je kunt afwassen is het best.'],
      ['Waarom moet ik boeren van een rietje?', 'Je slikt dan wat extra lucht in.']
    ],
    quiz: [
      ['Wat doe je met je lippen?', ['Dicht om het rietje', 'Openlaten', 'Verven'], 'Anders zuig je alleen lucht.'],
      ['Wat duwt het drinken omhoog?', ['De lucht buiten', 'Een pomp in de beker', 'De tafel'], 'Die drukt op het drinken in je beker.'],
      ['Hoe drink je veilig met een rietje?', ['Als je stilzit', 'Als je rent', 'Als je ligt'], 'Anders kan het rietje je prikken.']
    ],
    adult: { tip: 'Houd je vinger op een vol rietje en til het op: het drinken blijft erin. Laat dan los. Oefen met een kort rietje en iets diks, zoals drinkyoghurt. Gebruik een metalen rietje alleen zittend aan tafel.', help: 'Overleg met huisarts, tandarts of logopedist als zuigen na een jaar of 3, 4 niet lukt, als drinken uit de neus komt of als je kind zich vaak verslikt. Bel 112 als een kind stikt en geen lucht krijgt.', src: ['NHS: als een kind zich verslikt (Engels)', 'https://www.nhs.uk/baby/first-aid-and-safety/first-aid/how-to-stop-a-child-from-choking/'] }
  },
  {
    id: 'eat-over-plate', group: 'habits', spot: null, short: 'Boven mijn bord eten',
    q: 'Waarom moet ik boven mijn bord eten?',
    steps: [
      ['Flats!', 'Je kijkt naar de kat en flats: je spaghetti ligt op de grond.', 'Eten is moeilijker dan je denkt. Je handen, ogen en mond moeten samenwerken.'],
      ['Je bord is een vangnet', 'Buig een beetje over je bord. Valt er iets, dan komt het op je bord en niet op je broek.', 'Eten valt altijd recht naar beneden. Dat komt door de zwaartekracht. Hoe korter de weg van je bord naar je mond, hoe minder je knoeit.'],
      ['Neus naar voren', 'Houd je neus boven je bord als je een hap neemt. Draai je je hoofd, dan mist de lepel je mond!', 'In je keel zitten twee buizen: een voor eten en een voor lucht. Als je omkijkt, praat of lacht met je mond vol, kan het eten de verkeerde buis in gaan. Dan verslik je je en moet je hoesten.'],
      ['Jij kunt het!', 'Tik de kruimels weg! Stoel dicht bij de tafel, voeten plat, kleine hapjes.', 'Eerst kauwen en slikken, dan pas omkijken of vertellen. Met je andere hand houd je je bord vast. Dan schuift er niets weg.']
    ],
    why: [
      ['Waarom moet mijn stoel dicht bij de tafel?', 'Dan is je mond boven je bord en is de weg kort.'],
      ['Wat als ik iets wil vertellen?', 'Slik eerst je hap door. Draai dan je hoofd, dan verstaat iedereen je.'],
      ['Knoeien grote mensen ook?', 'Ja! Dan pakken ze een doekje, net als jij.'],
      ['Mag ik met mijn handen eten?', 'Sommige dingen wel, zoals brood of een frietje. In veel landen eten mensen heel netjes met hun handen.']
    ],
    quiz: [
      ['Waarom is je bord onder je mond?', ['Het vangt op wat er valt', 'Het is mooi', 'Het houdt je warm'], 'Het is een vangnet.'],
      ['Wanneer draai je je hoofd?', ['Als je mond leeg is', 'Midden in een hap', 'De hele tijd'], 'Dan gaat er niets in de verkeerde buis.'],
      ['Hoe zit je het best?', ['Dichtbij, voeten plat', 'Op één been', 'Onder de tafel'], 'Dan zit je lijf stevig.']
    ],
    adult: { tip: 'Zeg wat je wél wilt zien: “neus boven je bord”, niet “niet knoeien”. Een voetensteun en een tafel op ellebooghoogte maken veel verschil. Zet de tv uit en laat je kind zelf opvegen als gewoon deel van het eten.', help: 'Leer wat je doet als een kind zich verslikt. Kan het niet hoesten of ademen: slagen op de rug, buikstoten vanaf 1 jaar en bel 112. Ga naar de huisarts als je kind zich vaak verslikt in eten of drinken.', src: ['NHS: als een kind zich verslikt (Engels)', 'https://www.nhs.uk/baby/first-aid-and-safety/first-aid/how-to-stop-a-child-from-choking/'] }
  },
  {
    id: 'shower', group: 'clean', spot: null, short: 'Douchen',
    q: 'Waarom moet ik douchen?',
    steps: [
      ['Moet dat nou?', 'Je was net zo lekker aan het spelen. En nu moet je onder de douche!', 'Na een dag spelen zitten er zand, zweet, zonnebrand en misschien wat jam op je huid.'],
      ['Je huid verzamelt van alles', 'Je huid verliest elke dag piepkleine stukjes oude huid. Die mengen zich met zweet en vuil.', 'Je merkt het niet, maar elke minuut gaan er duizenden stukjes af. Bacteriën eten daarvan en dan ga je ruiken.'],
      ['Water en een beetje zeep', 'Water spoelt het zand eraf. Zeep haalt het vet weg. Insmeren en afspoelen.', 'Zeep heb je vooral nodig voor je oksels, billen en voeten. Niet elke dag overal, want je huid heeft een beetje eigen vet nodig om zacht te blijven.'],
      ['Van top tot teen', 'Tik het vuil weg! Begin bij je gezicht en eindig bij je voeten.', 'Vijf tot tien minuten is lang genoeg, lekker lauw. Droog goed tussen je tenen, in je oksels en achter je oren. En dan schone kleren aan!']
    ],
    why: [
      ['Moet ik elke dag douchen?', 'Niet altijd. Een paar keer per week is voor kinderen vaak genoeg. Douche wel als je vies of bezweet bent, of na het zwemmen.'],
      ['Waarom na het zwemmen?', 'In het zwembad zit chloor. Daar wordt je huid droog van en dan gaat hij jeuken.'],
      ['In bad of onder de douche?', 'Allebei goed. Met kort douchen gebruik je minder water.'],
      ['Waarom is heet water niet goed?', 'Het haalt het vet uit je huid en je kunt je eraan branden. Voel altijd eerst met je hand.']
    ],
    quiz: [
      ['Wat haalt zeep weg?', ['Vet en vuil', 'Je sproeten', 'Je kleur'], 'Daarna spoelt het water alles weg.'],
      ['Waar heb je zeep het meest nodig?', ['Oksels, billen en voeten', 'Je ogen', 'Binnen in je oren'], 'Daar zweet je het meest.'],
      ['Wat doe je eerst?', ['Voelen of het water goed is', 'Eronder springen', 'Iets eten'], 'Aan te heet water kun je je branden.']
    ],
    adult: { tip: 'Maak een vaste volgorde met plaatjes: gezicht, hals, oksels, buik, billen, voeten. Zet voor jonge kinderen zelf de kraan aan en blijf in de buurt. Laat hen het liedje kiezen dat bepaalt hoelang het duurt.', help: 'Is de huid verbrand door heet water? Koel meteen 10 tot 20 minuten met lauw stromend water en bel de huisarts bij blaren. Ga ook als de huid droog, rood of jeukend blijft, ook als je kort doucht.', src: ['American Academy of Dermatology: hoe vaak in bad (Engels)', 'https://www.aad.org/public/everyday-care/skin-care-basics/care/child-bathing'] }
  },
  {
    id: 'go-outside', group: 'strong', spot: null, short: 'Naar buiten gaan',
    q: 'Waarom moet ik naar buiten?',
    steps: [
      ['Maar ik zit hier zo lekker!', 'Je zit warm op de bank. En dan: “Ga eens buiten spelen!” Waarom eigenlijk?', 'Je lijf is gemaakt om te bewegen in de frisse lucht. Binnen houden de muren je tegen. Buiten kun je rennen, klimmen, roepen en vies worden.'],
      ['Je ogen houden van daglicht', 'Buiten is veel meer licht dan binnen, en je kunt ver kijken. Dat hebben je ogen nodig.', 'Door daglicht maakt je oog een stofje dat dopamine heet. Dat helpt je oog om mooi rond te blijven. Kijk je vaak dichtbij en kom je bijna niet buiten? Dan kan je oog te lang groeien. Alles in de verte wordt dan wazig.'],
      ['De zon maakt een vitamine', 'Je huid maakt vitamine D van zonlicht. Daar worden je botten sterk van.', 'In de winter staat de zon te laag. Dan gebruik je wat je hebt gespaard en wat je eet. In de zomer is een beetje zon genoeg. Smeer je in als de zon fel is.'],
      ['Wat vind je buiten?', 'Tik op alles wat je buiten vindt! Wind, vogels, blaadjes en vriendjes: er is altijd iets nieuws.', 'Van buiten spelen word je lekker moe, dus je slaapt beter. En van groen om je heen en lekker rennen kan een boos hoofd weer rustig worden.']
    ],
    why: [
      ['Moet ik ook naar buiten als het regent?', 'Dat kan prima! Met laarzen en een jas blijf je droog, en in plassen kun je heerlijk springen. Bij onweer blijf je wel binnen.'],
      ['Word ik verkouden van buiten zijn?', 'Nee. Verkouden word je van een virus. Dat krijg je juist sneller binnen, waar mensen dicht bij elkaar zitten.'],
      ['Hoe lang moet ik buiten zijn?', 'Ongeveer twee uur per dag is goed voor je ogen. Naar school lopen en de pauze tellen ook mee.'],
      ['Mag ik in de zon kijken?', 'Nee, nooit. De zon is zo fel dat je ogen ervan kapot kunnen gaan. Ook met een zonnebril op.']
    ],
    quiz: [
      ['Wat maakt je huid van zonlicht?', ['Vitamine D', 'Chocola', 'Regen'], 'Vitamine D helpt je botten om sterk te worden.'],
      ['Waarom is buiten goed voor je ogen?', ['Er is veel licht en je kijkt ver', 'Er is geen wind', 'Je ogen krijgen een nieuwe kleur'], 'Van daglicht en ver kijken groeien je ogen goed.'],
      ['Waar word je verkouden van?', ['Van een virus', 'Van buiten spelen', 'Van in plassen springen'], 'Een virus springt van de ene mens op de andere.']
    ],
    adult: { tip: 'Maak van naar buiten gaan een vast moment, bijvoorbeeld meteen na school. Mik op twee uur in totaal: lopen, pauze en spelen tellen samen op. Geef een kleine opdracht mee: “zoek drie gele dingen”.', help: 'Overleg met de huisarts als je kind veel sneller buiten adem is dan andere kinderen, nooit wil bewegen of altijd moe is. Laat de ogen meten als je kind de ogen samenknijpt of het bord niet kan lezen. Bescherm de huid bij felle zon. Kinderen tot 4 jaar hebben elke dag extra vitamine D nodig; het consultatiebureau weet er alles van.', src: ['NOS: bijziendheid en buiten zijn', 'https://nos.nl/l/2540269'] }
  },
  {
    id: 'carrots', group: 'strong', spot: null, short: 'Wortels eten',
    q: 'Waarom moet ik wortels eten?',
    steps: [
      ['Krak!', 'Een wortel is oranje, zoet en lekker knapperig. Het klinkt alsof er een konijn in je mond woont.', 'Een wortel is echt de wortel van een plant. Hij groeit onder de grond en bewaart eten voor de plant. Daarom smaakt hij een beetje zoet.'],
      ['Het oranje stofje', 'Het oranje in een wortel heet caroteen. Je lijf maakt er vitamine A van.', 'Je lijf maakt er precies zo veel vitamine A van als het nodig heeft. De rest bewaar je voor later. Ook in zoete aardappel, pompoen, spinazie en rode paprika zit deze helper.'],
      ['Helper voor ogen, huid en bewakers', 'Met vitamine A kun je zien als het donker wordt. Het helpt ook je huid en je bewakers.', 'Achter in je oog zitten piepkleine lichtvangers. Die hebben vitamine A nodig om te werken als er weinig licht is. Maar van extra veel wortels krijg je geen superogen.'],
      ['Trek ze eruit!', 'Tik op de wortels om ze uit de grond te trekken! Rauw, gekookt, geraspt of in de soep: jij kiest.', 'Gekookte wortel is zachter en je lijf haalt het oranje stofje er makkelijker uit. Rauw is lekker knapperig. Een beetje olie of boter helpt ook. Wissel dus af, en eet ook andere groenten.']
    ],
    why: [
      ['Word ik oranje van wortels?', 'Eet je elke dag een enorme berg, dan kan je huid een beetje geel-oranje worden. Dat is niet gevaarlijk en het gaat vanzelf weer weg.'],
      ['Krijg ik van wortels ogen als een kat?', 'Nee. Dat is een oud sprookje. In de Tweede Wereldoorlog zeiden de Engelsen dat hun piloten zo goed zagen door wortels. In het echt hadden ze radar!'],
      ['Moet ik een wortel schillen?', 'Nee, goed wassen is genoeg. De schil kun je gewoon opeten.'],
      ['Waarom vind ik gekookte wortel niet lekker?', 'Die is zacht en smaakt anders dan rauw. Probeer ze allebei. Vaak moet je iets wel tien keer proeven voordat je het lekker vindt.']
    ],
    quiz: [
      ['Wat maakt je lijf van het oranje in wortels?', ['Vitamine A', 'Sinaasappelsap', 'Bloed'], 'Vitamine A heb je nodig voor je ogen, huid en bewakers.'],
      ['Waar groeit een wortel?', ['Onder de grond', 'In een boom', 'In de zee'], 'Een wortel is de wortel van een plant.'],
      ['Zie je als een kat als je veel wortels eet?', ['Nee', 'Ja, meteen', 'Alleen op maandag'], 'Je hebt genoeg vitamine A nodig, maar van extra krijg je geen superogen.']
    ],
    adult: { tip: 'Zet rauwe worteltjes op tafel terwijl je kookt: een kind met trek proeft makkelijker. Laat je kind wassen, raspen of roeren. Rasp rauwe wortel voor kinderen onder de 5, of snijd er dunne reepjes van. In harde ronde stukjes kan een kind stikken.', help: 'Overleg met de huisarts als je kind lange tijd bijna geen groente eet, afvalt of opeens slecht ziet in het donker. Bel meteen 112 als een kind stikt en niet meer kan ademen of hoesten. Geef geen extra pillen met vitamine A zonder advies: te veel daarvan is schadelijk.', src: ['NHS: vitamine A (Engels)', 'https://www.nhs.uk/conditions/vitamins-and-minerals/vitamin-a/'] }
  },
  {
    id: 'no-touch-poo', group: 'habits', spot: null, short: 'Plas en poep niet aanraken',
    q: 'Waarom mag ik plas en poep niet aanraken?',
    steps: [
      ['Hé, wat is dat?', 'Er ligt iets bruins in het gras. Je wilt kijken, of er met je vinger in prikken. Stop!', 'Nieuwsgierig zijn mag. Kijken mag, aanraken niet. Dat geldt voor poep van honden, katten, vogels en mensen, en ook voor poep in een luier.'],
      ['Vol bacteriën', 'Poep is wat je lijf niet meer nodig heeft. Er zitten heel veel bacteriën in.', 'Sommige van die bacteriën helpen je in je darmen, maar maken je ziek als ze in je mond komen. In poep van honden en katten kunnen ook piepkleine wormeitjes zitten. Die blijven lang in de grond, ook als je de poep niet meer ziet.'],
      ['En plas dan?', 'Plas is water met afval erin. Er zitten minder bacteriën in dan in poep, maar schoon is het niet.', 'Plas op de vloer of de bril droogt op, gaat stinken en komt op handen en kleren. En je ziet niet van wie het is, en of die persoon ziek is.'],
      ['Wat mag je wel aanraken?', 'Tik op alles wat je wel mag aanraken! Laat de poep liggen en roep een groot mens.', 'Een groot mens pakt het op met een zakje of papier en maakt de plek schoon. Heb je er per ongeluk aan gezeten? Dat kan gebeuren. Stop je handen niet in je mond en was ze meteen met zeep.']
    ],
    why: [
      ['Ik heb het per ongeluk aangeraakt. Is dat erg?', 'Nee. Hou je handen weg van je mond en je ogen, en was ze 20 seconden met zeep. Dan is het weer goed.'],
      ['Waarom mag een hond wel aan poep ruiken?', 'Een hondenneus leest poep en plas als een krant: wie was hier? Maar honden kunnen er ook wormen van krijgen.'],
      ['Wat als ik een ongelukje heb?', 'Dat overkomt iedereen. Zeg het tegen een groot mens. Die helpt je met schoonmaken en schone kleren. Je hoeft je niet te schamen.'],
      ['Waarom strooien boeren mest op het land?', 'Planten groeien goed van mest. Daarom was je groente altijd voordat je die eet.']
    ],
    quiz: [
      ['Je ziet hondenpoep. Wat doe je?', ['Eromheen lopen en het zeggen', 'Erin prikken met je vinger', 'Erin springen'], 'Kijken mag, aanraken niet.'],
      ['Je hebt per ongeluk poep aangeraakt. Wat nu?', ['Handen wassen met zeep', 'Afvegen aan je jas', 'Op je duim zuigen'], 'Door zeep laten de bacteriën los.'],
      ['Wat kan er in kattenpoep zitten?', ['Wormeitjes', 'Snoepjes', 'Knikkers'], 'Daarom was je je handen na het spelen in de zandbak.']
    ],
    adult: { tip: 'Blijf rustig en nuchter: “Kijken mag, aanraken niet. Kom, we wassen je handen.” Van schreeuwen wordt het juist spannend. Dek de zandbak af, ruim hondenpoep meteen op en ontworm huisdieren regelmatig.', help: 'Met poep smeren komt bij peuters soms voor. Overleg met de huisarts of het consultatiebureau als een ouder kind het doet of steeds ongelukjes heeft. Bel de huisarts bij diarree met bloed, hoge koorts of als je kind bijna niet drinkt.', src: ['NHS: wormeitjes van honden en katten (Engels)', 'https://www.nhs.uk/conditions/toxocariasis/'] }
  },
  {
    id: 'scratches', group: 'ouch', spot: null, short: 'Pas op voor krassen',
    q: 'Waarom moet ik oppassen met krassen?',
    steps: [
      ['Kras!', 'Je kruipt door de struiken en… kras! Een rode streep op je arm.', 'Een kras krijg je van takjes, doorns, de nagel van een kat, een scherp randje of een lange nagel. Vaak merk je het pas later, omdat je zo lekker aan het spelen was.'],
      ['Een deurtje in je huid', 'Je huid is een muur. Een kras is een klein deurtje, en bacteriën gaan graag naar binnen.', 'De meeste krassen gaan alleen door het bovenste laagje. Je bewakers en je bloed doen het deurtje snel dicht. Maar vuil kan er eerder in glippen. Daarom is schoonmaken belangrijk.'],
      ['Afblijven!', 'Een kras jeukt als hij geneest. Als je eraan pulkt, gaat het deurtje weer open.', 'Onder je nagels zitten bacteriën. Als je pulkt of krabt, gaan die naar binnen. Dan kan de plek rood, warm en dik worden. Het duurt langer en soms hou je een streepje.'],
      ['Spoelen en afdekken', 'Tik op de krassen om er een pleister op te plakken! Spoel ze eerst af met water uit de kraan.', 'Spoel een of twee minuten, met alleen water. Dep het droog en plak er een pleister op als het nog bloedt of ergens langs schuurt. En de volgende keer: een lange broek in de struiken, en de kat zachtjes aaien.']
    ],
    why: [
      ['Hoe voorkom ik krassen?', 'Draag een lange broek en dichte schoenen in het bos. Kijk waar je je handen neerzet. Hou je nagels kort, voor jezelf en voor een ander.'],
      ['Waarom krabde de kat mij?', 'Een kat zegt met zijn nagels “stop”. Zwiept zijn staart of liggen zijn oren plat? Laat hem dan met rust.'],
      ['Mag ik niet meer wild spelen?', 'Jawel! Af en toe een kras hoort bij spelen. Je leert ervan wat je lijf kan.'],
      ['Blijft de streep zitten?', 'Meestal niet. Kleine krassen zijn vaak na ongeveer een week weg, als je ervan afblijft.']
    ],
    quiz: [
      ['Wat doe je als eerste met een kras?', ['Afspoelen met water', 'Er zand op doen', 'Eraan pulken'], 'Water spoelt het vuil en de bacteriën weg.'],
      ['Waarom moet je er niet aan pulken?', ['Het deurtje gaat weer open', 'Het maakt geluid', 'Het krijgt een andere kleur'], 'Er kunnen bacteriën in en het duurt langer.'],
      ['Wat helpt tegen krassen in het bos?', ['Een lange broek', 'Blote voeten', 'Een zwembroek'], 'Kleren zijn een extra laagje over je huid.']
    ],
    adult: { tip: 'Spoel 1 tot 2 minuten met lauw kraanwater. Zeep of iets om te ontsmetten is in de wond niet nodig. Geef je kind een compliment als het de kras komt laten zien. Oefen samen hoe je een kat aait en wanneer je hem met rust laat.', help: 'Bel dezelfde dag de huisarts bij een beet van een mens of dier. Bel ook als er aarde, straatvuil of mest in de wond zit, als een kras roder, dikker of warmer wordt of er pus uit komt, of bij koorts na een kattenkrab. Bel direct als het bloeden niet stopt of de randen van de wond openstaan.', src: ['Thuisarts: ik heb een wond', 'https://www.thuisarts.nl/wonden/ik-heb-wond'] }
  },
  {
    id: 'respect-old', group: 'me', spot: null, short: 'Respect voor ouderen',
    q: 'Waarom moet ik lief zijn voor oude mensen?',
    steps: [
      ['Opa doet rustig aan', 'Jij wilt snel door. Maar opa loopt langzaam en vertelt hetzelfde verhaal nog een keer.', 'Als je ouder wordt, zijn je spieren minder sterk en je gewrichten stijver. Je oren en ogen werken ook minder goed. Daarom duurt alles wat langer. Dat is niet expres.'],
      ['Een hoofd vol verhalen', 'Oude mensen waren ook ooit kind! Ze hebben heel veel gezien, geleerd en gemaakt.', 'Ze weten hoe het was zonder telefoon of tablet. Ze kunnen je een spelletje, een liedje of een recept leren. En ze hebben ooit voor je vader of moeder gezorgd, en misschien ook voor jou.'],
      ['Respect gaat twee kanten op', 'Respect betekent: jij bent belangrijk. Je luistert, je wacht op je beurt en je praat vriendelijk.', 'Oude mensen horen ook aardig te zijn tegen jou. Jij bent altijd de baas over je eigen lijf: je hoeft geen kus te geven of op schoot te zitten als je dat niet wilt. Zwaaien of een high five is ook vriendelijk.'],
      ['Wat kun jij doen?', 'Tik op de hartjes! Hou de deur open, sta op voor een ander, stel een vraag of maak een tekening.', 'Veel oude mensen wonen alleen en missen soms gezelschap. Als je langskomt of belt, maak je hun dag leuker. En die van jou ook, want iemand helpen voelt fijn.']
    ],
    why: [
      ['Waarom moet ik harder praten tegen oma?', 'Haar oren vangen minder geluid. Kijk haar aan en praat rustig en duidelijk. Schreeuwen helpt niet.'],
      ['Waarom vergeet opa dingen?', 'Iedereen vergeet dingen. Als je oud bent, gebeurt het vaker. Sommige mensen krijgen een ziekte in hun hersenen. Dan hebben ze extra geduld en liefde nodig.'],
      ['Moet ik alles doen wat een oud mens zegt?', 'Nee. Als iets niet goed of raar voelt, mag je nee zeggen. En vertel het aan iemand die je vertrouwt.'],
      ['Wanneer ben je oud?', 'Dat ligt eraan wie je het vraagt! Voor een kind van vier is tien al oud. Sommige mensen van tachtig zwemmen en fietsen nog.']
    ],
    quiz: [
      ['Oma loopt langzaam. Wat doe je?', ['Met haar meelopen', 'Wegrennen', 'Haar duwen'], 'Dan zijn jullie samen, en dat is het leukst.'],
      ['Wat is respect?', ['Laten merken dat iemand belangrijk is', 'Altijd stil zijn', 'Cadeautjes geven'], 'Dat doe je door te luisteren, te wachten en vriendelijk te zijn.'],
      ['Moet je een kus geven als je niet wilt?', ['Nee, zwaaien mag ook', 'Ja, altijd', 'Alleen op verjaardagen'], 'Jij bent de baas over je eigen lijf.']
    ],
    adult: { tip: 'Kinderen doen na wat jij doet: laat horen hoe jij met en over oude mensen praat. Bedenk samen vragen voor opa of oma, zoals “Wat speelde je toen je zes was?”. Accepteer een “nee” tegen kusjes en bied iets anders aan.', help: 'Is je kind bang voor een ouder iemand, of wil het opeens niet meer op bezoek? Vraag er rustig naar en neem het antwoord serieus. Verandert het geheugen of gedrag van opa of oma plotseling? Laat hun huisarts ernaar kijken en leg het je kind eerlijk uit.', src: ['WHO: vooroordelen over ouderen (Engels)', 'https://www.who.int/news-room/q-a-detail/ageing-ageism'] }
  },
  {
    id: 'no-running-sharp', group: 'habits', spot: null, short: 'Niet rennen met scherpe dingen',
    q: 'Waarom mag ik niet rennen met iets scherps?',
    steps: [
      ['Kijk wat ik gemaakt heb!', 'Je hebt een schaar in je hand en wilt je tekening laten zien, snel! Stop. Leg eerst de schaar neer.', 'Een schaar, een mes, een potlood, een stok, een prikker of een vork: het mag allemaal, zolang je stilzit. Lopen en rennen is een ander verhaal.'],
      ['Als je struikelt, gaan je handen eerst', 'Als je rent, kun je over speelgoed struikelen. Dan schieten je handen naar voren, met het scherpe ding erin.', 'Als je valt, wil je lijf je met je handen opvangen. Dat gaat vanzelf, sneller dan jij kunt denken. Je hebt geen tijd meer om de schaar weg te gooien.'],
      ['Je ogen en buik zijn zacht', 'Een scherpe punt kan in je huid, je oog of je mond komen. Dat doet heel veel pijn.', 'Je botten beschermen veel, maar niet alles. Een oog is zacht en moeilijk te repareren. Het geldt ook voor dingen in je mond: loop niet rond met een tandenborstel, een lolly of een rietje in je mond.'],
      ['Zo doe je het wel', 'Tik op de scherpe dingen om ze veilig in de bak te doen! Daarna kun je rennen zo veel je wilt.', 'Moet je met een schaar lopen? Doe hem dicht, hou de dichte punten in je vuist, wijs naar beneden en loop rustig. Geef hem aan een ander met de oogjes eerst.']
    ],
    why: [
      ['Mag ik wel een schaar gebruiken?', 'Ja hoor! Ga aan tafel zitten en knip van je af. Vraag een groot mens om hulp bij scherpe scharen en messen.'],
      ['Mag ik met stokken spelen?', 'Ja, maar niet terwijl je rent, en nooit bij iemands gezicht. Hou de punt naar beneden.'],
      ['Wat als ik iemand zie rennen met een schaar?', 'Roep rustig: “Stop, lopen!” En zeg het tegen een groot mens. Dat is geen klikken, dat is helpen.'],
      ['Wat als ik een kapot glas vind?', 'Niet aanraken. Blijf staan waar je staat en roep een groot mens. Er kunnen kleine splinters op de grond liggen.']
    ],
    quiz: [
      ['Je moet met een schaar lopen. Hoe hou je hem vast?', ['Dicht, met de punt naar beneden', 'Open, boven je hoofd', 'In je mond'], 'Dan kan de punt niemand pijn doen.'],
      ['Wat doen je handen als je struikelt?', ['Ze schieten naar voren', 'Ze gaan in je zakken', 'Ze zwaaien'], 'Daarom hoort er niets scherps in te zitten.'],
      ['Hoe geef je een schaar aan iemand?', ['Met de oogjes eerst', 'Met de punten eerst', 'Je gooit hem'], 'Dan pakt de ander de veilige kant vast.']
    ],
    adult: { tip: 'Hou de regel kort: “Scherp? Dan zit je of loop je.” Oefen samen hoe je een schaar draagt en aangeeft. Berg messen, prikkers en scheermesjes hoog op. Laat je kind zitten of stilstaan bij eten en tandenpoetsen.', help: 'Bel 112 als er iets in het oog, de hals, de borst of de buik vastzit, of als het bloeden niet stopt. Trek het er niet uit: laat het zitten en hou je kind rustig. Bel direct de huisarts bij elke verwonding aan het oog, of als je kind is gevallen met iets in de mond.', src: ['KidsHealth: snijwonden voorkomen (Engels)', 'https://www.nemours.org/kidshealth/parents/articles/safety-cuts.html'] }
  },
  {
    id: 'bath-often', group: 'clean', spot: null, short: 'Vaak genoeg in bad',
    q: 'Waarom moet ik zo vaak in bad?',
    steps: [
      ['Alweer?', 'Je bent pas nog in bad geweest! En nu weer. Is dat echt nodig?', 'Je huid wordt elke dag een beetje viezer. Je merkt het niet, want het gaat heel langzaam en je neus went aan je eigen geur.'],
      ['Je huid begint steeds opnieuw', 'Na het bad ben je schoon. Daarna komen zweet, oude huid en vuil beetje bij beetje terug.', 'Als je heel lang wacht, is er steeds meer eten voor de bacteriën op je huid. Dan ga je stinken, en plekjes zoals je oksels, je liezen en tussen je tenen kunnen rood worden en jeuken.'],
      ['Hoe vaak is vaak genoeg?', 'Ongeveer één of twee keer per week in bad of onder de douche is genoeg voor de meeste kinderen. Je gezicht, handen en billen was je elke dag.', 'Na sport, modder, zwemmen of een warme dag doe je er een keer bij. Grotere kinderen die meer gaan zweten, moeten zich vaker wassen. Elke dag mag ook, als je het kort houdt.'],
      ['Ook niet te veel', 'Tik op de eendjes en zie jouw badweek! Kort, lauw en met een beetje zeep.', 'Je huid maakt zelf vet. Dat is een soort regenjas. Als je lang in heet water zit met veel schuim, spoelt die jas weg. Dan wordt je huid droog en gaat hij jeuken.']
    ],
    why: [
      ['Wat als ik nooit in bad zou gaan?', 'Dan ging je steeds meer stinken en kon je huid gaan jeuken en pijn doen. Je vriendjes zouden liever niet naast je zitten!'],
      ['Waarom moeten sommige plekken elke dag?', 'Je handen raken alles aan, op je gezicht zit eten, en aan je billen zit een beetje poep en plas. Een washandje is genoeg.'],
      ['Mag ik samen met mijn broer of zus in bad?', 'Natuurlijk, als jullie het allebei leuk vinden. Dan gebruik je ook minder water.'],
      ['Waarom moet er een groot mens bij blijven?', 'Ook in een klein beetje water kan het misgaan als je uitglijdt. Daarom blijft er bij kleine kinderen altijd een groot mens bij.']
    ],
    quiz: [
      ['Hoe vaak is genoeg voor de meeste kinderen?', ['Eén of twee keer per week', 'Eén keer per jaar', 'Tien keer per dag'], 'En vaker na sport, modder of zwemmen.'],
      ['Wat was je elke dag?', ['Gezicht, handen en billen', 'Alleen je knieën', 'Niets'], 'Die worden het snelst vies.'],
      ['Waarom niet urenlang in een heet bad?', ['Je huid wordt droog', 'Het eendje wordt moe', 'Je wordt blauw'], 'Je huid raakt zijn vet kwijt, zijn eigen regenjas.']
    ],
    adult: { tip: 'Kies vaste baddagen en zet ze op de kalender, bijvoorbeeld woensdag en zondag. Dan hoef je er niet over te onderhandelen. Een bad voor het slapen is ook een rustig einde van de dag. Blijf altijd bij jonge kinderen in bad, ook al is het maar even.', help: 'Heeft je kind eczeem of een heel droge huid? Vraag de huisarts hoe vaak wassen goed is en welke zalf past. Laat rode, kapotte of natte huid in plooien nakijken. Is je kind opeens bang voor water of voor uitkleden? Praat er rustig over en vraag hulp als je je zorgen maakt.', src: ['Ouders van Nu: hoe vaak moet je kind douchen?', 'https://www.oudersvannu.nl/voor-ouders/hoe-vaak-moet-je-kind-douchen~0a89920'] }
  },
  {
    id: 'dont-look-sun', group: 'habits', spot: null, short: 'Niet in de zon kijken',
    q: 'Waarom mag ik niet in de zon kijken?',
    steps: [
      ['Wat is hij fel!', 'De zon schijnt. Je wilt zien hoe hij eruitziet. Maar kijk er niet recht in!', 'De zon staat heel ver weg en is toch zo fel dat hij de hele aarde verlicht. Je ogen knijpen vanzelf dicht. Dat is een waarschuwing: te veel licht!'],
      ['Je oog is net een vergrootglas', 'Voor in je oog zit een lens. Die verzamelt al het licht op één klein plekje achterin.', 'Achter in je oog ligt een dun laagje dat het licht opvangt. Bij gewoon licht gaat dat precies goed. Maar al dat zonlicht op één plekje is veel te veel. Het plekje gaat kapot.'],
      ['Je voelt het niet', 'De achterkant van je oog kan geen pijn voelen. Je merkt dus niet dat er iets misgaat.', 'Pas later, soms na uren, zie je het: een donkere of wazige vlek in het midden, precies waar je wilt kijken. Vaak wordt het beter, maar dat kan maanden duren. Soms blijft de vlek voor altijd.'],
      ['Hoe geniet je veilig van de zon?', 'Tik op alles waar je wel naar mag kijken! De zon zelf hoort daar niet bij.', 'Ga met je rug naar de zon staan, zoek de schaduw op en draag een pet of zonnebril. Een zonnebril helpt tegen fel licht om je heen, maar niet genoeg om in de zon te kijken.']
    ],
    why: [
      ['Wat als ik per ongeluk keek?', 'Een heel kort blikje kan meestal geen kwaad. Je kijkt vanzelf weer weg. Doe het alleen niet expres.'],
      ['Mag het met een zonnebril op?', 'Nee. Ook met een zonnebril komt er te veel licht binnen.'],
      ['En als de maan voor de zon schuift?', 'Dat is een zonsverduistering. Daar mag je alleen naar kijken met een speciale eclipsbril die heel is, samen met een groot mens.'],
      ['Mag ik door een verrekijker of telescoop kijken?', 'Nooit naar de zon! Die maken het licht nog veel sterker, en dan gaat je oog meteen kapot.']
    ],
    quiz: [
      ['Waarom mag je niet in de zon kijken?', ['De achterkant van je oog kan kapotgaan', 'De zon is verlegen', 'Je krijgt het er koud van'], 'De lens verzamelt al dat licht op één klein plekje.'],
      ['Voel je het meteen als je oog kapotgaat?', ['Nee', 'Ja, het kietelt', 'Ja, het piept'], 'De achterkant van je oog kan geen pijn voelen.'],
      ['Wat draag je buiten als de zon fel is?', ['Een pet of zonnebril', 'Een blinddoek', 'Een telescoop'], 'En ook dan kijk je nooit recht in de zon.']
    ],
    adult: { tip: 'Geef een alternatief: laat je kind de zon tekenen, schaduwen bekijken of met een gaatje in karton een zonnetje op papier maken. Gebruik bij een zonsverduistering alleen een onbeschadigde eclipsbril die daarvoor bedoeld is, en blijf er steeds bij.', help: 'Bel dezelfde dag de huisarts als je kind na het kijken in de zon een vlek ziet, wazig of golvend ziet of pijnlijke ogen heeft. Pas ook op met laserpennen: die kunnen het oog binnen een paar seconden beschadigen.', src: ['Cleveland Clinic: oogschade door de zon (Engels)', 'https://my.clevelandclinic.org/health/diseases/solar-retinopathy'] }
  },
  {
    id: 'mold', group: 'clean', spot: null, short: 'Waarom schimmel slecht is',
    q: 'Waarom is schimmel slecht?',
    steps: [
      ['Wat zijn die zwarte vlekjes?', 'Op de muur in de badkamer zitten zwarte of groene vlekjes. Dat is schimmel.', 'Schimmel leeft, net als een paddenstoel, maar dan veel kleiner. Het is geen plant en ook geen dier. Schimmel houdt van natte plekken, zoals de badkamer, een koude muur of een vochtig hoekje achter de kast.'],
      ['Schimmel strooit piepkleine stofjes', 'De vlekjes laten piepkleine stofjes los. Die zweven door de lucht en je ziet ze niet.', 'Die stofjes heten sporen. Als een spore op een natte plek landt, groeit daar nieuwe schimmel. Zo wordt één klein vlekje een grote vlek.'],
      ['Je neus en longen vinden het niet fijn', 'Als je er veel van inademt, kun je gaan niezen en hoesten. Je ogen kunnen rood worden en jeuken.', 'Kinderen met astma, eczeem of een allergie merken het vaak het meest. Zij kunnen er benauwd van worden. Niet iedereen wordt ziek van schimmel, maar niemand heeft het nodig in de slaapkamer.'],
      ['Geen water, geen schimmel', 'Tik op de druppels om ze droog te maken! Waar het droog is, kan schimmel niet groeien.', 'Na het douchen veeg je de muur droog en laat je de vochtige lucht naar buiten. Zie je een vlek? Niet aanraken, maar aan een groot mens laten zien. Die kan hem weghalen.']
    ],
    why: [
      ['Is alle schimmel slecht?', 'Nee! Sommige kaas wordt gemaakt met een speciale schimmel, en een bekend medicijn is ooit in schimmel ontdekt. Aan de schimmel op je muur heb je niets.'],
      ['Mag ik brood met een schimmelplekje eten?', 'Nee. Gooi het brood weg. Je ziet het plekje, maar dunne schimmeldraadjes kunnen door de rest heen lopen.'],
      ['Waarom komt schimmel in de badkamer?', 'Omdat het daar warm en nat is. Na het douchen zit er water op de muren en in de lucht.'],
      ['Mag ik de schimmel zelf wegpoetsen?', 'Nee, dat is een klusje voor een groot mens. Bij het poetsen adem je de stofjes in, en het schoonmaakmiddel is niet voor kinderen.']
    ],
    quiz: [
      ['Wat heeft schimmel nodig om te groeien?', ['Water', 'Speelgoed', 'Muziek'], 'Daarom groeit het op natte plekken.'],
      ['Wat doe je als je schimmel ziet?', ['Het tegen een groot mens zeggen', 'Eraan aaien', 'Erop tekenen'], 'Die kan het weghalen en uitzoeken waar het water vandaan komt.'],
      ['Wat kun je krijgen van veel schimmel in je kamer?', ['Hoest en een loopneus', 'Langer haar', 'Blauwe voeten'], 'De stofjes prikkelen je neus en je longen.']
    ],
    adult: { tip: 'Haal kleine vlekken meteen weg, ook al zijn het maar een paar stipjes: op harde oppervlakken met soda in warm water of een toegelaten schimmelmiddel, met het raam open. Laat iemand met zwakke longen dit niet doen. Zoek daarna de oorzaak: douche hooguit 5 minuten, veeg de muur droog, lucht de kamer en verwarm een beetje. Meng nooit schoonmaakmiddelen.', help: 'Ga naar de huisarts als je kind blijft hoesten, piept of benauwd wordt, of als het beter gaat zodra jullie niet thuis zijn. Komt de schimmel steeds terug? Meld het bij de verhuurder of laat zoeken naar een lek. Je kunt ook advies vragen aan de GGD.', src: ['GGD Leefomgeving: stappenplan vocht en schimmel', 'https://ggdleefomgeving.nl/wp-content/uploads/2025/10/GGDleefomgeving_stappenplan_drukklaar_CMYK.pdf'] }
  },
  {
    id: 'ventilation', group: 'habits', spot: null, short: 'Waarom ventileren nodig is',
    q: 'Waarom moet het raam open?',
    steps: [
      ['Brr, waarom staat het raam open?', 'Buiten is het koud, en toch staat het raam op een kiertje. Waarom?', 'Lucht in huis raakt een beetje op, net als badwater dat vies wordt. Je ziet het niet, maar in een dichte kamer wordt de lucht steeds muffer. Verse lucht binnenlaten heet ventileren.'],
      ['Alles gaat de lucht in', 'Ademen, douchen, koken en spelen: van alles wordt de lucht vochtig en vies.', 'Van koken komen stoom en kleine rookdeeltjes. Van douchen komt vocht. En als iemand hoest, zweven er ziektekiemen door de kamer. Als alles dicht blijft, wordt het steeds meer.'],
      ['Oude lucht eruit, frisse lucht erin', 'Door de kier gaat de oude lucht naar buiten en komt de frisse lucht naar binnen. Het huis ademt!', 'Net als jij: adem in, adem uit. Met frisse lucht is er minder vocht, en dus minder schimmel. Vieze luchtjes gaan weg en er zweven minder ziektekiemen rond.'],
      ['Laat het huis ademen', 'Tik op de ramen om ze open te zetten! Een kiertje is al genoeg.', 'Een kiertje of een rooster mag de hele dag en de hele nacht open blijven. Na het douchen, na het koken of na een feestje zet je de ramen 10 tot 15 minuten wijd open.']
    ],
    why: [
      ['Wordt het dan niet koud?', 'Van een kiertje wordt het maar een klein beetje kouder. Zet je het raam wijd open, doe dat dan kort. De muren en de meubels blijven warm, dus de kamer is zo weer lekker.'],
      ['Doet een ventilator hetzelfde?', 'Nee. Een ventilator draait alleen dezelfde lucht rond. Je hebt lucht van buiten nodig.'],
      ['Moet het ook in de winter?', 'Ja, juist dan! In de winter zitten we veel binnen, met alles dicht.'],
      ['Mag ik zelf het raam opendoen?', 'Vraag het aan een groot mens. Klim nooit op een vensterbank of op een stoel bij het raam, want je kunt naar buiten vallen.']
    ],
    quiz: [
      ['Wat is ventileren?', ['Frisse lucht binnenlaten', 'Het licht aandoen', 'De gordijnen dichtdoen'], 'Oude lucht gaat eruit, frisse lucht komt erin.'],
      ['Wanneer zet je de ramen wijd open?', ['Na het douchen of koken', 'Nooit', 'Alleen op je verjaardag'], 'Dan zit er veel vocht in de lucht.'],
      ['Wat krijg je als alles altijd dicht blijft?', ['Vochtige, muffe lucht', 'Sneeuw in de kamer', 'Meer speelgoed'], 'En schimmel houdt van vocht.']
    ],
    adult: { tip: 'Laat roosters of een klein raam dag en nacht open en zet mechanische ventilatie nooit uit. Lucht 10 tot 15 minuten na het douchen, koken of bezoek. Maak de roosters af en toe schoon. Zet een slot of begrenzer op ramen waar je kind bij kan, en hou stoelen en bedden er weg.', help: 'Ga naar de huisarts als je kind thuis vaak benauwd is of hoest. Is het huis altijd vochtig, ook al ventileer je goed? Dan is er misschien een lek of een kapotte afzuiging: laat het nakijken of meld het bij de verhuurder.', src: ['RIVM: ventilatie', 'https://www.rivm.nl/hygiene/ventilatie'] }
  },
  {
    id: 'co2', group: 'body', spot: null, short: 'Te veel CO2 binnen',
    q: 'Waarom is te veel CO2 binnen niet goed?',
    steps: [
      ['Jij ademt CO2 uit', 'Er gaat frisse lucht in. Er komt lucht met CO2 uit. Dat doe je de hele dag!', 'CO2 is een gas. Je ziet het niet en je ruikt het niet. Je lijf maakt het als het eten gebruikt om te bewegen, te groeien en te denken. Het uitademen is heel gewoon. De bubbels in prik zijn ook CO2!'],
      ['Een volle kamer raakt vol', 'Veel kinderen in een dichte klas? Dan komt er steeds meer CO2 in de lucht.', 'Buiten zit er maar een heel klein beetje CO2 in de lucht. In een dichte kamer kan het een paar keer zo veel worden. Je ademt dan ook lucht in die anderen net hebben uitgeademd.'],
      ['Gaap… muffe lucht', 'In een muffe kamer kun je slaperig worden of hoofdpijn krijgen. Nadenken gaat dan ook moeilijker.', 'Dat komt niet alleen door de CO2. Er komen ook vocht, luchtjes en ziektekiemen bij. CO2 is een soort boodschapper: veel CO2 betekent dat het tijd is voor frisse lucht.'],
      ['Laat het eruit!', 'Tik op de CO2-bubbels om ze door het raam naar buiten te sturen! Dan is er plek voor frisse lucht.', 'In sommige klassen hangt een CO2-meter met een lampje. Groen is goed. Oranje betekent: zet het raam verder open. Rood betekent: nu frisse lucht! Een plant is gezellig, maar kan dit werk niet doen.']
    ],
    why: [
      ['Is CO2 giftig?', 'Niet in de hoeveelheid die je gewoon thuis of op school hebt. Alleen heel, heel veel CO2 is gevaarlijk. De lucht is meestal gewoon muf.'],
      ['Waarom houden planten van CO2?', 'Planten maken van CO2, water en zonlicht hun eigen eten. Ze geven er zuurstof voor terug. Maar een paar planten zijn veel te klein om een hele kamer op te frissen.'],
      ['Moet ik dan mijn adem inhouden?', 'Nee, nooit! Uitademen is gezond. We zetten gewoon een raam open.'],
      ['Wat heeft CO2 met het weer te maken?', 'Buiten komt er ook CO2 uit auto’s en fabrieken. Dat werkt als een deken om de aarde en maakt het warmer. Dat is een ander verhaal dan de lucht in jouw kamer.']
    ],
    quiz: [
      ['Waar komt de CO2 in een klas vandaan?', ['Van kinderen die uitademen', 'Van de potloden', 'Van het bord'], 'Iedereen ademt CO2 uit, de hele dag.'],
      ['Wat doe je als de CO2-meter rood is?', ['Frisse lucht binnenlaten', 'De tv aanzetten', 'De deur dichtdoen'], 'Dan kan de gebruikte lucht naar buiten.'],
      ['Hoe merk je dat de lucht muf is?', ['Je wordt slaperig of krijgt hoofdpijn', 'Je wordt langer', 'Je veters gaan los'], 'Dan is het tijd voor een open raam of even naar buiten.']
    ],
    adult: { tip: 'Onder ongeveer 1200 ppm op een CO2-meter wordt er genoeg geventileerd; buiten is het ongeveer 400 tot 450. Hang de meter aan de muur, niet bij een raam of vlak bij iemands adem. Laat ’s nachts een rooster open in de slaapkamer. Zie de meter als een geheugensteun om te ventileren, niet als een alarm voor gevaar.', help: 'Verwar CO2 niet met CO (koolmonoxide). CO komt van een kapotte ketel, een kachel of een barbecue binnen en is dodelijk, en een CO2-meter waarschuwt daar niet voor. Hang een CO-melder op. Krijgen meer mensen in huis hoofdpijn, of worden ze misselijk of suf? Ga meteen naar buiten en bel 112.', src: ['RIVM: GGD-richtlijn ventilatie scholen', 'https://www.rivm.nl/ggd-richtlijn-mmk-ventilatie-scholen'] }
  },
  {
    id: 'toilet-lid', group: 'clean', spot: null, short: 'Deksel dicht bij doorspoelen',
    q: 'Waarom moet het deksel dicht als ik doorspoel?',
    steps: [
      ['Wacht, nog niet doorspoelen!', 'Je bent klaar op de wc. Eerst het deksel dicht, dan pas doorspoelen.', 'Het water schiet met veel kracht de wc in. Dat moet ook, want het neemt de poep mee. Maar dat water spettert ook, en hoger dan je denkt.'],
      ['Een fontein die je niet ziet', 'Als je doorspoelt, vliegen er piepkleine druppeltjes omhoog. Daar kunnen poepbacteriën in zitten.', 'De meeste druppeltjes zijn zo klein dat je ze niet ziet. De grote vallen dichtbij neer, op de bril en de vloer. De kleintjes zweven nog een tijdje rond.'],
      ['Het deksel is een dak', 'Met het deksel dicht blijven veel spetters en bacteriën binnen. Dat vindt je tandenborstel ook fijn!', 'Een deksel sluit niet helemaal af. Er zit een kier onder, en heel kleine virussen kunnen er toch uit glippen. Het deksel helpt dus, maar is niet genoeg. Daarom blijft handen wassen het allerbelangrijkst.'],
      ['Deksel dicht, spoelen, wassen', 'Tik op de wc’s om de deksels dicht te doen! Daarna doorspoelen en je handen wassen met zeep.', 'Altijd in dezelfde volgorde: vegen, deksel dicht, doorspoelen, handen wassen. Zo vergeet je nooit een stap. Ligt er nog iets in de wc? Wacht even en spoel nog een keer.']
    ],
    why: [
      ['Wat als er geen deksel is, zoals op school?', 'Dan spoel je gewoon door en doe je een stap naar achteren. Was je handen goed met zeep. Dat helpt het meest.'],
      ['Moet het ook als ik alleen heb geplast?', 'Ja, maak er een gewoonte van. In de pot zitten nog bacteriën van de vorige keer.'],
      ['Kan ik ziek worden van die druppeltjes?', 'Die kans is klein. Het is wel belangrijker als iemand thuis buikgriep heeft, want dan zitten er heel veel virussen in de wc.'],
      ['Waarom is een dicht deksel nog meer handig?', 'Er kan niets in vallen: geen speelgoed, geen telefoon en geen tandenborstel. En het staat netter!']
    ],
    quiz: [
      ['Wat doe je eerst?', ['Het deksel dicht', 'Doorspoelen', 'Wegrennen'], 'Dan blijven veel spetters binnen.'],
      ['Wat vliegt er omhoog als je doorspoelt?', ['Piepkleine druppeltjes', 'Vlinders', 'Zeepbellen'], 'De meeste kun je niet zien.'],
      ['Wat blijft het belangrijkst na de wc?', ['Handen wassen met zeep', 'Zingen', 'Je ogen dichtdoen'], 'Het deksel helpt, maar houdt niet alles tegen.']
    ],
    adult: { tip: 'Hang een tekening met de vier stappen naast de wc: vegen, deksel, spoelen, wassen. Doe het deksel zachtjes dicht en let op kleine vingers. Uit onderzoek blijkt dat een dicht deksel vooral grotere druppels en bacteriën tegenhoudt en virussen nauwelijks, dus regelmatig schoonmaken met een borstel telt meer. Zet tandenborstels niet vlak bij de wc.', help: 'Heeft iemand buikgriep? Maak de bril, het deksel, de spoelknop en de deurklink elke dag schoon en geef die persoon een eigen handdoek. Bel de huisarts als je kind suf is, bijna niet drinkt of plast, of als er bloed bij de poep zit.', src: ['University of Arizona: waarom het deksel niet genoeg is (Engels)', 'https://cales.arizona.edu/news/preventing-viral-spread-restroom-and-why-closing-lid-not-enough'] }
  }
  ],
  labels: {
    nail: 'nagel', dirt: 'vuil', soap: 'zeep', oil: 'vet op je huid', hole: 'gaatje', enamel: 'glazuur', drum: 'trommelvlies', wax: 'oorsmeer',
    guard: 'bewaker', virus: 'virus', snot: 'snot', brain: 'hersenen', stomach: 'maag', louse: 'luis', nit: 'eitje (neet)', blood: 'bloed',
    helpers: 'helpertjes', scab: 'korstje', newskin: 'nieuwe huid', leak: 'lek', lungs: 'longen', muscle: 'ademspier', door: 'deurtje',
    tinymuscle: 'klein spiertje', hair: 'haar', fibre: 'vezels', cream: 'zonnebrand', practice: 'oefenvirus', pore: 'porie', gut: 'dunne darm',
    day1: 'vandaag', day3: 'dag 2', day7: 'een week', day12: '2 weken', eyes: 'ogen', skinl: 'bewakers', bloodl: 'bloed', pollen: 'stuifmeel', tube: 'dun buisje', room: 'kamertje', straw: 'rietje', blister: 'blaar', bone: 'bot', newbone: 'nieuw bot', tear: 'tranenmaker', drain: 'putje',
    heart: 'hart', valve: 'deurtje', full: 'vol', empty: 'leeg', big: 'grote tand', baby: 'melktand', bladder: 'blaas', kidney: 'nier', lens: 'lens', picture: 'plaatje', back: 'rug', grr: 'Grrr!', hic: 'Hik!',
    acid: 'zuur', adrenaline: 'adrenaline', air: 'lucht', alarm: 'alarm', balance: 'evenwichtsmeter', band: 'band', brake: 'rem', cord: 'navelstreng', deadskin: 'oude huid',
    deep: 'diep!', feelers: 'voelers', freckle: 'sproet', gas: 'gas', gland: 'de baas', growzone: 'groeischijf', hairpipe: 'buisje', lips: 'lippen', muscles: 'spier',
    nerve: 'zenuw', paint: 'verfpotje', paintmakers: 'verfmakers', poison: 'gif', sheet: 'dun vlies', skull: 'schedel', tears: 'scheurtje', tearwater: 'traan', thinker: 'denker',
    trapdoor: 'deurtje', voicebox: 'strottenhoofd', wind: 'wind', bowel: 'darmen', carotene: 'caroteen', bricks: 'huidmuur', skin: 'huid'
  },
  ui: {
    parts: { hair: 'haar', eyes: 'ogen', ear: 'oor', mouth: 'mond', shoulder: 'schouder', upperarm: 'bovenarm', hand: 'hand', shin: 'scheen', forehead: 'hoofd', nails: 'nagels', nose: 'neus', arm: 'arm', armpit: 'oksel', heart: 'hart', tummy: 'buik', knee: 'knie' },
    name: 'Maar waarom?', lead: 'Tik op een plek van het lijf en ontdek hoe het zit.', me: 'Wie ben jij?', boy: 'Jongen', girl: 'Meisje', skin: 'Huid', hair: 'Haar', shirt: 'Shirt',
    level: 'Hoeveel uitleg?', young: '4 tot 6 jaar', old: '7 tot 10 jaar', search: 'Wat wil je weten?', hint: 'Bijvoorbeeld: snot, korstje, scheetjes', none: 'Dat weet ik nog niet. Vraag het samen aan een groot mens of aan de dokter.', all: 'Alle vragen',
    back: 'Alle vragen', next: 'Verder', prev: 'Terug', read: 'Lees voor', stop: 'Stop', step: 'Plaatje', of: 'van', whys: 'Ja maar, waarom?', quiz: 'Weet jij het nog?', good: 'Goed zo!', almost: 'Bijna! Probeer nog eens.', done: 'Knap! Je hebt een ster verdiend.', doneAll: 'Alle sterren verdiend!',
    adult: 'Voor grote mensen', tip: 'Zo leg je het uit', help: 'Wanneer hulp vragen', src: 'Bron', tapleft: 'Tik ze allemaal aan! Nog', tapdone: 'Dat waren ze allemaal. Goed gedaan!', tapname: 'Tik hier', jump: 'Ga naar een onderwerp', again: 'Nog een keer', more: 'Volgende vraag', stars: 'sterren',
    note: 'Deze app legt dingen uit, maar is geen dokter. Maak je je zorgen? Bel de huisarts, of 112 als het levensgevaar is.', lang: 'Taal', move: 'Beweging', pause: 'Zet stil', play: 'Laat bewegen', q: 'Vraag', colour: 'kleur', remember: 'Je sterren en je figuurtje blijven alleen op dit apparaat staan.'
  }
};
