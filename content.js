/*
 * Hegedűs Barni – portfólió tartalom
 * ----------------------------------
 * Ez az egyetlen hely, ahol az oldal tartalma szerkeszthető: szövegek, képek,
 * csomagok, GYIK, folyamat, galéria, filmek, vélemények és a foglalási link.
 * A jogi szövegek külön fájlban vannak (legal.js), mert a főoldal nem tölti be
 * őket; azokat csak a jog.html oldal olvassa.
 * Kézzel is módosíthatod, vagy az admin.html felülettel.
 * A mentett fájlt másold vissza erre a helyre (content.js).
 */
window.PORTFOLIO_CONTENT = {
  "bookingUrl": "https://script.google.com/macros/s/AKfycbw15HdWhz5DaXUmhN_w8Zw8-iWsitc_SBTzc5FwRgL0i3F-bSBKBOSCTJnzQUdFB202Lw/exec",

  /* Elérhetőségek: a fejlécben és a nyitókép alatt jelennek meg. */
  "contact": {
    "email": "egyhegedusbarna@gmail.com",
    "instagram": "hegedusbarni.site"
  },

  /* Bizalomépítő számok a Munkáim felett. value = szám, suffix = szöveg utána,
     label = kis felirat a szám alatt. A szám felszámlál a képernyőre érve. */
  "stats": [
    { "value": 5, "suffix": "+ év", "label": "tapasztalat" },
    { "value": 20000, "suffix": "+", "label": "átadott fotó" },
    { "value": 48, "suffix": " óra", "label": "válaszidő" }
  ],

  /* Teljesítmények: akkor ugranak fel, ha a látogató először csinál valamit.
     A kulcs az esemény neve (a main.js-ben). hint = mit kell tenni (zárt állapot),
     text = a feloldás utáni üzenet. A hidden: true küldetések csak akkor
     látszanak a Küldetések oldalon, ha a látogató konzultációt foglal. */
  "achievements": {
    "theme": { "title": "Fényváltó", "hint": "Válts sötét és világos mód között a jobb felső gombbal.", "text": "Először váltottál sötét és világos mód között. Most már a másik oldalról is látod az oldalt." },
    "media": { "title": "Mozgókép", "hint": "Váltsd a fejlécben a Fotó/Videó kapcsolót Videóra.", "text": "Először váltottál a Videó nézetre. Itt a filmek mozgásban mesélnek." },
    "lightbox": { "title": "Nagyító", "hint": "Kattints egy képre a galériában.", "text": "Először nyitottál meg egy fotót nagyban. Kattints a következőre is bátran." },
    "lightboxNav": { "title": "Képvadász", "hint": "Lapozz a nagyított képek között a nyilakkal vagy a billentyűvel.", "text": "Először lapoztál a nagyított képek között." },
    "collector": { "title": "Gyűjtő", "hint": "Nézz meg öt különböző fotót nagyban.", "text": "Öt különböző fotót néztél meg nagyban. Szép tempó!" },
    "film": { "title": "Filmbarát", "hint": "Nyiss meg egy esküvői filmet a Videó nézetben.", "text": "Először nyitottál meg egy esküvői filmet. Jó szórakozást!" },
    "faq": { "title": "Kíváncsi", "hint": "Nyiss ki egy kérdést a GYIK-ben.", "text": "Először nyitottál ki egy kérdést a GYIK-ben. A válasz ott van a kérdés alatt." },
    "menu": { "title": "Felfedező", "hint": "Nyisd meg a bal felső menüt.", "text": "Először nyitottad meg a bal felső menüt. Innen egy kattintással bárhová ugorhatsz." },
    "booking": { "title": "Első lépés", "hint": "Kattints egy foglalási gombra.", "text": "Először kattintottál a foglalási gombra. A dátum egyeztetése innen indul." },
    "reviews": { "title": "Véleményolvasó", "hint": "Lapozz a párok visszajelzései között.", "text": "Először lapoztál a párok visszajelzései között." },
    "reviewDetail": { "title": "Mélyebbre néző", "hint": "Nyiss meg egy teljes véleményt.", "text": "Először nyitottál meg egy teljes véleményt." },
    "toTop": { "title": "Fel a csúcsra", "hint": "Használd a jobb alsó „Vissza a tetejére” gombot.", "text": "Először használtad a vissza a tetejére gombot." },
    "bottom": { "title": "Végigértél", "hint": "Görgess az oldal aljáig.", "text": "Elolvastad az oldalt az aljáig. Köszönjük, hogy végigjöttél!" },
    "cookieAccept": { "hidden": true, "title": "Süti, jóízűen", "hint": "Fogadd el a sütiket a lap alján megjelenő sávban.", "text": "Elfogadtad a sütiket. A foglalási űrlap mostantól magától betöltődik." },
    "cookieDecline": { "hidden": true, "title": "Süti nélkül is finom", "hint": "Utasítsd el a sütiket a lap alján megjelenő sávban.", "text": "Elutasítottad a sütiket. Az oldal így is működik, csak a foglalási űrlap nem töltődik be magától." },
    "filmsAll": { "hidden": true, "title": "Mozirajongó", "hint": "Nyisd meg mind az öt filmet a Videó nézetben.", "text": "Mind az öt esküvői filmet megnyitottad. Jó szórakozást hozzá!" },
    "faqAll": { "hidden": true, "title": "Mindenre válasz", "hint": "Nyisd ki mind a hat kérdést a GYIK-ben.", "text": "Mind a hat GYIK kérdést kinyitottad. Nincs több titok." },
    "logo3": { "hidden": true, "title": "Titkos kézfogás", "hint": "Kattints a fejléc logójára háromszor.", "text": "Háromszor rákattintottál a logóra. Ezt csak kevesen találják meg." },
    "reviewsAll": { "hidden": true, "title": "Csupa fül", "hint": "Nyisd meg mind a kilenc véleményt teljesen.", "text": "Mind a kilenc véleményt elolvastad. Köszönjük, hogy ennyire figyelsz!" },
    "insider": { "hidden": true, "title": "Benfentes", "hint": "Foglalj konzultációt, és tárd fel a rejtett küldetéseket.", "text": "Foglaltál konzultációt, így feltártad a rejtett küldetéseket." }
  },

  /* Képek elérési útjai a site mappához képest. Csere: írd felül a fájlt a megadott néven. */
  "images": {
    "hero": "images/munkaim-01.jpg",
    /* Üresen hagyva: a Rólam fotó helye el van rejtve, amíg nincs saját kép.
       Ha lesz képed, írd ide: "images/rolam-barni.jpg" */
    "about": ""
  },

  /* Oldal szövegei. Minden kulcs egy adott helyre kerül az oldalon. */
  "texts": {
    "work.title": "Munkáim",
    "work.introPhoto": "Esküvői pillanatok valódi pároktól — pózolás nélkül, őszinte kapcsolódással és figyelemmel megörökítve. Kattints egy képre a nagyobb nézethez.",
    "work.introVideo": "Esküvői filmek valódi pároktól — a nagy nap hangulata és mozdulatai, hogy újra és újra átélhessétek.",

    "about.title": "Rólam",
    "about.h1": "Miért éppen az esküvők?",
    "about.p1": "Rendkívül szeretek sportolni, alkotni és új embereket megismerni — ezeket minden esküvőn átélem, főleg amilyen súlyúra csinálják manapság ezeket a kamerákat.",
    "about.p2": "Viccet félretéve: fiatal fotósként kezdtem, azóta minden esküvővel többet tanulok arról, hogyan lehet egy napot úgy dokumentálni, hogy az igazi maradjon. Friss szemlélettel, de már komoly rutinnal dolgozom: a praktikusságot ötvözöm azzal, hogy tényleg érdekel a ti sztoritok.",
    "about.p3": "Régen dolgoztam étteremben is egy kemény napig (!), aztán kiderült, hogy 500 Ft-os órabért akartak rám sózni, úgyhogy gyorsan új meló után kutattam. Egy éven keresztül egy hazai profi esküvői szolgáltató asszisztenseként dolgoztam, miközben egy marketing cégben is munkát vállaltam operatőrként és vágóként. Azóta felköltöztem Kecskemétről, és kreatív szakemberként vállalkozom Budapesten és környékén. Szabadidőmben szeretek emberekhez kapcsolódni, vlogokat készíteni és koncertekre járni, fullos zenéket hallgatni, és azokhoz videóklippeket csinálni.",
    "about.p4": "A kreatív önkifejezés mindig is érdekelt, és mióta rájöttem, hogy mennyire szociális személyiségem van (régen nagyon sokat szorongtam), azóta imádok érzelmileg kapcsolódni, elmesélni mások történeteit és mély érzéseit — minden egyes esküvőben ezt megtalálom. Kezdve azoktól a pároktól, akik nem mutatják az érzéseiket, azokig, akik Golden Retriever módra egymást ölelve ugrálnak. Ha már Golden Retriever: oda vagyok a kisállatokért és a gyerekekért, és elvileg még érzékem is van hozzájuk.",
    "about.h2": "Végig ott vagyok veletek",
    "about.p5": "Számtalan esküvőt tudok a hátam mögött, és mindegyik arra világított rá, mennyire egyedi a ti történetetek. Veletek vagyok a nap legszorongósabb pillanatától a legboldogabbig. Végig ott vagyok veletek, és megörökítem a pillanataitokat, hogy nektek csak egymással kelljen foglalkoznotok. Megvan már a napotok komplexitása a fejemben, de rugalmasan kezelem, ha ti máshogy szeretnétek. A problémákat hamar megoldom, és mindent megteszek, hogy a lehető legjobb élményetek legyen.",
    "about.h3": "Kinek ajánlom?",
    "about.p6": "Pároknak, akik között megvan az összhang, és baromira jó képeket szeretnének visszalátni. Barni vagyok, és azt szeretném, hogy örömmel mutogasd majd a gyermekeidnek is az esküvődről készült emlékeket.",
    "about.cta": "Konzultáció foglalása",

    "packages.title": "Csomagok",
    "packages.introPhoto": "Nem csupán órákat és képeket kaptok, hanem a napotok ritmusához illeszkedő, nyugodt és feszengésmentes figyelmet. Az árakról és a szabad dátumokról a kötetlen konzultáción adok pontos képet.",
    "packages.introVideo": "Esküvői filmek külön vagy a fotóval együtt — a nap hangulata, a beszédek és a pillanatok mozgóképen, hogy újra és újra átélhessétek. Az árakról és a szabad dátumokról a kötetlen konzultáción adok pontos képet.",

    "reviews.title": "Párok visszajelzései",
    "reviews.intro": "Párok, akikkel együtt éltük át a nagy napot — őszinte visszajelzések a hangulatról, a figyelemről és az átadott emlékekről.",

    "process.eyebrow": "Folyamat",
    "process.title": "Így dolgozunk együtt",

    "faq.title": "Gyakran Ismételt Kérdések",

    "booking.title": "Konzultáció foglalás",
    "booking.intro": "Nézzük meg, szabad-e a dátumotok! Foglalj egy rövid, kötetlen konzultációt, és beszéljük át, milyen napot képzeltek el — nyomás és feszengés nélkül. A konzultációk kedden, szerdán és csütörtökön 11:00–15:00 és 17:00–19:00 között érhetők el. 24–48 órán belül felveszem veletek a kapcsolatot.",
    "booking.note": "Ha a foglalási felület nem jelenne meg itt, nyisd meg külön lapon:",
    "booking.linkLabel": "Konzultáció foglalása",

    "logo.sub": "site weddings",
    "footer.text": "Hegedűs Barni – Esküvői fotó és videó",
    "footer.legalTitle": "Jogi és adatvédelmi információk"
  },

  /* A jogi szövegek külön fájlban vannak: legal.js (window.PORTFOLIO_LEGAL).
     Ezt a fájlt csak a jog.html tölti be, a főoldal nem. */

  /* Folyamat lépései: port (kis felirat), heading (cím), copy (leírás) */
  "process": [
    {
      "port": "Start",
      "heading": "Kötetlen konzultáció",
      "copy": "Átbeszéljük a napotok ívét, a hangulatotokat és a csomagok közötti különbségeket."
    },
    {
      "port": "Nagy nap",
      "heading": "Nyugodt jelenlét a nagy napon",
      "copy": "Figyelek a fényekre és a rezdülésekre, miközben ti tényleg egymásra és a vendégekre tudtok figyelni."
    },
    {
      "port": "Átadás",
      "heading": "Gondosan válogatott átadás",
      "copy": "Átlátható, kiszámítható folyamatban kapjátok meg a történeteteket összefogó anyagot."
    }
  ],

  /* Csomagok: fotó mód és videó mód külön listával.
     Az items elemei: "Cím | Leírás" (a | előtti rész vastag lesz). */
  "packages": {
    "photo": [
      {
        "badge": "Belépő • Intim napokra",
        "name": "Feather",
        "sub": "8 órás fókuszált jelenlét",
        "desc": "Kisebb, intim szertartáshoz és vacsorához, ahol a legfontosabb pillanatok letisztult megörökítése a fókusz.",
        "items": [
          "8 óra rendelkezésre állás | rugalmasan a napotok legfontosabb óráira hangolva",
          "150–200 válogatott, retusált fotó | egységes, időtálló színvilággal és gondos utómunkával",
          "Előzetes menetrend-átbeszélés | nyugodt, feszengésmentes felkészülés a szertartás előtt"
        ],
        "deadline": "Átadási határidő: 3 hét",
        "cta": "Konzultáció a Feather csomagról",
        "featured": false
      },
      {
        "badge": "★ Legnépszerűbb • Arany középút",
        "name": "Delight",
        "sub": "Délutántól éjfélig – teljes ív",
        "desc": "A legtöbb pár választása: nyugodt, kiszámítható tempó a készülődéstől egészen a buli csúcspontjáig.",
        "items": [
          "13:00–24:00 közötti rendelkezésre állás | készülődés, szertartás, páros fotózás, vacsora és éjszakai hangulat",
          "250–300 válogatott, retusált fotó | teljes történetet összefogó, gondosan szerkesztett válogatás",
          "Saját online galéria | elegáns, könnyen megosztható felület a családnak és vendégeknek"
        ],
        "deadline": "Átadási határidő: 2 hét",
        "cta": "Konzultáció a Delight csomagról",
        "featured": true
      },
      {
        "badge": "Teljes napos prémium élmény",
        "name": "Cozy",
        "sub": "Reggeltől hajnalig – kompromisszumok nélkül",
        "desc": "Egész napos történetmeséléshez, kapkodásmentes reggellel, aznapi meglepetés képekkel és előzetes jegyesfotózással.",
        "items": [
          "10:00 órától teljes napos jelenlét | már a nyugodt reggeli pillanatoktól veletek vagyok",
          "300–350 válogatott, retusált fotó | gazdag, részletgazdag anyag a teljes esküvő történetéről",
          "15 db aznapi (same-day) szerkesztett fotó | még aznap megosztható, válogatott kedvencek",
          "Ajándék jegyesfotózás | előzetes összehangolódás, hogy a kamera előtt otthonosan mozogjatok",
          "Opcionális második fotós | párhuzamos készülődéshez és még több elkapott vendégpillanathoz"
        ],
        "deadline": "Átadási határidő: 1 héten belül (+15 fotó még aznap)",
        "cta": "Konzultáció a Cozy csomagról",
        "featured": false
      }
    ],
    "video": [
      {
        "badge": "Belépő • Rövid film",
        "name": "Highlight",
        "sub": "3–5 perces esküvői összefoglaló",
        "desc": "A nap legszebb pillanatai egy tempós, zenei hangsúlyokkal vágott filmben — ideális, ha a hangulatra és az érzelmekre fókuszálsz.",
        "items": [
          "3–5 perces highlight film | a nap legfontosabb pillanatai, zenei aláfestéssel és finom vágással",
          "4K felbontás | éles, időtálló kép a nagy napról",
          "Online átadás | könnyen megosztható link a családnak és a barátoknak"
        ],
        "deadline": "Átadási határidő: 4 hét",
        "cta": "Konzultáció a Highlight csomagról",
        "featured": false
      },
      {
        "badge": "★ Legnépszerűbb • Teljes történet",
        "name": "Full Day",
        "sub": "Highlight + teljes szertartás és beszédek",
        "desc": "A teljes nap mozgóképen: a készülődéstől a buli csúcspontjáig, hogy semmi ne maradjon ki.",
        "items": [
          "3–5 perces highlight film | a nap legfontosabb pillanatai egy tempós összefoglalóban",
          "Teljes szertartás és beszédek | vágott, teljes hosszú verzió, hogy újra hallhasd a fogadalmakat",
          "8–10 óra forgatás | készülődéstől az első táncig veletek vagyok",
          "4K felbontás, online galéria | könnyen megosztható film a családnak és a vendégeknek"
        ],
        "deadline": "Átadási határidő: 4–5 hét",
        "cta": "Konzultáció a Full Day csomagról",
        "featured": true
      },
      {
        "badge": "Teljes élmény",
        "name": "Photo & Film",
        "sub": "A Cozy fotócsomag és a Full Day film együtt",
        "desc": "A teljes nap képen és mozgóképen — egy csapattól, összehangolt stílusban, kedvezőbb áron, mint külön.",
        "items": [
          "Cozy fotócsomag | 10:00-tól teljes napos jelenlét, 300–350 retusált fotó",
          "Full Day film | highlight + teljes szertartás és beszédek, 4K-ban",
          "15 db aznapi (same-day) fotó | még aznap megosztható kedvencek",
          "Egyeztetett forgatási terv | egy csapat, összehangolt kép- és hangulatvilág"
        ],
        "deadline": "Átadási határidő: fotók 1 héten, film 4–5 hét alatt",
        "cta": "Konzultáció a Photo & Film csomagról",
        "featured": false
      }
    ]
  },

  /* GYIK: kérdés és válasz. A válaszban a {badge:KÓD} szöveg kuponjelvényként jelenik meg. */
  "faq": [
    {
      "q": "Mi egyáltalán nem vagyunk fotogének, és feszengünk a kamera előtt. Mit tegyünk?",
      "a": "Ez a legjobb hír, amit mondhattok – a legtöbb pár, akit a portfóliómban láttok, pontosan ugyanígy indult! A „fotogénség” nem egy veleszületett szupererő, hanem a megfelelő légkör eredménye. Az én dolgom nem az, hogy merev pózokba kényszerítselek titeket, hanem az, hogy olyan játékos, laza helyzeteket teremtsek, ahol néhány perc alatt teljesen elfelejtitek, hogy ott a fényképezőgép. Nektek csak egymásra kell figyelnetek, a többit bízzátok rám."
    },
    {
      "q": "Hogyan tudnak spontánnak és természetesnek tűnni a képek, ha közben mégis irányítasz minket?",
      "a": "A természetes pillanatok nem a véletlen művei, hanem a jó előkészítésé. Én nem azt fogom mondani, hogy „nézzetek a kamerába és mosolyogjatok”, hanem apró impulzusokat adok: elindítalak titeket egy sétára, súgok egy vicces feladatot, vagy megkérlek, hogy meséljétek el egymásnak az első randitokat. Én a fényekre és a szögekre figyelek, ti pedig megélitek a pillanatot – így születnek meg a valódi, őszinte nevetések a fotókon."
    },
    {
      "q": "Mi történik, ha az első 10 percben mégis görcsösnek érezzük magunkat?",
      "a": "Ez teljesen normális, sőt, szinte kötelező! Senki sem születik úgy, hogy azonnal profi modellként mozog egy idegen lencse előtt. Pontosan ezért nem kapkodunk az elején: hagyunk időt arra, hogy ráhangolódjunk egymásra, beszélgessünk, nevessünk egy jót, és mire észbe kaptok, már túl is vagytok a kezdeti lámpalázon."
    },
    {
      "q": "Megkaphatjuk a nyers (RAW), retusálatlan fotókat is?",
      "a": "Nyers fájlokat nem adok át, és ennek nagyon egyszerű oka van: a nyers kép olyan, mint egy félkész sütemény tésztája. A fotózás csak a munka fele; a másik fele az a színvilág, fényelés és hangulati utómunka, ami miatt beleszerettetek a képeimbe. Cserébe viszont garantálom, hogy nem használok műanyag, természetellenes bőrretust – ti magatok lesztek a képeken, csak a lehető legszebb fényekben és tónusokban."
    },
    {
      "q": "Ha ennyire laza a hangulat, hogyan biztosítod, hogy a nagy nap fontos pillanatai ne maradjanak le?",
      "a": "A felszabadult stílusom a hangulatteremtésre vonatkozik, a munkámban viszont maximálisan precíz vagyok. A fotózás előtt minden részletet átbeszélünk, közösen átnézzük a forgatókönyvet, és írásos szerződéssel biztosítjuk a kereteket. (ha ezt olvasod, kuponkódot kaptál jegyesfotózásra {badge:LAZA20}). Így a nagy napon nektek már tényleg csak az ünnepléssel kell foglalkoznotok."
    },
    {
      "q": "Hogyan tudjuk lefoglalni a dátumot, és mi a következő lépés?",
      "a": "Írjatok nekem pár sort magatokról és a tervezett időpontról! Ezután egy kötetlen online vagy személyes kávézás mellett megismerkedünk, hogy lássuk, megvan-e köztünk az a bizonyos kémia. Ha mindketten úgy érezzük, hogy szuper lesz a közös munka, a szerződés aláírásával és a foglaló rendezésével hivatalosan is beírjuk a dátumot a naptárba."
    }
  ],

  "gallery": [
    "images/munkaim-01.jpg",
    "images/munkaim-02.jpg",
    "images/munkaim-03.jpg",
    "images/munkaim-04.jpg",
    "images/munkaim-05.jpg",
    "images/munkaim-06.jpg",
    "images/munkaim-07.jpg",
    "images/munkaim-08.jpg",
    "images/munkaim-09.jpg",
    "images/munkaim-10.jpg",
    "images/munkaim-11.jpg",
    "images/munkaim-12.jpg",
    "images/munkaim-13.jpg",
    "images/munkaim-14.jpg",
    "images/munkaim-15.jpg",
    "images/munkaim-16.jpg",
    "images/munkaim-17.jpg",
    "images/munkaim-18.jpg",
    "images/munkaim-19.jpg",
    "images/munkaim-20.jpg",
    "images/munkaim-21.jpg",
    "images/munkaim-22.jpg",
    "images/munkaim-23.jpg",
    "images/munkaim-24.jpg",
    "images/munkaim-25.jpg"
  ],

  "films": [
    { "id": "JdgyczX5cW4", "title": "Eszti & Gergő esküvői film" },
    { "id": "T_oWAhvu1To", "title": "Eszti & Dávid esküvői film" },
    { "id": "izqVEyMYM1A", "title": "Angi & Peti esküvői film" },
    { "id": "jxtp_IVGJyc", "title": "Noémi & Andris esküvői film" },
    { "id": "K90uQqhpC90", "title": "Noémi & Dávid esküvői film" }
  ],

  "reviews": [
    {
      "coupleName": "Anna & Samu",
      "weddingMeta": "Esküvői visszajelzés",
      "category": "Esküvő",
      "rating": 5,
      "photoUrl": "images/reviews/01-anna-samu.jpg",
      "pullQuote": "„Amikor megkaptuk a galériát, szó szerint újraéltük az egész esküvőt.”",
      "fullText": "Barni fotózott az esküvőnkön, és minden apró részletet olyan figyelemmel őrzött meg, hogy azonnal visszajött a nap igazi hangulata. Rengeteg képet kaptunk — ami azoknak, akik imádják újra és újra visszanézni a nagy napot, igazi kincs. Kreatív, ötletes fotós, aki nem a megszokott, sablonos képeket adja vissza, hanem valódi, élő emlékeket. Szívből ajánlom mindenkinek!",
      "featured": true
    },
    {
      "coupleName": "Bori & Gyuri",
      "weddingMeta": "Polgári esküvő & kreatív fotózás",
      "category": "Esküvő",
      "rating": 5,
      "photoUrl": "images/reviews/02-bori-gyuri.jpg",
      "pullQuote": "„A polgári esküvőnk kreatív fotózása alatt a verőfényes napsütést és az éles fényeket finom, visszafogott színárnyalatokkal csendesítették le — egészen különleges végeredmény lett.”",
      "fullText": "Amióta ismerem, Barni tele van klassz ötletekkel és kreatív megoldásokkal, és nagyon könnyű vele együttműködni. A fotós párjával, Ráhellel együtt kísérték a polgári esküvőnket; a képi világuk, a nyugodt, oldott hangulat és a figyelmességük végig azt éreztette, hogy a legjobb kezekben vagyunk. Hálásak vagyunk ezekért az őszinte pillanatokért!",
      "featured": true
    },
    {
      "coupleName": "Noémi & Kornél",
      "weddingMeta": "Esküvői visszajelzés",
      "category": "Esküvő",
      "rating": 5,
      "photoUrl": "images/reviews/03-noemi-kornel.jpg",
      "pullQuote": "„Senkit ne tévesszen meg Barni fiatalsága: szívvel-lélekkel, teljes profizmussal és odaadással vezette végig az esküvőnk napját.”",
      "fullText": "A férjemmel egyáltalán nem bántuk meg, hogy őt kértük fel esküvői fotósnak. Már a jelenléte és a kedvessége is sokat adott a naphoz, a végeredmény pedig minden várakozásunkat felülmúlta. Nem fogtok benne csalódni — szívből ajánljuk!",
      "featured": true
    },
    {
      "coupleName": "Tina & Ale",
      "weddingMeta": "Esküvői visszajelzés",
      "category": "Esküvő",
      "rating": 5,
      "photoUrl": "images/reviews/04-tina-ale.jpg",
      "pullQuote": "„A vonaton, munkába menet néztem meg a képeket, és azóta is fülig ér a szám.”",
      "fullText": "Olyan hihetetlenül jól kaptad el a pillanatokat, hogy tényleg óriási ajándék számunkra, amit készítettél. Igazi, szívből jövő, profi munka — hálásak vagyunk minden egyes képért!",
      "featured": false
    },
    {
      "coupleName": "Anna & Domi",
      "weddingMeta": "Esküvői visszajelzés",
      "category": "Esküvő",
      "rating": 5,
      "photoUrl": "images/reviews/05-anna-domi.jpg",
      "pullQuote": "„Azt hiszem, mindent elmond a munkájáról, hogy a képei lettek az új profilképeink.”",
      "fullText": "A feleségemmel mindenkinek csak ajánlani tudjuk Barnit. Precíz, remek érzékkel szúrja ki a legjobb pillanatokat, és mindig szép, igényes helyszíneket választ. Bármikor is találkoztunk, profi és magabiztos volt.",
      "featured": false
    },
    {
      "coupleName": "Angi & Peti",
      "weddingMeta": "Fotó & videó visszajelzés",
      "category": "Esküvő",
      "rating": 5,
      "photoUrl": "images/reviews/06-angi-peti.jpg",
      "pullQuote": "„Barna és a kamera összetartoznak: ha meglát egy megörökítésre érdemes pillanatot, biztosan lencsevégre kapja.”",
      "fullText": "Kreatívan és profin bánik a szögekkel és a fényviszonyokkal, a fotóin és videóin pedig pontosan azok az érzelmek köszönnek vissza, amelyek a nagy napot igazán különlegessé tették.",
      "featured": false
    },
    {
      "coupleName": "Blanka & Gábor",
      "weddingMeta": "Esküvői visszajelzés",
      "category": "Esküvő",
      "rating": 5,
      "photoUrl": "",
      "pullQuote": "„Nemcsak a képek minőségéért volt felelős, hanem azért a felszabadult hangulatért is, ami a fotózás alatt végig kísért minket.”",
      "fullText": "A kommunikáció végig gördülékeny volt Barni kedves, előzékeny személyisége miatt. Olyan értékes anyagot kaptunk tőle, amit mindig öröm lesz újra elővenni és végignézni.",
      "featured": false
    },
    {
      "coupleName": "Judit & Ruben",
      "weddingMeta": "Esküvői fotó & videó",
      "category": "Esküvő",
      "rating": 5,
      "photoUrl": "images/reviews/08-judit-ruben.jpg",
      "pullQuote": "„Öröm volt veled dolgozni — a videók pedig olyan szuperek lettek, hogy még sokszor fogjuk őket visszanézni.”",
      "fullText": "Köszönjük, hogy ilyen odafigyeléssel és örömmel voltál velünk az esküvőnkön. Igazi, örök emléket adtál a kezünkbe.",
      "featured": false
    },
    {
      "coupleName": "Noémi & Andris",
      "weddingMeta": "Esküvői videó visszajelzés",
      "category": "Esküvő",
      "rating": 5,
      "photoUrl": "",
      "pullQuote": "„Nem tudom, hogyan csináltad, de a videó profi lett, és tökéletesen visszaadja a boldogságunkat.”",
      "fullText": "Nagyon szépen elkaptad a pillanatokat — ráadásul közben kifejezetten vicces is volt, így még jobb élmény volt átélni. Hálásak vagyunk érte!",
      "featured": false
    }
  ]
};
