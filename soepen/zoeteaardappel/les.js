/* ==========================================================================
   Soepdetective · ZOETE-AARDAPPELSOEP
   Alle lesinhoud van deze soep. De motor staat in /index.html.
   Tekst die per niveau verschilt schrijf je als { g56:"…", g78:"…" }.
   Afbeeldingen van deze soep staan in soepen/zoeteaardappel/img/.
   Ingrediënten (speur.goed): volgens het recept van Good Soup (nov 2026): zoete aardappel, ui, kaneel, paprikapoeder, water, zout.
   Thema: gezond eten. Speurvraag over de schil en vezels. Onderbouw: eerst kijken en ruiken, dan proeven.
   Kunstwerk: Hiroshige, Bikunibrug in de sneeuw (1858), nr. 114 uit Honderd beroemde gezichten van Edo.
   Publiek domein. Afbeelding: Library of Congress, via Wikimedia Commons ("Hiroshige, Bikuni bridge in snow, Meisho Edo Hyakkei 114.jpg"). Rechts een kraam met geroosterde zoete aardappels.
   Let op: niet gebruiken dat "Bikuni" in die tijd een bijnaam was voor prostituees; dat hoort niet in de les.
   Te controleren: herkomst (Midden- en Zuid-Amerika), "veel komen uit de VS en Egypte".
   ========================================================================== */
