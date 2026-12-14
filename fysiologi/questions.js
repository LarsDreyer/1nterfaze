// IDR 131 Fysiologi - 150 flervalgsspørsmål vektet etter undervisningsplanen
const QUESTIONS = [
  {
    "topic": "Celler og vev",
    "sessions": "Økt 1 (1 økt)",
    "question": "Hva består cytoplasma i en menneskecelle hovedsakelig av?",
    "options": [
      "Kun cellekjernen og arvestoffet DNA",
      "Cytosol (cellevæske) samt organellene som ligger i den",
      "Et dobbelt lag av fosfolipider som omgir hele cellen",
      "Kun mitokondrier og ribosomer uten væske"
    ],
    "correctIndex": 1,
    "explanation": "Cytoplasma omfatter alt inne i cellen utenfor cellekjernen, det vil si både cellevæsken (cytosol) og celleorganellene."
  },
  {
    "topic": "Celler og vev",
    "sessions": "Økt 1 (1 økt)",
    "question": "Hvilken celleorganelle har som hovedoppgave å produsere mesteparten av cellens ATP gjennom aerob energiomsetning?",
    "options": [
      "Ribosomene",
      "Golgiapparatet",
      "Mitokondriene",
      "Lysosomene"
    ],
    "correctIndex": 2,
    "explanation": "Mitokondriene er cellens 'kraftverk' hvor sitronsyresyklus og elektrontransportkjeden foregår og danner store mengder ATP."
  },
  {
    "topic": "Celler og vev",
    "sessions": "Økt 1 (1 økt)",
    "question": "Hva er hovedfunksjonen til ribosomene i en celle?",
    "options": [
      "Proteinsyntese (sette sammen aminosyrer til proteiner)",
      "Nedbrytning av avfallsstoffer og utslitte organeller",
      "Lagring av kalsiumioner i muskelceller",
      "Produksjon av steroidhormoner og kolesterol"
    ],
    "correctIndex": 0,
    "explanation": "Ribosomene leser av mRNA og kobler sammen aminosyrer til polypeptidkjeder (proteiner)."
  },
  {
    "topic": "Celler og vev",
    "sessions": "Økt 1 (1 økt)",
    "question": "Hva menes med osmose over en halvgjennomtrengelig cellemembran?",
    "options": [
      "Aktiv transport av natriumioner mot konsentrasjonsgradienten",
      "Netto bevegelse av vannmolekyler fra et område med lav konsentrasjon av oppløste stoffer til et område med høy konsentrasjon",
      "Passiv transport av glukose gjennom transportproteiner",
      "Eksocytose av vesikler ut gjennom cellemembranen"
    ],
    "correctIndex": 1,
    "explanation": "Osmose er diffusjon av vann over en semipermeabel membran mot det området som har høyest konsentrasjon av osmotisk aktive partikler."
  },
  {
    "topic": "Celler og vev",
    "sessions": "Økt 1 (1 økt)",
    "question": "Hvordan er cellemembranen i hovedsak bygget opp?",
    "options": [
      "Et enkelt lag av cellulose og glykogen",
      "Et dobbelt lag av fosfolipider med innfelte proteiner og kolesterol",
      "En stiv vegg av kollagenfibre og kalsiumsalter",
      "Et nettverk av aktin- og myosinfilamenter"
    ],
    "correctIndex": 1,
    "explanation": "Cellemembranen består av et fosfolipid-dobbeltlag (hydrofile hoder utover, hydrofobe haler innover) med transportproteiner, reseptorer og kolesterol."
  },
  {
    "topic": "Celler og vev",
    "sessions": "Økt 1 (1 økt)",
    "question": "Hvilken mekanisme krever direkte forbruk av energi (ATP) ved transport over cellemembranen?",
    "options": [
      "Enkel diffusjon av oksygen (O₂)",
      "Osmose av vann gjennom akvaporiner",
      "Primær aktiv transport som natrium-kalium-pumpen (Na⁺/K⁺-pumpen)",
      "Fasilitert diffusjon av glukose via GLUT4"
    ],
    "correctIndex": 2,
    "explanation": "Aktiv transport flytter stoffer mot deres konsentrasjonsgradient og krever energi fra spaltning av ATP, slik som Na⁺/K⁺-pumpen gjør."
  },
  {
    "topic": "Celler og vev",
    "sessions": "Økt 1 (1 økt)",
    "question": "Hva er den viktigste oppgaven til DNA i cellekjernen?",
    "options": [
      "Å fungere som cellens umiddelbare energilager under sprint",
      "Å bære den genetiske oppskriften for oppbygning av cellens proteiner og styre cellens aktivitet",
      "Å frakte oksygen fra lungene til muskelvevet",
      "Å bryte ned melkesyre til pyruvat i cytosol"
    ],
    "correctIndex": 1,
    "explanation": "DNA inneholder genene som koder for hvilke proteiner og enzymer cellen skal produsere, og overfører arvematerialet ved celledeling."
  },
  {
    "topic": "Celler og vev",
    "sessions": "Økt 1 (1 økt)",
    "question": "Hvilken av følgende makromolekylgrupper utgjør hovedbyggesteinene i enzymer, reseptorer og kontraktile filamenter?",
    "options": [
      "Triglyserider",
      "Polysakkarider",
      "Proteiner",
      "Nukleinsyrer"
    ],
    "correctIndex": 2,
    "explanation": "Proteiner (bygget av aminosyrer) utgjør enzymer, membranreseptorer, transportkanaler og strukturelle/kontraktile proteiner som aktin og myosin."
  },
  {
    "topic": "Muskelsystemet",
    "sessions": "Økt 2–3 (2 økter)",
    "question": "Hvilket utsagn skiller skjelettmuskelvev fra glatt muskelvev og hjertemuskelvev?",
    "options": [
      "Skjelettmuskelvev mangler tverrstripning og styres autonomt",
      "Skjelettmuskelvev er tverrstripet, har mange cellekjerner per fiber og er viljestyrt",
      "Skjelettmuskelvev har innskuddsskiver (gap junctions) mellom alle celler",
      "Skjelettmuskelvev finnes primært i blodårevegger og tarmkanalen"
    ],
    "correctIndex": 1,
    "explanation": "Skjelettmuskelfibre er lange, sylindriske, flerkjernede, tverrstripete og styres av det somatiske (viljestyrte) nervesystemet."
  },
  {
    "topic": "Muskelsystemet",
    "sessions": "Økt 2–3 (2 økter)",
    "question": "Hva avgrenser én sarkomer i en myofibrill?",
    "options": [
      "M-linjen på hver side",
      "Z-skivene (Z-linjene) på hver side",
      "Sarkolemma og T-tubuli",
      "A-båndet alene"
    ],
    "correctIndex": 1,
    "explanation": "En sarkomer er den minste funksjonelle kontraktile enheten i en muskelfiber og ligger mellom to Z-skiver."
  },
  {
    "topic": "Muskelsystemet",
    "sessions": "Økt 2–3 (2 økter)",
    "question": "Hva skjer med lengden på aktin- og myosinfilamentene når en sarkomer forkortes under konsentrisk arbeid?",
    "options": [
      "Myosinfilamentene blir kortere mens aktinfilamentene forblir like lange",
      "Aktinfilamentene blir kortere mens myosinfilamentene forblir like lange",
      "Verken aktin- eller myosinfilamentene endrer lengde; de glir over hverandre",
      "Begge filamenttypene forkortes med ca. 50 %"
    ],
    "correctIndex": 2,
    "explanation": "Ifølge glidende-filament-teorien endrer ikke selve proteinfilamentene lengde – myosinhodene trekker aktinfilamentene inn mot midten av sarkomeren (M-linjen)."
  },
  {
    "topic": "Muskelsystemet",
    "sessions": "Økt 2–3 (2 økter)",
    "question": "Hvilken rolle har kalsiumioner (Ca²⁺) når et aksjonspotensial sprer seg ned i T-tubuli?",
    "options": [
      "Ca²⁺ binder seg direkte til myosin og spalter ATP",
      "Ca²⁺ frigjøres fra sarkoplasmatisk retikulum (SR) og binder seg til troponin, slik at tropomyosin flytter seg og avdekker bindingssetene på aktin",
      "Ca²⁺ pumper natrium ut av muskelcellen for å starte repolarisering",
      "Ca²⁺ bryter ned acetylkolin i synapsespalten"
    ],
    "correctIndex": 1,
    "explanation": "Spenningsendringen i T-tubuli åpner Ca²⁺-kanaler i SR. Ca²⁺ binder til troponin, som trekker tropomyosin bort fra myosinbindingssetene på aktin."
  },
  {
    "topic": "Muskelsystemet",
    "sessions": "Økt 2–3 (2 økter)",
    "question": "Hvilke to hovedoppgaver har ATP i selve tverrbrosyklusen i en muskelcelle?",
    "options": [
      "ATP åpner Na⁺-kanaler i endeplaten og lagrer oksygen",
      "ATP binder til myosinhodet slik at bindingen til aktin brytes, og spaltning av ATP tilfører energi slik at myosinhodet spennes/retter seg opp igjen",
      "ATP binder til troponin og skyver tropomyosin tilbake over aktin",
      "ATP omdanner type 2x-fibre til type 1-fibre under arbeid"
    ],
    "correctIndex": 1,
    "explanation": "Uten nytt ATP forblir myosinhodet låst til aktin (dødsstivhet/rigor). Spaltning av ATP gir energien til å spenne myosinhodet før neste tak, i tillegg til å drive Ca²⁺-pumpene i SR."
  },
  {
    "topic": "Muskelsystemet",
    "sessions": "Økt 2–3 (2 økter)",
    "question": "Hvordan avslutter en skjelettmuskel kontraksjonen og slapper av igjen?",
    "options": [
      "Kalsiumioner (Ca²⁺) diffunderer passivt ut gjennom cellemembranen",
      "Ca²⁺ pumpes aktivt tilbake inn i sarkoplasmatisk retikulum (SR), Ca²⁺ løsner fra troponin, og tropomyosin dekker igjen bindingssetene på aktin",
      "Myosinhodene løses opp i cytosol",
      "Acetylkolin strømmer inn i T-tubuli og blokkerer aktin"
    ],
    "correctIndex": 1,
    "explanation": "Når nervesignalene opphører, pumper ATP-drevne Ca²⁺-pumper kalsium tilbake i SR. Dermed faller Ca²⁺ av troponin og tropomyosin blokkerer aktin igjen."
  },
  {
    "topic": "Muskelsystemet",
    "sessions": "Økt 2–3 (2 økter)",
    "question": "Hvilken egenskap kjennetegner muskelfibertype 1 sammenlignet med type 2x?",
    "options": [
      "Svært høy kontraksjonshastighet og få mitokondrier",
      "Lav kontraksjonshastighet, mange mitokondrier, høy kapillærtetthet og svært høy utholdenhet",
      "Høyest kraftutvikling per tverrsnittsareal og primært anaerob energiomsetning",
      "Rekrutteres kun ved maksimal eksentrisk belastning"
    ],
    "correctIndex": 1,
    "explanation": "Type 1-fibre (langsomme oksidative) har høy tetthet av mitokondrier, kapillærer og myoglobin, lav trettbarhet, men lavere forkortningshastighet."
  },
  {
    "topic": "Muskelsystemet",
    "sessions": "Økt 2–3 (2 økter)",
    "question": "Hva kjennetegner muskelfibertype 2a?",
    "options": [
      "Langsom kontraksjon og null evne til glykolyse",
      "Hurtig kontraksjon kombinert med både god aerob kapasitet (mange mitokondrier/kapillærer) og høy anaerob kapasitet",
      "Utelukkende anaerob energiomsetning og utmattelse etter 2 sekunder",
      "Finnes bare i hjertemuskulaturen"
    ],
    "correctIndex": 1,
    "explanation": "Type 2a-fibre er hurtige oksidativ-glykolytiske fibre som utvikler stor kraft raskt, samtidig som de har relativt mange mitokondrier og kapillærer."
  },
  {
    "topic": "Muskelsystemet",
    "sessions": "Økt 2–3 (2 økter)",
    "question": "Hva kjennetegner muskelfibertype 2x (tidligere ofte kalt 2b i humanfysiologi)?",
    "options": [
      "Svært rask kontraksjon, stor kraftutvikling, få mitokondrier/kapillærer og rask trettbarhet",
      "Langsom kontraksjon og ekstremt høyt myoglobininnhold",
      "Rekrutteres alltid først ved lavintensiv gange",
      "Bruker utelukkende fettsyrer som energikilde"
    ],
    "correctIndex": 0,
    "explanation": "Type 2x-fibre har høyest ATPase-aktivitet og kontraksjonshastighet, stor kraftutvikling, men lav aerob kapasitet og blir fort trette."
  },
  {
    "topic": "Muskelsystemet",
    "sessions": "Økt 2–3 (2 økter)",
    "question": "På hvilke to hovedmåter regulerer nervesystemet kraftutviklingen i en skjelettmuskel?",
    "options": [
      "Ved å endre lengden på myosinfilamentene og temperaturen i blodet",
      "Ved rekruttering av antall motoriske enheter og ved å regulere fyringsfrekvensen (impulsfrekvensen) til de motoriske enhetene",
      "Ved å skille ut adrenalin direkte i synapsespalten og øke blodtrykket",
      "Ved å øke antall cellekjerner og endre pH i sarkoplasmatisk retikulum"
    ],
    "correctIndex": 1,
    "explanation": "Muskelkraften styres av rekruttering (Hennemans størrelsesprinsipp: små type 1 først, deretter 2a og 2x) og frekvensregulering (summasjon/tetanus)."
  },
  {
    "topic": "Muskelsystemet",
    "sessions": "Økt 2–3 (2 økter)",
    "question": "Hva innebærer størrelsesprinsippet (Hennemans prinsipp) ved rekruttering av motoriske enheter?",
    "options": [
      "Store motoriske enheter (type 2x) rekrutteres alltid først for å spare energi",
      "Små motoriske enheter (type 1) med lav terskel rekrutteres først, og ved økende kraftbehov kobles større enheter (type 2a, deretter 2x) inn",
      "Alle motoriske enheter i en muskel er alltid aktive samtidig",
      "Rekrutteringsrekkefølgen bestemmes av muskelens lengde"
    ],
    "correctIndex": 1,
    "explanation": "Små alfamotornevroner (som innerverer type 1-fibre) har lavest aktiveringsterskel og rekrutteres først; større enheter kobles inn når kraftkravet stiger."
  },
  {
    "topic": "Muskelsystemet",
    "sessions": "Økt 2–3 (2 økter)",
    "question": "Hva menes med eksentrisk muskelarbeid?",
    "options": [
      "Muskelen utvikler kraft mens den forkortes",
      "Muskelen utvikler kraft uten at lengden endres",
      "Muskelen utvikler kraft (bremser) mens den forlenges av en ytre kraft",
      "Muskelen er helt avslappet mens leddet beveges passivt"
    ],
    "correctIndex": 2,
    "explanation": "Ved eksentrisk arbeid er den ytre belastningen større enn muskelens utviklede kraft, slik at muskelen strekkes mens den bremser bevegelsen (f.eks. nedoverbakke eller senkefasen i knebøy)."
  },
  {
    "topic": "Muskelsystemet",
    "sessions": "Økt 2–3 (2 økter)",
    "question": "Hva viser Hill's kurve (kraft–hastighetskurven) for konsentrisk muskelarbeid?",
    "options": [
      "Jo høyere forkortningshastighet, desto høyere maksimal kraft kan muskelen utvikle",
      "Jo høyere forkortningshastighet, desto lavere maksimal kraft kan muskelen utvikle",
      "Maksimal kraft er uavhengig av forkortningshastigheten",
      "Type 1-fibre utvikler høyere kraft enn type 2-fibre ved høye hastigheter"
    ],
    "correctIndex": 1,
    "explanation": "Ved høy forkortningshastighet rekker færre myosinhoder å danne kraftproduserende tverrbroer samtidig, slik at kraften synker."
  },
  {
    "topic": "Muskelsystemet",
    "sessions": "Økt 2–3 (2 økter)",
    "question": "Hvordan er maksimal kraftutvikling ved isometrisk, konsentrisk og eksentrisk muskelarbeid sammenlignet med hverandre (ifølge Hill's kurve)?",
    "options": [
      "Konsentrisk > Isometrisk > Eksentrisk",
      "Isometrisk > Eksentrisk > Konsentrisk",
      "Eksentrisk > Isometrisk > Konsentrisk",
      "Alle tre arbeidsformer gir nøyaktig samme maksimale kraft"
    ],
    "correctIndex": 2,
    "explanation": "Maksimal eksentrisk kraft er høyere enn maksimal isometrisk kraft (100 %), som igjen er høyere enn konsentrisk kraft ved enhver forkortningshastighet > 0."
  },
  {
    "topic": "Muskelsystemet",
    "sessions": "Økt 2–3 (2 økter)",
    "question": "Hva står forkortelsen DOMS for, og hva er den viktigste utløsende årsaken?",
    "options": [
      "Direct Oxygen Muscle Supply – skyldes for lavt oksygenopptak under sprint",
      "Delayed Onset Muscle Soreness (forsinket treningsømhet) – skyldes mikroskopiske skader i muskelfibre og bindevev, spesielt etter uvant eksentrisk arbeid",
      "Dynamic Overload Muscle Spasm – skyldes akutt mangel på natrium i blodet",
      "Decreased Oxidative Metabolism Syndrome – skyldes opphopning av melkesyre etter 48 timer"
    ],
    "correctIndex": 1,
    "explanation": "DOMS oppstår typisk 24–72 timer etter uvant eller tungt eksentrisk muskelarbeid og skyldes mekaniske mikroskader i sarkomerer/Z-skiver og påfølgende inflammasjonsrespons, ikke melkesyre."
  },
  {
    "topic": "Muskelsystemet",
    "sessions": "Økt 2–3 (2 økter)",
    "question": "Hva utgjør en 'motorisk enhet'?",
    "options": [
      "En hel skjelettmuskel og dens sener",
      "Ett alfamotornevron og alle muskelfibrene dette nevronet innerverer",
      "Én enkelt sarkomer mellom to Z-skiver",
      "Alle motoriske nerveceller i ryggmargen"
    ],
    "correctIndex": 1,
    "explanation": "En motorisk enhet består av én motorisk nervecelle (alfamotornevron) og samtlige muskelfibre som mottar signaler fra den. Alle fibrene i en enhet er av samme fibertype."
  },
  {
    "topic": "Muskelsystemet",
    "sessions": "Økt 2–3 (2 økter)",
    "question": "Hvorfor gir eksentrisk muskelarbeid høyere maksimal kraft enn konsentrisk arbeid ifølge fysiologisk teori?",
    "options": [
      "Fordi det krever dobbelt så mye ATP per tverrbro",
      "Fordi ytre krefter strekker elastiske strukturer (bl.a. titin) og belaster eksisterende tverrbroer mekanisk før de rives løs",
      "Fordi kun type 1-fibre brukes ved eksentrisk arbeid",
      "Fordi kalsiumnivået i SR faller til null"
    ],
    "correctIndex": 1,
    "explanation": "Under eksentrisk strekk bidrar både mekanisk belastning av tverrbroene og passive elastiske elementer (som titin) til å øke den totale spenningen."
  },
  {
    "topic": "Respirasjonssystemet",
    "sessions": "Økt 4 & 6 (2 økter)",
    "question": "Hva er de to hovedoppgavene til respirasjonssystemet?",
    "options": [
      "Å pumpe blod til musklene og regulere blodsukkeret",
      "Å tilføre blodet oksygen (O₂) fra luften og fjerne karbondioksid (CO₂) fra blodet",
      "Å bryte ned glukose til pyruvat og lagre glykogen",
      "Å produsere røde blodceller og antistoffer"
    ],
    "correctIndex": 1,
    "explanation": "Respirasjonssystemets hovedoppgave er gassutveksling: opptak av O₂ til blodet og utskillelse av CO₂ fra blodet (samt bidra til syre-base-regulering)."
  },
  {
    "topic": "Respirasjonssystemet",
    "sessions": "Økt 4 & 6 (2 økter)",
    "question": "Hvor i luftveiene foregår selve gassutvekslingen mellom luft og blod?",
    "options": [
      "I luftrøret (trachea) og hovedbronkiene",
      "I svelget (pharynx) og strupehodet (larynx)",
      "I lungeblærene (alveolene) og kapillærene som omslutter dem",
      "I nesehulen og bihulene"
    ],
    "correctIndex": 2,
    "explanation": "Alveolene har ekstremt tynne vegger (ett cellelag) og er omgitt av et tett kapillærnettverk, noe som muliggjør rask diffusjon av O₂ og CO₂."
  },
  {
    "topic": "Respirasjonssystemet",
    "sessions": "Økt 4 & 6 (2 økter)",
    "question": "Hvorfor regnes en rolig utånding (ekspirasjon) i hvile som en passiv prosess?",
    "options": [
      "Fordi bukmusklene trekker seg kraftig sammen",
      "Fordi mellomgulvet (diafragma) og de ytre mellomribbeinsmusklene slapper av, og lungene og brystkassen trekker seg sammen av egen elastisitet",
      "Fordi lungene pumper luft ut ved hjelp av flimmerhår",
      "Fordi undertrykket i brysthulen øker ytterligere"
    ],
    "correctIndex": 1,
    "explanation": "I hvile skjer innånding aktivt ved kontraksjon av diafragma og ytre interkostalmuskler. Når disse slapper av, sørger elastiske krefter i lungevevet for passiv utånding."
  },
  {
    "topic": "Respirasjonssystemet",
    "sessions": "Økt 4 & 6 (2 økter)",
    "question": "Hva skjer med trykket i alveolene når brystkassen utvider seg under innånding?",
    "options": [
      "Trykket i alveolene blir høyere enn atmosfæretrykket",
      "Trykket i alveolene blir lavere enn atmosfæretrykket (undertrykk), slik at luft strømmer inn i lungene",
      "Trykket i alveolene forblir helt uendret",
      "Trykket i alveolene faller til 0 mmHg"
    ],
    "correctIndex": 1,
    "explanation": "Når brysthulens volum øker, faller trykket i lungene rett under atmosfæretrykket (ca. -1 til -2 mmHg i hvile), og luft strømmer inn."
  },
  {
    "topic": "Respirasjonssystemet",
    "sessions": "Økt 4 & 6 (2 økter)",
    "question": "Hvilken mekanisme driver gassutvekslingen av O₂ og CO₂ mellom alveolene og lungekapillærene?",
    "options": [
      "Aktiv transport ved hjelp av ATP",
      "Passiv diffusjon drevet av forskjeller i partialtrykk (trykkgradienter)",
      "Osmose gjennom akvaporiner",
      "Endocytose i de røde blodcellene"
    ],
    "correctIndex": 1,
    "explanation": "Både O₂ og CO₂ beveger seg ved enkel diffusjon fra høyere til lavere partialtrykk over den respiratoriske membranen."
  },
  {
    "topic": "Respirasjonssystemet",
    "sessions": "Økt 4 & 6 (2 økter)",
    "question": "Hva er det omtrentlige partialtrykket av oksygen (pO₂) i alveoleluften sammenlignet med venøst blod som ankommer lungekapillærene?",
    "options": [
      "Alveoler: ca. 40 mmHg, venøst blod: ca. 100 mmHg",
      "Alveoler: ca. 100–105 mmHg, venøst blod: ca. 40 mmHg",
      "Alveoler: ca. 46 mmHg, venøst blod: ca. 40 mmHg",
      "Alveoler: ca. 160 mmHg, venøst blod: ca. 150 mmHg"
    ],
    "correctIndex": 1,
    "explanation": "pO₂ i alveolene er ca. 100–105 mmHg, mens pO₂ i veneblodet fra kroppen er ca. 40 mmHg. Trykkforskjellen på ~60 mmHg driver O₂ raskt inn i blodet."
  },
  {
    "topic": "Respirasjonssystemet",
    "sessions": "Økt 4 & 6 (2 økter)",
    "question": "Hva menes med begrepet 'tidevolum' (TV)?",
    "options": [
      "Den maksimale mengden luft man kan puste ut etter en maksimal innånding",
      "Mengden luft som pustes inn og ut i hvert vanlige åndedrag i hvile (ca. 0,5 liter)",
      "Luften som alltid blir igjen i lungene etter maksimal utånding",
      "Den totale lungekapasiteten minus vitalkapasiteten"
    ],
    "correctIndex": 1,
    "explanation": "Tidevolumet er volumet av ett normalt åndedrag i hvile, vanligvis rundt 0,5 liter (500 ml)."
  },
  {
    "topic": "Respirasjonssystemet",
    "sessions": "Økt 4 & 6 (2 økter)",
    "question": "Hvordan defineres lungens 'vitalkapasitet' (VC)?",
    "options": [
      "Tidevolum + residualvolum",
      "Summen av inspiratorisk reservevolum, tidevolum og ekspiratorisk reservevolum (maksimal luftmengde man kan puste ut etter maksimal innånding)",
      "Kun det inspiratoriske reservevolumet",
      "Total lungekapasitet inkludert residualvolumet"
    ],
    "correctIndex": 1,
    "explanation": "Vitalkapasiteten (ca. 4,5–5 liter) er den største mengden luft som kan ventileres ut etter en maksimal innånding (IRV + TV + ERV)."
  },
  {
    "topic": "Respirasjonssystemet",
    "sessions": "Økt 4 & 6 (2 økter)",
    "question": "Hva er 'residualvolumet' (RV) i lungene?",
    "options": [
      "Den ekstra luften man kan trekke inn utover et normalt åndedrag",
      "Den mengden luft som alltid blir stående igjen i lungene selv etter en maksimal utånding (ca. 1–1,5 liter)",
      "Luften som befinner seg i nesehulen",
      "Forskjellen mellom minuttventilasjon i hvile og under arbeid"
    ],
    "correctIndex": 1,
    "explanation": "Residualvolumet hindrer at alveolene klapper helt sammen og sikrer kontinuerlig gassutveksling også mellom åndedragene."
  },
  {
    "topic": "Respirasjonssystemet",
    "sessions": "Økt 4 & 6 (2 økter)",
    "question": "Hvor i sentralnervesystemet ligger respirasjonssenteret som styrer pusterytmen?",
    "options": [
      "I lillehjernen (cerebellum)",
      "I hjernestammen (nærmere bestemt den forlengede marg / medulla oblongata og pons)",
      "I pannelappen i storehjernen",
      "I hypofysens baklapp"
    ],
    "correctIndex": 1,
    "explanation": "Respirasjonssenteret ligger i hjernestammen (medulla oblongata og pons) og sender rytmiske impulser til pustemuskulaturen."
  },
  {
    "topic": "Respirasjonssystemet",
    "sessions": "Økt 4 & 6 (2 økter)",
    "question": "Hvilken kjemisk faktor i blodet/cerebrospinalvæsken gir den kraftigste stimuleringen av respirasjonssenteret i hvile og moderat arbeid?",
    "options": [
      "Et lite fall i blodets oksygeninnhold",
      "Økt nivå av CO₂ (som fører til økt konsentrasjon av H⁺-ioner / lavere pH)",
      "Økt konsentrasjon av glukose i blodet",
      "Økt mengde røde blodceller"
    ],
    "correctIndex": 1,
    "explanation": "Sentrale kjemoreseptorer i hjernestammen er ekstremt følsomme for økning i CO₂ (via dannelse av H⁺ og fall i pH i cerebrospinalvæsken)."
  },
  {
    "topic": "Respirasjonssystemet",
    "sessions": "Økt 4 & 6 (2 økter)",
    "question": "Hvorfor er oksygenets dissosiasjonskurve S-formet (sigmoid), og hva betyr den flate øvre delen ved pO₂ rundt 80–100 mmHg?",
    "options": [
      "At hemoglobin ikke klarer å binde oksygen i lungene",
      "At hemoglobin er nesten fullstendig mettet (97–98 %) med O₂ i lungene selv om pO₂ i luften faller noe (f.eks. i moderat høyde)",
      "At oksygen aldri avgis i musklene",
      "At hvert hemoglobinmolekyl kun kan binde ett oksygenmolekyl"
    ],
    "correctIndex": 1,
    "explanation": "Den flate toppen av dissosiasjonskurven fungerer som en sikkerhetsmargin slik at arterieblodet holder nær maksimal O₂-metning selv ved moderate fall i alveolært pO₂."
  },
  {
    "topic": "Respirasjonssystemet",
    "sessions": "Økt 4 & 6 (2 økter)",
    "question": "Hva skjer med oksygenets dissosiasjonskurve når pH synker, CO₂ øker og temperaturen stiger i arbeidende muskulatur (Bohr-effekten)?",
    "options": [
      "Kurven forskyves mot venstre, og hemoglobin holder hardere på oksygenet",
      "Kurven forskyves mot høyre, noe som reduserer hemoglobinets affinitet for O₂ slik at mer oksygen frigis til muskelcellene",
      "Kurven blir helt rett og uavhengig av partialtrykk",
      "Hemoglobin mister evnen til å binde jern"
    ],
    "correctIndex": 1,
    "explanation": "Høyreforskyvning av dissosiasjonskurven (Bohr-effekten) gjør at hemoglobin lettere slipper oksygenet der behovet er størst – i varm, aktiv muskulatur med lav pH og høy CO₂."
  },
  {
    "topic": "Respirasjonssystemet",
    "sessions": "Økt 4 & 6 (2 økter)",
    "question": "Hvordan fraktes mesteparten av karbondioksidet (CO₂) i blodet fra musklene til lungene?",
    "options": [
      "Bundet til jernatomene i hemoglobin",
      "Omdannet til bikarbonationer (HCO₃⁻) i blodplasma (ca. 70 %)",
      "Fysisk oppløst som gassbobler i plasma (ca. 95 %)",
      "Bundet til blodplatene"
    ],
    "correctIndex": 1,
    "explanation": "Rundt 70 % av CO₂ fraktes som bikarbonat (HCO₃⁻), ca. 20–23 % bundet til proteindelen av hemoglobin, og ca. 7–10 % fysisk oppløst i plasma."
  },
  {
    "topic": "Respirasjonssystemet",
    "sessions": "Økt 4 & 6 (2 økter)",
    "question": "Hvor mange oksygenmolekyler (O₂) kan ett fullt mettet hemoglobinmolekyl binde?",
    "options": [
      "1 oksygenmolekyl",
      "2 oksygenmolekyler",
      "4 oksygenmolekyler (ett til hvert av de fire jernatomene i hemgruppene)",
      "8 oksygenmolekyler"
    ],
    "correctIndex": 2,
    "explanation": "Hemoglobin består av fire globinkjeder med hver sin hemgruppe som inneholder ett jernatom (Fe²⁺), og binder dermed opptil 4 O₂-molekyler (1,34 ml O₂ per gram Hb)."
  },
  {
    "topic": "Respirasjonssystemet",
    "sessions": "Økt 4 & 6 (2 økter)",
    "question": "Hva menes med 'anatomisk dødrom' i luftveiene?",
    "options": [
      "Alveoler som har sprukket",
      "Den delen av innåndingsluften (ca. 150 ml) som blir stående i de ledende luftveiene (nese, svelg, luftrør, bronkier) og ikke deltar i gassutveksling",
      "Residualvolumet i bunnen av lungene",
      "Blodårer uten røde blodceller"
    ],
    "correctIndex": 1,
    "explanation": "Anatomisk dødrom er volumet i luftveiene fra nese/munn ned til de terminale bronkiolene hvor det ikke skjer gassutveksling med blodet."
  },
  {
    "topic": "Respirasjonssystemet",
    "sessions": "Økt 4 & 6 (2 økter)",
    "question": "Hvordan regnes lungeventilasjonen (minuttventilasjonen, VE) ut?",
    "options": [
      "Vitalkapasitet × hjertefrekvens",
      "Tidevolum (TV) × pustefrekvens (f)",
      "Residualvolum + inspiratorisk reservevolum",
      "Slagvolum × arteriovenøs O₂-differanse"
    ],
    "correctIndex": 1,
    "explanation": "Minuttventilasjon (VE) = tidevolum × pustefrekvens. I hvile er den typisk ca. 0,5 L × 12 pust/min = 6 L/min, og kan øke til over 150–200 L/min hos topptrente."
  },
  {
    "topic": "Nervesystemet",
    "sessions": "Økt 5 & 7 (2 økter)",
    "question": "Hvordan deles nervesystemet inn anatomisk?",
    "options": [
      "I det somatiske og det autonome nervesystemet",
      "I sentralnervesystemet (hjerne og ryggmarg) og det perifere nervesystemet (nerver utenfor hjerne og ryggmarg)",
      "I det sympatiske og det parasympatiske nervesystemet",
      "I sensoriske og motoriske nervebaner"
    ],
    "correctIndex": 1,
    "explanation": "Anatomisk deles nervesystemet i sentralnervesystemet (CNS: hjerne og ryggmarg) og det perifere nervesystemet (PNS: hjernenerver og ryggmargsnerver)."
  },
  {
    "topic": "Nervesystemet",
    "sessions": "Økt 5 & 7 (2 økter)",
    "question": "Hva er hovedforskjellen mellom det somatiske og det autonome nervesystemet?",
    "options": [
      "Det somatiske styrer indre organer, mens det autonome styrer skjelettmusklene",
      "Det somatiske styrer viljestyrt skjelettmuskulatur, mens det autonome styrer ikke-viljestyrte funksjoner som hjerte, glatt muskulatur og kjertler",
      "Det somatiske finnes bare i hjernen, mens det autonome finnes bare i ryggmargen",
      "Det somatiske bruker kun elektriske synapser, mens det autonome bruker hormoner"
    ],
    "correctIndex": 1,
    "explanation": "Fysiologisk/funksjonelt deles den efferente delen i somatisk (viljestyrt til skjelettmuskler) og autonomt (ikke-viljestyrt til organer/kjertler)."
  },
  {
    "topic": "Nervesystemet",
    "sessions": "Økt 5 & 7 (2 økter)",
    "question": "Hvilken virkning har aktivering av det sympatiske nervesystemet på kroppen?",
    "options": [
      "Senker hjertefrekvensen og øker fordøyelsesaktiviteten",
      "Øker hjertefrekvensen, utvider luftveiene og mobiliserer kroppen til fysisk aktivitet ('fight or flight')",
      "Trekker sammen pupillene og øker spyttproduksjonen",
      "Hemmer frigjøring av adrenalin fra binyremargen"
    ],
    "correctIndex": 1,
    "explanation": "Det sympatiske nervesystemet gjør kroppen klar for innsats: høyere puls og slagkraft, utvidelse av bronkioler, økt blodstrøm til arbeidende muskler og økt glukosefrigjøring."
  },
  {
    "topic": "Nervesystemet",
    "sessions": "Økt 5 & 7 (2 økter)",
    "question": "Hva er funksjonen til dendrittene på en nervecelle (nevron)?",
    "options": [
      "Å lede aksjonspotensialet bort fra cellekroppen til neste celle",
      "Å motta innkommende signaler fra andre nerveceller eller sanseceller og lede dem inn mot cellekroppen",
      "Å produsere myelinskjeden rundt aksonet",
      "Å lagre glykogen til muskelkontraksjon"
    ],
    "correctIndex": 1,
    "explanation": "Dendritter er forgreinede utløpere som fungerer som nervecellens mottakerantenner."
  },
  {
    "topic": "Nervesystemet",
    "sessions": "Økt 5 & 7 (2 økter)",
    "question": "Hva er det normale hvilemembranpotensialet i en nervecelle, og hva bidrar mest til å opprettholde det?",
    "options": [
      "+30 mV, opprettholdt av spenningsstyrte Ca²⁺-kanaler",
      "Ca. -70 mV (innsiden negativ i forhold til utsiden), opprettholdt av lekkasjekanaler for K⁺, negativt ladde proteiner inne i cellen og Na⁺/K⁺-pumpen",
      "0 mV, fordi ionekonsentrasjonene er helt like på begge sider",
      "-120 mV, opprettholdt utelukkende av kloridioner (Cl⁻)"
    ],
    "correctIndex": 1,
    "explanation": "Hvilemembranpotensialet ligger rundt -70 mV. Na⁺/K⁺-pumpen pumper 3 Na⁺ ut og 2 K⁺ inn, mens membranen er mest gjennomtrengelig for K⁺ i hvile."
  },
  {
    "topic": "Nervesystemet",
    "sessions": "Økt 5 & 7 (2 økter)",
    "question": "Hva skjer i depolariseringsfasen av et aksjonspotensial når terskelverdien (ca. -55 mV) nås?",
    "options": [
      "Spenningsregulerte K⁺-kanaler åpnes og K⁺ strømmer inn i cellen",
      "Spenningsregulerte Na⁺-kanaler åpnes raskt, og Na⁺ strømmer inn i cellen slik at innsiden blir positiv (ca. +30 mV)",
      "Na⁺/K⁺-pumpen stanser for godt",
      "Cl⁻ strømmer ut av cellen og gjør innsiden mer negativ"
    ],
    "correctIndex": 1,
    "explanation": "Når terskelverdien nås, åpnes spenningsstyrte Na⁺-kanaler eksplosivt. Positivt ladde Na⁺-ioner strømmer inn og snur membranpotensialet til ca. +30 mV."
  },
  {
    "topic": "Nervesystemet",
    "sessions": "Økt 5 & 7 (2 økter)",
    "question": "Hva forårsaker repolariseringen etter toppen av et aksjonspotensial?",
    "options": [
      "Na⁺-kanalene lukkes og spenningsregulerte K⁺-kanaler åpnes slik at K⁺ strømmer ut av cellen",
      "Enda flere Na⁺-kanaler åpnes",
      "Ca²⁺ strømmer inn i aksonet",
      "Myelinskjeden løses opp"
    ],
    "correctIndex": 0,
    "explanation": "Ved ca. +30 mV inaktiveres Na⁺-kanalene, mens spenningsregulerte K⁺-kanaler åpnes og slipper positive K⁺-ioner ut av cellen."
  },
  {
    "topic": "Nervesystemet",
    "sessions": "Økt 5 & 7 (2 økter)",
    "question": "Hvilken funksjon har myelinskjeden rundt et akson?",
    "options": [
      "Den bremser nerveimpulsen slik at signalet ikke blir for sterkt",
      "Den isolerer aksonet elektrisk slik at aksjonspotensialet 'hopper' mellom Ranvierske innsnøringer (saltatorisk ledning) og øker ledningshastigheten betydelig",
      "Den produserer transmittersubstanser som dopamin og serotonin",
      "Den fungerer som en energireserve for muskelen"
    ],
    "correctIndex": 1,
    "explanation": "Myelin isolerer aksonet og tvinger depolariseringen til å hoppe fra knute til knute (Ranvierske innsnøringer), noe som gjør impulsledningen opptil 100 ganger raskere."
  },
  {
    "topic": "Nervesystemet",
    "sessions": "Økt 5 & 7 (2 økter)",
    "question": "Hva skjer i den presynaptiske endeknappen (butongen) når et aksjonspotensial ankommer en kjemisk synapse?",
    "options": [
      "Spenningsregulerte Ca²⁺-kanaler åpnes, Ca²⁺ strømmer inn og får vesikler med transmittersubstans til å smelte sammen med cellemembranen (eksocytose)",
      "Transmittersubstans pumpes fra den postsynaptiske cellen inn i den presynaptiske cellen",
      "K⁺-kanaler lukkes og hindrer videre signaloverføring",
      "Myelinskjeden trekker seg tilbake"
    ],
    "correctIndex": 0,
    "explanation": "Innstrømning av Ca²⁺ i endeknappen utløser eksocytose av synaptiske vesikler, slik at nevrotransmitter frigjøres ut i synapsespalten."
  },
  {
    "topic": "Nervesystemet",
    "sessions": "Økt 5 & 7 (2 økter)",
    "question": "Hva skjer i en hemmende (inhibitorisk) synapse når transmittersubstanser som GABA binder seg til reseptorer på den postsynaptiske membranen?",
    "options": [
      "Na⁺-kanaler åpnes og utløser umiddelbart et aksjonspotensial",
      "Cl⁻-kanaler åpnes (eller K⁺-kanaler åpnes), slik at innsiden blir enda mer negativ (hyperpolarisering) og det blir vanskeligere å nå terskelverdien",
      "Kalsium strømmer inn i dendrittene",
      "Alle reseptorer ødelegges"
    ],
    "correctIndex": 1,
    "explanation": "En hemmende synapse hyperpolariserer den postsynaptiske membranen (f.eks. fra -70 mV til -80 mV), slik at sannsynligheten for aksjonspotensial reduseres."
  },
  {
    "topic": "Nervesystemet",
    "sessions": "Økt 5 & 7 (2 økter)",
    "question": "Hva er hovedoppgaven til lillehjernen (cerebellum)?",
    "options": [
      "Å regulere kroppstemperatur, tørste og hormonutskillelse",
      "Å koordinere bevegelser, finjustere motorikk og opprettholde balanse",
      "Å fungere som senter for bevisst tenkning og språk",
      "Å styre hjertefrekvens og blodtrykk"
    ],
    "correctIndex": 1,
    "explanation": "Lillehjernen sammenligner planlagte bevegelser fra storehjernen med sanseinformasjon fra muskler, ledd og balanseorganer for å skape jevne, koordinerte bevegelser."
  },
  {
    "topic": "Nervesystemet",
    "sessions": "Økt 5 & 7 (2 økter)",
    "question": "Hvilken hjernestruktur fungerer som en 'koblingsstasjon/filter' som sorterer sanseinformasjon på vei til storehjernen?",
    "options": [
      "Talamus",
      "Lillehjernen",
      "Hypofysen",
      "Den forlengede marg"
    ],
    "correctIndex": 0,
    "explanation": "Talamus (i mellomhjernen) filtrerer og videresender sensorisk informasjon til riktige områder i storehjernebarken."
  },
  {
    "topic": "Nervesystemet",
    "sessions": "Økt 5 & 7 (2 økter)",
    "question": "Hvor finner vi de primære motoriske og sensoriske sentrene samt senter for bevissthet og kognitive funksjoner?",
    "options": [
      "I hjernestammen",
      "I storehjernen (cerebrum / hjernebarken)",
      "I ryggmargens grå substans",
      "I lillehjernen"
    ],
    "correctIndex": 1,
    "explanation": "Storehjernebarken (cortex cerebri) styrer viljestyrte bevegelser, tolker sanseinntrykk og står for bevissthet, hukommelse og kognisjon."
  },
  {
    "topic": "Nervesystemet",
    "sessions": "Økt 5 & 7 (2 økter)",
    "question": "Hva kjennetegner en enkel spinal refleks (f.eks. tilbaketrekningsrefleks eller patellarrefleks)?",
    "options": [
      "Signalet må alltid opp til storehjernebarken for bevisst vurdering før muskelen trekker seg sammen",
      "Nervesignalet går fra sansereseptor via sensorisk nevron til ryggmargen, og kobles direkte (eller via internevron) til motorisk nevron som aktiverer muskelen før signalet når hjernen",
      "Reflekser styres utelukkende av hormoner i blodet",
      "Reflekser skjer bare i glatt muskulatur"
    ],
    "correctIndex": 1,
    "explanation": "En spinal refleksbue kobles om i ryggmargen, noe som gir ekstremt kort reaksjonstid for å beskytte kroppen eller opprettholde holdning."
  },
  {
    "topic": "Nervesystemet",
    "sessions": "Økt 5 & 7 (2 økter)",
    "question": "Hvilken funksjon har muskelspolen (strekkreseptoren) inne i en skjelettmuskel?",
    "options": [
      "Den registrerer hvor fort og hvor mye muskelen strekkes, og utløser en refleks som får muskelen til å trekke seg sammen",
      "Den måler blodtrykket i muskelens arterioler",
      "Den skiller ut melkesyre ved høy intensitet",
      "Den registrerer kun temperaturøkning i muskelen"
    ],
    "correctIndex": 0,
    "explanation": "Muskelspoler ligger parallelt med muskelfibrene, registrerer endringer i muskellengde og strekkhastighet, og utløser strekkrefleksen."
  },
  {
    "topic": "Nervesystemet",
    "sessions": "Økt 5 & 7 (2 økter)",
    "question": "Hva registrerer senespolen (Golgis seneorgan)?",
    "options": [
      "Oksygeninnholdet i veneblodet",
      "Spenningen/draget i senen, og kan ved ekstrem belastning hemme muskelen for å beskytte mot avrivning",
      "Konsentrasjonen av glukose i muskelcellen",
      "Leddvinkelen i nakken"
    ],
    "correctIndex": 1,
    "explanation": "Golgis seneorgan sitter i overgangen mellom muskel og sene, registrerer muskelspenning og beskytter muskel og sene mot overbelastning."
  },
  {
    "topic": "Nervesystemet",
    "sessions": "Økt 5 & 7 (2 økter)",
    "question": "Hva menes med nervecelle-membranens 'refraktærperiode' rett etter et aksjonspotensial?",
    "options": [
      "En periode der membranen er ekstremt lett å eksitere på nytt",
      "En kort periode hvor Na⁺-kanalene er inaktiverte slik at det ikke kan utløses et nytt aksjonspotensial, noe som sikrer at signalet kun går én vei langs aksonet",
      "Tiden det tar før myelinskjeden vokser ut igjen",
      "Perioden når muskelcellen er i full tetanus"
    ],
    "correctIndex": 1,
    "explanation": "Refraktærperioden hindrer at aksjonspotensialet sprer seg bakover mot cellekroppen og setter en øvre grense for fyringsfrekvensen."
  },
  {
    "topic": "Sirkulasjonssystemet",
    "sessions": "Økt 8–10 (3 økter)",
    "question": "Hvor stor andel av blodets volum utgjør vanligvis blodplasma, og hva består plasma hovedsakelig av?",
    "options": [
      "Ca. 20 % av blodet, bestående hovedsakelig av røde blodceller",
      "Ca. 55 % av blodet, bestående av ca. 90–92 % vann samt plasmaproteiner, salter og næringsstoffer",
      "Ca. 85 % av blodet, bestående av ren glukose og fett",
      "Ca. 10 % av blodet, bestående av blodplater"
    ],
    "correctIndex": 1,
    "explanation": "Blodet består av ca. 55 % blodplasma (hovedsakelig vann og proteiner som albumin, globuliner og fibrinogen) og ca. 45 % blodceller."
  },
  {
    "topic": "Sirkulasjonssystemet",
    "sessions": "Økt 8–10 (3 økter)",
    "question": "Hva betyr en hematokritverdi på 45 %?",
    "options": [
      "At 45 % av blodet består av hvite blodceller",
      "At 45 % av blodvolumet utgjøres av blodceller (hovedsakelig røde blodceller / erytrocytter)",
      "At hemoglobinet er 45 % mettet med oksygen",
      "At blodet inneholder 45 gram jern per liter"
    ],
    "correctIndex": 1,
    "explanation": "Hematokrit angir prosentandelen av blodets volum som består av røde blodceller (normalt ca. 40–45 % hos kvinner og 42–50 % hos menn)."
  },
  {
    "topic": "Sirkulasjonssystemet",
    "sessions": "Økt 8–10 (3 økter)",
    "question": "Hva er hovedoppgaven til blodplatene (trombocyttene)?",
    "options": [
      "Å frakte CO₂ fra musklene til lungene",
      "Å bidra til blodstansing (koagulering) ved skade på blodåreveggen",
      "Å produsere antistoffer mot virus",
      "Å bryte ned fettsyrer i blodet"
    ],
    "correctIndex": 1,
    "explanation": "Blodplatene kleber seg til skadestedet i blodåren og setter i gang koagulasjonsprosessen for å tette blødningen."
  },
  {
    "topic": "Sirkulasjonssystemet",
    "sessions": "Økt 8–10 (3 økter)",
    "question": "Hvilken type hvite blodceller (leukocytter) produserer spesifikke antistoffer som skilles ut i blodet?",
    "options": [
      "Erytrocytter",
      "B-lymfocytter",
      "Trombocytter",
      "Monocytter"
    ],
    "correctIndex": 1,
    "explanation": "B-lymfocytter (og plasmaceller de utvikler seg til) produserer antistoffer, mens T-lymfocytter angriper infiserte celler direkte."
  },
  {
    "topic": "Sirkulasjonssystemet",
    "sessions": "Økt 8–10 (3 økter)",
    "question": "Hva er to viktige hovedoppgaver til lymfesystemet?",
    "options": [
      "Å pumpe oksygenrikt blod til hjernen og regulere blodsukkeret",
      "Å føre overskudd av vevsvæske tilbake til blodbanen samt delta i kroppens immunforsvar (og frakte fett fra tarmen)",
      "Å produsere røde blodceller og lagre glykogen",
      "Å regulere kroppstemperaturen ved svetting"
    ],
    "correctIndex": 1,
    "explanation": "Lymfesystemet drenerer overskuddsvæske fra vevene tilbake til venesystemet (ved kragebeinsvenene) og filtrerer lymfen gjennom lymfeknuter med immunceller."
  },
  {
    "topic": "Sirkulasjonssystemet",
    "sessions": "Økt 8–10 (3 økter)",
    "question": "I hvilken rekkefølge strømmer blodet gjennom hjertet og de to kretsløpene?",
    "options": [
      "Venstre forkammer → venstre hjertekammer → lungepulsåren → lungene → høyre forkammer",
      "Høyre forkammer → høyre hjertekammer → lungekretsløpet → venstre forkammer → venstre hjertekammer → hovedpulsåren (aorta)",
      "Høyre hjertekammer → aorta → kroppen → venstre forkammer → lungene",
      "Venstre hjertekammer → lungevenene → lungene → høyre hjertekammer"
    ],
    "correctIndex": 1,
    "explanation": "Oksygenfattig blod kommer inn i høyre forkammer, pumpes fra høyre hjertekammer til lungene, returnerer oksygenrikt til venstre forkammer og pumpes fra venstre hjertekammer ut i aorta."
  },
  {
    "topic": "Sirkulasjonssystemet",
    "sessions": "Økt 8–10 (3 økter)",
    "question": "Hvorfor er muskelveggen i venstre hjertekammer betydelig tykkere enn i høyre hjertekammer?",
    "options": [
      "Fordi venstre hjertekammer mottar dobbelt så stort blodvolum per slag som høyre",
      "Fordi venstre hjertekammer må pumpe blodet ut i hele det systemiske kretsløpet med høy motstand og høyt trykk (ca. 120 mmHg), mens høyre kun pumper til lungekretsløpet med lav motstand",
      "Fordi venstre hjertekammer ikke har hjerteklaffer",
      "Fordi venstre hjertekammer også lagrer glykogen for hele kroppen"
    ],
    "correctIndex": 1,
    "explanation": "Begge hjertekamrene pumper samme minuttvolum, men motstanden i det store kretsløpet er omtrent 5–6 ganger høyere enn i lungekretsløpet."
  },
  {
    "topic": "Sirkulasjonssystemet",
    "sessions": "Økt 8–10 (3 økter)",
    "question": "Hva menes med hjertets automati?",
    "options": [
      "At hjertet bare slår når storehjernen sender bevisste signaler",
      "At hjertet selv kan danne elektriske impulser uten ytre nervestimulering, styrt av sinusknuten i høyre forkammer",
      "At hjerteklaffene åpnes og lukkes ved hjelp av skjelettmuskler",
      "At slagvolumet alltid er konstant uansett puls"
    ],
    "correctIndex": 1,
    "explanation": "Spesialiserte pacemakerceller i sinusknuten depolariserer spontant og setter rytmen (ca. 60–70 slag/min i hvile uten nervepåvirkning)."
  },
  {
    "topic": "Sirkulasjonssystemet",
    "sessions": "Økt 8–10 (3 økter)",
    "question": "Hvordan påvirker det autonome nervesystemet hjertefrekvensen?",
    "options": [
      "Parasympatiske impulser (vagusnerven) øker pulsen, mens sympatiske impulser senker pulsen",
      "Parasympatiske impulser (via vagusnerven / acetylkolin) senker hjertefrekvensen, mens sympatiske impulser (noradrenalin/adrenalin) øker hjertefrekvensen og slagkraften",
      "Begge deler øker hjertefrekvensen",
      "Nervesystemet påvirker kun blodårene, aldri hjertet"
    ],
    "correctIndex": 1,
    "explanation": "I hvile dominerer den parasympatiske vagusnerven (bremser sinusknuten). Ved fysisk aktivitet reduseres parasympatisk brems og sympatisk aktivitet øker."
  },
  {
    "topic": "Sirkulasjonssystemet",
    "sessions": "Økt 8–10 (3 økter)",
    "question": "Hva menes med begrepene 'systole' og 'diastole'?",
    "options": [
      "Systole er hjertets fyllingsfase, og diastole er hjertets tømmingsfase",
      "Systole er hjertets sammentreknings- og tømmingsfase, mens diastole er hjertets avslapnings- og fyllingsfase",
      "Systole er trykket i venene, og diastole er trykket i kapillærene",
      "Systole gjelder bare forkamrene, og diastole gjelder bare hjertekamrene"
    ],
    "correctIndex": 1,
    "explanation": "Under systolen trekker hjertemuskulaturen seg sammen og pumper blod ut i arteriene; under diastolen slapper hjertet av og fylles med blod."
  },
  {
    "topic": "Sirkulasjonssystemet",
    "sessions": "Økt 8–10 (3 økter)",
    "question": "Hva beskriver Frank–Starlings hjertelov?",
    "options": [
      "Jo høyere hjertefrekvensen blir, desto mindre blod fylles i hjertet",
      "Jo mer hjertemuskelfibrene strekkes under fyllingsfasen (økt endediastolisk volum), desto kraftigere trekker hjertet seg sammen og desto større blir slagvolumet",
      "At blodtrykket er høyest i venene",
      "At arteriene har klaffer som hindrer tilbakestrømning"
    ],
    "correctIndex": 1,
    "explanation": "Økt venøs tilbakestrømning gir større endediastolisk fylling, noe som strekker sarkomerene i hjertemuskelen til en mer optimal lengde og øker kontraktiliteten."
  },
  {
    "topic": "Sirkulasjonssystemet",
    "sessions": "Økt 8–10 (3 økter)",
    "question": "En godt utholdenhetstrent idrettsutøver har maksimalt slagvolum på 180 ml og maksimal hjertefrekvens på 200 slag/min. Hva er det maksimale minuttvolumet (MV)?",
    "options": [
      "20 liter/min",
      "36 liter/min",
      "18 liter/min",
      "45 liter/min"
    ],
    "correctIndex": 1,
    "explanation": "Minuttvolum (MV) = Slagvolum (SV) × Hjertefrekvens (HF) = 0,180 L × 200 slag/min = 36,0 liter/min."
  },
  {
    "topic": "Sirkulasjonssystemet",
    "sessions": "Økt 8–10 (3 økter)",
    "question": "Hva er den viktigste forklaringen på at en svært godt utholdenhetstrent utøver har mye høyere maksimalt minuttvolum (35–40 L/min) enn en utrent person (20–22 L/min)?",
    "options": [
      "Den utholdenhetstrente har mye høyere maksimal hjertefrekvens (ca. 240 slag/min)",
      "Den utholdenhetstrente har betydelig større slagvolum på grunn av større hjertekammervolum og økt blodvolum",
      "Den utholdenhetstrente har høyere blodtrykk i kapillærene",
      "Den utholdenhetstrente har færre røde blodceller"
    ],
    "correctIndex": 1,
    "explanation": "Maksimal hjertefrekvens øker ikke med trening (den er hovedsakelig aldersbestemt). Det er det økte slagvolumet som gir det høye minuttvolumet."
  },
  {
    "topic": "Sirkulasjonssystemet",
    "sessions": "Økt 8–10 (3 økter)",
    "question": "Hvorfor faller IKKE slagvolumet under hardt arbeid selv om hjertefrekvensen øker kraftig (og fyllingstiden i diastolen blir kortere)?",
    "options": [
      "Fordi økt venøs tilbakestrømning (muskel-vene-pumpe, respirasjonspumpe og venekonstriksjon) gir økt endediastolisk volum, samtidig som sympatisk stimulering øker hjertets kontraktilitet (tømmingsgrad)",
      "Fordi diastoletiden blir lengre ved høy puls",
      "Fordi hjerteklaffene slutter å lukke seg ved puls over 160",
      "Fordi blodet slutter å strømme til de indre organene"
    ],
    "correctIndex": 0,
    "explanation": "Raskere venøs retur fyller hjertekamrene effektivt på kort tid, og økt sympatisk aktivitet (og Starling-mekanismen) gjør at hjertet tømmer seg mer fullstendig (lavere endesystolisk volum)."
  },
  {
    "topic": "Sirkulasjonssystemet",
    "sessions": "Økt 8–10 (3 økter)",
    "question": "Hvorfor har de store arteriene (som aorta) mye elastisk vev i veggene?",
    "options": [
      "For å kunne slippe hvite blodceller gjennom veggen",
      "For å utvide seg under systolen (dempe trykktoppen) og trekke seg sammen under diastolen slik at blodstrømmen holdes jevn gjennom hele hjertesyklusen (vindkjelleeffekten)",
      "For å stanse blodstrømmen helt mellom hvert hjerteslag",
      "For å foreta gassutveksling med vevet"
    ],
    "correctIndex": 1,
    "explanation": "Elastisiteten i de store arteriene lagrer trykkenergi i systolen og driver blodet videre i diastolen, slik at det diastoliske blodtrykket opprettholdes."
  },
  {
    "topic": "Sirkulasjonssystemet",
    "sessions": "Økt 8–10 (3 økter)",
    "question": "Hvilken type blodårer har relativt mest glatt muskulatur i veggen og fungerer som hovedregulator for blodtrykk og fordeling av blodstrøm til ulike organer?",
    "options": [
      "Kapillærene",
      "Arteriolene (motstandskarene)",
      "Hulvenene (vena cava)",
      "Lungevenene"
    ],
    "correctIndex": 1,
    "explanation": "Arteriolene kan endre diameter kraftig ved vasokonstriksjon og vasodilatasjon og utgjør den største strømningsmotstanden i kretsløpet."
  },
  {
    "topic": "Sirkulasjonssystemet",
    "sessions": "Økt 8–10 (3 økter)",
    "question": "Hvorfor er veggene i kapillærene bygget opp av kun ett enkelt lag med endotelceller?",
    "options": [
      "For å tåle et blodtrykk på 200 mmHg",
      "For å gi kortest mulig diffusjonsavstand for utveksling av O₂, CO₂, næringsstoffer og avfallsstoffer mellom blod og vevsvæske",
      "For å kunne trekke seg sammen med stor kraft",
      "For å hindre all væskeutveksling"
    ],
    "correctIndex": 1,
    "explanation": "Tynne vegger og stort samlet tverrsnittsareal (lav strømningshastighet) gjør kapillærene ideelle for stoffutveksling."
  },
  {
    "topic": "Sirkulasjonssystemet",
    "sessions": "Økt 8–10 (3 økter)",
    "question": "Hvordan fungerer muskel-vene-pumpen under fysisk aktivitet som løping eller sykling?",
    "options": [
      "Arteriene pumper blodet oppover mot tyngdekraften",
      "Når skjelettmusklene trekker seg sammen, klemmer de sammen venene; veneklaffene sørger for at blodet kun presses i retning mot hjertet",
      "Lymfeknutene suger blodet gjennom kapillærene",
      "Venene trekker seg sammen med tverrstripet muskulatur"
    ],
    "correctIndex": 1,
    "explanation": "Vener i ekstremitetene har klaffer som hindrer tilbakestrømning. Rytmisk muskelarbeid presser derfor veneblodet effektivt tilbake til hjertet."
  },
  {
    "topic": "Sirkulasjonssystemet",
    "sessions": "Økt 8–10 (3 økter)",
    "question": "Hvor i blodåresystemet skjer det største fallet i gjennomsnittlig blodtrykk?",
    "options": [
      "I aorta",
      "I arteriolene",
      "I de store venene",
      "I høyre forkammer"
    ],
    "correctIndex": 1,
    "explanation": "Det største trykkfallet skjer over arteriolene (fra ca. 90 mmHg ned mot ca. 30–35 mmHg ved inngangen til kapillærene) på grunn av den høye motstanden."
  },
  {
    "topic": "Sirkulasjonssystemet",
    "sessions": "Økt 8–10 (3 økter)",
    "question": "Hvordan endres fordelingen av minuttvolumet mellom hvile og hardt utholdenhetsarbeid?",
    "options": [
      "I hvile går ca. 80 % til skjelettmusklene, mens under hardt arbeid går ca. 80 % til fordøyelsesorganene",
      "I hvile går ca. 15–20 % av blodet til skjelettmusklene, mens under hardt arbeid kan opptil 80–85 % omfordeles til arbeidende skjelettmuskulatur",
      "Blodfordelingen til alle organer er prosentvis lik i hvile og under arbeid",
      "Hjernen får 50 % av minuttvolumet under maksimalt arbeid"
    ],
    "correctIndex": 1,
    "explanation": "Lokal vasodilatasjon i arbeidende muskler kombinert med sympatisk vasokonstriksjon i indre organer (nyrer, tarm) gjør at musklene får ca. 80–85 % av det økte minuttvolumet."
  },
  {
    "topic": "Sirkulasjonssystemet",
    "sessions": "Økt 8–10 (3 økter)",
    "question": "Hva skjer med den arteriovenøse oksygendifferansen (a-v O₂-diff) fra hvile til maksimalt utholdenhetsarbeid?",
    "options": [
      "Den synker fra ca. 150 ml/L til 50 ml/L",
      "Den øker fra ca. 50 ml O₂/L blod i hvile (ca. 25 % utnyttelse) til ca. 150–170 ml O₂/L blod ved maks arbeid (ca. 75–85 % utnyttelse)",
      "Den forblir uendret på 50 ml/L",
      "Den blir negativ fordi musklene produserer oksygen"
    ],
    "correctIndex": 1,
    "explanation": "I hvile tar vevene ut ca. 25 % av O₂ i arterieblodet (50 av 200 ml/L). Under hardt arbeid trekker musklene ut mye mer O₂ slik at veneblodet har svært lavt O₂-innhold."
  },
  {
    "topic": "Sirkulasjonssystemet",
    "sessions": "Økt 8–10 (3 økter)",
    "question": "Hva viser Ficks prinsipp for oksygenopptak (VO₂)?",
    "options": [
      "VO₂ = Slagvolum + Pustefrekvens",
      "VO₂ = Minuttvolum (MV) × Arteriovenøs O₂-differanse (a-v O₂-diff)",
      "VO₂ = Blodtrykk × Hematokrit",
      "VO₂ = Tidevolum × Vitalkapasitet"
    ],
    "correctIndex": 1,
    "explanation": "Ficks ligning uttrykker at kroppens oksygenopptak bestemmes av hjertets minuttvolum (SV × HF) multiplisert med hvor mye O₂ vevene tar ut per liter blod."
  },
  {
    "topic": "Sirkulasjonssystemet",
    "sessions": "Økt 8–10 (3 økter)",
    "question": "Hvorfor er det kun pulserende blodtrykk (stor forskjell mellom systolisk og diastolisk trykk) på arteriesiden og ikke i venene?",
    "options": [
      "Fordi venene mangler blod",
      "Fordi motstanden i arteriolene og elastisiteten i arterieveggene jevner ut trykkbølgene før blodet når kapillærene og venene",
      "Fordi veneklaffene skaper mottrykk",
      "Fordi blodplatene blokkerer trykkbølgen"
    ],
    "correctIndex": 1,
    "explanation": "Den høye motstanden i arteriolene demper pulsatiliteten fullstendig, slik at blodet flyter jevnt gjennom kapillærer og vener."
  },
  {
    "topic": "Sirkulasjonssystemet",
    "sessions": "Økt 8–10 (3 økter)",
    "question": "Hvordan skiller blodåreveggen til en vene seg typisk fra en arterie på samme nivå?",
    "options": [
      "Venen har mye tykkere muskellag og mindre indre diameter (lumen)",
      "Venen har tynnere vegg med mindre glatt muskulatur/elastisk vev, større indre lumen og inneholder veneklaffer i ekstremitetene",
      "Venen har tre ganger høyere blodtrykk enn arterien",
      "Venen består kun av brusk"
    ],
    "correctIndex": 1,
    "explanation": "Vener er lavtrykkskar (kapasitanskar) som rommer størstedelen av blodvolumet, og har derfor tynnere vegger og større lumen."
  },
  {
    "topic": "Sirkulasjonssystemet",
    "sessions": "Økt 8–10 (3 økter)",
    "question": "Hva skjer med det systoliske og diastoliske blodtrykket hos en frisk person under dynamisk utholdenhetsarbeid (f.eks. løping)?",
    "options": [
      "Begge stiger til over 220 mmHg",
      "Systolisk blodtrykk stiger tydelig (pga. økt minuttvolum), mens diastolisk blodtrykk endrer seg lite eller synker svakt (pga. vasodilatasjon i arbeidende muskler)",
      "Systolisk blodtrykk faller til 60 mmHg mens diastolisk stiger til 140 mmHg",
      "Begge faller til null"
    ],
    "correctIndex": 1,
    "explanation": "Økt minuttvolum driver systolisk trykk opp (ofte 160–200 mmHg), mens redusert perifer motstand i muskelarteriolene holder diastolisk trykk stabilt rundt hvilenivå."
  },
  {
    "topic": "Energistoffskiftet",
    "sessions": "Økt 11–12 (2 økter)",
    "question": "Hva er ATP (adenosintrifosfat) og hvilken rolle spiller det i muskelcellene?",
    "options": [
      "Et hormon som stimulerer fettforbrenning",
      "Cellens universelle energibærer som frigjør kjemisk energi når det spaltes til ADP og uorganisk fosfat (Pi)",
      "Et protein som frakter oksygen i blodet",
      "En fettsyre som lagres i fettvevet"
    ],
    "correctIndex": 1,
    "explanation": "All muskelkontraksjon, aktiv ionetransport og proteinsyntese krever energi direkte fra spaltning av ATP → ADP + Pi + energi."
  },
  {
    "topic": "Energistoffskiftet",
    "sessions": "Økt 11–12 (2 økter)",
    "question": "Hvor lenge kan muskelcellenes egne lagre av ATP og kreatinfosfat (CrP) alene levere energi ved maksimalt arbeid?",
    "options": [
      "Ca. 2–3 minutter",
      "Ca. 5–10 sekunder (opptil ca. 10–15 sekunder)",
      "Ca. 30–45 minutter",
      "Over 2 timer"
    ],
    "correctIndex": 1,
    "explanation": "Kreatinfosfatsystemet gir svært rask anaerob resyntese av ATP (CrP + ADP → Cr + ATP), men lagrene tømmes i løpet av ca. 5–10 sekunder ved maks innsats."
  },
  {
    "topic": "Energistoffskiftet",
    "sessions": "Økt 11–12 (2 økter)",
    "question": "Hvor i cellen foregår glykolysen?",
    "options": [
      "Inne i mitokondrienes matriks",
      "I cellevæsken (cytosol)",
      "I cellekjernen",
      "I sarkoplasmatisk retikulum"
    ],
    "correctIndex": 1,
    "explanation": "Glykolysen foregår i cytosol uten krav til oksygen og spalter glukose (6 karbon) til to molekyler pyruvat (3 karbon)."
  },
  {
    "topic": "Energistoffskiftet",
    "sessions": "Økt 11–12 (2 økter)",
    "question": "Når og hvorfor dannes laktat (melkesyre) i en muskelcelle?",
    "options": [
      "I sitronsyresyklus når det er overskudd av oksygen",
      "I cytosol når glykolysen går raskere enn mitokondriene klarer å ta unna pyruvat og NADH (anaerob glykolyse), slik at NAD⁺ gjendannes og glykolysen kan fortsette",
      "Når fett brytes ned under lavintensiv hvile",
      "Kun når kroppstemperaturen faller under 35 °C"
    ],
    "correctIndex": 1,
    "explanation": "Ved høy glykolyseaktivitet omdannes pyruvat til laktat ved hjelp av enzymet laktatdehydrogenase (LDH). Dette regenererer NAD⁺ slik at ATP-produksjonen i glykolysen opprettholdes."
  },
  {
    "topic": "Energistoffskiftet",
    "sessions": "Økt 11–12 (2 økter)",
    "question": "Hva skjer med laktatet som produseres i arbeidende muskler?",
    "options": [
      "Det er et ubrukelig avfallsstoff som kun skilles ut gjennom svetten",
      "Det kan fraktes med blodet til hjertet, mindre aktive muskler og leveren (Cori-syklus), hvor det omdannes tilbake til pyruvat/glukose og brukes som energi",
      "Det omdannes direkte til kreatinfosfat i blodet",
      "Det lagres permanent i skjelettet"
    ],
    "correctIndex": 1,
    "explanation": "Laktat er en viktig energikilde! Det brukes som brensel av hjertemuskelen og oksidative type 1-muskelfibre, eller bygges opp til glukose igjen i leveren."
  },
  {
    "topic": "Energistoffskiftet",
    "sessions": "Økt 11–12 (2 økter)",
    "question": "Hvilken påstand om laktat/melkesyre og muskeltretthet er faglig mest presis?",
    "options": [
      "Laktatmolekylet i seg selv er den eneste årsaken til stølhet dagen etter trening",
      "Opphopning av H⁺-ioner (lavere pH) som følger høy anaerob glykolyse og uorganisk fosfat (Pi) bidrar til tretthet, mens selve laktatet fungerer som energisubstrat og buffer",
      "Laktat øker muskelens maksimale styrke",
      "Laktat dannes bare i type 1-muskelfibre"
    ],
    "correctIndex": 1,
    "explanation": "Det er økt konsentrasjon av H⁺-ioner (acidose) og uorganisk fosfat (Pi) fra ATP/CrP-spaltning som hemmer enzymer og kalsiumfølsomhet – ikke laktationet i seg selv."
  },
  {
    "topic": "Energistoffskiftet",
    "sessions": "Økt 11–12 (2 økter)",
    "question": "Hvor i muskelcellen foregår elektrontransportkjeden (oksidativ fosforylering)?",
    "options": [
      "I cellemembranen (sarkolemma)",
      "I den indre mitokondriemembranen",
      "I ribosomene",
      "I cytosol"
    ],
    "correctIndex": 1,
    "explanation": "Elektrontransportkjeden sitter i foldene (cristae) i den indre mitokondriemembranen."
  },
  {
    "topic": "Energistoffskiftet",
    "sessions": "Økt 11–12 (2 økter)",
    "question": "I hvilket trinn av den aerobe energiomsetningen dannes det desidert mest ATP?",
    "options": [
      "I glykolysen (netto 2 ATP)",
      "I sitronsyresyklus (2 ATP)",
      "I elektrontransportkjeden med oksidativ fosforylering (ca. 26–28 ATP)",
      "I omdannelsen fra pyruvat til acetyl-CoA"
    ],
    "correctIndex": 2,
    "explanation": "Av totalt ca. 30–32 ATP per glukosemolekyl dannes rundt 26–28 ATP i elektrontransportkjeden."
  },
  {
    "topic": "Energistoffskiftet",
    "sessions": "Økt 11–12 (2 økter)",
    "question": "Hva er oksygenets (O₂) helt avgjørende oppgave i elektrontransportkjeden?",
    "options": [
      "Å spalte glukose til pyruvat i cytosol",
      "Å fungere som sluttmottaker for elektroner og hydrogenioner (H⁺) slik at det dannes vann (H₂O) og elektrontransportkjeden holdes i gang",
      "Å binde seg direkte til ADP",
      "Å øke pH i blodet"
    ],
    "correctIndex": 1,
    "explanation": "Uten O₂ som elektronakseptor på slutten av kjeden stopper elektrontransporten, NADH/FADH₂ får ikke levert fra seg elektroner, og aerob ATP-produksjon stanser."
  },
  {
    "topic": "Energistoffskiftet",
    "sessions": "Økt 11–12 (2 økter)",
    "question": "Under et maksimalt arbeid som varer i ca. 2 minutter (f.eks. 800 meter løp), omtrent hvordan er fordelingen mellom aerob og anaerob energifrigjøring?",
    "options": [
      "95 % anaerob og 5 % aerob",
      "Omtrent 50 % aerob og 50 % anaerob (ca. 40–50 % anaerob / 50–60 % aerob)",
      "100 % aerob fra fettforbrenning",
      "100 % fra kreatinfosfat"
    ],
    "correctIndex": 1,
    "explanation": "Ved maksimalt arbeid på ca. 2 minutter kommer omtrent halvparten (45–50 %) av energien fra anaerobe prosesser og halvparten (50–55 %) fra aerobe prosesser."
  },
  {
    "topic": "Energistoffskiftet",
    "sessions": "Økt 11–12 (2 økter)",
    "question": "Hva bestemmer hovedsakelig forholdet mellom fett- og karbohydratforbrenning under fysisk aktivitet?",
    "options": [
      "Arbeidsintensitet (relativt til VO₂maks), varighet på arbeidet, treningstilstand og kosthold/glykogenlagre",
      "Utelukkende utøverens høyde og skostørrelse",
      "Kun luftfuktigheten i rommet",
      "Antall hvite blodceller i blodet"
    ],
    "correctIndex": 0,
    "explanation": "Ved økende intensitet øker andelen karbohydratforbrenning (raskere ATP-leveranse per liter O₂), mens lang varighet og god utholdenhetstrening øker evnen til fettforbrenning."
  },
  {
    "topic": "Energistoffskiftet",
    "sessions": "Økt 11–12 (2 økter)",
    "question": "Hva er den fysiologiske brennverdien for 1 gram karbohydrat, 1 gram protein og 1 gram fett?",
    "options": [
      "Karbohydrat: 9 kcal (38 kJ), Protein: 4 kcal (17 kJ), Fett: 4 kcal (17 kJ)",
      "Karbohydrat: ca. 4 kcal (17 kJ), Protein: ca. 4 kcal (17 kJ), Fett: ca. 9 kcal (38 kJ)",
      "Alle tre gir nøyaktig 7 kcal per gram",
      "Karbohydrat: 2 kcal, Protein: 9 kcal, Fett: 4 kcal"
    ],
    "correctIndex": 1,
    "explanation": "Fett er mer enn dobbelt så energitett (ca. 9 kcal / 37–38 kJ per gram) som karbohydrater og proteiner (ca. 4 kcal / 17 kJ per gram)."
  },
  {
    "topic": "Energistoffskiftet",
    "sessions": "Økt 11–12 (2 økter)",
    "question": "Hva skjer med oksygenopptaket (VO₂) i de første 1–3 minuttene når en person starter å jogge i jevnt, submaksimalt tempo?",
    "options": [
      "VO₂ hopper umiddelbart opp til maksimalt nivå i løpet av 1 sekund",
      "VO₂ stiger gradvis til et stabilt platå ('steady state') som tilsvarer oksygenkravet; i oppstartsfasen oppstår et oksygenunderskudd som dekkes anaerobt",
      "VO₂ synker under hvilenivå før det stiger",
      "VO₂ forblir på hvilenivå hele turen"
    ],
    "correctIndex": 1,
    "explanation": "Fordi sirkulasjons- og respirasjonssystemet trenger 1–3 minutter på å tilpasse seg, oppstår et O₂-underskudd i starten før O₂-opptaket matcher O₂-kravet."
  },
  {
    "topic": "Energistoffskiftet",
    "sessions": "Økt 11–12 (2 økter)",
    "question": "Hvorfor forblir oksygenopptaket forhøyet en stund etter at treningen er avsluttet (EPOC / oksygengjeld)?",
    "options": [
      "Fordi kroppen trenger energi/O₂ for å gjenoppbygge ATP og kreatinfosfat, fylle opp O₂-lagre (myoglobin/hemoglobin), omdanne laktat og opprettholde forhøyet kroppstemperatur og puls",
      "Fordi lungene ikke klarer å stanse innåndingen",
      "Fordi kroppen bryter ned muskelprotein til fett",
      "Fordi det dannes nytt DNA etter hver treningsøkt"
    ],
    "correctIndex": 0,
    "explanation": "EPOC (Excess Post-exercise Oxygen Consumption) går til å gjenopprette homeostasen etter arbeid (resyntese av ATP/CrP, laktatfjerning, høyere temperatur og hormonnivå)."
  },
  {
    "topic": "Energistoffskiftet",
    "sessions": "Økt 11–12 (2 økter)",
    "question": "Hva menes med den anaerobe terskelen (melkesyreterskelen)?",
    "options": [
      "Den laveste pulsen man har under søvn",
      "Den høyeste arbeidsintensiteten hvor det er likevekt mellom produksjon og eliminasjon av laktat i blodet; over denne intensiteten stiger blodlaktatet kontinuerlig",
      "Intensiteten der kroppen slutter å bruke karbohydrater",
      "Det punktet der maksimalt oksygenopptak faller til null"
    ],
    "correctIndex": 1,
    "explanation": "Ved melkesyreterskelen er laktatproduksjon og -eliminasjon i balanse (ofte rundt 2–4 mmol/L). En høy terskel (% av VO₂maks) er avgjørende i utholdenhetsidretter."
  },
  {
    "topic": "Energistoffskiftet",
    "sessions": "Økt 11–12 (2 økter)",
    "question": "Hva er en viktig treningseffekt på energistoffskiftet i skjelettmuskulaturen etter regelmessig utholdenhetstrening?",
    "options": [
      "Færre mitokondrier og lavere mengde aerobe enzymer",
      "Økt antall og størrelse på mitokondrier samt økt mengde aerobe enzymer, noe som gir bedre fettforbrenning og sparer glykogen",
      "Fullstendig omdannelse av alle type 1-fibre til type 2x",
      "Redusert kapillærtetthet"
    ],
    "correctIndex": 1,
    "explanation": "Flere mitokondrier og oksidative enzymer gjør at musklene kan forbrenne mer fett på en gitt arbeidsbelastning og dermed spare de begrensede glykogenlagrene."
  },
  {
    "topic": "Energistoffskiftet",
    "sessions": "Økt 11–12 (2 økter)",
    "question": "Hva betyr samlebegrepet 'metabolisme'?",
    "options": [
      "Kun nedbrytning av glukose i musklene",
      "Summen av alle kjemiske reaksjoner i kroppen, både nedbrytende (katabole) og oppbyggende (anabole) prosesser",
      "Kun transport av oksygen i arteriene",
      "Kun utskillelse av hormoner fra hypofysen"
    ],
    "correctIndex": 1,
    "explanation": "Metabolisme (stoffskifte) omfatter både katabolisme (nedbrytning av næringsstoffer for å frigjøre energi) og anabolisme (oppbygning av vev og energilagre)."
  },
  {
    "topic": "Næringsstoffene",
    "sessions": "Økt 13–14 (2 økter)",
    "question": "Hvordan er karbohydrater kjemisk bygget opp?",
    "options": [
      "Av aminosyrer bundet sammen med peptidbindinger",
      "Av karbon (C), hydrogen (H) og oksygen (O), og deles inn i monosakkarider, disakkarider og polysakkarider",
      "Av glyserol og tre fettsyrer",
      "Av nukleotider med fosfatgrupper"
    ],
    "correctIndex": 1,
    "explanation": "Karbohydrater består av C, H og O (ofte i forholdet 1:2:1), hvor monosakkarider (glukose, fruktose, galaktose) er grunnenhetene."
  },
  {
    "topic": "Næringsstoffene",
    "sessions": "Økt 13–14 (2 økter)",
    "question": "I hvilken form lagres karbohydrater i menneskekroppen, og hvor finnes de største lagrene?",
    "options": [
      "Som triglyserider i fettvevet",
      "Som glykogen i skjelettmuskulaturen (ca. 300–500 g) og i leveren (ca. 80–100 g)",
      "Som stivelse i blodplasma",
      "Som cellulose i binyrene"
    ],
    "correctIndex": 1,
    "explanation": "Muskelglykogen brukes lokalt av muskelcellene til energi, mens leverglykogen brytes ned til glukose for å opprettholde blodsukkeret."
  },
  {
    "topic": "Næringsstoffene",
    "sessions": "Økt 13–14 (2 økter)",
    "question": "Hvorfor kan bare leverglykogen – og ikke muskelglykogen – frigjøre glukose ut i blodbanen?",
    "options": [
      "Fordi muskelceller mangler glukose",
      "Fordi levercellene har enzymet glukose-6-fosfatase som fjerner fosfatgruppen slik at glukose kan passere ut gjennom cellemembranen, noe muskelceller mangler",
      "Fordi muskelglykogen består av fettsyrer",
      "Fordi insulin ødelegger muskelglykogen"
    ],
    "correctIndex": 1,
    "explanation": "Muskelceller mangler glukose-6-fosfatase; glukose-6-fosfat i muskelen er derfor 'låst' inne i cellen til egen energiomsetning."
  },
  {
    "topic": "Næringsstoffene",
    "sessions": "Økt 13–14 (2 økter)",
    "question": "Hvordan regulerer hormonet insulin blodsukkeret etter et karbohydratrikt måltid?",
    "options": [
      "Insulin skilles ut fra alfaceller i bukspyttkjertelen og øker blodsukkeret",
      "Insulin skilles ut fra betaceller i bukspyttkjertelen, binder til reseptorer på muskel- og fettceller og stimulerer GLUT4-transportører til å flytte seg til cellemembranen slik at glukose tas opp",
      "Insulin bryter ned leverglykogen til fri glukose i blodet",
      "Insulin hemmer opptak av glukose i musklene"
    ],
    "correctIndex": 1,
    "explanation": "Høyt blodsukker stimulerer betacellene i Langerhans' øyer til å skille ut insulin, som åpner for glukoseopptak via GLUT4 og fremmer glykogen- og fettlagring."
  },
  {
    "topic": "Næringsstoffene",
    "sessions": "Økt 13–14 (2 økter)",
    "question": "Hvilket hormon skilles ut når blodsukkeret blir lavt (f.eks. ved faste eller langvarig trening), og hvordan virker det?",
    "options": [
      "Insulin fra betaceller – senker blodsukkeret ytterligere",
      "Glukagon fra alfaceller i bukspyttkjertelen – stimulerer leveren til å bryte ned glykogen til glukose og frigi det til blodet",
      "Aldosteron fra binyrebarken – øker opptaket av natrium",
      "Melatonin fra konglekjertelen – reduserer kroppstemperaturen"
    ],
    "correctIndex": 1,
    "explanation": "Glukagon virker antagonistisk til insulin og øker blodsukkeret ved å stimulere glykogenolyse og glukoneogenese i leveren."
  },
  {
    "topic": "Næringsstoffene",
    "sessions": "Økt 13–14 (2 økter)",
    "question": "Hva menes med at en matvare har høy glykemisk indeks (GI)?",
    "options": [
      "At matvaren inneholder mye mettet fett",
      "At karbohydratene i matvaren fordøyes og tas opp raskt, noe som gir en rask og høy stigning i blodsukkeret",
      "At matvaren inneholder null kalorier",
      "At matvaren består av rene proteiner"
    ],
    "correctIndex": 1,
    "explanation": "Høy GI (f.eks. hvitt brød, sportsdrikk, sukker) gir rask blodsukkerstigning og kraftig insulinrespons, mens lav GI gir en langsommere og jevnere stigning."
  },
  {
    "topic": "Næringsstoffene",
    "sessions": "Økt 13–14 (2 økter)",
    "question": "Hvordan er et triglyserid (den vanligste formen for fett i kostholdet og kroppen) bygget opp?",
    "options": [
      "Ett glyserolmolekyl bundet til tre fettsyrer",
      "Tre glukosemolekyler bundet sammen i en ring",
      "En kjede av 20 ulike aminosyrer",
      "Ett kolesterolmolekyl bundet til fosfat"
    ],
    "correctIndex": 0,
    "explanation": "Triglyserider består av alkoholen glyserol forestret med tre fettsyrekjeder (mettede, enumettede eller flerumettede)."
  },
  {
    "topic": "Næringsstoffene",
    "sessions": "Økt 13–14 (2 økter)",
    "question": "Hvordan brytes fettsyrer ned til acetyl-CoA inne i mitokondriene?",
    "options": [
      "Ved anaerob glykolyse",
      "Ved beta-oksidasjon, hvor fettsyrekjeden klippes opp to og to karbonatomer av gangen",
      "Ved fermentering til laktat",
      "Ved glukoneogenese"
    ],
    "correctIndex": 1,
    "explanation": "Fettsyrer fraktes inn i mitokondriene (ved hjelp av karnitin) og gjennomgår beta-oksidasjon til acetyl-CoA, som deretter går inn i sitronsyresyklus."
  },
  {
    "topic": "Næringsstoffene",
    "sessions": "Økt 13–14 (2 økter)",
    "question": "Hvorfor kan ikke fett forbrennes anaerobt?",
    "options": [
      "Fordi fett ikke inneholder karbonatomer",
      "Fordi nedbrytningen av fettsyrer (beta-oksidasjon, sitronsyresyklus og elektrontransportkjeden) krever tilgang på oksygen i mitokondriene",
      "Fordi fett kun finnes i huden",
      "Fordi fettsyrer blokkerer insulinreseptorene"
    ],
    "correctIndex": 1,
    "explanation": "Kun karbohydrater (glukose/glykogen) kan danne ATP anaerobt via glykolysen. Fett krever alltid oksygen."
  },
  {
    "topic": "Næringsstoffene",
    "sessions": "Økt 13–14 (2 økter)",
    "question": "Hva er forskjellen på funksjonen til LDL-kolesterol og HDL-kolesterol i blodet?",
    "options": [
      "LDL fjerner kolesterol fra blodåreveggene, mens HDL avleirer kolesterol i åreveggene",
      "LDL transporterer kolesterol fra leveren ut til kroppens celler (høye nivåer øker risiko for åreforkalkning), mens HDL transporterer overskuddskolesterol tilbake til leveren for utskillelse",
      "Begge er hormoner produsert i skjoldbruskkjertelen",
      "HDL består utelukkende av sukker"
    ],
    "correctIndex": 1,
    "explanation": "HDL ('det gode kolesterolet') beskytter mot aterosklerose ved revers kolesteroltransport til leveren, mens forhøyet LDL fremmer plakkdannelse i arterieveggene."
  },
  {
    "topic": "Næringsstoffene",
    "sessions": "Økt 13–14 (2 økter)",
    "question": "Hvilke viktige oppgaver har fett i kroppen utover å være et energilager?",
    "options": [
      "Å frakte oksygen i de røde blodcellene",
      "Byggestein i cellemembraner (fosfolipider/kolesterol), varmeisolasjon, støtdemping rundt indre organer, opptak av fettløselige vitaminer (A, D, E, K) og dannelse av steroidhormoner",
      "Å danne enzymet amylase i spyttet",
      "Å regulere pH i magesekken"
    ],
    "correctIndex": 1,
    "explanation": "Fett er essensielt for cellemembraner, hormonproduksjon (testosteron, østrogen, kortisol), beskyttelse av organer og opptak av vitamin A, D, E og K."
  },
  {
    "topic": "Næringsstoffene",
    "sessions": "Økt 13–14 (2 økter)",
    "question": "Hva er byggesteinene i proteiner, og hvilket grunnstoff inneholder proteiner som skiller dem fra karbohydrater og fett?",
    "options": [
      "Fettsyrer – inneholder jern",
      "Aminosyrer – inneholder nitrogen (N)",
      "Monosakkarider – inneholder kalsium",
      "Nukleotider – inneholder natrium"
    ],
    "correctIndex": 1,
    "explanation": "Proteiner er bygget av 20 ulike aminosyrer (hvorav 9 er essensielle) og inneholder nitrogen i aminogruppen (-NH₂)."
  },
  {
    "topic": "Næringsstoffene",
    "sessions": "Økt 13–14 (2 økter)",
    "question": "Hva er anbefalt daglig proteininntak for en vanlig frisk voksen sammenlignet med en idrettsutøver som trener mye styrke eller utholdenhet?",
    "options": [
      "Vanlig voksen: 3,5 g/kg kroppsvekt; Idrettsutøver: 0,5 g/kg kroppsvekt",
      "Vanlig voksen: ca. 0,8–1,1 g/kg kroppsvekt/dag; Idrettsutøver: ca. 1,2–2,0 g/kg kroppsvekt/dag",
      "Begge grupper trenger nøyaktig 0,2 g/kg kroppsvekt/dag",
      "Idrettsutøvere trenger ingen proteiner dersom de spiser nok fett"
    ],
    "correctIndex": 1,
    "explanation": "Generell anbefaling er ca. 0,8–1,1 g/kg/dag, mens utøvere i hard trening (både styrke og utholdenhet) anbefales ca. 1,2–2,0 g/kg/dag."
  },
  {
    "topic": "Næringsstoffene",
    "sessions": "Økt 13–14 (2 økter)",
    "question": "Hva skjer i kroppen dersom man inntar langt mer protein enn kroppen trenger til oppbygning og vedlikehold?",
    "options": [
      "Overskuddet lagres direkte som ekstra muskelmasse uten trening",
      "Aminosyrene deamineres (nitrogendelen skilles ut som urea via nyrene i urinen), og karbonskjelettet omdannes til energi, glukose eller lagres som fett",
      "Overskuddet pustes ut som nitrogengass gjennom lungene",
      "Det omdannes til essensielle fettsyrer"
    ],
    "correctIndex": 1,
    "explanation": "Kroppen har ikke et eget 'proteinlager' for overskuddsaminosyrer. Nitrogenet skilles ut som urinstoff (urea) i urinen, mens resten brukes som energi eller lagres som triglyserider."
  },
  {
    "topic": "Næringsstoffene",
    "sessions": "Økt 13–14 (2 økter)",
    "question": "I hvilken situasjon øker kroppens bruk av protein som energikilde merkbart under fysisk arbeid?",
    "options": [
      "Under en 100-metersprint",
      "Ved svært langvarig arbeid når glykogenlagrene begynner å bli tømt",
      "De første 30 sekundene av en rolig spasertur",
      "Kun ved maksimal isometrisk styrketrening"
    ],
    "correctIndex": 1,
    "explanation": "Normalt bidrar protein kun med 2–5 % av energien under arbeid, men ved langvarig aktivitet og lave glykogenlagre øker proteinnedbrytningen (bl.a. til glukoneogenese) til 10–15 %."
  },
  {
    "topic": "Næringsstoffene",
    "sessions": "Økt 13–14 (2 økter)",
    "question": "Hvordan defineres respiratorisk kvotient (RQ / RER)?",
    "options": [
      "Forholdet mellom innåndet O₂ og utåndet N₂",
      "Forholdet mellom mengden produsert karbondioksid (VCO₂) og forbrukt oksygen (VO₂): RQ = VCO₂ / VO₂",
      "Forskjellen mellom vitalkapasitet og tidevolum",
      "Antall pust per minutt delt på hjertefrekvensen"
    ],
    "correctIndex": 1,
    "explanation": "RQ = VCO₂ / VO₂ brukes for å beregne fordelingen mellom fett- og karbohydratforbrenning i hvile og submaksimalt arbeid."
  },
  {
    "topic": "Næringsstoffene",
    "sessions": "Økt 13–14 (2 økter)",
    "question": "Hvilke RQ-verdier tilsvarer henholdsvis ren fettforbrenning og ren karbohydratforbrenning?",
    "options": [
      "Ren fettforbrenning: RQ = 1,00; Ren karbohydratforbrenning: RQ = 0,70",
      "Ren fettforbrenning: RQ ≈ 0,70; Ren karbohydratforbrenning: RQ = 1,00",
      "Ren fettforbrenning: RQ = 0,50; Ren karbohydratforbrenning: RQ = 2,00",
      "Begge har RQ = 0,85"
    ],
    "correctIndex": 1,
    "explanation": "Fettsyrer krever mer O₂ per produsert CO₂ (RQ ≈ 0,70), mens glukose gir 6 CO₂ per 6 O₂ forbrukt (RQ = 6/6 = 1,00)."
  },
  {
    "topic": "Fysisk aktivitet og helse",
    "sessions": "Økt 15–16 (2 økter)",
    "question": "Hva er Helsedirektoratets generelle anbefaling for fysisk aktivitet for voksne per uke?",
    "options": [
      "Minst 30 minutter med moderat aktivitet én gang i uken",
      "Minst 150–300 minutter med moderat intensitet, eller 75–150 minutter med høy intensitet (eller en tilsvarende kombinasjon), samt styrketrening minst 2 dager i uken",
      "Minst 60 minutter med maksimal intensitet hver eneste dag",
      "Kun styrketrening 1 dag i uken"
    ],
    "correctIndex": 1,
    "explanation": "Voksne anbefales ukentlig 150–300 min moderat eller 75–150 min høy intensitet, muskelstyrkende aktiviteter minst 2 ganger/uke, og å begrense stillesitting."
  },
  {
    "topic": "Fysisk aktivitet og helse",
    "sessions": "Økt 15–16 (2 økter)",
    "question": "Hva er Helsedirektoratets anbefaling for fysisk aktivitet for barn og unge?",
    "options": [
      "Minst 150 minutter i uken med lav intensitet",
      "Minst 60 minutter moderat til høy fysisk aktivitet hver dag, inkludert aktivitet med høy intensitet og styrkende øvelser minst 3 ganger i uken",
      "Maks 30 minutter fysisk aktivitet per dag for å unngå slitasje",
      "Kun organisert idrett to ganger i uken"
    ],
    "correctIndex": 1,
    "explanation": "Barn og unge anbefales i gjennomsnitt minst 60 minutter daglig moderat til høy aktivitet, med innslag av høy intensitet og muskel-/skjelettstyrkende aktivitet minst 3 dager i uken."
  },
  {
    "topic": "Fysisk aktivitet og helse",
    "sessions": "Økt 15–16 (2 økter)",
    "question": "Hvordan er aktivitetspyramiden bygget opp fra bunnen (basen) til toppen?",
    "options": [
      "Base: Inaktivitet → Midten: Styrke → Toppen: Hverdagsaktivitet",
      "Base: Hverdagsaktivitet/energiforbruk (helst hver dag, minst 30 min) → Nivå 2: Kondisjon (3–5 dager/uke) → Nivå 3: Styrke/bevegelighet (2–3 dager/uke) → Toppen: Inaktivitet (begrenses mest mulig)",
      "Base: Maksimal sprint → Toppen: Spaserturer",
      "Alle nivåer skal utføres i nøyaktig 60 minutter daglig"
    ],
    "correctIndex": 1,
    "explanation": "Aktivitetspyramiden har daglig hverdagsaktivitet som bred grunnmur, deretter kondisjonstrening 3–5 dager/uke, styrke 2–3 dager/uke, og minimering av inaktivitet på toppen."
  },
  {
    "topic": "Fysisk aktivitet og helse",
    "sessions": "Økt 15–16 (2 økter)",
    "question": "Hvilken intensitet og varighet anbefales i kondisjonsnivået (nivå 2) i aktivitetspyramiden?",
    "options": [
      "5 minutter med lav intensitet 1 dag i uken",
      "20–60 minutter 3–5 dager i uken med moderat til høy intensitet (12–16 på Borgs RPE-skala, ca. 55/65–90 % av maks HF)",
      "Kun maksimal anaerob sprint i 10 sekunder",
      "Over 3 timer daglig ved 95 % av maks HF"
    ],
    "correctIndex": 1,
    "explanation": "Kondisjonstrening i aktivitetspyramiden anbefales 3–5 dager/uke i 20–60 minutter med moderat til høy intensitet (Borgs skala 12–16)."
  },
  {
    "topic": "Fysisk aktivitet og helse",
    "sessions": "Økt 15–16 (2 økter)",
    "question": "Hvilke retningslinjer gis for styrketrening i aktivitetspyramiden?",
    "options": [
      "2–3 dager i uken, 8–10 øvelser med 8–12 RM til muskulær utmattelse (1–3 sett)",
      "Hver dag med 1 RM i kun én øvelse",
      "1 dag i måneden med 100 repetisjoner",
      "Styrketrening frarådes i aktivitetspyramiden"
    ],
    "correctIndex": 0,
    "explanation": "Aktivitetspyramiden angir styrketrening 2–3 dager per uke med 8–10 øvelser for store muskelgrupper, 8–12 RM."
  },
  {
    "topic": "Fysisk aktivitet og helse",
    "sessions": "Økt 15–16 (2 økter)",
    "question": "I hvilke situasjoner kan det være hensiktsmessig å starte høyere oppe i aktivitetspyramiden (med styrketrening) før man fokuserer på pyramidens base?",
    "options": [
      "Hos toppidrettsutøvere i utholdenhetsidrett",
      "Hos eldre eller personer med kronisk sykdom som har så svekket muskulatur at styrketrening er nødvendig først for å klare grunnleggende hverdagsaktiviteter som å gå tur",
      "Hos alle barn under 10 år",
      "Aldri – man må alltid følge pyramiden strengt nedenfra og opp"
    ],
    "correctIndex": 1,
    "explanation": "Ved betydelig muskelsvakhet (f.eks. ved høy alder eller sykdom) kan styrketrening være en forutsetning for å klare å gå i trapper eller spasere."
  },
  {
    "topic": "Fysisk aktivitet og helse",
    "sessions": "Økt 15–16 (2 økter)",
    "question": "Hva viser nasjonale kartlegginger (Kan-undersøkelsene / UngKan) om aktivitetsnivået til barn, unge og voksne i Norge?",
    "options": [
      "Over 95 % av alle voksne og 15-åringer oppfyller anbefalingene for fysisk aktivitet",
      "Aktivitetsnivået er høyest blant de yngste barna (6-åringer), faller markant gjennom ungdomsårene (spesielt fra 9 til 15 år), og kun rundt 30–35 % av voksne oppfyller minimumsanbefalingene (objektivt målt)",
      "15-åringer er mer fysisk aktive enn 6-åringer",
      "Voksne sitter i snitt mindre enn 2 timer stille per dag"
    ],
    "correctIndex": 1,
    "explanation": "Norske studier viser et tydelig fall i daglig moderat-til-høy aktivitet fra 6–9-årsalderen til 15-årsalderen, og at bare rundt en tredjedel av voksne oppfyller anbefalingene ved objektiv måling."
  },
  {
    "topic": "Fysisk aktivitet og helse",
    "sessions": "Økt 15–16 (2 økter)",
    "question": "Hvilken effekt har regelmessig utholdenhetstrening hos en tidligere utrent person på hjertet?",
    "options": [
      "Økt hvilepuls og redusert slagvolum",
      "Økt slagvolum i hvile og under arbeid, lavere hvilepuls og lavere arbeidsfrekvens på en gitt submaksimalt belastning, samt økt maksimalt minuttvolum",
      "Økt maksimal hjertefrekvens med 20–30 slag/min",
      "Redusert hjertekammervolum"
    ],
    "correctIndex": 1,
    "explanation": "Hjertet tilpasser seg med større kammervolum og økt fylling, noe som gir større slagvolum og dermed lavere puls på enhver submaksimalt belastning."
  },
  {
    "topic": "Fysisk aktivitet og helse",
    "sessions": "Økt 15–16 (2 økter)",
    "question": "Hvilken effekt har utholdenhetstrening på blodet hos en utrent person?",
    "options": [
      "Redusert totalt blodvolum",
      "Økt totalt blodvolum (spesielt rask økning i blodplasmavolum de første ukene, etterfulgt av økning i total hemoglobinmasse/røde blodceller)",
      "Kraftig økning i LDL-kolesterol",
      "Redusert antall blodplater"
    ],
    "correctIndex": 1,
    "explanation": "Økt plasmavolum bedrer venøs tilbakestrømning, øker slagvolumet og forbedrer kroppens evne til varmeregulering (svetting)."
  },
  {
    "topic": "Fysisk aktivitet og helse",
    "sessions": "Økt 15–16 (2 økter)",
    "question": "Hvilke tilpasninger skjer i skjelettmuskulaturen hos en utrent etter en periode med utholdenhetstrening?",
    "options": [
      "Økt kapillærtetthet rundt muskelfibrene, økt antall og størrelse på mitokondrier, og økt innhold av myoglobin og aerobe enzymer",
      "Redusert glykogenlager og færre kapillærer",
      "Omdannelse av muskelvev til fettvev",
      "Redusert insulinfølsomhet"
    ],
    "correctIndex": 0,
    "explanation": "Disse perifere tilpasningene gir kortere diffusjonsvei for oksygen fra kapillær til mitokondrie og øker musklenes oksidative kapasitet."
  },
  {
    "topic": "Fysisk aktivitet og helse",
    "sessions": "Økt 15–16 (2 økter)",
    "question": "Hvordan påvirker regelmessig fysisk aktivitet risikoen for livsstilssykdommer som type 2-diabetes og hjerte- og karsykdommer?",
    "options": [
      "Fysisk aktivitet øker insulinresistensen og blodtrykket",
      "Fysisk aktivitet øker muskelcellenes insulinfølsomhet (bedre glukoseopptak), senker hvileblodtrykket og gir en gunstigere blodlipidprofil (mer HDL, lavere triglyserider)",
      "Fysisk aktivitet har kun effekt dersom man går ned minst 20 kg i vekt",
      "Fysisk aktivitet øker risikoen for hjerteinfarkt i hvile"
    ],
    "correctIndex": 1,
    "explanation": "Trening øker GLUT4-mengden og insulinfølsomheten i muskulaturen, bedrer endotelfunksjonen i blodårene og motvirker metabolsk syndrom."
  },
  {
    "topic": "Fysisk aktivitet og helse",
    "sessions": "Økt 15–16 (2 økter)",
    "question": "Hvor finner man den største relative helsegevinsten ved å øke det fysiske aktivitetsnivået?",
    "options": [
      "Når en toppidrettsutøver øker treningen fra 20 til 25 timer i uken",
      "Når en helt fysisk inaktiv person går fra ingen aktivitet til litt/moderat regelmessig fysisk aktivitet",
      "Kun når man trener over 90 % av maksimal hjertefrekvens",
      "Helsegevinsten er helt lineær uten avtagende grensenytte"
    ],
    "correctIndex": 1,
    "explanation": "Dose-respons-kurven for fysisk aktivitet og helse er brattest i starten: å gå fra inaktiv til litt aktiv gir størst reduksjon i sykelighet og dødelighet."
  },
  {
    "topic": "Fysisk aktivitet og helse",
    "sessions": "Økt 15–16 (2 økter)",
    "question": "Hva måler Borgs RPE-skala (6–20)?",
    "options": [
      "Blodets pH-verdi",
      "Subjektiv opplevd anstrengelse (Rate of Perceived Exertion), der 6 tilsvarer ingen anstrengelse og 20 tilsvarer maksimal anstrengelse",
      "Antall gram karbohydrat forbrent per minutt",
      "Lungenes residualvolum"
    ],
    "correctIndex": 1,
    "explanation": "Borgs RPE-skala (6–20) er et validert verktøy for å vurdere opplevd anstrengelse under arbeid (12–13 = moderat/talevennlig, 15–16 = anstrengende)."
  },
  {
    "topic": "Fysisk aktivitet og helse",
    "sessions": "Økt 15–16 (2 økter)",
    "question": "Hvilken type fysisk aktivitet er spesielt viktig for å stimulere økt beinmineraltetthet og forebygge benskjørhet (osteoporose)?",
    "options": [
      "Svømming og sykling i flatt terreng",
      "Vektbærende aktivitet med støtbelastning og styrketrening (f.eks. løping, hopp, ballspill og tung styrke)",
      "Rolig tøying i sittende stilling",
      "Avspenningsøvelser i vann"
    ],
    "correctIndex": 1,
    "explanation": "Skjelettet tilpasser seg mekanisk belastning og drag fra sener/støt (Wolffs lov), slik at vektbærende og eksplosive aktiviteter gir best osteogen stimulus."
  },
  {
    "topic": "Fysisk aktivitet og helse",
    "sessions": "Økt 15–16 (2 økter)",
    "question": "Hvilke tiltak på samfunns- og nærmiljønivå regnes som effektive for å fremme fysisk aktivitet hos barn, unge og voksne?",
    "options": [
      "Å fjerne gang- og sykkelveier for å gi plass til mer biltrafikk",
      "Tilrettelegging for aktiv transport (trygge gang-/sykkelveier), aktive skolehverdager, attraktive nærmiljøanlegg/lekeplasser og lavterskeltilbud på arbeidsplassen",
      "Å innføre strenge karakterkrav i barneidretten fra 6-årsalderen",
      "Å forby fysisk aktivitet i friminuttene"
    ],
    "correctIndex": 1,
    "explanation": "Strukturelle tiltak som gjør det enkelt og trygt å velge aktivitet i hverdagen (aktiv transport, skole, arbeidsplass, nærmiljø) har bred og varig effekt i befolkningen."
  },
  {
    "topic": "Fysisk aktivitet og helse",
    "sessions": "Økt 15–16 (2 økter)",
    "question": "Hvordan påvirkes arteriovenøs oksygendifferanse (a-v O₂-diff) ved maksimal anstrengelse etter en lengre periode med utholdenhetstrening?",
    "options": [
      "Den synker fordi musklene bruker mindre oksygen",
      "Den øker fordi økt kapillærtetthet og flere mitokondrier gjør at arbeidende muskler kan trekke ut en enda større andel oksygen fra blodet",
      "Den forblir helt uendret",
      "Den faller til null"
    ],
    "correctIndex": 1,
    "explanation": "Både sentrale (økt minuttvolum) og perifere (økt a-v O₂-diff gjennom flere kapillærer og mitokondrier) faktorer bidrar til høyere VO₂maks."
  },
  {
    "topic": "Væskebalanse og temperaturregulering",
    "sessions": "Økt 17 (1 økt)",
    "question": "Hva er forskjellen på likevarme (endoterme) og vekselvarme (ektoterme) organismer?",
    "options": [
      "Likevarme dyr har samme kroppstemperatur som omgivelsene, mens vekselvarme holder konstant 37 °C",
      "Likevarme organismer (pattedyr, fugler) holder en stabil indre kjernetemperatur uavhengig av omgivelsestemperaturen ved indre varmeproduksjon og regulering, mens vekselvarme (fisk, krypdyr, amfibier) har kroppstemperatur som varierer med omgivelsene",
      "Vekselvarme dyr kan ikke overleve i vann",
      "Likevarme dyr mangler svettekjertler og stoffskifte"
    ],
    "correctIndex": 1,
    "explanation": "Mennesket er likevarmt og regulerer kjernetemperaturen tett rundt ca. 37 °C ved å balansere varmeproduksjon og varmetap."
  },
  {
    "topic": "Væskebalanse og temperaturregulering",
    "sessions": "Økt 17 (1 økt)",
    "question": "Hvor i hjernen ligger kroppens temperaturreguleringssenter ('termostaten')?",
    "options": [
      "I lillehjernen",
      "I hypotalamus",
      "I bakhodelappen",
      "I ryggmargen"
    ],
    "correctIndex": 1,
    "explanation": "Hypotalamus mottar informasjon fra temperaturreseptorer i huden og i indre organer/blodet, og setter i gang varmebevarende eller varmeavgivende tiltak."
  },
  {
    "topic": "Væskebalanse og temperaturregulering",
    "sessions": "Økt 17 (1 økt)",
    "question": "Hvilken varmeoverføringsmekanisme er den ENESTE måten kroppen kan kvitte seg med varme på når omgivelsestemperaturen er høyere enn hudtemperaturen?",
    "options": [
      "Varmestråling (radiasjon)",
      "Ledning (konduksjon)",
      "Strømning (konveksjon)",
      "Fordampning (evaporasjon av svette)"
    ],
    "correctIndex": 3,
    "explanation": "Ved stråling, ledning og konveksjon går varme alltid fra varmt til kaldt. Er omgivelsene varmere enn huden, vil kroppen ta opp varme via disse tre mekanismene, og fordampning av svette er eneste mulige varmetap."
  },
  {
    "topic": "Væskebalanse og temperaturregulering",
    "sessions": "Økt 17 (1 økt)",
    "question": "Hvorfor er svetting lite effektivt for å kjøle ned kroppen i svært høy luftfuktighet?",
    "options": [
      "Fordi svettekjertlene slutter å produsere svette når det er fuktig",
      "Fordi luften allerede er mettet med vanndamp slik at svetten ikke fordamper fra huden, men bare renner av uten å ta med seg fordampningsvarme",
      "Fordi høy luftfuktighet øker varmeledning inn i kroppen",
      "Fordi kroppstemperaturen synker av seg selv i fuktig luft"
    ],
    "correctIndex": 1,
    "explanation": "Det er selve faseovergangen fra væske til gass (fordampning) som krever varmeenergi fra huden. Svette som drypper av kjøler ikke kroppen."
  },
  {
    "topic": "Væskebalanse og temperaturregulering",
    "sessions": "Økt 17 (1 økt)",
    "question": "Hva menes med varmeoverføring ved 'konveksjon'?",
    "options": [
      "Varmeoverføring via elektromagnetiske bølger uten fysisk kontakt",
      "Varmeoverføring ved at oppvarmet luft eller vann nærmest huden strømmer bort og erstattes av ny, kjøligere luft/vann (forsterkes av vind eller bevegelse)",
      "Varmeoverføring når man sitter direkte på et kaldt fjell",
      "Varmeoverføring ved fordampning fra luftveiene"
    ],
    "correctIndex": 1,
    "explanation": "Konveksjon skjer ved bevegelse i luft eller vann rundt kroppen. Vind (vindavkjøling) eller svømming i kaldt vann øker konveksjonstapet dramatisk."
  },
  {
    "topic": "Væskebalanse og temperaturregulering",
    "sessions": "Økt 17 (1 økt)",
    "question": "Hvilke fysiologiske tilpasninger skjer ved varmeakklimatisering etter 1–2 uker med trening i varmt klima?",
    "options": [
      "Man slutter å svette og blodvolumet synker",
      "Svetteproduksjonen starter tidligere (ved lavere kjernetemperatur), man svetter mer, svetten blir mer fortynnet (mindre salttap), og blodplasmavolumet øker",
      "Hvilepulsen stiger med 30 slag/min",
      "Hudblodstrømmen stanses helt"
    ],
    "correctIndex": 1,
    "explanation": "Varmeakklimatisering gir økt plasmavolum, større og mer effektiv svettekapasitet samt økt aldosteronvirkning som sparer natrium i svetten."
  },
  {
    "topic": "Væskebalanse og temperaturregulering",
    "sessions": "Økt 17 (1 økt)",
    "question": "Hva menes med tilstanden heteslag (heat stroke)?",
    "options": [
      "En mild og ufarlig muskelkrampe etter trening",
      "En livstruende tilstand der kroppens temperaturregulering svikter og kjernetemperaturen stiger over ca. 40–41 °C, med påvirkning av sentralnervesystemet (forvirring, bevisstløshet) og risiko for organsvikt",
      "Når kroppstemperaturen faller under 35 °C",
      "En allergisk reaksjon mot solkrem"
    ],
    "correctIndex": 1,
    "explanation": "Heteslag er en akutt medisinsk nødsituasjon som krever umiddelbar og rask nedkjøling av kroppen."
  },
  {
    "topic": "Væskebalanse og temperaturregulering",
    "sessions": "Økt 17 (1 økt)",
    "question": "Hvilke to hormoner er viktigst for å regulere kroppens væske- og saltbalanse ved dehydrering?",
    "options": [
      "Insulin og glukagon",
      "Antidiuretisk hormon (ADH / vasopressin) som øker vannreabsorpsjonen i nyrene, og aldosteron som øker reabsorpsjonen av natrium (Na⁺) og vann i nyrene",
      "Tyroksin og melatonin",
      "Veksthormon og prolaktin"
    ],
    "correctIndex": 1,
    "explanation": "ADH (fra hypofysens baklapp) gjør samlerørene i nyrene mer gjennomtrengelige for vann, mens aldosteron (fra binyrebarken) sparer Na⁺ og vann."
  },
  {
    "topic": "Hormonsystemet",
    "sessions": "Økt 18 (1 økt)",
    "question": "Hva er en hovedforskjell mellom signaloverføring i nervesystemet og i hormonsystemet (det endokrine systemet)?",
    "options": [
      "Nervesystemet bruker blodbanen, mens hormonsystemet bruker aksoner",
      "Nervesystemet sender raske, kortvarige og målrettede elektriske/kjemiske signaler via nervebaner, mens hormonsystemet skiller ut kjemiske signalstoffer til blodet som virker saktere og mer langvarig på målceller med riktige reseptorer",
      "Hormonsystemet virker kun på skjelettmuskler",
      "Det finnes ingen reseptorer for hormoner på målcellene"
    ],
    "correctIndex": 1,
    "explanation": "Hormoner fraktes med blodet til hele kroppen, men påvirker kun målceller som har spesifikke reseptorer for det aktuelle hormonet."
  },
  {
    "topic": "Hormonsystemet",
    "sessions": "Økt 18 (1 økt)",
    "question": "Hva er forskjellen på virkningsmekanismen til vannløselige hormoner (peptidhormoner/aminhormoner) og fettløselige hormoner (steroidhormoner)?",
    "options": [
      "Vannløselige hormoner binder til reseptorer på utsiden av cellemembranen (og aktiverer sekundære budbringere), mens fettløselige steroidhormoner passerer gjennom cellemembranen og binder til reseptorer inne i cellen/cellekjernen",
      "Fettløselige hormoner kan ikke passere cellemembranen",
      "Vannløselige hormoner binder direkte til DNA i cellekjernen",
      "Begge typer virker uten å binde til noen reseptor"
    ],
    "correctIndex": 0,
    "explanation": "Steroidhormoner (f.eks. testosteron, østrogen, kortisol) er fettløselige, diffunderer gjennom fosfolipidmembranen og regulerer genuttrykk direkte."
  },
  {
    "topic": "Hormonsystemet",
    "sessions": "Økt 18 (1 økt)",
    "question": "Hvilken overordnet rolle har hypotalamus i hormonsystemet?",
    "options": [
      "Hypotalamus produserer insulin og glukagon",
      "Hypotalamus kobler sammen nervesystemet og hormonsystemet ved å produsere frigjørings- og hemmingshormoner som styrer hypofysens forlapp, samt produsere ADH og oksytocin som lagres i hypofysens baklapp",
      "Hypotalamus produserer røde blodceller",
      "Hypotalamus sitter i binyrene"
    ],
    "correctIndex": 1,
    "explanation": "Hypotalamus fungerer som overordnet kontrollsenter for det endokrine systemet via styring av hypofysen."
  },
  {
    "topic": "Hormonsystemet",
    "sessions": "Økt 18 (1 økt)",
    "question": "Hvilke hormoner produseres i hypofysens forlapp (adenohypofysen)?",
    "options": [
      "Insulin, glukagon og adrenalin",
      "Veksthormon (GH), TSH, ACTH, FSH, LH og prolaktin",
      "Tyroksin, melatonin og erytropoietin",
      "Aldosteron, kortisol og testosteron"
    ],
    "correctIndex": 1,
    "explanation": "Adenohypofysen produserer og skiller ut GH, TSH (til skjoldbruskkjertelen), ACTH (til binyrebarken), FSH og LH (til kjønnskjertlene) og prolaktin."
  },
  {
    "topic": "Hormonsystemet",
    "sessions": "Økt 18 (1 økt)",
    "question": "Hvilke to hormoner frigjøres fra hypofysens baklapp (nevrohypofysen), og hvilke hovedoppgaver har de?",
    "options": [
      "Adrenalin og noradrenalin – øker hjertefrekvensen",
      "Antidiuretisk hormon (ADH – sparer vann i nyrene) og oksytocin (stimulerer sammentrekning av livmoren under fødsel og utdrivning av morsmelk)",
      "Veksthormon og tyroksin – øker stoffskiftet",
      "Leptin og ghrelin – regulerer sult og metthet"
    ],
    "correctIndex": 1,
    "explanation": "ADH og oksytocin syntetiseres i hypotalamus og fraktes via aksoner til hypofysens baklapp hvor de frigjøres til blodet."
  },
  {
    "topic": "Hormonsystemet",
    "sessions": "Økt 18 (1 økt)",
    "question": "Hvilke hormoner produseres i skjoldbruskkjertelen (thyreoidea), og hva er deres hovedfunksjon?",
    "options": [
      "Kortisol og aldosteron – regulerer saltbalansen",
      "Tyroksin (T4) og trijodtyronin (T3) – regulerer kroppens basalstoffskifte (energiomsetning), varmeproduksjon og vekst/utvikling",
      "Erytropoietin (EPO) – stimulerer dannelse av røde blodceller",
      "Melatonin – styrer døgnrytmen"
    ],
    "correctIndex": 1,
    "explanation": "T3 og T4 (som krever jod) øker forbrenningen og varmeproduksjonen i kroppens celler."
  },
  {
    "topic": "Hormonsystemet",
    "sessions": "Økt 18 (1 økt)",
    "question": "Hvor produseres hormonet erytropoietin (EPO), og hva er dets funksjon?",
    "options": [
      "I hypofysen – stimulerer muskelvekst",
      "Hovedsakelig i nyrene (ved lavt oksygentrykk i blodet) – stimulerer beinmargen til å produsere flere røde blodceller (erytrocytter)",
      "I bukspyttkjertelen – senker blodsukkeret",
      "I fettvevet – demper appetitten"
    ],
    "correctIndex": 1,
    "explanation": "Ved hypoksi (f.eks. ved opphold i høyden) skiller nyrene ut mer EPO, som øker produksjonen av røde blodceller og dermed blodets O₂-transportkapasitet."
  },
  {
    "topic": "Hormonsystemet",
    "sessions": "Økt 18 (1 økt)",
    "question": "Hvor produseres hormonene leptin og ghrelin, og hvordan påvirker de appetittreguleringen?",
    "options": [
      "Begge produseres i skjoldbruskkjertelen og øker pulsen",
      "Leptin produseres i fettceller og gir metthetsfølelse (demper appetitt), mens ghrelin produseres i magesekken og stimulerer sultfølelse (øker appetitt)",
      "Leptin produseres i nyrene og ghrelin i lungene",
      "Leptin stimulerer sult og ghrelin gir metthet"
    ],
    "correctIndex": 1,
    "explanation": "Ghrelin ('sulthormonet' fra magesekken) stiger før måltid og stimulerer appetittsenteret i hypotalamus, mens leptin (fra fettvev) signaliserer energilagre og metthet."
  }
];
