const gameDescriptions = {
  Wiedźmin: {
    world: "Avalon",
    why: "Nawiązuje do Avalonu, ponieważ oba światy opierają się na mrocznym, celtycko-arturiańskim klimacie, motywach rycerstwa, przepowiedni i magii przenikającej codzienność. Avalon w Wizard101 ma melancholijną, legendarną aurę – podobnie jak świat Geralta, gdzie mit miesza się z brutalną rzeczywistością, a dawne legendy wciąż wpływają na teraźniejszość.",
    protagonist: "Geralt z Rivii",
    antagonist: "Jacques de Aldersberg",
    location: "Kontynent (Kaer Morhen, Wyzima) 1270 rok",
    description:
      "Pierwsza odsłona serii inspirowanej twórczością Andrzeja Sapkowskiego wprowadza gracza w brutalny, moralnie niejednoznaczny świat wiedźminów. Geralt z Rivii próbuje odnaleźć się po utracie pamięci, wplątany w konflikt między Zakonem Płonącej Róży, Scoia'tael i siłami politycznymi Temerii. Historia skupia się na wyborach bez jednoznacznie dobrych rozwiązań, intrygach, alchemii i walce z potworami, które często okazują się mniej przerażające niż ludzie.",
  },

  "Wiedźmin 2": {
    world: "Avalon",
    why: "Avalon pasuje tu jeszcze mocniej ze względu na polityczne intrygi, walkę frakcji i konflikt o władzę. W obu światach mamy rozbite struktury władzy, zakon rycerski, napięcia między rasami oraz motyw upadających ideałów. To bardziej „rycerska tragedia” niż klasyczne high fantasy.",
    protagonist: "Geralt z Rivii",
    antagonist: "Letho z Gulety",
    location:
      "Kontynent (Zamek La Valette, Flotsam, Dolina Pontaru, Loc Muinne) 1270 rok",
    description:
      "Druga część przenosi Geralta w sam środek politycznego chaosu Północy. Oskarżony o królobójstwo, wiedźmin próbuje oczyścić swoje imię i odkryć prawdę stojącą za spiskiem wymierzonym w monarchów. Historia jest bardziej mroczna i skoncentrowana na konfliktach między królestwami, a wybory gracza realnie zmieniają przebieg wydarzeń. To opowieść o lojalności, manipulacji i cienkiej granicy między bohaterem a narzędziem w cudzych rękach.",
  },

  "Wiedźmin 3": {
    world: "Avalon, Grizzleheim, Darkmoor",
    why: "Avalon – przez arturiańskie motywy, Dzikiego Gonu i aurę pradawnej legendy. Grizzleheim – surowość natury, północny klimat, dzikość i pierwotne siły podobne do Skellige. Darkmoor – mroczna, gotycka atmosfera, upadłe zamki i poczucie nadciągającej katastrofy, które świetnie oddaje klimat dodatek Krew i Wino",
    protagonist: "Geralt z Rivii",
    antagonist: "Eredin, Dziki Gon, Pan Lusterko, Detlaff",
    location:
      "Kontynent (Biały Sad, Velen, Novigrad, Oxenfurt, Skellige, Kaer Morhen, Toussaint) 1272 rok",
    description:
      "Epicka, otwarta opowieść o poszukiwaniu Ciri w świecie wyniszczonym wojną i nadciągającą katastrofą. Geralt przemierza ogromne krainy, mierząc się z Dzikim Gonem, potworami, polityką i własną przeszłością. Każde zadanie – nawet pozornie błahe – ma swój ciężar moralny i konsekwencje. To historia o ojcostwie, przeznaczeniu i próbie zatrzymania nieuniknionego końca świata.",
    dlc: [
      {
        title: "Hearts of Stone",
        description:
          "Dodatkowa historia o czułym i niebezpiecznym paktach z tajemniczym, niepokojącym bohaterem — mocno skupiona na moralnych dylematach i jednej z najważniejszych fabuł gry.",
      },
      {
        title: "Blood and Wine",
        description:
          "Najbardziej rozbudowany dodatek, który zamienia Toussaint w przepiękną, bajkową krainę i wnosi epicką, emocjonalną sagę o przeznaczeniu i rodzinnych tajemnicach.",
      },
    ],
  },

  "Wiedźmin: Pożegnanie Białego Wilka": {
    world: "Avalon",
    why: "Avalon symbolizuje koniec legendy. To świat opowieści o bohaterach, którzy odchodzą, pozostawiając po sobie mit. Emocjonalny, niemal balladowy ton tego fanowskiego rozszerzenia idealnie wpisuje się w nostalgiczny charakter Avalonu.",
    protagonist: "Geralt z Rivii",
    antagonist: "Eredin, Dziki Gon",
    location: "Kontynent (Kaer Morhen) po 1272 roku",
    description:
      "Fanowskie rozszerzenie stanowiące alternatywne zakończenie historii Geralta. Akcja skupia się na ostatnim konflikcie z Dzikim Gonem oraz domknięciu relacji z najważniejszymi postaciami sagi. To bardziej kameralna, emocjonalna opowieść, która stawia nacisk na symboliczne pożegnanie Białego Wilka i konsekwencje życia poświęconego walce.",
  },

  Gwint: {
    world: "Avalon",
    why: "Avalon, ponieważ świat ten w Wizard101 mocno opiera się na rycerskich frakcjach, herbach i idei honorowej rywalizacji. Gwint również bazuje na frakcjach, strategii i taktycznej „bitwie” symbolicznej, niemal turniejowej – jak pojedynek w sali zamkowej.",
    protagonist: "Gracz",
    antagonist: "Przeciwnik",
    location: "Kontynent",
    description:
      "Samodzielna gra karciana osadzona w uniwersum Wiedźmina, łącząca taktykę, blef i zarządzanie zasobami. Każda frakcja posiada unikalne zdolności i styl gry, a pojedynki opierają się na planowaniu kilku tur naprzód. Gwint rozwija znaną z trzeciej części mini-grę w pełnoprawny system rywalizacji, w którym kluczowe są spryt, przewidywanie ruchów przeciwnika i odpowiednie budowanie talii.",
  },

  "TES IV Oblivion": {
    world: "Avalon, Dragonspyre, Khrysalis",
    why: "Avalon – klasyczne, rycerskie high fantasy, cesarstwo i struktura władzy przypominają arturiańskie fundamenty. Dragonspyre – motyw Otchłani i demonicznych inwazji silnie koresponduje z apokaliptycznym charakterem tego świata. Khrysalis – Świat Sheogoratha z dodatku Shivering Isles ze swoim dziwnym krajobrazem i wielkimi robakami, bardzo przypomina Khrysalis",
    protagonist: "Bohater Kvatchu",
    antagonist: "Mehrunes Dagon",
    location: "Tamriel (Cyrodill), Otchłań, 433 rok Trzeciej Ery",
    description:
      "Rozległe RPG osadzone w prowincji Cyrodiil, gdzie bramy Otchłani otwierają się, wpuszczając na świat demony Mehrunesa Dagona. Gracz wciela się w anonimowego bohatera, który z czasem staje się kluczową postacią w walce o przetrwanie cesarstwa. Otwarty świat, gildie, zadania poboczne i swoboda rozwoju postaci tworzą klasyczne doświadczenie fantasy pełne magii, polityki i starożytnych proroctw.",
    dlc: [
      {
        title: "Knights of the Nine",
        description:
          "Dodatek dodający nową, ciężką ścieżkę rycerskiego mistycyzmu, świątynne zmagania i epicką kampanię związana z zasadą sprawiedliwości i świętego dziedzictwa.",
      },
      {
        title: "Shivering Isles",
        description:
          "Najważniejsze rozszerzenie, które przekształca świat w surrealistyczne królestwo podzielone między chaos i obłęd, oferując zupełnie nowy klimat i wyjątkową fabułę.",
      },
    ],
  },

  "TES V Skyrim": {
    world: "Grizzleheim, Darkmoor",
    why: "Grizzleheim to oczywiste skojarzenie: nordycki klimat, mroźna kraina, motywy mitologiczne i pierwotne siły natury. Zarówno Skyrim, jak i Grizzleheim opierają się na surowej północy, legendach o pradawnych istotach i bohaterze wybranym przez przeznaczenie. Darkmoor zaś to pełen wampirów dodatek Dawnguard oraz mroczny wymiar Hermaeus Mora z dodatku Dragonborn",
    protagonist: "Smocze Dziecię",
    antagonist: "Alduin",
    location: "Tamriel (Skyrim), 201 rok Czwartej Ery",
    description:
      "W mroźnej prowincji Skyrim powraca pradawne zagrożenie – Alduin, Pożeracz Światów. Gracz jako Smocze Dziecię odkrywa swoje dziedzictwo i zdolność posługiwania się smoczymi krzykami. To opowieść o przeznaczeniu, wojnie domowej i starciu z mitologicznym końcem świata. Swoboda eksploracji i ogrom zawartości sprawiają, że każdy może stworzyć własną legendę.",
    dlc: [
      {
        title: "Dawnguard",
        description:
          "Dodatek wprowadzający wampiry, łowców wampirów i głębszy konflikt między ludźmi a zjawiskami nadprzyrodzonymi, z mocnym gotyckim klimatem i nowym budownictwem questowym.",
      },
      {
        title: "Hearthfire",
        description:
          "Dodatkowy rozwój osadnictwa i domu, który pozwala graczowi zbudować własne miejsce na północy i stworzyć bardziej osobistą, spokojniejszą sferę gry.",
      },
      {
        title: "Dragonborn",
        description:
          "Najważniejszy dodatek, który wywozi bohatera do Solstheim i odsłania mroczną tajemnicę przodków oraz wielką walkę z władzą znad mgławic.",
      },
    ],
  },

  "Dark Souls 3": {
    world: "Dragonspyre",
    why: "Dragonspyre pasuje idealnie, bo to świat ruin, upadłej cywilizacji i dawnej potęgi, która spłonęła przez własną pychę. W obu przypadkach mamy motyw dogasającej ery – w Dark Souls 3 jest to Pierwszy Płomień, w Dragonspyre konsekwencja katastrofy wywołanej przez ambicję smoków. Architektura, lawowe krajobrazy i atmosfera końca świata tworzą niemal to samo poczucie: jesteś w miejscu, które już przegrało, a ty tylko decydujesz, jak zakończy się agonia.",
    protagonist: "Nierozpalony",
    antagonist: "Pontyfik Sulvyahn, Dusza Pogorzelisk",
    location: "Kraina Lothric",
    description:
      "Mroczna podróż przez umierający świat, w którym Pierwszy Płomień dogasa, a dawni bohaterowie odmawiają podtrzymania cyklu. Nierozpalony wyrusza, by sprowadzić Władców Popiołów i zdecydować o losie rzeczywistości. Gra łączy wymagającą walkę, oszczędną narrację i symbolikę przemijania, tworząc ponurą medytację nad końcem ery bogów i nieuchronnością rozkładu.",
    dlc: [
      {
        title: "Ashes of the Ariandel",
        description:
          "Dodatkowa historia, która wywozi bohatera do śnieżnego, niezwykle klimatycznego regionu, oferując nowe bossy, niebezpieczne lochy i jeszcze bardziej melancholijny ton górujący nad światem ognia i rozkładu.",
      },
      {
        title: "The Ringed City",
        description:
          "Końcowe, epickie rozszerzenie rozbudowujące ostatnie chwile świata Lothric, z dużo mocniejszą, mistyczną i apokaliptyczną atmosferą finału.",
      },
    ],
  },

  Bloodborne: {
    world: "Marleybone, Darkmoor",
    why: "Marleybone – gotycka, wiktoriańska estetyka, brukowane ulice, industrialny klimat i atmosfera kontrolowanej paranoi. Yharnam mógłby spokojnie istnieć jako mroczna dzielnica Marleybone. Darkmoor – kosmiczny horror i motyw przekraczania zakazanej wiedzy. Darkmoor ma aurę zepsutej magii i starożytnych tajemnic, co świetnie oddaje przejście Bloodborne od gotyckiego horroru do lovecraftowskiej grozy.",
    protagonist: "Łowca",
    antagonist: "Obecność Księżyca",
    location: "Yharnam",
    description:
      "Gotycki koszmar w mieście Yharnam, gdzie tajemnicza plaga przemienia mieszkańców w bestie. Łowca wyrusza na krwawą noc, odkrywając, że źródło horroru sięga znacznie głębiej – ku kosmicznym istotom i zakazanej wiedzy. Dynamiczna, agresywna walka i atmosfera inspirowana twórczością Lovecrafta tworzą opowieść o szaleństwie, transcendencji i cienkiej granicy między człowiekiem a potworem.",
    dlc: [
      {
        title: "The Old Hunters",
        description:
          "Najważniejsze dodatku do Bloodborne, które wprowadza nowe, jeszcze bardziej złożone lokacje, potężnych bossów i gęściejszą, bardziej kosmiczną historię o przygodzie w samym sercu mroku.",
      },
    ],
  },

  "Elden Ring": {
    world: "Wizard City, Dragonspyre",
    why: "Wizard City – bo to świat fundamentów magii, szkół czarów i struktury porządku, który kiedyś był spójny, a potem został zachwiany. Elden Ring też zaczyna się od pęknięcia boskiego ładu. Dragonspyre – monumentalne ruiny, spalone krajobrazy, smoki i echo dawnej chwały. Ziemie Pomiędzy mają dokładnie tę samą skalę tragedii: coś wielkiego upadło, a ty poruszasz się po szczątkach boskiej architektury.",
    protagonist: "Zmatowiony",
    antagonist: "Radagon / Bestia Eldenu",
    location: "Ziemie Pomiędzy",
    description:
      "Rozległa podróż przez Ziemie Pomiędzy po rozpadzie Elden Ring. Tarnished powraca z wygnania, by zebrać Wielkie Runy, pokonać półbogów i zdecydować o nowym porządku świata. Monumentalne krajobrazy, ukryte lochy i fragmentaryczna narracja budują epicką sagę o ambicji, boskości i władzy, w której każdy wybór prowadzi do innego oblicza przyszłości.",
    dlc: [
      {
        title: "Shadow of the Erdtree",
        description:
          "Największy dodatek do Elden Ring, który rozciąga świat w nowe, mroczniejsze i bardziej tajemnicze rejony, z nowymi bossami, nowymi lokacjami i bardzo mocnym motywem mistycznego rozkładu i przeznaczenia.",
      },
    ],
  },
  "Sekiro: Shadows Die Twice": {
    world: "Mooshu",
    why: "Mooshu to najbardziej bezpośrednie skojarzenie – świat inspirowany kulturą Azji Wschodniej, duchowością, smokami i honorowym kodeksem. Zarówno Sekiro, jak i Mooshu opierają się na konflikcie między tradycją a zepsuciem władzy. Do tego motyw nieśmiertelności jako przekleństwa i duchowe konsekwencje ingerencji w naturalny porządek bardzo pasują do mistycznej warstwy Mooshu.",
    protagonist: "Sekiro",
    antagonist: "Genichiro Ashina",
    location: "Japonia (Ashina) w okresie Sengoku",
    description:
      "Brutalna, precyzyjna opowieść o honorze i obsesji w realiach fantastycznej, feudalnej Japonii. Sekiro, jednooki shinobi zwany Wilkiem, przysięga chronić swojego młodego pana obdarzonego tajemniczą mocą nieśmiertelności. Po klęsce i utracie ręki powraca silniejszy, wyposażony w mechaniczną protezę pełną narzędzi śmierci. Walka opiera się na rytmie, kontrach i łamaniu postawy przeciwnika, a każdy pojedynek jest starciem woli. To historia o lojalności, przekraczaniu granic człowieczeństwa i cenie, jaką płaci się za życie wieczne.",
  },

  "Sinner: Sacrifice for Redemption": {
    world: "Dragonspyre",
    why: "Dragonspyre to świat ruin, cierpienia i pokutnych, długich ścieżek ku odkupieniu. Gra łączy w sobie mroczny klimat, silne emocje i motyw pokuty, a to wszystko ma sens w świecie, w którym każda decyzja zostawia trwałe ślady. To przygoda o własnym cierpieniu i woli, by poradzić sobie z własnym losem.",
    protagonist: "Sinner",
    antagonist: "Sinner / własne demony",
    location: "Ruiny i zapomniane krainy",
    description:
      "Sinner: Sacrifice for Redemption to mroczna, emocjonalna opowieść o żalu, winie i odkupieniu. Bohater wyrusza przez rozpadłe krainy, walcząc z duchami przeszłości i własnym cierpieniem. Gra łączy wytrzymałą, agresywną walkę z melancholijną narracją, która podkreśla, że najcięższy wróg nie zawsze jest zewnętrzny. To historia o dawaniu siebie, by uratować to, co zostało po stracie.",
  },

  "Ghost of a Tale": {
    world: "Khrysalis, Avalon",
    why: "Khrysalis daje klimat tajemnicy, melancholii i duchowego niepokoju, a Avalon dodaje warstwę legendy i mistycznego, emocjonalnego przekazania. Ghost of a Tale opowiada historię o samotności i przygodzie w świecie, który nie jest czysty ani bezpieczny, ale pełen historii, których nie da się łatwo zapomnieć.",
    protagonist: "Wędrowiec",
    antagonist: "Ostrze nieznanego i morski los",
    location: "Morska kraina i ukryte wybrzeża",
    description:
      "Ghost of a Tale to spokojna, a zarazem emocjonalna przygoda w świecie pełnym tajemnic, legend i niebezpiecznych stworzeń. Gracz przemierza morskie wybrzeża, poznaje mieszkańców i odkrywa historię, w której samotność, odwaga i ciekawość są równie ważne co walka. Gra stawia na atmosferę, eksplorację i subtelność emocji, budując opowieść o tęsknocie za domem i odwadze wobec nieznanego.",
  },

  "Dragon's Dogma: Dark Arisen": {
    world: "Avalon",
    why: "Avalon, bo to świat legend i bohaterów wpisanych w większy mit. Smok jako figura przeznaczenia, rycerskie wyprawy, klasyczne fantasy z nutą tragizmu – to wszystko brzmi jak ballada opowiadana przy ognisku w Avalonie. Do tego motyw cykliczności losu i iluzji bohaterstwa pasuje do arturiańskiej symboliki upadających królestw.",
    protagonist: "Powstały",
    antagonist: "Smok (Grigori)",
    location: "Gransys",
    description:
      "Po tym, jak smok wyrywa bohaterowi serce, Powstały wyrusza w podróż, by odzyskać swoje przeznaczenie i zmierzyć się z bestią. Świat Gransys jest surowy, niebezpieczny i pełen potworów, które wymagają taktyki – można wspinać się po ciałach cyklopów czy gryfów, walczyć z żywiołami i eksperymentować z klasami postaci. System Pionków, towarzyszy sterowanych przez SI, tworzy unikalne poczucie wspólnej wyprawy. To opowieść o cykliczności losu, wolnej woli i iluzji bohaterstwa.",
  },

  "Dragon's Dogma 2": {
    world: "Avalon, Krokotopia",
    why: "Avalon – przez legendę o wybrańcu i rycersko-polityczny klimat konfliktów między królestwami. Krokotopia – bo pojawia się silniejszy motyw starożytnych pustynnych cywilizacji",
    protagonist: "Powstały",
    antagonist: "Smok",
    location: "Vermund, Battahl, Agamen",
    description:
      "Kontynuacja rozwija koncepcję pierwszej części, oferując jeszcze bardziej dynamiczny świat reagujący na działania gracza. Powstały ponownie staje w obliczu smoka i politycznych napięć między królestwami, odkrywając, że legenda o wybrańcu może być jedynie elementem większej manipulacji. Rozbudowany system walki, swoboda eksploracji i emergentne zdarzenia sprawiają, że każda podróż wygląda inaczej. To refleksja nad naturą władzy i powtarzalnością historii.",
    dlc: [
      {
        title: "Dark Arisen",
        description:
          "Rozszerzenie, które dodaje nowe wyzwania, większy nacisk na emocjonalną narrację i jeszcze bardziej wymagające starcia z potworami, wzmacniając klimat epickiej, wyczerpującej wyprawy.",
      },
    ],
  },

  "Assassin's Creed": {
    world: "Avalon, Zafaria, Celestia",
    why: "Avalon – przez rycerski klimat, krucjaty i konflikt ideologii osadzony w quasi-średniowiecznej strukturze władzy. Zafaria – bo to świat, który poza Afryką, inspiruje się również Bliskim Wschodem, na którym dzieje się akcja Assassin's Creed. Celestia – ze względu na warstwę Pierwszej Cywilizacji; starożytna, ukryta wiedza i artefakty pasują do motywu zatopionej, zapomnianej potęgi.",
    protagonist: "Altaïr Ibn-La'Ahad",
    antagonist: "Robert de Sablé",
    location: "Ziemia Święta końca XII wieku",
    description:
      "Pierwsza odsłona serii przenosi gracza do czasów III krucjaty, gdzie Altaïr – członek Bractwa Asasynów – musi odkupić swoje błędy poprzez serię precyzyjnych zabójstw. Miasta Jerozolima, Akka i Damaszek tętnią życiem, a parkour i skradanie się stanowią fundament rozgrywki. Historia powoli odsłania filozoficzny konflikt między wolnością a kontrolą, stając się początkiem wielowiekowej wojny Asasynów z Templariuszami.",
  },

  "Assassin's Creed 2": {
    world: "Wysteria, Celestia",
    why: "Wysteria – renesansowa estetyka, artyzm, architektura i intelektualne odrodzenie idealnie współgrają z Florencją i Wenecją. Celestia – bo wątek Isu i starożytnych technologii zaczyna odgrywać większą rolę, a Celestia symbolizuje utracony, wysoko rozwinięty świat.",
    protagonist: "Ezio Auditore",
    antagonist: "Rodrigo Borgia",
    location: "XV-wieczne Włochy",
    description:
      "Renesansowe Włochy stają się sceną osobistej historii zemsty młodego Ezio Auditore. Po zdradzie i egzekucji rodziny Ezio wstępuje na ścieżkę Asasyna, ucząc się sztuki walki, skradania i politycznej manipulacji. Florencja, Wenecja i Rzym tworzą barwne tło dla opowieści o dorastaniu, stracie i odkrywaniu prawdy o własnym dziedzictwie. To jedna z najbardziej emocjonalnych historii w serii.",
    dlc: [
      {
        title: "Bonfire of the Vanities",
        description:
          "Dodatkowa misja, która rozwija motyw przejścia Ezio przez włoską politykę, konflikt i personalną zemstę w stylu bardziej kameralnym i mniej wielkopłytowym.",
      },
      {
        title: "Battle of Forlì",
        description:
          "Dodatkowa kampania wojskowa prezentująca duże, strategiczne starcia przy okazji powrotu Ezio do centrum intryg i rozgrywek politycznych.",
      },
    ],
  },

  "Assassin's Creed Brotherhood": {
    world: "Wysteria, Dragonspyre, Celestia",
    why: "Wysteria – centrum kultury i politycznej intrygi, gdzie sztuka i władza się przenikają, jak w renesansowym Rzymie. Dragonspyre – Dragonspyre to nie tylko chaos i zniszczenie. To również Rzym. Rzym, który odwiedzamy w tej części Assassin's Creed, a także motyw tyranii i miasta pod kontrolą despoty; upadek moralny władzy i brutalność Borgiów mają podobną energię co tyrania Malistaire'a. Celestia – dalsze odkrywanie sekretów starożytnej cywilizacji i technologii wykraczającej poza epokę.",
    protagonist: "Ezio Auditore",
    antagonist: "Cesare Borgia",
    location: "XVI-wieczny Rzym",
    description:
      "Ezio kontynuuje swoją misję w Rzymie, budując Bractwo Asasynów i rekrutując nowych członków do walki z tyranią Borgiów. Gra rozwija system zarządzania bractwem i pozwala wzywać sojuszników w trakcie misji. To opowieść o przywództwie, odpowiedzialności i próbie odbudowy wolności w mieście pogrążonym w korupcji.",
    dlc: [
      {
        title: "The Da Vinci Disappearance",
        description:
          "Rozszerzenie wprowadza bardziej tajemniczą, artystyczną i intrygującą misję wokół dziedzictwa Leonarda da Vinci oraz nowych wyzwań strategicznych dla Bractwa.",
      },
      {
        title: "The Last Descendants",
        description:
          "Dodatkowa historia wrzucająca Ezio w kolejny, mroczny etap konfliktu z rzymskim złem i wątkami infiltracji, cherubina i nowych sojuszników.",
      },
    ],
  },

  "Assassin's Creed Revelations": {
    world: "Zafaria, Celestia",
    why: "Zafaria – Konstantynopol jako tygiel kultur, napięć i wpływów, głównie bliskowschodnich, podobnie jak Zafaria łączy różne siły w jednym, niestabilnym regionie. Celestia – refleksyjny ton gry i odkrywanie dawnych sekretów Altaïra współgrają z ideą zatopionej przeszłości i wiedzy ukrytej pod warstwą czasu.",
    protagonist: "Ezio Auditore",
    antagonist: "Ahmet",
    location: "XVI-wieczny Konstantynopol",
    description:
      "Starszy, bardziej doświadczony Ezio wyrusza do Konstantynopola, by odkryć sekrety pozostawione przez Altaïra. Historia splata losy dwóch Asasynów z różnych epok, stając się refleksją nad przemijaniem i dziedzictwem. Egzotyczne miasto, nowe narzędzia i melancholijny ton tworzą symboliczne zamknięcie trylogii Ezia.",
    dlc: [
      {
        title: "The Lost Archive",
        description:
          "Dodatkowa przygoda, która odsłania tajemnice starożytnego archiwum i pogłębia wątki związane z podziemnymi secretum oraz dawną, nieodkrytą wiedzą Asasynów.",
      },
      {
        title: "The Ancestors Tale",
        description:
          "Mniej klasyczna, bardziej symboliczna warstwa dodatku, która skupia się na odtwarzaniu historii rodziny i dziedzictwa w odniesieniu do kolejnych pokoleń Asasynów.",
      },
    ],
  },

  "Assassin's Creed 4 Black Flag": {
    world: "Azteca, Celestia",
    why: "Azteca – dzika natura, egzotyczne ruiny i atmosfera utraconych cywilizacji obecnych w tle pirackiej swobody. Celestia – motyw Pierwszej Cywilizacji i Obserwatorium jako technologii wykraczającej poza ludzkie rozumienie.",
    protagonist: "Edward Kenway",
    antagonist: "Laureano Torres",
    location: "XVIII-wieczne Karaiby",
    description:
      "Piracka przygoda na Karaibach łączy otwarty świat z morskimi bitwami i swobodą eksploracji. Edward Kenway, początkowo kierowany chciwością, stopniowo wplątuje się w konflikt Asasynów i Templariuszy. Polowanie na statki, szukanie skarbów i budowanie załogi nadają grze unikalny charakter. To opowieść o wolności, ambicji i cenie życia poza prawem.",
    dlc: [
      {
        title: "Freedom Cry",
        description:
          "Samodzielna, mroczniejsza historia o Edwardzie Kenwayie i jego walce z niewolnictwem na Karaibach, z nowym fragmentem mapy i wyraźnie bardziej emocjonalnym przesłaniem.",
      },
    ],
  },

  "Assassin's Creed Syndicate": {
    world: "Marleybone, Celestia",
    why: "Marleybone – industrialna, wiktoriańska estetyka, fabryki, dym i struktury klasowe idealnie oddają klimat Londynu epoki rewolucji przemysłowej. Celestia – wątek artefaktów i technologii kontrolującej ludzkość rezonuje z ideą zaawansowanej, dawnej cywilizacji.",
    protagonist: "Jacob Frye, Evie Frye",
    antagonist: "Crawford Starrick",
    location: "XIX-wieczna Anglia (Londyn)",
    description:
      "Wiktoriański Londyn pod panowaniem templariuszy staje się polem działania rodzeństwa Frye. Jacob stawia na otwartą walkę i chaos, Evie – na precyzję i dyskrecję. Industrialna sceneria, gangi uliczne i dynamiczne pościgi nadają grze energii. To historia o rewolucji, postępie i walce o kontrolę nad rozwijającym się imperium.",
    dlc: [
      {
        title: "The Dreadful Circus",
        description:
          "Dodatkowa kampania, która rozsadza atmosferę Londynu w stronę bardziej groteskowego i psychologicznego klimatu, z własnym schematem tajemnic i walk z bossami.",
      },
      {
        title: "A Long Night",
        description:
          "Dodatkowa, bardziej agresywna i napięciowa misja rozwijająca motyw przemocy, wyczerpania i coraz większej nieuchronności upadku miejskiego porządku.",
      },
    ],
  },

  "Assassin's Creed Origins": {
    world: "Krokotopia, Celestia",
    why: "Krokotopia – oczywiste nawiązanie do starożytnego Egiptu, pustyń, piramid i konfliktu między tradycją a obcą dominacją. Celestia – narodziny Bractwa splatają się z ingerencją Pierwszej Cywilizacji; starożytna wiedza wpływa na przyszłość świata.",
    protagonist: "Bayek z Siwy",
    antagonist: "Flavius Metellus",
    location: "Starożytny Egipt i Zaświaty",
    description:
      "W starożytnym Egipcie Bayek, medżaj i obrońca ludu, wyrusza w osobistą podróż zemsty, która doprowadzi do narodzin Bractwa Asasynów. Monumentalne piramidy, pustynie i tętniąca życiem Aleksandria tworzą imponujące tło dla opowieści o stracie i sprawiedliwości. Gra wprowadza system RPG, rozwój poziomów i bardziej rozbudowaną walkę, nadając serii nowy kierunek.",
    dlc: [
      {
        title: "The Hidden Ones",
        description:
          "Dodatek rozszerzający historię o pierwsze lata powstania Bractwa, z większym naciskiem na tajne operacje i coraz bardziej bezwzględne działania Asasynów.",
      },
      {
        title: "The Curse of the Pharaohs",
        description:
          "Najważniejsze rozszerzenie opowiada o podróży do starożytnego Egiptu z mrocznymi, mitologicznymi bossami i tajemnicami zagrzebanych królestw.",
      },
    ],
  },

  "Assassin's Creed Odyssey": {
    world: "Aquila, Celestia",
    why: "Aquila – grecka estetyka, mitologiczne bestie i heroiczna, niemal homerowa narracja pasują do świata inspirowanego klasyczną Helladą. Celestia – ogromna rola artefaktów Isu i motyw półboskiego dziedzictwa bohatera współgrają z ideą utraconej, potężnej cywilizacji.",
    protagonist: "Kassandra / Alexios",
    antagonist: "Deimos, Kult Kosmosa",
    location: "Starożytna Grecja i Zaświaty",
    description:
      "Najbardziej rozmachowa odsłona serii przenosi gracza do świata wojny peloponeskiej w starożytnej Grecji. Jako Kassandra lub Alexios – najemnik z krwią Leonidasa – przemierzasz wyspy Morza Egejskiego, angażując się w polityczne konflikty Aten i Sparty. Wątek rodzinny splata się z walką przeciwko Kultowi Kosmosa, tajemniczej organizacji manipulującej losem Hellady. Mitologiczne bestie, morskie bitwy i rozbudowany system wyborów nadają historii epicki, niemal homerowy wymiar.",
    dlc: [
      {
        title: "The Fate of Atlantis",
        description:
          "Dodatkowa kampania wprowadzająca bohatera do świata mitologii greckiej i tajemniczych, kosmicznych korzeni kultu kosmosu, z nowymi bossami i bardziej onirycznym klimatem.",
      },
    ],
  },

  "Assassin's Creed Valhalla": {
    world: "Grizzleheim, Celestia, Avalon",
    why: "Grizzleheim – nordycki klimat, surowa natura i mitologia wikingów to niemal bezpośrednie odbicie tego świata. Celestia – wątki Isu i boskich wizji Eivor łączą mit z technologią dawnej cywilizacji. Avalon – legenda arturiańska i motyw zderzenia nordyckiej brutalności z brytyjskim mitem rycerskim.",
    protagonist: "Eivor",
    antagonist: "Alfred Wielki, Zakon Starożytnych, Basim Ibn Ishaq",
    location:
      "Średniowieczna Anglia i Norwegia (a także 9 światów mitologii nordyckiej)",
    description:
      "Saga osadzona w IX-wiecznej Anglii opowiada o wikingach szukających nowego domu. Eivor prowadzi swój klan przez surowe ziemie, zawierając sojusze i podbijając królestwa Sasów. Brutalne najazdy przeplatają się z budowaniem osady i odkrywaniem tajemnic Zakonu Starożytnych. To historia o przeznaczeniu, wierze w nordyckich bogów i powolnym narodzinach legendy Asasynów w świecie pełnym krwi i ambicji.",
    dlc: [
      {
        title: "Wrath of the Druids",
        description:
          "Rozszerzenie przenosi Eivora do Irlandii, gdzie musi stawić czoła dawnym rywalom, lokalnym klanom i skomplikowanej polityce opartej na mroku, ambicji i dawnych wierzeniach.",
      },
      {
        title: "The Siege of Paris",
        description:
          "Dodatkowa kampania osadzona w Paryżu, z większym naciskiem na dyplomację, polityczne intrygi i brutalny konflikt między wikingami a zachodnioeuropejską armią.",
      },
    ],
  },

  "Assassin's Creed Mirage": {
    world: "Zafaria, Celestia",
    why: "Zafaria – afrykański Bagdad jako centrum kultury, nauki i polityki przypomina świat pełen napięć i lokalnych frakcji, również afrykańskiej Zafarii. Celestia – wątek tożsamości Basima i powiązanie z pradawną cywilizacją silnie opiera się na idei ukrytej, starszej prawdy.",
    protagonist: "Basim Ibn Ishaq",
    antagonist: "Qabiha, Zakon Starożytnych",
    location: "IX-wieczny Bagdad",
    description:
      "Powrót do korzeni serii skupia się na młodym Basimie w IX-wiecznym Bagdadzie. Z ulicznego złodzieja staje się on członkiem Ukrytych, ucząc się sztuki skradania, parkouru i precyzyjnych eliminacji. Gęsto zabudowane miasto sprzyja cichym zabójstwom i śledztwom, a historia koncentruje się na intrygach Zakonu Starożytnych. To bardziej kameralna, osobista opowieść o tożsamości i walce z własnymi demonami.",
  },

  "Assassin's Creed Chronicles China": {
    world: "Mooshu",
    why: "Mooshu, ponieważ to świat inspirowany kulturą Chin i Azji Wschodniej, z naciskiem na duchowość, tradycję i estetykę przypominającą klasyczne malarstwo. Motyw odbudowy Bractwa w cieniu tyranii pasuje do narracji o honorze i przywracaniu równowagi w świecie Mooshu.",
    protagonist: "Shao Jun",
    antagonist: "Zhang Yong, Templariusze",
    location: "XVI-wieczne Chiny",
    description:
      "Dwuwymiarowa odsłona serii przenosi akcję do XVI-wiecznych Chin. Shao Jun, uczennica Ezio Auditore, powraca do ojczyzny, by pomścić upadek chińskiego Bractwa. Styl graficzny inspirowany tradycyjnym malarstwem nadaje historii wyjątkowy charakter. To opowieść o determinacji, cierpliwości i odbudowie utraconej wspólnoty w cieniu tyranii.",
  },

  "The Last of Us": {
    world: "Dragonspyre, Darkmoor",
    why: "Dragonspyre – świat po katastrofie, ruiny dawnej cywilizacji i poczucie, że to, co najgorsze, już się wydarzyło. Dragonspyre jest spalony przez pychę i wojnę — tak jak Ameryka po pandemii w TLOU. Darkmoor - Darkmoor to nie tylko gotyk, to także nieumarli, zombie, których w TLOU jest pełno",
    protagonist: "Joel, Ellie",
    antagonist: "Zarażeni, ludzie",
    location: "Postapokaliptyczne USA, 2033-2034 rok",
    description:
      "W świecie zniszczonym przez grzybiczą pandemię przemytnik Joel otrzymuje zadanie eskortowania nastoletniej Ellie przez niebezpieczne terytoria Stanów Zjednoczonych. Podróż szybko zmienia się w emocjonalną historię o stracie i zastępczym ojcostwie. Brutalna walka o przetrwanie przeplata się z cichymi momentami bliskości, tworząc opowieść o tym, jak daleko można się posunąć w imię miłości.",
    dlc: [
      {
        title: "Left Behind",
        description:
          "Dodatkowy rozdział skupiający się na relacji Ellie z Riley, który pogłębia emocjonalny wymiar całej gry i dodaje jedną z najbardziej wzruszających historii w serii.",
      },
    ],
  },

  "The Last of Us Part 2": {
    world: "Dragonspyre, Darkmoor",
    why: "Dragonspyre – motyw cyklu zniszczenia. Tam magia doprowadziła do samozagłady, tu nienawiść prowadzi do kolejnych tragedii. To świat, który już płonie — pytanie brzmi tylko, kto jeszcze w nim zostanie. Darkmoor – emocjonalny rozpad i obsesja. Part II to opowieść o zatruciu serca, a Darkmoor symbolizuje przestrzeń, gdzie ból i żal wypaczają rzeczywistość. Nie ma tu czystych bohaterów — tylko ofiary własnych wyborów.",
    protagonist: "Ellie, Abby",
    antagonist: "Abby, Ellie, zarażeni, ludzie",
    location: "Postapokaliptyczne USA, 2038-2039 rok",
    description:
      "Kontynuacja rozbija klasyczną narrację o bohaterze i złoczyńcy, pokazując konflikt z dwóch perspektyw. Ellie wyrusza na drogę zemsty, która stopniowo pochłania jej człowieczeństwo, podczas gdy Abby próbuje poradzić sobie z konsekwencjami własnych wyborów. Historia bezlitośnie bada cykl przemocy i to, jak nienawiść niszczy zarówno ofiary, jak i sprawców.",
  },

  "Shadow of the Colossus": {
    world: "Azteca",
    why: "Azteca pasuje przez monumentalność ruin i obecność zapomnianej, pradawnej cywilizacji. Kolosy przypominają relikty świata, który już nie istnieje — tak jak w Aztece natura i ruiny dominują nad człowiekiem. Do tego motyw zakazanej mocy i ingerencji w naturalny porządek współgra z aurą dawnej, niebezpiecznej magii tego świata.",
    protagonist: "Wander",
    antagonist: "Dormin",
    location: "Zakazane Ziemie",
    description:
      "Minimalistyczna opowieść o chłopcu, który wkracza na zakazane ziemie, by wskrzesić ukochaną. Aby to osiągnąć, musi pokonać szesnastu monumentalnych kolosów. Każda walka jest zagadką i wspinaczką na żywą, kamienną górę. Milczenie świata i melancholijna atmosfera tworzą refleksję nad poświęceniem, winą i ceną łamania naturalnego porządku.",
  },

  "Red Dead Redemption 2": {
    world: "Zafaria, Marleybone, Azteca",
    why: "Zafaria – dzika natura, rozległe przestrzenie i konflikt między cywilizacją a pierwotnym światem. Marleybone – symbol modernizacji, prawa i porządku, które wypierają stary świat. Tak jak imperium Marleybone reprezentuje industrialny postęp, tak w RDR2 nadciąga epoka kolei, kapitalizmu i biurokracji. Azteca – przez motyw upadku dawnej potęgi i przemijania świata, który był „dziki i wolny”. Azteca to ruina cywilizacji; RDR2 to ruina mitu o wolnym Zachodzie. Również obecność Indian przypomina Aztecę, która jest inspirowana kulturą rdzennych ludów Ameryki",
    protagonist: "Arthur Morgan, John Marston",
    antagonist: "Micah Bell, Dutch van der Linde",
    location: "Dziki Zachód końca XVIII i początku XIX wieku",
    description:
      "Epicka opowieść o schyłku Dzikiego Zachodu śledzi losy gangu Van der Linde, który stopniowo traci miejsce w modernizującym się świecie. Arthur Morgan zmaga się z lojalnością wobec Dutcha i rosnącymi wątpliwościami moralnymi. Monumentalny, żyjący świat podkreśla realizm historii o upadku ideałów, zdradzie i próbie odkupienia.",
  },

  "Mafia Definitive Edition": {
    world: "Marleybone",
    why: "Marleybone, bo to świat industrialny, miejski i oparty na strukturach władzy. Gangsterskie rodziny działające w cieniu oficjalnego porządku przypominają polityczne intrygi i klasowy podział Marleybone. Estetyka noir, deszczowe ulice i architektura epoki pasują niemal idealnie.",
    protagonist: "Tommy Angelo",
    antagonist: "Don Morello, Don Salieri",
    location: "USA lat 1930-1938 (Lost Heaven)",
    description:
      "Remake klasycznej historii gangsterskiej przenosi gracza do lat 30. XX wieku. Taksówkarz Tommy Angelo zostaje wciągnięty w świat mafii i szybko przekonuje się, że lojalność wobec rodziny przestępczej ma swoją cenę. Klimat noir, realistyczne miasto i dramatyczna narracja tworzą opowieść o ambicji, zdradzie i moralnych kompromisach.",
  },

  "Serious Sam: The First Encounter": {
    world: "Krokotopia",
    why: "Krokotopia to oczywiste nawiązanie — starożytne egipskie ruiny, pustynne krajobrazy i monumentalne świątynie. W obu przypadkach mamy połączenie archeologicznej estetyki z czymś nadnaturalnym i kosmicznym. Różnica jest tonacyjna (Serious Sam jest absurdalny), ale sceneria pasuje w punkt.",
    protagonist: "Sam Stone",
    antagonist: "Mental",
    location: "Starożytny Egipt",
    description:
      "Dynamiczny FPS stawia na czystą, nieskrępowaną akcję. Sam Stone przemierza starożytne ruiny Egiptu, walcząc z absurdalnie licznymi hordami potworów wysłanych przez kosmicznego tyrana Mentala. Gra stawia na tempo, ogromne mapy i klasyczny arsenał broni, tworząc oldschoolowe doświadczenie pełne adrenaliny.",
  },

  "Serious Sam: The Second Encounter": {
    world: "Krokotopia, Azteca, Avalon",
    why: "Krokotopia – starożytne ruiny i pustynne klimaty. Azteca – dżungle i świątynie inspirowane prekolumbijską architekturą. Avalon – średniowieczne fortece i zamki, które pojawiają się w późniejszych etapach gry.",
    protagonist: "Sam Stone",
    antagonist:
      "Ameryka Południowa Majów, Starożytna Mezopotamia, Średniowieczna Polska",
    location: "",
    description:
      "Kontynuacja rozwija formułę pierwszej części, oferując jeszcze większe lokacje i bardziej zróżnicowane środowiska. Sam podróżuje przez egzotyczne ruiny i średniowieczne fortece, nieustannie odpierając kolejne fale przeciwników. Humor, przesada i nieustanna akcja czynią z gry hołd dla klasycznych strzelanek lat 90.",
  },

  "DOOM 1 & 2": {
    world: "Dragonspyre, Celestia",
    why: "Dragonspyre – świat spalony przez własne ambicje i eksperymenty z potęgą przekraczającą granice. Lawowe krajobrazy i ruiny po katastrofie magicznej doskonale oddają piekielny klimat inwazji demonów. Celestia – motyw otwierania portali do innego wymiaru i ingerencji w siły większe niż człowiek. Eksperymenty UAC przypominają nieostrożne manipulowanie pradawną, kosmiczną energią.",
    protagonist: "Doomguy",
    antagonist: "Demony z Piekła",
    location: "Księżyce Marsa, Ziemia, Piekło, XXII wiek",
    description:
      "Absolutny fundament gatunku FPS. Samotny marine staje naprzeciw hord demonów po tym, jak eksperymenty na marsjańskich księżycach otwierają bramy do Piekła. Szybkie tempo, labiryntowe poziomy i kultowy arsenał – od strzelby po BFG 9000 – definiują czystą, nieskrępowaną akcję. To surowa opowieść o przetrwaniu, gdzie jedynym dialogiem jest huk broni, a jedyną odpowiedzią na zło – totalna eksterminacja.",
  },

  "DOOM 64": {
    world: "Dragonspyre, Celestia",
    why: "Dragonspyre – cięższy, bardziej duszny klimat i poczucie, że wojna z Piekłem nigdy się nie kończy. Celestia – obecność Matki Demonów jako niemal kosmicznego bytu rezonuje z ideą wyższych, obcych sił wpływających na rzeczywistość.",
    protagonist: "Doomguy",
    antagonist: "Matka Demonów, Demony z Piekła",
    location: "Księżyce Marsa, Piekło, XXII wiek",
    description:
      "Mroczniejsza i bardziej klimatyczna odsłona klasycznej formuły. Po pozornym zwycięstwie nad piekielnymi siłami Doomguy zostaje wezwany ponownie, by zmierzyć się z Matką Demonów – istotą odpowiedzialną za kolejną inwazję. Gra stawia na cięższy nastrój, ciemniejsze lokacje i poczucie izolacji, pogłębiając mit samotnego wojownika walczącego z nieskończonym złem.",
  },

  "DOOM 3": {
    world: "Dragonspyre, Celestia",
    why: "Dragonspyre – katastrofa wywołana przez pychę i eksperymenty z mocą, która wymyka się spod kontroli. Celestia – portal jako naruszenie granicy między światami; ingerencja w sferę, której ludzkość nie rozumie. Tutaj Celestia podkreśla element „zakazanej wiedzy”, a nie epickiej mitologii.",
    protagonist: "DOOM Marine",
    antagonist: "Dr Malcolm Betruger, Demony z Piekła",
    location: "Mars, Piekło, 2145 rok",
    description:
      "Reinterpretacja serii w duchu survival horroru. W klaustrofobicznych korytarzach bazy UAC na Marsie dochodzi do katastrofy, która otwiera portal do Piekła. Gracz, uzbrojony w latarkę i ograniczone zasoby, przemierza mrok pełen nagłych ataków i paranoicznej atmosfery. To bardziej intymna, przerażająca wizja uniwersum DOOM, gdzie strach jest równie istotny jak ogień z lufy.",
  },

  "DOOM 2016": {
    world: "Dragonspyre, Celestia",
    why: "Dragonspyre – bezpośrednie starcie z ogniem, piekłem i apokalipsą. Slayer to żywa broń w świecie, który już płonie. Celestia – Argent Energy i manipulacja energią o pozaziemskim pochodzeniu przywołują motyw czerpania mocy z sił spoza znanej rzeczywistości.",
    protagonist: "Doom Slayer",
    antagonist: "Olivia Pierce, Demony z Piekła",
    location: "Mars, Piekło, 2149 rok",
    description:
      "Triumfalny powrót legendy do korzeni. Doom Slayer budzi się w chwili, gdy korporacyjne eksperymenty znów wymykają się spod kontroli. Rozgrywka stawia na agresję, mobilność i tzw. glory kills, które nagradzają ofensywny styl walki. To bezkompromisowa symfonia przemocy i metalu – szybka, brutalna i świadomie przerysowana.",
    dlc: [
      {
        title: "Unto the Evil",
        description:
          "Dodatek dopełniający klasyczną formułę o nowe poziomy, potężniejsze wyzwania i dodatkowe warianty strzelania na ścianach chaosu.",
      },
      {
        title: "Hell Followed",
        description:
          "Rozszerzenie wprowadza jeszcze bardziej rozpaczliwy, bogatszy i bardziej piekielny zestaw misji, z naciskiem na szybkie tempo i brutalne walki.",
      },
    ],
  },

  "DOOM Eternal": {
    world: "Dragonspyre, Celestia",
    why: "Dragonspyre – totalna inwazja i krajobrazy zniszczenia przypominają świat po magicznej zagładzie. Celestia – konflikt z Maykr i kosmiczną hierarchią rozszerza serię do poziomu metafizycznego starcia między wyższymi bytami. To już nie tylko Piekło — to struktura wszechświata.",
    protagonist: "Doom Slayer",
    antagonist: "Khan Maykr, Ikona Grzechu, Władca Ciemności, Demony z Piekła",
    location: "Ziemia, Mars, Piekło, Argent D'Nur, Urdak, 2163 rok",
    description:
      "Jeszcze szybsza i bardziej wymagająca kontynuacja. Ziemia pada ofiarą piekielnej inwazji, a Slayer staje się niemal mityczną figurą gniewu wymierzonego w demoniczne siły. Rozbudowany system walki wymaga strategicznego zarządzania zasobami i ciągłego ruchu. Historia rozszerza mitologię serii, ukazując konflikt o kosmicznej skali między Piekłem a wyższymi bytami.",
    dlc: [
      {
        title: "The Ancient Gods – Part One",
        description:
          "Pierwsza część epickiego dodatku rozszerzającego mitologię serii o pełnowymiarowe, jeszcze bardziej apokaliptyczne starcia z demonami.",
      },
      {
        title: "The Ancient Gods – Part Two",
        description:
          "Finalna część wielkiej piekielnej kampanii, która zamyka historię Slayera na poziomie kosmicznej katastrofy i ostatecznego zderzenia z siłami zła.",
      },
    ],
  },

  "DOOM The Dark Ages": {
    world: "Dragonspyre, Celestia",
    why: "Dragonspyre – średniowieczne fortece w ogniu i brutalny, pierwotny charakter wojny z demonami idealnie pasują do ognistej estetyki tego świata. Celestia – geneza Slayera jako niemal mitycznej figury wpisuje się w narrację o istotach wybranych przez większe, kosmiczne siły.",
    protagonist: "Doom Slayer",
    antagonist: "Książę Ahzrak, Demony z Piekła",
    location: "Argent D'Nur, odległa przeszłość",
    description:
      "Prequel ukazujący Slayera w brutalnej, quasi-średniowiecznej scenerii. Zamiast futurystycznych baz pojawiają się twierdze, zbroje i monumentalne pola bitew. Walka pozostaje bezlitosna, ale nabiera bardziej surowego, pierwotnego charakteru. To opowieść o narodzinach legendy – o wojowniku, który stał się postrachem samego Piekła.",
    dlc: [
      {
        title: "Revelations",
        description:
          "Dodatkowe rozszerzenie, które pogłębia wątek twierdzy, odwiecznej wojny z piekielnym rodem oraz jeszcze większego chaosu, jaki niesie ze sobą mroczna legenda Slayera.",
      },
    ],
  },

  "Ori and The Blind Forest": {
    world: "Khrysalis",
    why: "Khrysalis to świat przejścia między światłem a cieniem, życia i rozkładu. Podobnie jak Nibel, jest miejscem, gdzie natura została skażona, ale wciąż istnieje szansa na odrodzenie. Motyw równowagi i oczyszczania zepsutej energii pasuje do duchowej warstwy Khrysalis.",
    protagonist: "Ori",
    antagonist: "Kuro",
    location: "Las Nibel",
    description:
      "Baśniowa platformówka opowiada historię małego ducha lasu, który musi przywrócić równowagę umierającej krainie Nibel. Dynamiczna rozgrywka łączy precyzyjne skoki z emocjonalną narracją o stracie i poświęceniu. Ręcznie malowana oprawa i nastrojowa muzyka tworzą niezwykle poruszającą atmosferę. To historia o świetle rodzącym się z tragedii.",
  },

  "Ori and The Will of The Wisps": {
    world: "Khrysalis",
    why: "Khrysalis jeszcze mocniej rezonuje z drugą częścią — większy nacisk na przemijanie, akceptację straty i istnienie cienia jako nieodłącznej części świata. Shriek przypomina tragiczną istotę zrodzoną z odrzucenia i bólu, co idealnie wpisuje się w dualizm światła i mroku tego świata.",
    protagonist: "Ori",
    antagonist: "Shriek",
    location: "Kraina Niwen",
    description:
      "Kontynuacja rozwija zarówno mechaniki, jak i emocjonalną głębię poprzedniczki. Ori trafia do nowej, zagrożonej krainy, gdzie musi zmierzyć się z tragiczną postacią Shriek. Większy świat, bardziej złożona walka i motyw przemijania nadają historii dojrzały ton. To opowieść o akceptacji straty i odnajdywaniu nadziei w świecie pełnym cienia.",
  },

  "Heroes of Might and Magic 3": {
    world: "Avalon, Darkmoor, Dragonspyre, Zafaria, Azteca",
    why: "Avalon - średniowieczne królestwa i imperia. Darkmoor - armie nieumarłych. Dragonspyre - demony frakcji Inferno. Zafaria i Azteca - dzikie plemiona Twierdzy, Fortecy itp",
    protagonist:
      "Queen Catherine Ironfist, Lord Haart, Sir Christian, Gelu, Xeron, Dracon, Yog, Gem, Sandro, Crag Hack, Solmyr, Sir Mullich",
    antagonist:
      "Sandro, Mutare, Lord Haart, Xeron, Król Gryphonheart, Archibald Ironfist, Demons",
    location:
      "Kontynent Antagarich (Królestwo Erathii, Nighon, Eofol, Tatalia, Krewlod, AvLee)",
    description:
      "Klasyczna strategia turowa osadzona w świecie Enroth, w której gracze prowadzą bohaterów i armie fantastycznych stworzeń w walce o kontrolę nad królestwami Antagarichu. Kampanie opowiadają o wojnach między potęgami takimi jak Erathia, Nighon czy Eofol, a także o intrygach, zdradach i ambicjach bohaterów pokroju Sandro czy Mutare. Rozgrywka łączy zarządzanie miastami, eksplorację mapy i taktyczne bitwy, tworząc jedną z najbardziej kultowych strategii fantasy.",
    dlc: [
      {
        title: "Armageddon's Blade",
        description:
          "Rozszerzenie dodające nowe kampanie, frakcje, bohaterów i wyraźnie bardziej zaawansowane scenariusze wojenne, które pogłębiają świat Enroth.",
      },
      {
        title: "Shadow of Death",
        description:
          "Bardziej mroczne rozszerzenie, w którym sobowtóry, nowe jednostki i dopracowane kampanie dają grze jeszcze większy ciężar fabularny i taktyczny.",
      },
    ],
  },

  "Might and Magic: Heroes 6": {
    world: "Avalon, Darkmoor, Mooshu, Dragonspyre, Zafaria, Azteca",
    why: "Avalon - średniowieczne królestwa i imperia. Darkmoor - armie nieumarłych i mrocznych elfów. Mooshu - orientalne świątynie Nag. Dragonspyre - Sheog i demony. Zafaria - Orkowie. Azteca - Orkowie.",
    protagonist:
      "Sławoj, Anton, Anatastazja, Kirył, Sandor, Irina, Crag Hack, Sandro, Raelag, Vein",
    antagonist: "Aniołowie, demony",
    location: "Ashan (Thallan, Sheog), 564 roku YSD (Year of the Sage Descent)",
    description:
      "Turn‑based RPG osadzone w uniwersum Might and Magic, w którym gracze kierują losami bohaterów takich jak Sławoj, Anton, Anatastazja czy Crag Hack. Każda postać posiada unikalne zdolności i możliwości rozwoju, a gracz buduje swoje armie, eksploruje różnorodne krainy i zdobywa potężne artefakty. Konflikty obejmują zarówno epickie starcia z demonami i aniołami, jak i strategiczne potyczki o kontrolę nad zamkami i zasobami. Gra łączy klasyczną taktykę, rozwój bohaterów i elementy narracyjne, tworząc świat, w którym każda decyzja może zmienić losy całego królestwa.",
    dlc: [
      {
        title: "Pirates of the Savage Sea",
        description:
          "Dodatkowa kampania z bardziej strategicznym i śmiałym charakterem, która rozbudowuje świat Ashan o nowe konflikty i nieprzewidywalne sojusze.",
      },
    ],
  },

  "Warhammer 40,000 Dawn of War": {
    world: "Polaris, Zafaria, Azteca, Celestia, Dragonspyre, Darkmoor",
    why: "Polaris – zimny, militarny, bezosobowy charakter wojny totalnej. Polaris kojarzy się z konfliktem na wielką skalę, gdzie jednostka ma znaczenie tylko jako część armii. Zafaria – ciągła walka frakcji o dominację nad terytorium i wpływy pośród dzikiej natury. Azteca – brutalność, pierwotna siła i kultura wojny (Orkowie idealnie tu pasują). Ale również Dominium Tau, jako jaszczuroludzie przypominają azteckich dinozauroludzi Celestia – starożytne, kosmiczne technologie i pradawne moce (Eldarzy, Necroni, Warp jako wyższy wymiar). Dragonspyre – świat zniszczony przez niekontrolowaną potęgę; Chaos to dokładnie ta sama energia samozagłady. Darkmoor – nieumarli Necroni",
    protagonist: "Różne frakcje",
    antagonist: "Różne frakcje",
    location: "Tartarus, Lorn V, Kronus, Kaurava, 41 milenium",
    description:
      "Strategia czasu rzeczywistego osadzona w brutalnym uniwersum Warhammer 40,000. Gracz dowodzi armiami Imperium, Orków, Eldarów czy sił Chaosu, tocząc bezwzględne bitwy o kontrolę nad planetami. System walki stawia na agresję i taktyczne wykorzystanie oddziałów. To ponura wizja przyszłości, w której istnieje tylko wojna.",
    dlc: [
      {
        title: "Winter Assault",
        description:
          "Rozszerzenie wprowadzające nową frakcję, nowe mapy i bardziej złożone rytuały wojenne, które podbijają skalę konfliktu między Imperium a Chaos.",
      },
      {
        title: "Dark Crusade",
        description:
          "Największe rozszerzenie znacznie rozbudowuje kampanię i dodaje sporo nowych jednostek, z większym naciskiem na polityczną i militarną eksplorację świata.",
      },
      {
        title: "Soulstorm",
        description:
          "Ostatnie większe rozszerzenie, które wzmacnia tempo gry, dodaje nowe frakcje i jeszcze bardziej eskalacyjny konflikt między światami oraz siłami Chaosu.",
      },
    ],
  },

  "Warhammer 40,000 Dawn of War 2": {
    world: "Polaris, Zafaria, Dragonspyre, Darkmoor",
    why: "Polaris oddaje surowy, militarny i bezlitosny charakter oddziałów Ultramarines. Zafaria pasuje do ciągłych walk o kluczowe terytorium i trudnych relacji frakcji. Dragonspyre i Darkmoor odpowiadają demonicznym, kosmicznym zagrożeniom oraz ponurej atmosferze walki w sercu zagrożonych światów.",
    protagonist: "Oddział Avatarów",
    antagonist: "Orkowie, Eldarzy i siły Chaosu",
    location: "Sektor Aurelia i Acheron, 41 milenium",
    description:
      "Taktyczna gra RTS, która przenosi nacisk z budowania wielkich armii na dowodzenie małą, elitarną drużyną. Space Marines, Blood Ravens i inne frakcje muszą prowadzić połączone misje fabularne, zdobywając doświadczenie i ulepszając ekwipunek bohaterów. Kampania oferuje trwalsze konsekwencje decyzji i bardziej osobisty obraz wojny w uniwersum Warhammer 40,000.",
  },

  "Warhammer 40,000 Mechanicus": {
    world: "Polaris, Celestia, Khrysalis, Darkmoor",
    why: "Polaris symbolizuje lodowate i bezlitosne struktury Imperium. Celestia koresponduje ze starożytnymi technologiami Necronów i tajemnicami ukrytymi na obcych światach. Khrysalis pasuje do biologicznych, organicznych zagrożeń i zepsucia zbudowanego przez obcą wiedzę, a Darkmoor oddaje mroczny klimat nekronicznych grobowców i mistycznych sił.",
    protagonist: "Magosowie Adeptus Mechanicus",
    antagonist: "Necroni i niekontrolowane antyczne systemy",
    location: "Silva Tenebris, 41 milenium",
    description:
      "Taktyczna strategia turowa, która pozwala dowodzić oddziałem magosów Adeptus Mechanicus badającym zapomniany grobowiec Necronów. Gracz zarządza technomantycznymi zdolnościami, ryzykuje pobudzaniem starożytnych maszyn i podejmuje decyzje wpływające na przebieg ekspedycji. Mechanikusów charakterystyczna, religijna technologia idealnie łączy naukę z kultem maszyn.",
  },
};

export default gameDescriptions;