LESSEN.zoeteaardappel = {
  naam:"Zoete-aardappelsoep",
  mascotte:"zoeteaardappel",
  speurvraag:"Waarom is het goed om de schil mee te eten?",
  stappen:[
    {id:"proef",  naam:"Proeven"},
    {id:"lekker", naam:"Hoe lekker?"},
    {id:"speur",  naam:"Wat zit erin?"},
    {id:"speurvraag", naam:"Speurvraag"},
    {id:"koppel", naam:"Onder de grond"},
    {id:"quiz",   naam:"Wist je dat…"},
    {id:"lichaam", naam:"Je lichaam"},
    {id:"kunst",  naam:"Kijk-kunst"},
    {id:"maak",   naam:"Aan de slag"}
  ],
  onderbouw:{   // onderbouw: korte les op het digibord, terwijl de soep nog op tafel staat
    kleur:"oranje",
    // kijkruik: eerste dia, vóór het proeven. Eerst kijken, dan ruiken. Ruiken heeft geen fout antwoord.
    kijkruik:{
      kijk:{ v:"Kijk naar je soep. Welke kleur heeft hij?", opties:[["oranje","#E8862A"],["groen","#5C9A3A"],["paars","#7A4E9C"]], goed:"oranje",
             goedZo:"Oranje! Net als een zoete aardappel vanbinnen.", mis:"Kijk nog eens goed in je kom." },
      ruik:{ v:"Ruik eens aan je soep. Waar ruikt het naar?", opties:[
             {ico:"speculaas", naam:"speculaas", zeg:"Bijna! Er zit kaneel in. Kaneel zit ook in speculaas."},
             {ico:"paprikapoeder", naam:"paprika", zeg:"Goed geroken! Er zit een beetje paprikapoeder in."},
             {ico:"bloem", naam:"bloemen", zeg:"Bloemen zitten er niet in. Maar wat ruik je nog meer?"},
             {ico:"neus", naam:"ik ruik niks", zeg:"Dat kan! Ruik nog eens, heel dichtbij. Ruik je iets zoets?"} ] },
      start:"Nog niet proeven! Eerst goed kijken. Daarna ruiken we.",
      slot:"Kijken, ruiken... en nu mag je proeven!"
    },
    smaak:{ goed:["zoet"], uitleg:"Deze soep smaakt een beetje zoet. Er is geen suiker bij gedaan: de zoete aardappel is van zichzelf zoet." },
    kennis:{ echt:"een echte zoete aardappel", kleur:{ kleuren:["#B5485A","#F08A2C"], tekst:"Vanbuiten roodbruin, vanbinnen oranje!" }, grond:{ plek:"onder", tekst:"Eronder! Hij groeit onder de grond, net als een gewone aardappel." }, weetje:{ v:"Kun je de schil eten?", a:"Ja! Was hem eerst goed. In de schil zitten vezels: goed voor je buik." } },
    // spellen: elk spel is een eigen dia, in deze volgorde.
    spellen:[
      { type:"pluk", naam:"Wat kun je ervan maken?", titel:"Wat kun je maken van een zoete aardappel?",
        items:[ {img:"ob-maak-soep", goed:true}, {img:"ob-maak-patat", goed:true}, {img:"ob-maak-ijs", goed:false},
                {img:"ob-maak-puree", goed:true}, {img:"ob-maak-cornflakes", goed:false}, {img:"ob-maak-partjes", goed:true} ],
        start:"Wat kun je allemaal maken van een zoete aardappel? Tik op wat kan. Pas op: twee dingen kunnen niet!",
        slot:"Soep, patat, puree en ovenpartjes. Lust je hem niet als soep? Probeer hem dan eens als patat!" },
      { type:"tel", knal:true, naam:"Opgraven!", titel:"Hoeveel zoete aardappels zitten eronder?", dicht:"ob-grond-dicht", achter:"ob-grond-open", roosje:"ob-zoeteaardappel", wat:"zoete aardappels", tik:"Tik op de aarde!", knalBreed:"min(200px,26%)", nogeen:"Nog een keer graven!",
        rondes:[3,5,4],
        start:"De zoete aardappels zitten onder de grond. Tik op de aarde om ze op te graven. Hoeveel zijn het? Tel samen hardop.",
        slot:"Goed geteld! Onder één plant zitten vaak een paar zoete aardappels tegelijk." },
      { type:"volgorde", naam:"Hoe groeit hij?", titel:"Hoe groeit een zoete aardappel?",
        stappen:[ {img:"ob-stap-1", naam:"de oude knol"}, {img:"ob-stap-2", naam:"het stekje"},
                  {img:"ob-stap-3", naam:"de plant"}, {img:"ob-stap-4", naam:"nieuwe knollen"} ],
        klaar:"Goed zo. Uit één oude zoete aardappel groeien stekjes, en daar komen nieuwe zoete aardappels van.",
        start:"Wat komt er eerst? Kom maar tikken.",
        verder:"En wat komt daarna?",
        slot:"Een zoete aardappel plant je niet als zaadje, maar als stekje. Zo'n stekje groeit uit een oude zoete aardappel." }
    ]
  },
  proef:{
    titel:"Neem een hapje… wat proef jij?",
    vraag:{ g56:"Tik op de woorden die bij de soep passen.", g78:"Kies drie woorden en maak er samen één zin van." },
    woorden:{
      g56:[["oranje","#E06A12","-5deg"],["zoet","#B5485A","5deg"],["warm","#7650A6","-4deg"],["glad","#3B2B22","4deg"],["romig","#E06A12","-3deg"],["mild","#B5485A","5deg"],["zacht","#7650A6","-5deg"],["kruidig","#3B2B22","4deg"]],
      g78:[["oranje","#E06A12","-5deg"],["zoet","#B5485A","5deg"],["warm","#7650A6","-4deg"],["glad","#3B2B22","4deg"],["romig","#E06A12","-3deg"],["mild","#B5485A","5deg"],["zacht","#7650A6","-5deg"],["kruidig","#3B2B22","4deg"],["vol","#B9520F","-4deg"],["hartig","#B5485A","3deg"],["fluweelzacht","#E06A12","-3deg"],["licht pittig","#7650A6","4deg"]]
    }
  },
  lekker:{
    titel:"Hoe lekker vind jij de soep?",
    gezichten:[["bah","smiley-bah"],["niet lekker","smiley-nietlekker"],["gaat wel","smiley-gaatwel"],["lekker","smiley-lekker"],["heerlijk","smiley-heerlijk"]],
    vertel:{ g56:"Vertel het de klas: “Ik vind hem lekker, want…” of “Ik vind hem niet lekker, want…”", g78:"Vertel het de klas: wat maakt dat jij hem wel of niet lekker vindt? Proef je de kaneel? Is hij te zoet of juist lekker zoet?" }
  },
  speur:{ titel:"Speur mee: wat zit er in de soep?",
    hint:{ g56:"Wat proef je? Sleep een ingrediënt naar de pan, of tik erop. Er zitten ook twee poedertjes in.", g78:"Zes zitten erin, zes niet. Let op: er zit een kruid in dat je vooral uit koekjes kent. Sleep of tik." },
    opgelost:"Opgelost: in de soep zitten zoete aardappel, ui, kaneel, paprikapoeder, water en een snufje zout.",
    goed:["zoeteaardappel","ui","kaneel","paprikapoeder","water","zout"],
    fout:["aardappel","wortel","banaan","tomaat","broccoli","aardbei"] },
  kennis:{   // "Maak kennis": komt vanzelf na "Wat zit erin?". Echte foto (img/foto.webp) + 4 kaartjes: voorkant vraag, achterkant antwoord.
    titel:"Maak kennis met de zoete aardappel", fotoAlt:"Zoete aardappels: heel en doorgesneden, oranje vanbinnen",
    kaarten:[
      {v:"Waar komt de zoete aardappel vandaan?", a:"Uit Midden- en Zuid-Amerika. Daar eten mensen hem al duizenden jaren."},
      {v:"Is hij familie van de gewone aardappel?", a:"Nee! Ze lijken op elkaar, maar ze zijn geen familie. Hij is familie van de winde, een klimplant."},
      {v:"Welke kleur heeft hij vanbinnen?", a:"Meestal oranje. Maar er zijn ook witte, gele en zelfs paarse."},
      {v:"Kun je de blaadjes eten?", a:"Ja. In Afrika en Azië kookt men de blaadjes, net als spinazie."}
    ]
  },
  kern:{
    titel:"Waarom is het goed om de schil mee te eten?",
    beeldAlt:"De detective-zoete-aardappel bekijkt met een vergrootglas de schil van een zoete aardappel",
    opties:["In de schil zitten extra vezels","Van de schil krijg je krullen","Van de schil ren je harder"],
    wat:"Wat denk jij? Kies samen A, B of C. Tik daarna op het antwoord van de klas.",
    antwoord:["In en vlak onder de schil zitten extra vezels. Vezels zijn de stevige stukjes van een plant: draadjes en velletjes.",
              "Je lijf kan vezels niet helemaal fijnmaken. Ze gaan door je hele buik heen en nemen water mee. Zo blijft je poep zacht en kun je makkelijk naar de wc.",
              "In je darmen wonen piepkleine beestjes: goede bacteriën. Die eten van vezels en houden je buik gezond. En van vezels zit je lang vol. Was de schil wel eerst goed!"]
  },
  lichaam:{
    plaatje:"feitfabel",
    titel:{ g56:"Zoete aardappel helpt je lichaam", g78:"Zoete aardappel en je lichaam: feit of fabel?" },
    onthoud:"In de oranje kleurstof van de zoete aardappel zit bètacaroteen. Daar maakt je lichaam vitamine A van. En de schil zit vol vezels.",
    act:{
      g56:{ type:"kaarten", v:"Bij welke twee dingen helpt zoete aardappel? Tik een plaatje aan.", opties:[
        {key:"afweer", naam:"Niet ziek worden", goed:true,  uitleg:"Ja, je lichaam maakt er vitamine A van. Die helpt je om ziektes tegen te houden."},
        {key:"huid",   naam:"Een gezonde huid", goed:true,  uitleg:"Ja, vitamine A heb je ook nodig voor een gezonde huid."},
        {key:"haar",   naam:"Lang haar",        goed:false, uitleg:"Nee, van zoete aardappel krijg je geen langer haar."},
        {key:"oren",   naam:"Beter horen",      goed:false, uitleg:"Nee, je oren hebben niks aan zoete aardappel."},
        {key:"spieren",naam:"Sterke spieren",   goed:false, uitleg:"Niet echt. Voor spieren heb je vooral eiwit nodig, uit bonen, ei, vis of vlees."},
        {key:"rennen", naam:"Harder rennen",    goed:false, uitleg:"Nee, je wordt er niet sneller van. Wel gezonder."}
      ]},
      g78:{ type:"sorteer", v:"Feit of fabel? Sleep elk kaartje naar het goede vak (of tik het kaartje en dan het vak).", bakken:[
        {id:"feit", naam:"Feit", kleur:"#4F8F3A"}, {id:"fabel", naam:"Fabel", kleur:"#7650A6"}],
        items:[
          {naam:"Een zoete aardappel groeit onder de grond.", bak:"feit"},
          {naam:"In de schil zitten veel vezels.", bak:"feit"},
          {naam:"Van de oranje kleurstof maakt je lijf vitamine A.", bak:"feit"},
          {naam:"Een zoete aardappel is familie van de gewone aardappel.", bak:"fabel", uitleg:"Nee, hij is familie van de winde."},
          {naam:"Een zoete aardappel is vanbinnen altijd oranje.", bak:"fabel", uitleg:"Er zijn ook witte, gele en paarse."},
          {naam:"Boeren zaaien zoete aardappels met zaadjes.", bak:"fabel", uitleg:"Ze planten stekjes die uit een oude knol groeien."}
        ]}
    }
  },
  koppel:{
    titel:"Ken jij deze groenten van onder de grond?",
    v:{ g56:"Al deze groenten groeien onder de grond. Lees de hint, tik op het plaatje en daarna op de naam. Of sleep het plaatje naar de naam.",
        g78:"Zes groenten die onder de grond groeien. Lees de hints goed: vorm en kleur verraden welke het is." },
    lijst:[
      {key:"zoeteaardappel", naam:"Zoete aardappel", hint:"Langwerpig en roodbruin. Vanbinnen meestal oranje."},
      {key:"aardappel", naam:"Aardappel", hint:"Rond en lichtbruin. Vanbinnen lichtgeel."},
      {key:"rodebiet", naam:"Rode biet", hint:"Rond en donkerrood. Je handen worden er rood van!"},
      {key:"knolselderij", naam:"Knolselderij", hint:"Een grote bobbelige bol met worteltjes eraan."},
      {key:"pastinaak", naam:"Pastinaak", hint:"Lijkt op een witte wortel. Smaakt een beetje zoet."},
      {key:"cassave", naam:"Cassave", hint:"Lang met een bruine, ruwe schil. Vanbinnen wit."}
    ],
    g56:["zoeteaardappel","aardappel","rodebiet","knolselderij"],   // alleen deze bij de middenbouw
    goedZo:"Ja, dat is de {naam}.",
    mis:"Nee, die past niet. Kijk nog eens naar de vorm en de kleur.",
    slot:"Super. Allemaal groenten die onder de grond groeien."
  },
  quiz:{
    g56:[
      { v:"De zoete aardappel groeit onder de grond. Welke groente groeit ook onder de grond?", a:["Wortel","Tomaat","Komkommer"], goed:0, img:"plant",
        weetje:"Boven de grond zie je alleen blaadjes. De zoete aardappels groeien eronder, aan de wortels van de plant. De boer graaft ze op." },
      { v:"Welke kleur kan een zoete aardappel vanbinnen hebben?", a:["Alleen oranje","Oranje, wit, geel of paars","Alleen wit"], goed:1, img:"markt",
        weetje:"De meeste zijn oranje vanbinnen. Maar er zijn ook witte, gele en paarse zoete aardappels. (Foto: Director ctcri, Wikimedia Commons, CC BY-SA 4.0)" },
      { v:"In de soep zit geen suiker. Waarom smaakt hij toch zoet?", a:["De zoete aardappel is zelf zoet","Er zit snoep in","Door het water"], goed:0, img:"oven",
        weetje:"Een zoete aardappel heeft van zichzelf suiker in zich. Daarom heet hij ook zoete aardappel." }
    ],
    g78:[
      { v:"Een gebakken zoete aardappel smaakt zoeter dan een rauwe. Hoe komt dat?", a:["Zetmeel verandert in suiker","De oven doet er suiker bij","Hij wordt bruin"], goed:0, img:"oven",
        weetje:"In de knol zit zetmeel. Bij het koken en bakken verandert een deel daarvan in suiker. Daarom smaakt hij warm extra zoet." },
      { v:"Hoe plant een boer nieuwe zoete aardappels?", a:["Met stekjes van een oude knol","Met pitjes uit de knol","Met de bloemen"], goed:0, img:"stekjes",
        weetje:"Zet je een zoete aardappel in water, dan groeien er scheutjes uit. Die stekjes plant de boer in de grond." },
      { v:"In Japan eten mensen in de winter zoete aardappel op straat. Hoe?", a:["Warm geroosterd","Bevroren als ijsje","Rauw met suiker"], goed:0, img:"japan",
        weetje:"Straatverkopers roosteren ze op hete stenen. Dat doen ze al honderden jaren, en nog steeds. Je ziet het ook op de prent bij Kijk-kunst." }
    ]
  },
  galgje:{   // midden- en bovenbouw: komt vanzelf vóór Kijk-kunst. Lang woord uit de les, met tip en uitleg.
    g56:{ woord:"ONDERGRONDS", tip:"Zo noem je iets dat onder de grond zit, zoals deze knol.", uitleg:"De zoete aardappel groeit onder de grond, aan de wortels van de plant." },
    g78:{ woord:"BETACAROTEEN", tip:"De oranje kleurstof waar je lichaam vitamine A van maakt.", uitleg:"Bètacaroteen zit in zoete aardappel, wortel en pompoen. Daarom zijn ze oranje." }
  },
  kunst:{
    // Publiek domein (1858). Afbeelding: Library of Congress (via Wikimedia Commons). Ook in het Brooklyn Museum en het Van Gogh Museum. Sommige kenners schrijven de prent toe aan Hiroshige II.
    titel:"Kijk-kunst: zoete aardappels in de sneeuw", werk:"Bikunibrug in de sneeuw", maker:"Utagawa Hiroshige", jaar:"1858", plek:"Library of Congress, Washington",
    intro:"Hiroshige was een Japanse kunstenaar. Hij maakte prenten: hij sneed een tekening uit in hout en drukte die af op papier. Deze prent laat een straat in de stad Edo zien, het huidige Tokio, op een winterdag.",
    vragen:(()=>{ const v=[
        {v:"Wat zie je allemaal op de prent?", uitleg:"Een brug, een man met een gele hoed die dozen draagt, twee honden, twee grote borden en sneeuw die uit een donkere lucht valt. Op het bord links staat dat je daar wildzwijnvlees kon kopen."},
        {v:"Op het bord rechts staat: geroosterde zoete aardappels. Waarom juist in de winter?", uitleg:"Een warme, zoete aardappel uit het vuur verwarmt je handen en je buik. Op een koude dag kocht je er een op straat."},
        {v:"Hoe laat de kunstenaar zien dat het koud is?", uitleg:"Witte sneeuw op de daken, de bomen en de grond, en vlokken in de donkerblauwe lucht. Het is avond en het sneeuwt."},
        {v:"Dit is een prent, geen schilderij. Wat valt je op aan de lijnen en kleuren?", uitleg:"Duidelijke lijnen en grote vlakken met dezelfde kleur. Dat komt door het drukken met houten blokken. Van Gogh vond zulke prenten zo mooi dat hij ze verzamelde."}
      ]; return { g56:v.slice(0,3), g78:v }; })()
  },
  maak:{
    titel:"Aan de slag: jouw kraampje als prent!",
    stappen:{
      g56:["Teken een kraampje op straat, waar je iets gezonds en warms verkoopt.","Teken boven het kraampje een groot uithangbord met een plaatje van wat je verkoopt. Geen letters!","Maak het winter: teken sneeuw op het dak en witte vlokken in de lucht."],
      g78:["Teken een kraampje op straat, waar je iets gezonds en warms verkoopt.","Teken boven het kraampje een groot uithangbord met een plaatje van wat je verkoopt. Geen letters!","Werk zoals Hiroshige: trek eerst alle lijnen dik over met zwarte fineliner.","Kleur grote vlakken in één kleur, zonder schaduw. Laat wit papier over voor de sneeuw."]
    },
    nodig:["Wit tekenpapier","Potlood","Zwarte fineliner","Kleurpotlood of stiften"],
    zeg:"Ik ben benieuwd wat jij in jouw kraampje verkoopt.",
    voorbeeldAlt:"Voorbeeld: een kindertekening van een kraampje in de sneeuw met een groot uithangbord, dikke zwarte lijnen en vlakke kleuren"
  }
};
