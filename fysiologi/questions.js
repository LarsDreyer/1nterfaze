// IDR 131 Fysiologi - 150 flervalgsspørsmål vektet etter undervisningsplanen
const QUESTIONS = [
  {
    "topic": "Celler og vev",
    "sessions": "Økt 1 (1 økt)",
    "question": "Hva består cytoplasma i en menneskecelle hovedsakelig av?",
    "options": [
      "Cytosol og organellene i den",
      "Fosfolipidlaget rundt hele cellen",
      "Mitokondrier og ribosomer uten væske",
      "Kun cellekjernen og arvestoffet DNA"
    ],
    "correctIndex": 0,
    "explanation": "Cytoplasma omfatter alt inne i cellen utenfor cellekjernen, det vil si både cellevæsken (cytosol) og celleorganellene."
  },
  {
    "topic": "Celler og vev",
    "sessions": "Økt 1 (1 økt)",
    "question": "Hvilken celleorganelle har som hovedoppgave å produsere mesteparten av cellens ATP gjennom aerob energiomsetning?",
    "options": [
      "Lysosomene",
      "Golgiapparatet",
      "Ribosomene",
      "Mitokondriene"
    ],
    "correctIndex": 3,
    "explanation": "Mitokondriene er cellens 'kraftverk' hvor sitronsyresyklus og elektrontransportkjeden foregår og danner store mengder ATP."
  },
  {
    "topic": "Celler og vev",
    "sessions": "Økt 1 (1 økt)",
    "question": "Hva er hovedfunksjonen til ribosomene i en celle?",
    "options": [
      "Bryte ned avfallsstoffer og organeller",
      "Produsere steroidhormoner og kolesterol",
      "Sette sammen aminosyrer til proteiner",
      "Lagre kalsiumioner inne i muskelceller"
    ],
    "correctIndex": 2,
    "explanation": "Ribosomene leser av mRNA og kobler sammen aminosyrer til polypeptidkjeder (proteiner)."
  },
  {
    "topic": "Celler og vev",
    "sessions": "Økt 1 (1 økt)",
    "question": "Hva menes med osmose over en halvgjennomtrengelig cellemembran?",
    "options": [
      "Netto bevegelse av vann mot høyest konsentrasjon av oppløste stoffer",
      "Aktiv transport av natriumioner mot sin konsentrasjonsgradient",
      "Eksocytose av sekretoriske vesikler ut gjennom hele cellemembranen",
      "Passiv transport av glukose gjennom egne bæreproteiner i membranen"
    ],
    "correctIndex": 0,
    "explanation": "Osmose er diffusjon av vann over en semipermeabel membran mot det området som har høyest konsentrasjon av osmotisk aktive partikler."
  },
  {
    "topic": "Celler og vev",
    "sessions": "Økt 1 (1 økt)",
    "question": "Hvordan er cellemembranen i hovedsak bygget opp?",
    "options": [
      "Et tett nettverk av aktin- og myosinfilamenter",
      "En stiv yttervegg av kollagen og kalsiumsalter",
      "Et dobbelt fosfolipidlag med proteiner og kolesterol",
      "Et enkelt lag av cellulose og forgrenet glykogen"
    ],
    "correctIndex": 2,
    "explanation": "Cellemembranen består av et fosfolipid-dobbeltlag (hydrofile hoder utover, hydrofobe haler innover) med transportproteiner, reseptorer og kolesterol."
  },
  {
    "topic": "Celler og vev",
    "sessions": "Økt 1 (1 økt)",
    "question": "Hvilken mekanisme krever direkte forbruk av energi (ATP) ved transport over cellemembranen?",
    "options": [
      "Primær aktiv transport som Na⁺/K⁺-pumpen",
      "Osmotisk transport av vann gjennom akvaporiner",
      "Enkel diffusjon av oksygengass (O₂) inn i cellen",
      "Fasilitert diffusjon av glukose via GLUT4-kanaler"
    ],
    "correctIndex": 0,
    "explanation": "Aktiv transport flytter stoffer mot deres konsentrasjonsgradient og krever energi fra spaltning av ATP, slik som Na⁺/K⁺-pumpen gjør."
  },
  {
    "topic": "Celler og vev",
    "sessions": "Økt 1 (1 økt)",
    "question": "Hva er den viktigste oppgaven til DNA i cellekjernen?",
    "options": [
      "Å fungere som cellens umiddelbare energilager ved sprint",
      "Å frakte oksygen fra lungealveolene ut til muskelvevet",
      "Å bryte ned melkesyre til pyruvat inne i cellevæsken",
      "Å bære den genetiske oppskriften for cellens proteiner"
    ],
    "correctIndex": 3,
    "explanation": "DNA inneholder genene som koder for hvilke proteiner og enzymer cellen skal produsere, og overfører arvematerialet ved celledeling."
  },
  {
    "topic": "Celler og vev",
    "sessions": "Økt 1 (1 økt)",
    "question": "Hvilken av følgende makromolekylgrupper utgjør hovedbyggesteinene i enzymer, reseptorer og kontraktile filamenter?",
    "options": [
      "Polysakkarider",
      "Proteiner",
      "Triglyserider",
      "Nukleinsyrer"
    ],
    "correctIndex": 1,
    "explanation": "Proteiner (bygget av aminosyrer) utgjør enzymer, membranreseptorer, transportkanaler og strukturelle/kontraktile proteiner som aktin og myosin."
  },
  {
    "topic": "Muskelsystemet",
    "sessions": "Økt 2–3 (2 økter)",
    "question": "Hvilket utsagn skiller skjelettmuskelvev fra glatt muskelvev og hjertemuskelvev?",
    "options": [
      "Det er tverrstripet, flerkjernet og viljestyrt",
      "Det finnes hovedsakelig i blodårer og tarmvegg",
      "Det mangler tverrstripning og styres autonomt",
      "Det har innskuddsskiver mellom enkeltcellene"
    ],
    "correctIndex": 0,
    "explanation": "Skjelettmuskelfibre er lange, sylindriske, flerkjernede, tverrstripete og styres av det somatiske (viljestyrte) nervesystemet."
  },
  {
    "topic": "Muskelsystemet",
    "sessions": "Økt 2–3 (2 økter)",
    "question": "Hva avgrenser én sarkomer i en myofibrill?",
    "options": [
      "Sarkolemma og T-tubulinettet",
      "Z-skivene (Z-linjene)",
      "M-linjen i midten av båndet",
      "A-båndets ytterste avgrensning"
    ],
    "correctIndex": 1,
    "explanation": "En sarkomer er den minste funksjonelle kontraktile enheten i en muskelfiber og ligger mellom to Z-skiver."
  },
  {
    "topic": "Muskelsystemet",
    "sessions": "Økt 2–3 (2 økter)",
    "question": "Hva skjer med lengden på aktin- og myosinfilamentene når en sarkomer forkortes under konsentrisk arbeid?",
    "options": [
      "Begge filamenttypene trekker seg sammen og forkortes med 50 %",
      "Verken aktin eller myosin endrer lengde; de glir over hverandre",
      "Aktinfilamentene blir kortere mens myosin forblir like langt",
      "Myosinfilamentene blir kortere mens aktin forblir like langt"
    ],
    "correctIndex": 1,
    "explanation": "Ifølge glidende-filament-teorien endrer ikke selve proteinfilamentene lengde – myosinhodene trekker aktinfilamentene inn mot midten av sarkomeren (M-linjen)."
  },
  {
    "topic": "Muskelsystemet",
    "sessions": "Økt 2–3 (2 økter)",
    "question": "Hvilken rolle har kalsiumioner (Ca²⁺) når et aksjonspotensial sprer seg ned i T-tubuli?",
    "options": [
      "Ca²⁺ pumper natriumioner ut av muskelcellen for å starte repolarisering",
      "Ca²⁺ binder seg direkte til myosinhodet og spalter ATP til ADP og fosfat",
      "Ca²⁺ bryter ned acetylkolin i synapsespalten slik at nerveimpulsen stanser",
      "Ca²⁺ binder til troponin så tropomyosin avdekker bindingsseter på aktin"
    ],
    "correctIndex": 3,
    "explanation": "Spenningsendringen i T-tubuli åpner Ca²⁺-kanaler i SR. Ca²⁺ binder til troponin, som trekker tropomyosin bort fra myosinbindingssetene på aktin."
  },
  {
    "topic": "Muskelsystemet",
    "sessions": "Økt 2–3 (2 økter)",
    "question": "Hvilke to hovedoppgaver har ATP i selve tverrbrosyklusen i en muskelcelle?",
    "options": [
      "Omdanne raske type 2x-fibre til utholdende type 1-fibre under arbeid",
      "Løsne myosinhodet fra aktin og tilføre energi til å spenne hodet",
      "Binde seg til troponin og skyve tropomyosin tilbake over aktintråden",
      "Åpne spenningsstyrte Na⁺-kanaler i endeplaten og lagre ekstra oksygen"
    ],
    "correctIndex": 1,
    "explanation": "Uten nytt ATP forblir myosinhodet låst til aktin (dødsstivhet/rigor). Spaltning av ATP gir energien til å spenne myosinhodet før neste tak, i tillegg til å drive Ca²⁺-pumpene i SR."
  },
  {
    "topic": "Muskelsystemet",
    "sessions": "Økt 2–3 (2 økter)",
    "question": "Hvordan avslutter en skjelettmuskel kontraksjonen og slapper av igjen?",
    "options": [
      "Kalsiumioner diffunderer passivt ut gjennom cellemembranen til vevsvæsken",
      "Myosinhodene løses midlertidig opp i cytosol til neste nerveimpuls ankommer",
      "Acetylkolin strømmer inn i T-tubuli og blokkerer bindingssetene på aktin",
      "Ca²⁺ pumpes tilbake til SR, løsner fra troponin og aktin dekkes til"
    ],
    "correctIndex": 3,
    "explanation": "Når nervesignalene opphører, pumper ATP-drevne Ca²⁺-pumper kalsium tilbake i SR. Dermed faller Ca²⁺ av troponin og tropomyosin blokkerer aktin igjen."
  },
  {
    "topic": "Muskelsystemet",
    "sessions": "Økt 2–3 (2 økter)",
    "question": "Hvilken egenskap kjennetegner muskelfibertype 1 sammenlignet med type 2x?",
    "options": [
      "Langsom kontraksjon, mange mitokondrier og høy utholdenhet",
      "Svært høy kontraksjonshastighet og få mitokondrier i cellen",
      "Høyest kraftutvikling og primært anaerob energiomsetning",
      "Rekrutteres utelukkende ved maksimal eksentrisk muskelbelastning"
    ],
    "correctIndex": 0,
    "explanation": "Type 1-fibre (langsomme oksidative) har høy tetthet av mitokondrier, kapillærer og myoglobin, lav trettbarhet, men lavere forkortningshastighet."
  },
  {
    "topic": "Muskelsystemet",
    "sessions": "Økt 2–3 (2 økter)",
    "question": "Hva kjennetegner muskelfibertype 2a?",
    "options": [
      "Utelukkende anaerob energiomsetning og utmattelse etter få sekunder",
      "Hurtig kontraksjon kombinert med god aerob og anaerob kapasitet",
      "Finnes utelukkende i hjertemuskulaturen og i de store blodåreveggene",
      "Svært langsom kontraksjon og manglende evne til anaerob glykolyse"
    ],
    "correctIndex": 1,
    "explanation": "Type 2a-fibre er hurtige oksidativ-glykolytiske fibre som utvikler stor kraft raskt, samtidig som de har relativt mange mitokondrier og kapillærer."
  },
  {
    "topic": "Muskelsystemet",
    "sessions": "Økt 2–3 (2 økter)",
    "question": "Hva kjennetegner muskelfibertype 2x (tidligere ofte kalt 2b i humanfysiologi)?",
    "options": [
      "Svært rask kontraksjon, stor kraft, få mitokondrier og rask trettbarhet",
      "Langsom kontraksjon, høyt myoglobininnhold og ekstremt god utholdenhet",
      "Rekrutteres alltid først ved rolig gange og annet lavintensivt arbeid",
      "Bruker utelukkende frie fettsyrer som energisubstrat under fysisk arbeid"
    ],
    "correctIndex": 0,
    "explanation": "Type 2x-fibre har høyest ATPase-aktivitet og kontraksjonshastighet, stor kraftutvikling, men lav aerob kapasitet og blir fort trette."
  },
  {
    "topic": "Muskelsystemet",
    "sessions": "Økt 2–3 (2 økter)",
    "question": "På hvilke to hovedmåter regulerer nervesystemet kraftutviklingen i en skjelettmuskel?",
    "options": [
      "Endring av lengden på myosinfilamentene og temperaturen i blodet",
      "Rekruttering av motoriske enheter og regulering av fyringsfrekvens",
      "Økning i antall cellekjerner og endring av pH i sarkoplasmatisk retikulum",
      "Utskillelse av adrenalin i synapsespalten og økt arterielt blodtrykk"
    ],
    "correctIndex": 1,
    "explanation": "Muskelkraften styres av rekruttering (Hennemans størrelsesprinsipp: små type 1 først, deretter 2a og 2x) og frekvensregulering (summasjon/tetanus)."
  },
  {
    "topic": "Muskelsystemet",
    "sessions": "Økt 2–3 (2 økter)",
    "question": "Hva innebærer størrelsesprinsippet (Hennemans prinsipp) ved rekruttering av motoriske enheter?",
    "options": [
      "Store motoriske enheter (type 2x) rekrutteres alltid først for å spare ATP",
      "Små enheter rekrutteres først, større kobles inn ved økt kraftbehov",
      "Alle motoriske enheter i muskelen er alltid aktivert med lik fyringsfrekvens",
      "Rekrutteringsrekkefølgen bestemmes utelukkende av muskelens arbeidslengde"
    ],
    "correctIndex": 1,
    "explanation": "Små alfamotornevroner (som innerverer type 1-fibre) har lavest aktiveringsterskel og rekrutteres først; større enheter kobles inn når kraftkravet stiger."
  },
  {
    "topic": "Muskelsystemet",
    "sessions": "Økt 2–3 (2 økter)",
    "question": "Hva menes med eksentrisk muskelarbeid?",
    "options": [
      "Muskelen er helt avslappet mens leddet beveges passivt gjennom banen",
      "Muskelen utvikler kraft mens den forlenges av en ytre kraft",
      "Muskelen utvikler kraft mens den forkortes mot en ytre motstand",
      "Muskelen utvikler kraft uten at leddvinkelen endrer seg merkbart"
    ],
    "correctIndex": 1,
    "explanation": "Ved eksentrisk arbeid er den ytre belastningen større enn muskelens utviklede kraft, slik at muskelen strekkes mens den bremser bevegelsen (f.eks. nedoverbakke eller senkefasen i knebøy)."
  },
  {
    "topic": "Muskelsystemet",
    "sessions": "Økt 2–3 (2 økter)",
    "question": "Hva viser Hill's kurve (kraft–hastighetskurven) for konsentrisk muskelarbeid?",
    "options": [
      "Jo høyere forkortningshastighet, desto lavere maksimal kraft",
      "Type 1-fibre utvikler høyere kraft enn type 2 ved høye hastigheter",
      "Maksimal kraftutvikling er helt uavhengig av forkortningshastighet",
      "Jo høyere forkortningshastighet, desto høyere maksimal kraft"
    ],
    "correctIndex": 0,
    "explanation": "Ved høy forkortningshastighet rekker færre myosinhoder å danne kraftproduserende tverrbroer samtidig, slik at kraften synker."
  },
  {
    "topic": "Muskelsystemet",
    "sessions": "Økt 2–3 (2 økter)",
    "question": "Hvordan er maksimal kraftutvikling ved isometrisk, konsentrisk og eksentrisk muskelarbeid sammenlignet med hverandre (ifølge Hill's kurve)?",
    "options": [
      "Eksentrisk > Isometrisk > Konsentrisk",
      "Konsentrisk > Isometrisk > Eksentrisk",
      "Isometrisk > Eksentrisk > Konsentrisk",
      "Isometrisk > Konsentrisk > Eksentrisk"
    ],
    "correctIndex": 0,
    "explanation": "Maksimal eksentrisk kraft er høyere enn maksimal isometrisk kraft (100 %), som igjen er høyere enn konsentrisk kraft ved enhver forkortningshastighet > 0."
  },
  {
    "topic": "Muskelsystemet",
    "sessions": "Økt 2–3 (2 økter)",
    "question": "Hva står forkortelsen DOMS for, og hva er den viktigste utløsende årsaken?",
    "options": [
      "Forsinket treningsømhet grunnet mikroskader, særlig etter eksentrisk arbeid",
      "Dynamisk overbelastning som skyldes akutt mangel på natriumioner i blodet",
      "Redusert oksidativt stoffskifte grunnet opphopning av melkesyre etter 48 timer",
      "Akutt muskelkrampe som skyldes for lavt oksygenopptak under maksimal sprint"
    ],
    "correctIndex": 0,
    "explanation": "DOMS oppstår typisk 24–72 timer etter uvant eller tungt eksentrisk muskelarbeid og skyldes mekaniske mikroskader i sarkomerer/Z-skiver og påfølgende inflammasjonsrespons, ikke melkesyre."
  },
  {
    "topic": "Muskelsystemet",
    "sessions": "Økt 2–3 (2 økter)",
    "question": "Hva utgjør en 'motorisk enhet'?",
    "options": [
      "Ett alfamotornevron og muskelfibrene det innerverer",
      "Én enkelt sarkomer avgrenset mellom to Z-skiver",
      "En hel skjelettmuskel inkludert sener og bindevev",
      "Alle motoriske nerveceller i samme ryggmargssegment"
    ],
    "correctIndex": 0,
    "explanation": "En motorisk enhet består av én motorisk nervecelle (alfamotornevron) og samtlige muskelfibre som mottar signaler fra den. Alle fibrene i en enhet er av samme fibertype."
  },
  {
    "topic": "Muskelsystemet",
    "sessions": "Økt 2–3 (2 økter)",
    "question": "Hvorfor gir eksentrisk muskelarbeid høyere maksimal kraft enn konsentrisk arbeid ifølge fysiologisk teori?",
    "options": [
      "Elastiske strukturer strekkes og tverrbroer belastes mekanisk før de løsner",
      "Kun utholdende type 1-fibre rekrutteres under kontrollert eksentrisk bremsearbeid",
      "Kalsiumkonsentrasjonen i sarkoplasmatisk retikulum faller bratt ned mot null",
      "Det forbrukes dobbelt så mye ATP per tverrbrosyklus enn ved muskel-forkortning"
    ],
    "correctIndex": 0,
    "explanation": "Under eksentrisk strekk bidrar både mekanisk belastning av tverrbroene og passive elastiske elementer (som titin) til å øke den totale spenningen."
  },
  {
    "topic": "Respirasjonssystemet",
    "sessions": "Økt 4 & 6 (2 økter)",
    "question": "Hva er de to hovedoppgavene til respirasjonssystemet?",
    "options": [
      "Å pumpe oksygenrikt blod ut til musklene og regulere blodsukkeret",
      "Å produsere røde blodceller i beinmargen og danne spesifikke antistoffer",
      "Å bryte ned glukose til pyruvat og lagre energi som muskelglykogen",
      "Å tilføre blodet oksygen (O₂) og fjerne karbondioksid (CO₂)"
    ],
    "correctIndex": 3,
    "explanation": "Respirasjonssystemets hovedoppgave er gassutveksling: opptak av O₂ til blodet og utskillelse av CO₂ fra blodet (samt bidra til syre-base-regulering)."
  },
  {
    "topic": "Respirasjonssystemet",
    "sessions": "Økt 4 & 6 (2 økter)",
    "question": "Hvor i luftveiene foregår selve gassutvekslingen mellom luft og blod?",
    "options": [
      "I nesehulen og de øvre luftveienes fuktige slimhinner",
      "I svelget (pharynx) og selve strupehodet (larynx)",
      "I luftrøret (trachea) og de to store hovedbronkiene",
      "I lungeblærene (alveolene) og kapillærene rundt dem"
    ],
    "correctIndex": 3,
    "explanation": "Alveolene har ekstremt tynne vegger (ett cellelag) og er omgitt av et tett kapillærnettverk, noe som muliggjør rask diffusjon av O₂ og CO₂."
  },
  {
    "topic": "Respirasjonssystemet",
    "sessions": "Økt 4 & 6 (2 økter)",
    "question": "Hvorfor regnes en rolig utånding (ekspirasjon) i hvile som en passiv prosess?",
    "options": [
      "Lungene presser aktivt luften ut gjennom bronkiene ved hjelp av flimmerhår",
      "Bukmusklene og de indre mellomribbeinsmusklene trekker seg kraftig sammen",
      "Undertrykket i brysthulen øker ytterligere slik at luften suges ut av lungene",
      "Pustemusklene slapper av og lungene trekker seg sammen av egen elastisitet"
    ],
    "correctIndex": 3,
    "explanation": "I hvile skjer innånding aktivt ved kontraksjon av diafragma og ytre interkostalmuskler. Når disse slapper av, sørger elastiske krefter i lungevevet for passiv utånding."
  },
  {
    "topic": "Respirasjonssystemet",
    "sessions": "Økt 4 & 6 (2 økter)",
    "question": "Hva skjer med trykket i alveolene når brystkassen utvider seg under innånding?",
    "options": [
      "Trykket faller ned mot 0 mmHg før de øvre luftveiene åpner seg",
      "Trykket blir høyere enn atmosfæretrykket så luft presses utover",
      "Trykket blir lavere enn atmosfæretrykket så luft strømmer inn",
      "Trykket forblir helt uendret gjennom hele innåndingsfasen i hvile"
    ],
    "correctIndex": 2,
    "explanation": "Når brysthulens volum øker, faller trykket i lungene rett under atmosfæretrykket (ca. -1 til -2 mmHg i hvile), og luft strømmer inn."
  },
  {
    "topic": "Respirasjonssystemet",
    "sessions": "Økt 4 & 6 (2 økter)",
    "question": "Hvilken mekanisme driver gassutvekslingen av O₂ og CO₂ mellom alveolene og lungekapillærene?",
    "options": [
      "Osmotisk væskestrøm gjennom egne akvaporinkanaler",
      "Passiv diffusjon drevet av forskjeller i partialtrykk",
      "Endocytose i de røde blodcellenes tynne cellemembran",
      "Aktiv transport ved direkte forbruk av cellens ATP"
    ],
    "correctIndex": 1,
    "explanation": "Både O₂ og CO₂ beveger seg ved enkel diffusjon fra høyere til lavere partialtrykk over den respiratoriske membranen."
  },
  {
    "topic": "Respirasjonssystemet",
    "sessions": "Økt 4 & 6 (2 økter)",
    "question": "Hva er det omtrentlige partialtrykket av oksygen (pO₂) i alveoleluften sammenlignet med venøst blod som ankommer lungekapillærene?",
    "options": [
      "Alveoler: ca. 46 mmHg, venøst blod: ca. 40–42 mmHg",
      "Alveoler: ca. 160 mmHg, venøst blod: ca. 150–155 mmHg",
      "Alveoler: ca. 100–105 mmHg, venøst blod: ca. 40 mmHg",
      "Alveoler: ca. 40 mmHg, venøst blod: ca. 100–105 mmHg"
    ],
    "correctIndex": 2,
    "explanation": "pO₂ i alveolene er ca. 100–105 mmHg, mens pO₂ i veneblodet fra kroppen er ca. 40 mmHg. Trykkforskjellen på ~60 mmHg driver O₂ raskt inn i blodet."
  },
  {
    "topic": "Respirasjonssystemet",
    "sessions": "Økt 4 & 6 (2 økter)",
    "question": "Hva menes med begrepet 'tidevolum' (TV)?",
    "options": [
      "Luftmengden som pustes inn og ut i hvert vanlig åndedrag i hvile",
      "Den totale lungekapasiteten minus det inspiratoriske volumet",
      "Den maksimale luftmengden man kan puste ut etter dyp innånding",
      "Luften som alltid blir stående igjen i lungene etter utånding"
    ],
    "correctIndex": 0,
    "explanation": "Tidevolumet er volumet av ett normalt åndedrag i hvile, vanligvis rundt 0,5 liter (500 ml)."
  },
  {
    "topic": "Respirasjonssystemet",
    "sessions": "Økt 4 & 6 (2 økter)",
    "question": "Hvordan defineres lungens 'vitalkapasitet' (VC)?",
    "options": [
      "Maksimal luftmengde man kan puste ut etter en maksimal innånding",
      "Summen av vanlig tidevolum i hvile og lungens residualvolum",
      "Total lungekapasitet inkludert det gjenværende residualvolumet",
      "Kun det inspiratoriske reservevolumet målt i rolig hvile"
    ],
    "correctIndex": 0,
    "explanation": "Vitalkapasiteten (ca. 4,5–5 liter) er den største mengden luft som kan ventileres ut etter en maksimal innånding (IRV + TV + ERV)."
  },
  {
    "topic": "Respirasjonssystemet",
    "sessions": "Økt 4 & 6 (2 økter)",
    "question": "Hva er 'residualvolumet' (RV) i lungene?",
    "options": [
      "Forskjellen mellom lungeventilasjon i hvile og under hardt arbeid",
      "Luften som blir stående igjen i lungene etter maksimal utånding",
      "Den ekstra luften man kan trekke inn utover et normalt åndedrag",
      "Luften som til enhver tid befinner seg i nesehulen og svelget"
    ],
    "correctIndex": 1,
    "explanation": "Residualvolumet hindrer at alveolene klapper helt sammen og sikrer kontinuerlig gassutveksling også mellom åndedragene."
  },
  {
    "topic": "Respirasjonssystemet",
    "sessions": "Økt 4 & 6 (2 økter)",
    "question": "Hvor i sentralnervesystemet ligger respirasjonssenteret som styrer pusterytmen?",
    "options": [
      "I hypofysens baklapp og hypotalamus",
      "I pannelappen i selve storehjernen",
      "I lillehjernens bark (cerebellum)",
      "I hjernestammen (medulla oblongata og pons)"
    ],
    "correctIndex": 3,
    "explanation": "Respirasjonssenteret ligger i hjernestammen (medulla oblongata og pons) og sender rytmiske impulser til pustemuskulaturen."
  },
  {
    "topic": "Respirasjonssystemet",
    "sessions": "Økt 4 & 6 (2 økter)",
    "question": "Hvilken kjemisk faktor i blodet/cerebrospinalvæsken gir den kraftigste stimuleringen av respirasjonssenteret i hvile og moderat arbeid?",
    "options": [
      "Økt nivå av CO₂ (som gir flere H⁺-ioner og lavere pH)",
      "Økt antall røde blodceller i det systemiske kretsløpet",
      "Et lite fall i arterieblodets oksygeninnhold i hvile",
      "Økt konsentrasjon av fritt glukose i blodbanen"
    ],
    "correctIndex": 0,
    "explanation": "Sentrale kjemoreseptorer i hjernestammen er ekstremt følsomme for økning i CO₂ (via dannelse av H⁺ og fall i pH i cerebrospinalvæsken)."
  },
  {
    "topic": "Respirasjonssystemet",
    "sessions": "Økt 4 & 6 (2 økter)",
    "question": "Hvorfor er oksygenets dissosiasjonskurve S-formet (sigmoid), og hva betyr den flate øvre delen ved pO₂ rundt 80–100 mmHg?",
    "options": [
      "Oksygen frigis ikke til arbeidende muskulatur under moderat arbeid",
      "Hvert hemoglobinmolekyl kan kun binde ett enkelt oksygenmolekyl",
      "Hemoglobin mettes nesten fullt (97–98 %) selv om pO₂ faller noe",
      "Hemoglobin klarer ikke å binde oksygen effektivt i lungekapillærene"
    ],
    "correctIndex": 2,
    "explanation": "Den flate toppen av dissosiasjonskurven fungerer som en sikkerhetsmargin slik at arterieblodet holder nær maksimal O₂-metning selv ved moderate fall i alveolært pO₂."
  },
  {
    "topic": "Respirasjonssystemet",
    "sessions": "Økt 4 & 6 (2 økter)",
    "question": "Hva skjer med oksygenets dissosiasjonskurve når pH synker, CO₂ øker og temperaturen stiger i arbeidende muskulatur (Bohr-effekten)?",
    "options": [
      "Kurven forskyves mot høyre så mer O₂ frigis til musklene",
      "Kurven forskyves mot venstre så hemoglobin holder hardere på O₂",
      "Kurven blir helt rettlinjet og uavhengig av blodets partialtrykk",
      "Hemoglobin mister sin kjemiske evne til å binde jernatomer"
    ],
    "correctIndex": 0,
    "explanation": "Høyreforskyvning av dissosiasjonskurven (Bohr-effekten) gjør at hemoglobin lettere slipper oksygenet der behovet er størst – i varm, aktiv muskulatur med lav pH og høy CO₂."
  },
  {
    "topic": "Respirasjonssystemet",
    "sessions": "Økt 4 & 6 (2 økter)",
    "question": "Hvordan fraktes mesteparten av karbondioksidet (CO₂) i blodet fra musklene til lungene?",
    "options": [
      "Omdannet til bikarbonationer (HCO₃⁻) i plasma (ca. 70 %)",
      "Bundet direkte til jernatomene i hemoglobin (ca. 80 %)",
      "Bundet til overflaten på blodplatene i det venøse blodet",
      "Fysisk oppløst som frie gassbobler i plasma (ca. 95 %)"
    ],
    "correctIndex": 0,
    "explanation": "Rundt 70 % av CO₂ fraktes som bikarbonat (HCO₃⁻), ca. 20–23 % bundet til proteindelen av hemoglobin, og ca. 7–10 % fysisk oppløst i plasma."
  },
  {
    "topic": "Respirasjonssystemet",
    "sessions": "Økt 4 & 6 (2 økter)",
    "question": "Hvor mange oksygenmolekyler (O₂) kan ett fullt mettet hemoglobinmolekyl binde?",
    "options": [
      "4 oksygenmolekyler (ett per jernatom)",
      "1 oksygenmolekyl per hemoglobinprotein",
      "8 oksygenmolekyler per hemoglobinprotein",
      "2 oksygenmolekyler per hemoglobinprotein"
    ],
    "correctIndex": 0,
    "explanation": "Hemoglobin består av fire globinkjeder med hver sin hemgruppe som inneholder ett jernatom (Fe²⁺), og binder dermed opptil 4 O₂-molekyler (1,34 ml O₂ per gram Hb)."
  },
  {
    "topic": "Respirasjonssystemet",
    "sessions": "Økt 4 & 6 (2 økter)",
    "question": "Hva menes med 'anatomisk dødrom' i luftveiene?",
    "options": [
      "Residualvolumet som blir stående i bunnen av lungene etter utånding",
      "Alveoler i lungespissene som har sprukket og mistet blodforsyningen",
      "Innåndingsluften i de ledende luftveiene som ikke deltar i gassutveksling",
      "Kapillærer i lungekretsløpet som midlertidig mangler røde blodceller"
    ],
    "correctIndex": 2,
    "explanation": "Anatomisk dødrom er volumet i luftveiene fra nese/munn ned til de terminale bronkiolene hvor det ikke skjer gassutveksling med blodet."
  },
  {
    "topic": "Respirasjonssystemet",
    "sessions": "Økt 4 & 6 (2 økter)",
    "question": "Hvordan regnes lungeventilasjonen (minuttventilasjonen, VE) ut?",
    "options": [
      "Tidevolum (TV) × pustefrekvens (f)",
      "Residualvolum + inspiratorisk volum",
      "Slagvolum × arteriovenøs O₂-differanse",
      "Vitalkapasitet (VC) × hjertefrekvens"
    ],
    "correctIndex": 0,
    "explanation": "Minuttventilasjon (VE) = tidevolum × pustefrekvens. I hvile er den typisk ca. 0,5 L × 12 pust/min = 6 L/min, og kan øke til over 150–200 L/min hos topptrente."
  },
  {
    "topic": "Nervesystemet",
    "sessions": "Økt 5 & 7 (2 økter)",
    "question": "Hvordan deles nervesystemet inn anatomisk?",
    "options": [
      "I sensoriske og motoriske nervebaner inne i ryggmargen",
      "I det sympatiske nervesystemet og det parasympatiske systemet",
      "I sentralnervesystemet (hjerne/ryggmarg) og det perifere nervesystemet",
      "I det somatiske nervesystemet og det autonome nervesystemet"
    ],
    "correctIndex": 2,
    "explanation": "Anatomisk deles nervesystemet i sentralnervesystemet (CNS: hjerne og ryggmarg) og det perifere nervesystemet (PNS: hjernenerver og ryggmargsnerver)."
  },
  {
    "topic": "Nervesystemet",
    "sessions": "Økt 5 & 7 (2 økter)",
    "question": "Hva er hovedforskjellen mellom det somatiske og det autonome nervesystemet?",
    "options": [
      "Somatisk bruker bare elektriske synapser; autonomt bruker kun hormoner",
      "Somatisk finnes utelukkende i hjernen; autonomt finnes bare i ryggmargen",
      "Somatisk styrer viljestyrt skjelettmuskulatur; autonomt styrer indre organer",
      "Somatisk styrer indre organer og kjertler; autonomt styrer skjelettmuskler"
    ],
    "correctIndex": 2,
    "explanation": "Fysiologisk/funksjonelt deles den efferente delen i somatisk (viljestyrt til skjelettmuskler) og autonomt (ikke-viljestyrt til organer/kjertler)."
  },
  {
    "topic": "Nervesystemet",
    "sessions": "Økt 5 & 7 (2 økter)",
    "question": "Hvilken virkning har aktivering av det sympatiske nervesystemet på kroppen?",
    "options": [
      "Senker hjertefrekvensen og øker aktiviteten i mage-tarm-kanalen",
      "Øker hjertefrekvensen, utvider luftveiene og mobiliserer til aktivitet",
      "Trekker sammen pupillene og stimulerer til økt spyttproduksjon",
      "Hemmer frigjøringen av adrenalin og noradrenalin fra binyremargen"
    ],
    "correctIndex": 1,
    "explanation": "Det sympatiske nervesystemet gjør kroppen klar for innsats: høyere puls og slagkraft, utvidelse av bronkioler, økt blodstrøm til arbeidende muskler og økt glukosefrigjøring."
  },
  {
    "topic": "Nervesystemet",
    "sessions": "Økt 5 & 7 (2 økter)",
    "question": "Hva er funksjonen til dendrittene på en nervecelle (nevron)?",
    "options": [
      "Å lagre glykogen som energireserve for muskelkontraksjon",
      "Å produsere den isolerende myelinskjeden rundt nerveaksonet",
      "Å lede aksjonspotensialet bort fra cellekroppen til neste celle",
      "Å motta innkommende signaler og lede dem inn mot cellekroppen"
    ],
    "correctIndex": 3,
    "explanation": "Dendritter er forgreinede utløpere som fungerer som nervecellens mottakerantenner."
  },
  {
    "topic": "Nervesystemet",
    "sessions": "Økt 5 & 7 (2 økter)",
    "question": "Hva er det normale hvilemembranpotensialet i en nervecelle, og hva bidrar mest til å opprettholde det?",
    "options": [
      "Ca. +30 mV, opprettholdt av spenningsstyrte kalsiumkanaler",
      "Ca. -70 mV, opprettholdt av K⁺-lekkasje, anioner og Na⁺/K⁺-pumpen",
      "Ca. -120 mV, opprettholdt utelukkende av kloridioner (Cl⁻)",
      "Ca. 0 mV, fordi ionekonsentrasjonene er helt like på begge sider"
    ],
    "correctIndex": 1,
    "explanation": "Hvilemembranpotensialet ligger rundt -70 mV. Na⁺/K⁺-pumpen pumper 3 Na⁺ ut og 2 K⁺ inn, mens membranen er mest gjennomtrengelig for K⁺ i hvile."
  },
  {
    "topic": "Nervesystemet",
    "sessions": "Økt 5 & 7 (2 økter)",
    "question": "Hva skjer i depolariseringsfasen av et aksjonspotensial når terskelverdien (ca. -55 mV) nås?",
    "options": [
      "Kloridioner (Cl⁻) strømmer ut av cellen og gjør innsiden mer negativ",
      "Na⁺-kanaler åpnes raskt og Na⁺ strømmer inn så innsiden blir positiv",
      "Na⁺/K⁺-pumpen stanser helt slik at ionene fordeler seg likt overalt",
      "Spenningsregulerte K⁺-kanaler åpnes og K⁺ strømmer raskt inn i cellen"
    ],
    "correctIndex": 1,
    "explanation": "Når terskelverdien nås, åpnes spenningsstyrte Na⁺-kanaler eksplosivt. Positivt ladde Na⁺-ioner strømmer inn og snur membranpotensialet til ca. +30 mV."
  },
  {
    "topic": "Nervesystemet",
    "sessions": "Økt 5 & 7 (2 økter)",
    "question": "Hva forårsaker repolariseringen etter toppen av et aksjonspotensial?",
    "options": [
      "Enda flere spenningsstyrte Na⁺-kanaler åpnes i cellemembranen",
      "Na⁺-kanalene lukkes og K⁺-kanaler åpnes så K⁺ strømmer ut av cellen",
      "Myelinskjeden rundt nerveaksonet løses midlertidig opp i cytosol",
      "Kalsiumioner (Ca²⁺) strømmer raskt inn i det motoriske aksonet"
    ],
    "correctIndex": 1,
    "explanation": "Ved ca. +30 mV inaktiveres Na⁺-kanalene, mens spenningsregulerte K⁺-kanaler åpnes og slipper positive K⁺-ioner ut av cellen."
  },
  {
    "topic": "Nervesystemet",
    "sessions": "Økt 5 & 7 (2 økter)",
    "question": "Hvilken funksjon har myelinskjeden rundt et akson?",
    "options": [
      "Produserer og skiller ut transmittersubstanser som dopamin og serotonin",
      "Bremser nerveimpulsen slik at signalet til muskelen ikke blir for sterkt",
      "Isolerer aksonet så impulsen 'hopper' og ledningshastigheten øker",
      "Fungerer som et lokalt energilager av ATP for de motoriske nevronene"
    ],
    "correctIndex": 2,
    "explanation": "Myelin isolerer aksonet og tvinger depolariseringen til å hoppe fra knute til knute (Ranvierske innsnøringer), noe som gjør impulsledningen opptil 100 ganger raskere."
  },
  {
    "topic": "Nervesystemet",
    "sessions": "Økt 5 & 7 (2 økter)",
    "question": "Hva skjer i den presynaptiske endeknappen (butongen) når et aksjonspotensial ankommer en kjemisk synapse?",
    "options": [
      "Myelinskjeden trekker seg tilbake slik at synapsespalten utvider seg",
      "Ca²⁺-kanaler åpnes, Ca²⁺ strømmer inn og vesikler frigjør transmitter",
      "Transmittersubstans pumpes fra den postsynaptiske cellen inn i knappen",
      "Kaliumkanaler lukkes helt og hindrer videre elektrisk signaloverføring"
    ],
    "correctIndex": 1,
    "explanation": "Innstrømning av Ca²⁺ i endeknappen utløser eksocytose av synaptiske vesikler, slik at nevrotransmitter frigjøres ut i synapsespalten."
  },
  {
    "topic": "Nervesystemet",
    "sessions": "Økt 5 & 7 (2 økter)",
    "question": "Hva skjer i en hemmende (inhibitorisk) synapse når transmittersubstanser som GABA binder seg til reseptorer på den postsynaptiske membranen?",
    "options": [
      "Alle reseptorene på den postsynaptiske membranen brytes ned",
      "Cl⁻- eller K⁺-kanaler åpnes så membranen hyperpolariseres",
      "Kalsium strømmer inn i dendrittene og forsterker signalet",
      "Na⁺-kanaler åpnes og utløser umiddelbart et aksjonspotensial"
    ],
    "correctIndex": 1,
    "explanation": "En hemmende synapse hyperpolariserer den postsynaptiske membranen (f.eks. fra -70 mV til -80 mV), slik at sannsynligheten for aksjonspotensial reduseres."
  },
  {
    "topic": "Nervesystemet",
    "sessions": "Økt 5 & 7 (2 økter)",
    "question": "Hva er hovedoppgaven til lillehjernen (cerebellum)?",
    "options": [
      "Å fungere som senter for bevisst tenkning, hukommelse og talespråk",
      "Å regulere kroppstemperatur, tørste og hypofysens hormonutskillelse",
      "Å styre hjertefrekvens, blodtrykk og reflektorisk pusterytme i hvile",
      "Å koordinere bevegelser, finjustere motorikk og opprettholde balanse"
    ],
    "correctIndex": 3,
    "explanation": "Lillehjernen sammenligner planlagte bevegelser fra storehjernen med sanseinformasjon fra muskler, ledd og balanseorganer for å skape jevne, koordinerte bevegelser."
  },
  {
    "topic": "Nervesystemet",
    "sessions": "Økt 5 & 7 (2 økter)",
    "question": "Hvilken hjernestruktur fungerer som en 'koblingsstasjon/filter' som sorterer sanseinformasjon på vei til storehjernen?",
    "options": [
      "Hjernestammen",
      "Talamus",
      "Hypofysen",
      "Lillehjernen"
    ],
    "correctIndex": 1,
    "explanation": "Talamus (i mellomhjernen) filtrerer og videresender sensorisk informasjon til riktige områder i storehjernebarken."
  },
  {
    "topic": "Nervesystemet",
    "sessions": "Økt 5 & 7 (2 økter)",
    "question": "Hvor finner vi de primære motoriske og sensoriske sentrene samt senter for bevissthet og kognitive funksjoner?",
    "options": [
      "I ryggmargens grå substans",
      "I storehjernen (hjernebarken)",
      "I hypotalamus og talamus",
      "I hjernestammen og lillehjernen"
    ],
    "correctIndex": 1,
    "explanation": "Storehjernebarken (cortex cerebri) styrer viljestyrte bevegelser, tolker sanseinntrykk og står for bevissthet, hukommelse og kognisjon."
  },
  {
    "topic": "Nervesystemet",
    "sessions": "Økt 5 & 7 (2 økter)",
    "question": "Hva kjennetegner en enkel spinal refleks (f.eks. tilbaketrekningsrefleks eller patellarrefleks)?",
    "options": [
      "Reflekser forekommer bare i glatt muskulatur og aldri i skjelett",
      "Signalet kobles i ryggmargen til motornevron før det når hjernen",
      "Signalet må alltid opp til hjernebarken før muskelen reagerer",
      "Refleksbevegelser styres utelukkende av hormoner i blodbanen"
    ],
    "correctIndex": 1,
    "explanation": "En spinal refleksbue kobles om i ryggmargen, noe som gir ekstremt kort reaksjonstid for å beskytte kroppen eller opprettholde holdning."
  },
  {
    "topic": "Nervesystemet",
    "sessions": "Økt 5 & 7 (2 økter)",
    "question": "Hvilken funksjon har muskelspolen (strekkreseptoren) inne i en skjelettmuskel?",
    "options": [
      "Registrerer utelukkende temperaturøkning inne i arbeidende muskulatur",
      "Måler blodtrykket i muskelens arterioler under hardt fysisk arbeid",
      "Skiller ut melkesyre og kaliumioner ved høy anaerob arbeidsintensitet",
      "Registrerer strekk i muskelen og utløser refleks som trekker den sammen"
    ],
    "correctIndex": 3,
    "explanation": "Muskelspoler ligger parallelt med muskelfibrene, registrerer endringer i muskellengde og strekkhastighet, og utløser strekkrefleksen."
  },
  {
    "topic": "Nervesystemet",
    "sessions": "Økt 5 & 7 (2 økter)",
    "question": "Hva registrerer senespolen (Golgis seneorgan)?",
    "options": [
      "Oksygeninnholdet i veneblodet som strømmer ut fra muskulaturen",
      "Konsentrasjonen av fritt glukose inne i selve muskelcellen",
      "Leddvinkelen og bevegelseshastigheten i nakkens virvelsøyle",
      "Spenningen i senen, og kan hemme muskelen ved ekstrem belastning"
    ],
    "correctIndex": 3,
    "explanation": "Golgis seneorgan sitter i overgangen mellom muskel og sene, registrerer muskelspenning og beskytter muskel og sene mot overbelastning."
  },
  {
    "topic": "Nervesystemet",
    "sessions": "Økt 5 & 7 (2 økter)",
    "question": "Hva menes med nervecelle-membranens 'refraktærperiode' rett etter et aksjonspotensial?",
    "options": [
      "En periode der cellemembranen er ekstra følsom og lett å eksitere på nytt",
      "Tiden det tar før myelinskjeden gjenoppbygges etter en nerveimpuls",
      "Perioden når muskelcellen befinner seg i maksimal sammenhengende tetanus",
      "Kort periode med inaktiverte Na⁺-kanaler som hindrer nytt aksjonspotensial"
    ],
    "correctIndex": 3,
    "explanation": "Refraktærperioden hindrer at aksjonspotensialet sprer seg bakover mot cellekroppen og setter en øvre grense for fyringsfrekvensen."
  },
  {
    "topic": "Sirkulasjonssystemet",
    "sessions": "Økt 8–10 (3 økter)",
    "question": "Hvor stor andel av blodets volum utgjør vanligvis blodplasma, og hva består plasma hovedsakelig av?",
    "options": [
      "Ca. 20 % av blodet, bestående hovedsakelig av røde blodceller og jern",
      "Ca. 55 % av blodet, bestående av ca. 90–92 % vann og oppløste stoffer",
      "Ca. 10 % av blodet, bestående hovedsakelig av blodplater og proteiner",
      "Ca. 85 % av blodet, bestående av ren glukose og frie fettsyrer"
    ],
    "correctIndex": 1,
    "explanation": "Blodet består av ca. 55 % blodplasma (hovedsakelig vann og proteiner som albumin, globuliner og fibrinogen) og ca. 45 % blodceller."
  },
  {
    "topic": "Sirkulasjonssystemet",
    "sessions": "Økt 8–10 (3 økter)",
    "question": "Hva betyr en hematokritverdi på 45 %?",
    "options": [
      "At 45 % av blodet består av hvite blodceller og immunglobuliner",
      "At hemoglobinet i arterieblodet er 45 % mettet med oksygengass",
      "At blodet inneholder nøyaktig 45 gram oppløst jern per liter plasma",
      "At 45 % av blodvolumet utgjøres av blodceller (mest erytrocytter)"
    ],
    "correctIndex": 3,
    "explanation": "Hematokrit angir prosentandelen av blodets volum som består av røde blodceller (normalt ca. 40–45 % hos kvinner og 42–50 % hos menn)."
  },
  {
    "topic": "Sirkulasjonssystemet",
    "sessions": "Økt 8–10 (3 økter)",
    "question": "Hva er hovedoppgaven til blodplatene (trombocyttene)?",
    "options": [
      "Å bryte ned frie fettsyrer og triglyserider i blodbanen",
      "Å bidra til blodstansing (koagulering) ved karskade",
      "Å frakte karbondioksid fra arbeidende muskler til lungene",
      "Å produsere spesifikke antistoffer mot bakterier og virus"
    ],
    "correctIndex": 1,
    "explanation": "Blodplatene kleber seg til skadestedet i blodåren og setter i gang koagulasjonsprosessen for å tette blødningen."
  },
  {
    "topic": "Sirkulasjonssystemet",
    "sessions": "Økt 8–10 (3 økter)",
    "question": "Hvilken type hvite blodceller (leukocytter) produserer spesifikke antistoffer som skilles ut i blodet?",
    "options": [
      "Trombocytter",
      "Monocytter",
      "B-lymfocytter",
      "Erytrocytter"
    ],
    "correctIndex": 2,
    "explanation": "B-lymfocytter (og plasmaceller de utvikler seg til) produserer antistoffer, mens T-lymfocytter angriper infiserte celler direkte."
  },
  {
    "topic": "Sirkulasjonssystemet",
    "sessions": "Økt 8–10 (3 økter)",
    "question": "Hva er to viktige hovedoppgaver til lymfesystemet?",
    "options": [
      "Regulere kroppstemperaturen ved aktiv svetting gjennom hudoverflaten",
      "Produsere nye røde blodceller og lagre glykogen til muskelarbeid",
      "Føre overskudd av vevsvæske tilbake til blodet og delta i immunforsvaret",
      "Pumpe oksygenrikt blod til hjernen og regulere konsentrasjonen av glukose"
    ],
    "correctIndex": 2,
    "explanation": "Lymfesystemet drenerer overskuddsvæske fra vevene tilbake til venesystemet (ved kragebeinsvenene) og filtrerer lymfen gjennom lymfeknuter med immunceller."
  },
  {
    "topic": "Sirkulasjonssystemet",
    "sessions": "Økt 8–10 (3 økter)",
    "question": "I hvilken rekkefølge strømmer blodet gjennom hjertet og de to kretsløpene?",
    "options": [
      "Venstre forkammer → venstre kammer → lungepulsåren → lungene → høyre forkammer → aorta",
      "Høyre hjertekammer → aorta → hele kroppen → venstre forkammer → lungene → høyre forkammer",
      "Venstre hjertekammer → lungevenene → lungene → høyre hjertekammer → aorta → hele kroppen",
      "Høyre forkammer → høyre kammer → lungene → venstre forkammer → venstre kammer → aorta"
    ],
    "correctIndex": 3,
    "explanation": "Oksygenfattig blod kommer inn i høyre forkammer, pumpes fra høyre hjertekammer til lungene, returnerer oksygenrikt til venstre forkammer og pumpes fra venstre hjertekammer ut i aorta."
  },
  {
    "topic": "Sirkulasjonssystemet",
    "sessions": "Økt 8–10 (3 økter)",
    "question": "Hvorfor er muskelveggen i venstre hjertekammer betydelig tykkere enn i høyre hjertekammer?",
    "options": [
      "Venstre hjertekammer mangler hjerteklaffer og må presse blodet raskere ut",
      "Venstre hjertekammer fungerer også som kroppens hovedlager for glykogen",
      "Venstre hjertekammer mottar dobbelt så stort blodvolum per slag som høyre",
      "Venstre kammer må pumpe mot høy motstand og høyt trykk i hele kroppen"
    ],
    "correctIndex": 3,
    "explanation": "Begge hjertekamrene pumper samme minuttvolum, men motstanden i det store kretsløpet er omtrent 5–6 ganger høyere enn i lungekretsløpet."
  },
  {
    "topic": "Sirkulasjonssystemet",
    "sessions": "Økt 8–10 (3 økter)",
    "question": "Hva menes med hjertets automati?",
    "options": [
      "Hjertet slår kun når storehjernen sender bevisste elektriske signaler",
      "Hjerteklaffene åpnes og lukkes aktivt ved hjelp av skjelettmuskulatur",
      "Hjertets slagvolum holdes alltid helt konstant uavhengig av hjertefrekvens",
      "Hjertet danner selv elektriske impulser i sinusknuten uten nervestimulering"
    ],
    "correctIndex": 3,
    "explanation": "Spesialiserte pacemakerceller i sinusknuten depolariserer spontant og setter rytmen (ca. 60–70 slag/min i hvile uten nervepåvirkning)."
  },
  {
    "topic": "Sirkulasjonssystemet",
    "sessions": "Økt 8–10 (3 økter)",
    "question": "Hvordan påvirker det autonome nervesystemet hjertefrekvensen?",
    "options": [
      "Parasympatisk øker pulsen, mens sympatisk senker hjertefrekvensen",
      "Både sympatiske og parasympatiske nerveimpulser øker pulsen likt",
      "Parasympatisk senker pulsen; sympatisk øker både puls og slagkraft",
      "Det autonome nervesystemet påvirker kun blodårene og aldri hjertet"
    ],
    "correctIndex": 2,
    "explanation": "I hvile dominerer den parasympatiske vagusnerven (bremser sinusknuten). Ved fysisk aktivitet reduseres parasympatisk brems og sympatisk aktivitet øker."
  },
  {
    "topic": "Sirkulasjonssystemet",
    "sessions": "Økt 8–10 (3 økter)",
    "question": "Hva menes med begrepene 'systole' og 'diastole'?",
    "options": [
      "Systole er hjertets fyllingsfase; diastole er hjertets tømmingsfase",
      "Systole er blodtrykket i venene; diastole er trykket i kapillærene",
      "Systole er hjertets sammentrekningsfase; diastole er fyllingsfasen",
      "Systole gjelder bare forkamrene; diastole gjelder bare hjertekamrene"
    ],
    "correctIndex": 2,
    "explanation": "Under systolen trekker hjertemuskulaturen seg sammen og pumper blod ut i arteriene; under diastolen slapper hjertet av og fylles med blod."
  },
  {
    "topic": "Sirkulasjonssystemet",
    "sessions": "Økt 8–10 (3 økter)",
    "question": "Hva beskriver Frank–Starlings hjertelov?",
    "options": [
      "Blodtrykket er høyest i de store samlevenene inn mot hjertet",
      "Arteriene har tilbakeslagsklaffer som hindrer blodet i å snu",
      "Høyere hjertefrekvens gir alltid mindre blod i hjertet i hvile",
      "Økt fylling gir kraftigere sammentrekning og større slagvolum"
    ],
    "correctIndex": 3,
    "explanation": "Økt venøs tilbakestrømning gir større endediastolisk fylling, noe som strekker sarkomerene i hjertemuskelen til en mer optimal lengde og øker kontraktiliteten."
  },
  {
    "topic": "Sirkulasjonssystemet",
    "sessions": "Økt 8–10 (3 økter)",
    "question": "En godt utholdenhetstrent idrettsutøver har maksimalt slagvolum på 180 ml og maksimal hjertefrekvens på 200 slag/min. Hva er det maksimale minuttvolumet (MV)?",
    "options": [
      "45 liter/min",
      "20 liter/min",
      "18 liter/min",
      "36 liter/min"
    ],
    "correctIndex": 3,
    "explanation": "Minuttvolum (MV) = Slagvolum (SV) × Hjertefrekvens (HF) = 0,180 L × 200 slag/min = 36,0 liter/min."
  },
  {
    "topic": "Sirkulasjonssystemet",
    "sessions": "Økt 8–10 (3 økter)",
    "question": "Hva er den viktigste forklaringen på at en svært godt utholdenhetstrent utøver har mye høyere maksimalt minuttvolum (35–40 L/min) enn en utrent person (20–22 L/min)?",
    "options": [
      "Færre røde blodceller slik at blodet flyter lettere gjennom årene",
      "Betydelig større slagvolum grunnet større hjertekammer og blodvolum",
      "Mye høyere maksimal hjertefrekvens (ofte rundt 240 slag per minutt)",
      "Betydelig høyere blodtrykk ute i de minste kapillærene i musklene"
    ],
    "correctIndex": 1,
    "explanation": "Maksimal hjertefrekvens øker ikke med trening (den er hovedsakelig aldersbestemt). Det er det økte slagvolumet som gir det høye minuttvolumet."
  },
  {
    "topic": "Sirkulasjonssystemet",
    "sessions": "Økt 8–10 (3 økter)",
    "question": "Hvorfor faller IKKE slagvolumet under hardt arbeid selv om hjertefrekvensen øker kraftig (og fyllingstiden i diastolen blir kortere)?",
    "options": [
      "Hjerteklaffene slutter å lukke seg ved hjertefrekvens over 160 slag per minutt",
      "Diastoletiden blir lengre ved høy hjertefrekvens slik at hjertet rekker å fylles",
      "Økt venøs tilbakestrømning og økt kontraktilitet kompenserer for kort fyllingstid",
      "Blodstrømmen til indre organer stanser helt og gir dobbelt trykk i lungene"
    ],
    "correctIndex": 2,
    "explanation": "Raskere venøs retur fyller hjertekamrene effektivt på kort tid, og økt sympatisk aktivitet (og Starling-mekanismen) gjør at hjertet tømmer seg mer fullstendig (lavere endesystolisk volum)."
  },
  {
    "topic": "Sirkulasjonssystemet",
    "sessions": "Økt 8–10 (3 økter)",
    "question": "Hvorfor har de store arteriene (som aorta) mye elastisk vev i veggene?",
    "options": [
      "Dempe trykktoppen i systolen og holde blodstrømmen jevn i diastolen",
      "Stanse blodstrømmen helt mellom hvert hjerteslag så blodet får hvile",
      "Foreta direkte gassutveksling av oksygen og CO₂ med skjelettmusklene",
      "Slippe store mengder hvite blodceller rett gjennom den tykke åreveggen"
    ],
    "correctIndex": 0,
    "explanation": "Elastisiteten i de store arteriene lagrer trykkenergi i systolen og driver blodet videre i diastolen, slik at det diastoliske blodtrykket opprettholdes."
  },
  {
    "topic": "Sirkulasjonssystemet",
    "sessions": "Økt 8–10 (3 økter)",
    "question": "Hvilken type blodårer har relativt mest glatt muskulatur i veggen og fungerer som hovedregulator for blodtrykk og fordeling av blodstrøm til ulike organer?",
    "options": [
      "Hulvenene (vena cava)",
      "Kapillærene (utvekslingskarene)",
      "Arteriolene (motstandskarene)",
      "Lungevenene og lungearteriene"
    ],
    "correctIndex": 2,
    "explanation": "Arteriolene kan endre diameter kraftig ved vasokonstriksjon og vasodilatasjon og utgjør den største strømningsmotstanden i kretsløpet."
  },
  {
    "topic": "Sirkulasjonssystemet",
    "sessions": "Økt 8–10 (3 økter)",
    "question": "Hvorfor er veggene i kapillærene bygget opp av kun ett enkelt lag med endotelceller?",
    "options": [
      "Gi kortest mulig diffusjonsavstand mellom blod og vevsvæske",
      "Kunne trekke seg sammen med stor kraft og regulere blodtrykket",
      "Tåle et mekanisk blodtrykk på over 200 mmHg under styrketrening",
      "Hindre at væske og næringsstoffer lekker ut i vevsmellomrommene"
    ],
    "correctIndex": 0,
    "explanation": "Tynne vegger og stort samlet tverrsnittsareal (lav strømningshastighet) gjør kapillærene ideelle for stoffutveksling."
  },
  {
    "topic": "Sirkulasjonssystemet",
    "sessions": "Økt 8–10 (3 økter)",
    "question": "Hvordan fungerer muskel-vene-pumpen under fysisk aktivitet som løping eller sykling?",
    "options": [
      "Arteriene trekker seg rytmisk sammen og pumper blodet oppover mot hjertet",
      "Lymfeknutene skaper et vakuum som suger veneblodet gjennom kapillærene",
      "Skjelettmuskler klemmer på venene, og veneklaffer styrer blodet mot hjertet",
      "Venene trekker seg aktivt sammen ved hjelp av egen tverrstripet muskulatur"
    ],
    "correctIndex": 2,
    "explanation": "Vener i ekstremitetene har klaffer som hindrer tilbakestrømning. Rytmisk muskelarbeid presser derfor veneblodet effektivt tilbake til hjertet."
  },
  {
    "topic": "Sirkulasjonssystemet",
    "sessions": "Økt 8–10 (3 økter)",
    "question": "Hvor i blodåresystemet skjer det største fallet i gjennomsnittlig blodtrykk?",
    "options": [
      "I de store venene",
      "I hovedpulsåren",
      "I arteriolene",
      "I høyre forkammer"
    ],
    "correctIndex": 2,
    "explanation": "Det største trykkfallet skjer over arteriolene (fra ca. 90 mmHg ned mot ca. 30–35 mmHg ved inngangen til kapillærene) på grunn av den høye motstanden."
  },
  {
    "topic": "Sirkulasjonssystemet",
    "sessions": "Økt 8–10 (3 økter)",
    "question": "Hvordan endres fordelingen av minuttvolumet mellom hvile og hardt utholdenhetsarbeid?",
    "options": [
      "Hjernen mottar over 50 % av det totale minuttvolumet ved maks arbeid",
      "Den prosentvise fordelingen til organene er helt lik i hvile og arbeid",
      "Fra ca. 15–20 % til musklene i hvile til opptil 80–85 % ved hardt arbeid",
      "Fra ca. 80 % til musklene i hvile til ca. 80 % til fordøyelsen i arbeid"
    ],
    "correctIndex": 2,
    "explanation": "Lokal vasodilatasjon i arbeidende muskler kombinert med sympatisk vasokonstriksjon i indre organer (nyrer, tarm) gjør at musklene får ca. 80–85 % av det økte minuttvolumet."
  },
  {
    "topic": "Sirkulasjonssystemet",
    "sessions": "Økt 8–10 (3 økter)",
    "question": "Hva skjer med den arteriovenøse oksygendifferansen (a-v O₂-diff) fra hvile til maksimalt utholdenhetsarbeid?",
    "options": [
      "Forblir helt uendret på 50 ml O₂/L uansett hvor hardt man arbeider",
      "Øker fra ca. 50 ml O₂/L i hvile til ca. 150–170 ml O₂/L ved maks arbeid",
      "Blir negativ under arbeid fordi musklene produserer eget oksygen",
      "Synker fra ca. 150 ml O₂/L i hvile til ca. 50 ml O₂/L ved maks arbeid"
    ],
    "correctIndex": 1,
    "explanation": "I hvile tar vevene ut ca. 25 % av O₂ i arterieblodet (50 av 200 ml/L). Under hardt arbeid trekker musklene ut mye mer O₂ slik at veneblodet har svært lavt O₂-innhold."
  },
  {
    "topic": "Sirkulasjonssystemet",
    "sessions": "Økt 8–10 (3 økter)",
    "question": "Hva viser Ficks prinsipp for oksygenopptak (VO₂)?",
    "options": [
      "VO₂ = Tidevolum (TV) × Vitalkapasitet (VC)",
      "VO₂ = Slagvolum (SV) + Pustefrekvens (f)",
      "VO₂ = Minuttvolum (MV) × Arteriovenøs O₂-differanse",
      "VO₂ = Middelarterietrykk (MAP) × Hematokrit"
    ],
    "correctIndex": 2,
    "explanation": "Ficks ligning uttrykker at kroppens oksygenopptak bestemmes av hjertets minuttvolum (SV × HF) multiplisert med hvor mye O₂ vevene tar ut per liter blod."
  },
  {
    "topic": "Sirkulasjonssystemet",
    "sessions": "Økt 8–10 (3 økter)",
    "question": "Hvorfor er det kun pulserende blodtrykk (stor forskjell mellom systolisk og diastolisk trykk) på arteriesiden og ikke i venene?",
    "options": [
      "Blodplatene legger seg langs veggen og blokkerer selve trykkbølgen",
      "Veneklaffene skaper et konstant mottrykk som opphever hele pulsbølgen",
      "Venene mangler blod og har derfor ikke noe målbart væsketrykk i veggen",
      "Motstanden i arteriolene og elastisiteten i arteriene jevner ut trykkbølgene"
    ],
    "correctIndex": 3,
    "explanation": "Den høye motstanden i arteriolene demper pulsatiliteten fullstendig, slik at blodet flyter jevnt gjennom kapillærer og vener."
  },
  {
    "topic": "Sirkulasjonssystemet",
    "sessions": "Økt 8–10 (3 økter)",
    "question": "Hvordan skiller blodåreveggen til en vene seg typisk fra en arterie på samme nivå?",
    "options": [
      "Mye tykkere glatt muskellag og betydelig mindre indre lumen",
      "Åreveggen består utelukkende av tett bindevev og hyalin brusk",
      "Tynnere vegg, mindre muskulatur, større lumen og veneklaffer",
      "Tre ganger høyere blodtrykk enn en arterie på samme nivå"
    ],
    "correctIndex": 2,
    "explanation": "Vener er lavtrykkskar (kapasitanskar) som rommer størstedelen av blodvolumet, og har derfor tynnere vegger og større lumen."
  },
  {
    "topic": "Sirkulasjonssystemet",
    "sessions": "Økt 8–10 (3 økter)",
    "question": "Hva skjer med det systoliske og diastoliske blodtrykket hos en frisk person under dynamisk utholdenhetsarbeid (f.eks. løping)?",
    "options": [
      "Systolisk blodtrykk faller til 60 mmHg mens diastolisk stiger til 140 mmHg",
      "Både systolisk og diastolisk blodtrykk faller ned mot null under løping",
      "Systolisk trykk stiger tydelig; diastolisk trykk endrer seg lite eller synker svakt",
      "Både systolisk og diastolisk blodtrykk stiger parallelt til over 220 mmHg"
    ],
    "correctIndex": 2,
    "explanation": "Økt minuttvolum driver systolisk trykk opp (ofte 160–200 mmHg), mens redusert perifer motstand i muskelarteriolene holder diastolisk trykk stabilt rundt hvilenivå."
  },
  {
    "topic": "Energistoffskiftet",
    "sessions": "Økt 11–12 (2 økter)",
    "question": "Hva er ATP (adenosintrifosfat) og hvilken rolle spiller det i muskelcellene?",
    "options": [
      "En langkjedet fettsyre som lagres som energireserve i fettvevet",
      "Cellens energibærer som frigjør energi når det spaltes til ADP og Pi",
      "Et jernholdig protein som frakter oksygen i de røde blodcellene",
      "Et hormon fra binyrene som stimulerer til økt fettforbrenning"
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
      "Ca. 5–15 sekunder",
      "Over 2 timer",
      "Ca. 30–45 minutter"
    ],
    "correctIndex": 1,
    "explanation": "Kreatinfosfatsystemet gir svært rask anaerob resyntese av ATP (CrP + ADP → Cr + ATP), men lagrene tømmes i løpet av ca. 5–10 sekunder ved maks innsats."
  },
  {
    "topic": "Energistoffskiftet",
    "sessions": "Økt 11–12 (2 økter)",
    "question": "Hvor i cellen foregår glykolysen?",
    "options": [
      "Inne i cellekjernen",
      "I sarkoplasmatisk retikulum",
      "Inne i mitokondrienes matriks",
      "I cellevæsken (cytosol)"
    ],
    "correctIndex": 3,
    "explanation": "Glykolysen foregår i cytosol uten krav til oksygen og spalter glukose (6 karbon) til to molekyler pyruvat (3 karbon)."
  },
  {
    "topic": "Energistoffskiftet",
    "sessions": "Økt 11–12 (2 økter)",
    "question": "Når og hvorfor dannes laktat (melkesyre) i en muskelcelle?",
    "options": [
      "I cytosol når glykolysen går raskere enn mitokondriene tar unna pyruvat",
      "Utelukkende når kroppstemperaturen faller under 35 °C ved nedkjøling",
      "Når frie fettsyrer brytes ned ved beta-oksidasjon under lavintensiv hvile",
      "I sitronsyresyklus inne i mitokondriene når det er overskudd av oksygen"
    ],
    "correctIndex": 0,
    "explanation": "Ved høy glykolyseaktivitet omdannes pyruvat til laktat ved hjelp av enzymet laktatdehydrogenase (LDH). Dette regenererer NAD⁺ slik at ATP-produksjonen i glykolysen opprettholdes."
  },
  {
    "topic": "Energistoffskiftet",
    "sessions": "Økt 11–12 (2 økter)",
    "question": "Hva skjer med laktatet som produseres i arbeidende muskler?",
    "options": [
      "Lagres permanent i beinvevet og skaper langvarig stivhet i skjelettet",
      "Fraktes med blodet til hjerte, muskler og lever og brukes som energi",
      "Er et rent avfallsstoff som kun skilles ut gjennom svettekjertlene",
      "Omdannes direkte til kreatinfosfat i plasma uten bruk av energi"
    ],
    "correctIndex": 1,
    "explanation": "Laktat er en viktig energikilde! Det brukes som brensel av hjertemuskelen og oksidative type 1-muskelfibre, eller bygges opp til glukose igjen i leveren."
  },
  {
    "topic": "Energistoffskiftet",
    "sessions": "Økt 11–12 (2 økter)",
    "question": "Hvilken påstand om laktat/melkesyre og muskeltretthet er faglig mest presis?",
    "options": [
      "Laktat øker muskelens maksimale styrke ved å gi hurtigere tverrbroer",
      "Laktat dannes utelukkende i utholdende type 1-fibre ved lav intensitet",
      "Laktatmolekylet i seg selv er den eneste årsaken til treningsstølhet etterpå",
      "H⁺-ioner og uorganisk fosfat bidrar til tretthet; laktat er en energikilde"
    ],
    "correctIndex": 3,
    "explanation": "Det er økt konsentrasjon av H⁺-ioner (acidose) og uorganisk fosfat (Pi) fra ATP/CrP-spaltning som hemmer enzymer og kalsiumfølsomhet – ikke laktationet i seg selv."
  },
  {
    "topic": "Energistoffskiftet",
    "sessions": "Økt 11–12 (2 økter)",
    "question": "Hvor i muskelcellen foregår elektrontransportkjeden (oksidativ fosforylering)?",
    "options": [
      "I ribosomene",
      "I den indre mitokondriemembranen",
      "I cellemembranen (sarkolemma)",
      "Inne i cellekjernen"
    ],
    "correctIndex": 1,
    "explanation": "Elektrontransportkjeden sitter i foldene (cristae) i den indre mitokondriemembranen."
  },
  {
    "topic": "Energistoffskiftet",
    "sessions": "Økt 11–12 (2 økter)",
    "question": "I hvilket trinn av den aerobe energiomsetningen dannes det desidert mest ATP?",
    "options": [
      "I glykolysen ute i cellevæsken (cytosol)",
      "I elektrontransportkjeden med oksidativ fosforylering",
      "I omdannelsen fra pyruvat til acetyl-CoA",
      "I sitronsyresyklus inne i mitokondriene"
    ],
    "correctIndex": 1,
    "explanation": "Av totalt ca. 30–32 ATP per glukosemolekyl dannes rundt 26–28 ATP i elektrontransportkjeden."
  },
  {
    "topic": "Energistoffskiftet",
    "sessions": "Økt 11–12 (2 økter)",
    "question": "Hva er oksygenets (O₂) helt avgjørende oppgave i elektrontransportkjeden?",
    "options": [
      "Å binde seg direkte til ADP for å danne nye fosfatbindinger",
      "Å øke pH-verdien i blodet ved å nøytralisere bikarbonationer",
      "Sluttmottaker for elektroner og H⁺-ioner slik at det dannes vann",
      "Å spalte glukose direkte til to molekyler pyruvat i cellevæsken"
    ],
    "correctIndex": 2,
    "explanation": "Uten O₂ som elektronakseptor på slutten av kjeden stopper elektrontransporten, NADH/FADH₂ får ikke levert fra seg elektroner, og aerob ATP-produksjon stanser."
  },
  {
    "topic": "Energistoffskiftet",
    "sessions": "Økt 11–12 (2 økter)",
    "question": "Under et maksimalt arbeid som varer i ca. 2 minutter (f.eks. 800 meter løp), omtrent hvordan er fordelingen mellom aerob og anaerob energifrigjøring?",
    "options": [
      "100 % anaerobt fra kreatinfosfat",
      "Ca. 95 % anaerob og 5 % aerob",
      "Omtrent 50 % aerob og 50 % anaerob",
      "100 % aerob fra fettforbrenning"
    ],
    "correctIndex": 2,
    "explanation": "Ved maksimalt arbeid på ca. 2 minutter kommer omtrent halvparten (45–50 %) av energien fra anaerobe prosesser og halvparten (50–55 %) fra aerobe prosesser."
  },
  {
    "topic": "Energistoffskiftet",
    "sessions": "Økt 11–12 (2 økter)",
    "question": "Hva bestemmer hovedsakelig forholdet mellom fett- og karbohydratforbrenning under fysisk aktivitet?",
    "options": [
      "Antall hvite blodceller og blodplater i det venøse blodet",
      "Kun luftfuktigheten og oksygentrykket i treningsrommet",
      "Utelukkende utøverens kroppshøyde, vekt og skostørrelse",
      "Arbeidsintensitet, varighet, treningstilstand og glykogenlagre"
    ],
    "correctIndex": 3,
    "explanation": "Ved økende intensitet øker andelen karbohydratforbrenning (raskere ATP-leveranse per liter O₂), mens lang varighet og god utholdenhetstrening øker evnen til fettforbrenning."
  },
  {
    "topic": "Energistoffskiftet",
    "sessions": "Økt 11–12 (2 økter)",
    "question": "Hva er den fysiologiske brennverdien for 1 gram karbohydrat, 1 gram protein og 1 gram fett?",
    "options": [
      "Karbohydrat: 2 kcal, Protein: 9 kcal, Fett: 4 kcal",
      "Karbohydrat: 9 kcal, Protein: 4 kcal, Fett: 4 kcal",
      "Karbohydrat: 7 kcal, Protein: 7 kcal, Fett: 7 kcal",
      "Karbohydrat: 4 kcal, Protein: 4 kcal, Fett: 9 kcal"
    ],
    "correctIndex": 3,
    "explanation": "Fett er mer enn dobbelt så energitett (ca. 9 kcal / 37–38 kJ per gram) som karbohydrater og proteiner (ca. 4 kcal / 17 kJ per gram)."
  },
  {
    "topic": "Energistoffskiftet",
    "sessions": "Økt 11–12 (2 økter)",
    "question": "Hva skjer med oksygenopptaket (VO₂) i de første 1–3 minuttene når en person starter å jogge i jevnt, submaksimalt tempo?",
    "options": [
      "VO₂ stiger gradvis til et steady state-platå med et anaerobt underskudd først",
      "VO₂ hopper umiddelbart opp til maksimalt nivå i løpet av det første sekundet",
      "VO₂ forblir helt uendret på hvilenivå gjennom hele den submaksimale turen",
      "VO₂ synker først godt under hvilenivå før det stiger etter fem minutter"
    ],
    "correctIndex": 0,
    "explanation": "Fordi sirkulasjons- og respirasjonssystemet trenger 1–3 minutter på å tilpasse seg, oppstår et O₂-underskudd i starten før O₂-opptaket matcher O₂-kravet."
  },
  {
    "topic": "Energistoffskiftet",
    "sessions": "Økt 11–12 (2 økter)",
    "question": "Hvorfor forblir oksygenopptaket forhøyet en stund etter at treningen er avsluttet (EPOC / oksygengjeld)?",
    "options": [
      "Cellene må produsere nytt arvestoff (DNA) etter hver eneste fysiske belastning",
      "Kroppen bryter ned store mengder muskelprotein til fett rett etter treningsøkten",
      "Gjenoppbygge ATP/CrP, fylle O₂-lagre, omdanne laktat og håndtere høy kroppstemperatur",
      "Lungene og pustemuskulaturen klarer ikke å stanse den dype innåndingen raskt nok"
    ],
    "correctIndex": 2,
    "explanation": "EPOC (Excess Post-exercise Oxygen Consumption) går til å gjenopprette homeostasen etter arbeid (resyntese av ATP/CrP, laktatfjerning, høyere temperatur og hormonnivå)."
  },
  {
    "topic": "Energistoffskiftet",
    "sessions": "Økt 11–12 (2 økter)",
    "question": "Hva menes med den anaerobe terskelen (melkesyreterskelen)?",
    "options": [
      "Den laveste hjertefrekvensen man måler under dyp hvile og søvn om natten",
      "Det punktet der maksimalt oksygenopptak faller bratt ned mot null",
      "Arbeidsintensiteten der kroppen slutter helt å forbrenne karbohydrater",
      "Høyeste intensitet med likevekt mellom produksjon og fjerning av laktat"
    ],
    "correctIndex": 3,
    "explanation": "Ved melkesyreterskelen er laktatproduksjon og -eliminasjon i balanse (ofte rundt 2–4 mmol/L). En høy terskel (% av VO₂maks) er avgjørende i utholdenhetsidretter."
  },
  {
    "topic": "Energistoffskiftet",
    "sessions": "Økt 11–12 (2 økter)",
    "question": "Hva er en viktig treningseffekt på energistoffskiftet i skjelettmuskulaturen etter regelmessig utholdenhetstrening?",
    "options": [
      "Færre mitokondrier og lavere aktivitet i cellens aerobe enzymsystemer",
      "Fullstendig omdannelse av alle utholdende type 1-fibre til type 2x-fibre",
      "Redusert kapillærtetthet slik at blodet passerer raskere gjennom muskelen",
      "Flere og større mitokondrier og mer aerobe enzymer som øker fettforbrenningen"
    ],
    "correctIndex": 3,
    "explanation": "Flere mitokondrier og oksidative enzymer gjør at musklene kan forbrenne mer fett på en gitt arbeidsbelastning og dermed spare de begrensede glykogenlagrene."
  },
  {
    "topic": "Energistoffskiftet",
    "sessions": "Økt 11–12 (2 økter)",
    "question": "Hva betyr samlebegrepet 'metabolisme'?",
    "options": [
      "Kun den passive transporten av oksygen og næringsstoffer i arteriene",
      "Utelukkende utskillelsen av veksthormon og kortisol fra hypofysen",
      "Utelukkende den anaerobe nedbrytningen av glukose i skjelettmusklene",
      "Summen av alle nedbrytende og oppbyggende kjemiske reaksjoner i kroppen"
    ],
    "correctIndex": 3,
    "explanation": "Metabolisme (stoffskifte) omfatter både katabolisme (nedbrytning av næringsstoffer for å frigjøre energi) og anabolisme (oppbygning av vev og energilagre)."
  },
  {
    "topic": "Næringsstoffene",
    "sessions": "Økt 13–14 (2 økter)",
    "question": "Hvordan er karbohydrater kjemisk bygget opp?",
    "options": [
      "Av ett glyserolmolekyl bundet til tre langkjedede fettsyremolekyler",
      "Av nukleotider med sukker, nitrogenbase og høyenergiske fosfatgrupper",
      "Av karbon, hydrogen og oksygen, inndelt i mono-, di- og polysakkarider",
      "Av ulike aminosyrer som er bundet sammen med sterke peptidbindinger"
    ],
    "correctIndex": 2,
    "explanation": "Karbohydrater består av C, H og O (ofte i forholdet 1:2:1), hvor monosakkarider (glukose, fruktose, galaktose) er grunnenhetene."
  },
  {
    "topic": "Næringsstoffene",
    "sessions": "Økt 13–14 (2 økter)",
    "question": "I hvilken form lagres karbohydrater i menneskekroppen, og hvor finnes de største lagrene?",
    "options": [
      "Som glykogen i skjelettmuskulaturen (300–500 g) og i leveren (80–100 g)",
      "Som løselig stivelse bundet til plasmaproteiner i det venøse blodet",
      "Som ufordøyelig cellulose lagret i binyrebarken og bukspyttkjertelen",
      "Som triglyserider i det underhudsfettet som omgir de indre organene"
    ],
    "correctIndex": 0,
    "explanation": "Muskelglykogen brukes lokalt av muskelcellene til energi, mens leverglykogen brytes ned til glukose for å opprettholde blodsukkeret."
  },
  {
    "topic": "Næringsstoffene",
    "sessions": "Økt 13–14 (2 økter)",
    "question": "Hvorfor kan bare leverglykogen – og ikke muskelglykogen – frigjøre glukose ut i blodbanen?",
    "options": [
      "Muskelglykogen består kjemisk av fettsyrer og ikke av glukoseenheter",
      "Leveren har glukose-6-fosfatase som lar glukose passere ut i blodet",
      "Muskelceller mangler helt enzymer som kan bryte ned lagret glykogen",
      "Hormonet insulin bryter ned alt muskelglykogen før det når blodbanen"
    ],
    "correctIndex": 1,
    "explanation": "Muskelceller mangler glukose-6-fosfatase; glukose-6-fosfat i muskelen er derfor 'låst' inne i cellen til egen energiomsetning."
  },
  {
    "topic": "Næringsstoffene",
    "sessions": "Økt 13–14 (2 økter)",
    "question": "Hvordan regulerer hormonet insulin blodsukkeret etter et karbohydratrikt måltid?",
    "options": [
      "Bryter ned leverglykogen til fri glukose så blodsukkeret stiger raskt",
      "Skilles ut fra betaceller og stimulerer GLUT4 så glukose tas opp i cellene",
      "Hemmer opptaket av glukose i musklene så hjernen får all næringen",
      "Skilles ut fra alfaceller og øker utskillelsen av glukose fra leveren"
    ],
    "correctIndex": 1,
    "explanation": "Høyt blodsukker stimulerer betacellene i Langerhans' øyer til å skille ut insulin, som åpner for glukoseopptak via GLUT4 og fremmer glykogen- og fettlagring."
  },
  {
    "topic": "Næringsstoffene",
    "sessions": "Økt 13–14 (2 økter)",
    "question": "Hvilket hormon skilles ut når blodsukkeret blir lavt (f.eks. ved faste eller langvarig trening), og hvordan virker det?",
    "options": [
      "Insulin fra betaceller – senker blodsukkeret ytterligere ved å lagre fett",
      "Aldosteron fra binyrebarken – øker reabsorpsjonen av natrium i nyrene",
      "Melatonin fra konglekjertelen – reduserer kroppstemperaturen under hvile",
      "Glukagon fra alfaceller – stimulerer leveren til å frigi glukose til blodet"
    ],
    "correctIndex": 3,
    "explanation": "Glukagon virker antagonistisk til insulin og øker blodsukkeret ved å stimulere glykogenolyse og glukoneogenese i leveren."
  },
  {
    "topic": "Næringsstoffene",
    "sessions": "Økt 13–14 (2 økter)",
    "question": "Hva menes med at en matvare har høy glykemisk indeks (GI)?",
    "options": [
      "Matvaren inneholder en svært høy andel mettede fettsyrer og kolesterol",
      "Karbohydratene tas opp raskt og gir en rask stigning i blodsukkeret",
      "Matvaren gir ingen målbar energi til kroppen og passerer ufordøyd",
      "Matvaren består utelukkende av rene proteiner og essensielle aminosyrer"
    ],
    "correctIndex": 1,
    "explanation": "Høy GI (f.eks. hvitt brød, sportsdrikk, sukker) gir rask blodsukkerstigning og kraftig insulinrespons, mens lav GI gir en langsommere og jevnere stigning."
  },
  {
    "topic": "Næringsstoffene",
    "sessions": "Økt 13–14 (2 økter)",
    "question": "Hvordan er et triglyserid (den vanligste formen for fett i kostholdet og kroppen) bygget opp?",
    "options": [
      "Ett kolesterolmolekyl bundet til en fosfatgruppe",
      "Tre glukosemolekyler bundet sammen i en ring",
      "Ett glyserolmolekyl bundet til tre fettsyrer",
      "En lang kjede av tjue ulike aminosyrer"
    ],
    "correctIndex": 2,
    "explanation": "Triglyserider består av alkoholen glyserol forestret med tre fettsyrekjeder (mettede, enumettede eller flerumettede)."
  },
  {
    "topic": "Næringsstoffene",
    "sessions": "Økt 13–14 (2 økter)",
    "question": "Hvordan brytes fettsyrer ned til acetyl-CoA inne i mitokondriene?",
    "options": [
      "Ved glukoneogenese i nyrebarken under langvarig faste og sult",
      "Ved melkesyrefermentering der fettsyrene omdannes direkte til laktat",
      "Ved beta-oksidasjon, der fettsyren klippes opp to og to karbonatomer",
      "Ved anaerob glykolyse ute i cellevæsken uten tilgang på oksygengass"
    ],
    "correctIndex": 2,
    "explanation": "Fettsyrer fraktes inn i mitokondriene (ved hjelp av karnitin) og gjennomgår beta-oksidasjon til acetyl-CoA, som deretter går inn i sitronsyresyklus."
  },
  {
    "topic": "Næringsstoffene",
    "sessions": "Økt 13–14 (2 økter)",
    "question": "Hvorfor kan ikke fett forbrennes anaerobt?",
    "options": [
      "Fettsyrer inneholder ingen karbonatomer som kan spaltes i cellevæsken",
      "Fett lagres utelukkende i underhuden og kan ikke transporteres til muskler",
      "Frie fettsyrer blokkerer insulinreseptorene og stanser all energiomsetning",
      "Beta-oksidasjon og elektrontransportkjeden krever tilgang på oksygen"
    ],
    "correctIndex": 3,
    "explanation": "Kun karbohydrater (glukose/glykogen) kan danne ATP anaerobt via glykolysen. Fett krever alltid oksygen."
  },
  {
    "topic": "Næringsstoffene",
    "sessions": "Økt 13–14 (2 økter)",
    "question": "Hva er forskjellen på funksjonen til LDL-kolesterol og HDL-kolesterol i blodet?",
    "options": [
      "Begge er steroidhormoner som produseres og skilles ut fra skjoldbruskkjertelen",
      "LDL fjerner kolesterol fra blodåreveggene; HDL avleirer kolesterol i årene",
      "LDL frakter kolesterol ut til cellene; HDL frakter overskudd tilbake til leveren",
      "HDL består utelukkende av karbohydrater og brukes kun som energi ved sprint"
    ],
    "correctIndex": 2,
    "explanation": "HDL ('det gode kolesterolet') beskytter mot aterosklerose ved revers kolesteroltransport til leveren, mens forhøyet LDL fremmer plakkdannelse i arterieveggene."
  },
  {
    "topic": "Næringsstoffene",
    "sessions": "Økt 13–14 (2 økter)",
    "question": "Hvilke viktige oppgaver har fett i kroppen utover å være et energilager?",
    "options": [
      "Frakte oksygengass fra lungene ut til musklene i de røde blodcellene",
      "Danne fordøyelsesenzymet amylase som spalter stivelse i munnhulen",
      "Regulere syre-base-balansen og holde lav pH inne i magesekken",
      "Membranbyggestein, isolasjon, støtdemping, vitaminopptak og steroidhormoner"
    ],
    "correctIndex": 3,
    "explanation": "Fett er essensielt for cellemembraner, hormonproduksjon (testosteron, østrogen, kortisol), beskyttelse av organer og opptak av vitamin A, D, E og K."
  },
  {
    "topic": "Næringsstoffene",
    "sessions": "Økt 13–14 (2 økter)",
    "question": "Hva er byggesteinene i proteiner, og hvilket grunnstoff inneholder proteiner som skiller dem fra karbohydrater og fett?",
    "options": [
      "Nukleotider – inneholder natrium",
      "Fettsyrer – inneholder jern (Fe)",
      "Aminosyrer – inneholder nitrogen (N)",
      "Monosakkarider – inneholder kalsium"
    ],
    "correctIndex": 2,
    "explanation": "Proteiner er bygget av 20 ulike aminosyrer (hvorav 9 er essensielle) og inneholder nitrogen i aminogruppen (-NH₂)."
  },
  {
    "topic": "Næringsstoffene",
    "sessions": "Økt 13–14 (2 økter)",
    "question": "Hva er anbefalt daglig proteininntak for en vanlig frisk voksen sammenlignet med en idrettsutøver som trener mye styrke eller utholdenhet?",
    "options": [
      "Idrettsutøvere trenger ingen proteiner dersom de inntar nok fett",
      "Begge grupper trenger nøyaktig 0,2 g/kg/dag uavhengig av trening",
      "Vanlig voksen: 3,5 g/kg/dag; Idrettsutøver: 0,5 g/kg/dag",
      "Vanlig voksen: 0,8–1,1 g/kg/dag; Idrettsutøver: 1,2–2,0 g/kg/dag"
    ],
    "correctIndex": 3,
    "explanation": "Generell anbefaling er ca. 0,8–1,1 g/kg/dag, mens utøvere i hard trening (både styrke og utholdenhet) anbefales ca. 1,2–2,0 g/kg/dag."
  },
  {
    "topic": "Næringsstoffene",
    "sessions": "Økt 13–14 (2 økter)",
    "question": "Hva skjer i kroppen dersom man inntar langt mer protein enn kroppen trenger til oppbygning og vedlikehold?",
    "options": [
      "Overskuddet lagres direkte som ny muskelmasse uten behov for trening",
      "Proteinet omdannes til essensielle omega-3-fettsyrer i cellekjernen",
      "Deamineres: nitrogen skilles ut som urea, og resten blir energi eller fett",
      "Overskuddet pustes ut som ren nitrogengass gjennom lungealveolene"
    ],
    "correctIndex": 2,
    "explanation": "Kroppen har ikke et eget 'proteinlager' for overskuddsaminosyrer. Nitrogenet skilles ut som urinstoff (urea) i urinen, mens resten brukes som energi eller lagres som triglyserider."
  },
  {
    "topic": "Næringsstoffene",
    "sessions": "Økt 13–14 (2 økter)",
    "question": "I hvilken situasjon øker kroppens bruk av protein som energikilde merkbart under fysisk arbeid?",
    "options": [
      "De første 30 sekundene av en rolig spasertur i flatt terreng",
      "Under en maksimal 100-metersprint på rundt 10 sekunder",
      "Kun ved maksimal isometrisk styrketrening med korte pauser",
      "Ved svært langvarig arbeid når glykogenlagrene er lave"
    ],
    "correctIndex": 3,
    "explanation": "Normalt bidrar protein kun med 2–5 % av energien under arbeid, men ved langvarig aktivitet og lave glykogenlagre øker proteinnedbrytningen (bl.a. til glukoneogenese) til 10–15 %."
  },
  {
    "topic": "Næringsstoffene",
    "sessions": "Økt 13–14 (2 økter)",
    "question": "Hvordan defineres respiratorisk kvotient (RQ / RER)?",
    "options": [
      "Forholdet mellom innåndet oksygen og utåndet nitrogengass",
      "Forholdet mellom produsert CO₂ og forbrukt O₂ (VCO₂ / VO₂)",
      "Antall åndedrag per minutt delt på arbeidshjertefrekvensen",
      "Forskjellen mellom lungens vitalkapasitet og tidevolumet"
    ],
    "correctIndex": 1,
    "explanation": "RQ = VCO₂ / VO₂ brukes for å beregne fordelingen mellom fett- og karbohydratforbrenning i hvile og submaksimalt arbeid."
  },
  {
    "topic": "Næringsstoffene",
    "sessions": "Økt 13–14 (2 økter)",
    "question": "Hvilke RQ-verdier tilsvarer henholdsvis ren fettforbrenning og ren karbohydratforbrenning?",
    "options": [
      "Ren fettforbrenning: RQ = 0,85; Ren karbohydratforbrenning: RQ = 0,85",
      "Ren fettforbrenning: RQ ≈ 0,70; Ren karbohydratforbrenning: RQ = 1,00",
      "Ren fettforbrenning: RQ = 1,00; Ren karbohydratforbrenning: RQ = 0,70",
      "Ren fettforbrenning: RQ = 0,50; Ren karbohydratforbrenning: RQ = 2,00"
    ],
    "correctIndex": 1,
    "explanation": "Fettsyrer krever mer O₂ per produsert CO₂ (RQ ≈ 0,70), mens glukose gir 6 CO₂ per 6 O₂ forbrukt (RQ = 6/6 = 1,00)."
  },
  {
    "topic": "Fysisk aktivitet og helse",
    "sessions": "Økt 15–16 (2 økter)",
    "question": "Hva er Helsedirektoratets generelle anbefaling for fysisk aktivitet for voksne per uke?",
    "options": [
      "150–300 min moderat eller 75–150 min høy intensitet/uke, pluss styrke 2 dager",
      "Minst 60 minutter med maksimal anaerob intensitet hver eneste dag i året",
      "Utelukkende tung styrketrening én dag i uken uten behov for kondisjon",
      "Minst 30 minutter med rolig til moderat fysisk aktivitet én gang i uken"
    ],
    "correctIndex": 0,
    "explanation": "Voksne anbefales ukentlig 150–300 min moderat eller 75–150 min høy intensitet, muskelstyrkende aktiviteter minst 2 ganger/uke, og å begrense stillesitting."
  },
  {
    "topic": "Fysisk aktivitet og helse",
    "sessions": "Økt 15–16 (2 økter)",
    "question": "Hva er Helsedirektoratets anbefaling for fysisk aktivitet for barn og unge?",
    "options": [
      "Maksimalt 30 minutter fysisk aktivitet per dag for å unngå belastningsskader",
      "Minst 150 minutter per uke med svært lav intensitet fordelt på to dager",
      "Minst 60 min moderat til høy aktivitet daglig, samt høy intensitet og styrke 3x/uke",
      "Kun organisert lagidrett to ganger i uken uten ekstra hverdagsaktivitet"
    ],
    "correctIndex": 2,
    "explanation": "Barn og unge anbefales i gjennomsnitt minst 60 minutter daglig moderat til høy aktivitet, med innslag av høy intensitet og muskel-/skjelettstyrkende aktivitet minst 3 dager i uken."
  },
  {
    "topic": "Fysisk aktivitet og helse",
    "sessions": "Økt 15–16 (2 økter)",
    "question": "Hvordan er aktivitetspyramiden bygget opp fra bunnen (basen) til toppen?",
    "options": [
      "Base: Maksimal anaerob sprint → Nivå 2: Tung styrke → Toppen: Spaserturer",
      "Base: Hverdagsaktivitet → Nivå 2: Kondisjon → Nivå 3: Styrke → Topp: Inaktivitet",
      "Alle fire nivåene i pyramiden skal utføres i nøyaktig 60 minutter hver dag",
      "Base: Inaktivitet og hvile → Nivå 2: Styrke → Toppen: Lett hverdagsaktivitet"
    ],
    "correctIndex": 1,
    "explanation": "Aktivitetspyramiden har daglig hverdagsaktivitet som bred grunnmur, deretter kondisjonstrening 3–5 dager/uke, styrke 2–3 dager/uke, og minimering av inaktivitet på toppen."
  },
  {
    "topic": "Fysisk aktivitet og helse",
    "sessions": "Økt 15–16 (2 økter)",
    "question": "Hvilken intensitet og varighet anbefales i kondisjonsnivået (nivå 2) i aktivitetspyramiden?",
    "options": [
      "20–60 min, 3–5 dager/uke med moderat til høy intensitet (RPE 12–16)",
      "Kun maksimal anaerob sprint i 10 sekunder med lange hvilepauser",
      "5 minutter med svært lav intensitet 1 dag i uken uten å bli andpusten",
      "Over 3 timer daglig ved 95 % av maksimal hjertefrekvens hver uke"
    ],
    "correctIndex": 0,
    "explanation": "Kondisjonstrening i aktivitetspyramiden anbefales 3–5 dager/uke i 20–60 minutter med moderat til høy intensitet (Borgs skala 12–16)."
  },
  {
    "topic": "Fysisk aktivitet og helse",
    "sessions": "Økt 15–16 (2 økter)",
    "question": "Hvilke retningslinjer gis for styrketrening i aktivitetspyramiden?",
    "options": [
      "Styrketrening frarådes helt i aktivitetspyramiden",
      "Hver dag med 1 RM i kun én enkelt baseøvelse",
      "2–3 dager/uke, 8–10 øvelser med 8–12 RM (1–3 sett)",
      "1 dag i måneden med 100 lette repetisjoner"
    ],
    "correctIndex": 2,
    "explanation": "Aktivitetspyramiden angir styrketrening 2–3 dager per uke med 8–10 øvelser for store muskelgrupper, 8–12 RM."
  },
  {
    "topic": "Fysisk aktivitet og helse",
    "sessions": "Økt 15–16 (2 økter)",
    "question": "I hvilke situasjoner kan det være hensiktsmessig å starte høyere oppe i aktivitetspyramiden (med styrketrening) før man fokuserer på pyramidens base?",
    "options": [
      "Hos toppidrettsutøvere som allerede konkurrerer i utholdenhetsidrett",
      "Hos alle friske barn under 10 år før de begynner med lek og aktivitet",
      "Aldri – man må alltid følge aktivitetspyramiden strengt nedenfra og opp",
      "Hos eldre eller syke som trenger styrke først for å klare hverdagsaktivitet"
    ],
    "correctIndex": 3,
    "explanation": "Ved betydelig muskelsvakhet (f.eks. ved høy alder eller sykdom) kan styrketrening være en forutsetning for å klare å gå i trapper eller spasere."
  },
  {
    "topic": "Fysisk aktivitet og helse",
    "sessions": "Økt 15–16 (2 økter)",
    "question": "Hva viser nasjonale kartlegginger (Kan-undersøkelsene / UngKan) om aktivitetsnivået til barn, unge og voksne i Norge?",
    "options": [
      "Over 95 % av alle voksne og 15-åringer oppfyller minimumsanbefalingene for aktivitet",
      "15-åringer er generelt mer fysisk aktive enn 6-åringer på grunn av organisert idrett",
      "Norske voksne sitter i gjennomsnitt mindre enn 2 timer stille i løpet av en hel dag",
      "Høyest blant 6-åringer, markant fall i ungdomsårene, og ca. 30–35 % voksne når målet"
    ],
    "correctIndex": 3,
    "explanation": "Norske studier viser et tydelig fall i daglig moderat-til-høy aktivitet fra 6–9-årsalderen til 15-årsalderen, og at bare rundt en tredjedel av voksne oppfyller anbefalingene ved objektiv måling."
  },
  {
    "topic": "Fysisk aktivitet og helse",
    "sessions": "Økt 15–16 (2 økter)",
    "question": "Hvilken effekt har regelmessig utholdenhetstrening hos en tidligere utrent person på hjertet?",
    "options": [
      "Økt hvilepuls og redusert slagvolum på grunn av tykkere hjertevegg",
      "Økt maksimal hjertefrekvens med 20–30 slag per minutt under maks arbeid",
      "Redusert hjertekammervolum slik at hjertet fylles raskere i diastolen",
      "Økt slagvolum, lavere hvile- og arbeidspuls, samt økt maksimalt minuttvolum"
    ],
    "correctIndex": 3,
    "explanation": "Hjertet tilpasser seg med større kammervolum og økt fylling, noe som gir større slagvolum og dermed lavere puls på enhver submaksimalt belastning."
  },
  {
    "topic": "Fysisk aktivitet og helse",
    "sessions": "Økt 15–16 (2 økter)",
    "question": "Hvilken effekt har utholdenhetstrening på blodet hos en utrent person?",
    "options": [
      "Redusert antall blodplater og lavere evne til koagulering ved sår",
      "Kraftig økning i LDL-kolesterol og triglyserider i arterieblodet",
      "Økt blodvolum gjennom rask økning i plasma og økt hemoglobinmasse",
      "Redusert blodvolum slik at hjertet får mindre væske å pumpe rundt"
    ],
    "correctIndex": 2,
    "explanation": "Økt plasmavolum bedrer venøs tilbakestrømning, øker slagvolumet og forbedrer kroppens evne til varmeregulering (svetting)."
  },
  {
    "topic": "Fysisk aktivitet og helse",
    "sessions": "Økt 15–16 (2 økter)",
    "question": "Hvilke tilpasninger skjer i skjelettmuskulaturen hos en utrent etter en periode med utholdenhetstrening?",
    "options": [
      "Redusert glykogenlager og færre kapillærer rundt de enkelte muskelfibrene",
      "Gradvis omdannelse av skjelettmuskelvev til energirikt underhudsfett",
      "Redusert insulinfølsomhet og lavere opptak av glukose i muskelcellene",
      "Økt kapillærtetthet, flere mitokondrier og mer myoglobin og aerobe enzymer"
    ],
    "correctIndex": 3,
    "explanation": "Disse perifere tilpasningene gir kortere diffusjonsvei for oksygen fra kapillær til mitokondrie og øker musklenes oksidative kapasitet."
  },
  {
    "topic": "Fysisk aktivitet og helse",
    "sessions": "Økt 15–16 (2 økter)",
    "question": "Hvordan påvirker regelmessig fysisk aktivitet risikoen for livsstilssykdommer som type 2-diabetes og hjerte- og karsykdommer?",
    "options": [
      "Øker insulinfølsomheten, senker hvileblodtrykket og gir gunstigere blodlipider",
      "Har kun forebyggende helseeffekt dersom man går ned minst 20 kg i kroppsvekt",
      "Øker insulinresistensen i musklene og gir varig forhøyet hvileblodtrykk",
      "Øker risikoen for akutt hjerteinfarkt i hvile på grunn av økt blodvolum"
    ],
    "correctIndex": 0,
    "explanation": "Trening øker GLUT4-mengden og insulinfølsomheten i muskulaturen, bedrer endotelfunksjonen i blodårene og motvirker metabolsk syndrom."
  },
  {
    "topic": "Fysisk aktivitet og helse",
    "sessions": "Økt 15–16 (2 økter)",
    "question": "Hvor finner man den største relative helsegevinsten ved å øke det fysiske aktivitetsnivået?",
    "options": [
      "Helsegevinsten er helt lineær uten noen form for avtagende grensenytte",
      "Kun når man trener kontinuerlig over 90 % av maksimal hjertefrekvens",
      "Når en toppidrettsutøver øker treningsmengden fra 20 til 25 timer i uken",
      "Når en inaktiv person går fra ingen aktivitet til litt/moderat aktivitet"
    ],
    "correctIndex": 3,
    "explanation": "Dose-respons-kurven for fysisk aktivitet og helse er brattest i starten: å gå fra inaktiv til litt aktiv gir størst reduksjon i sykelighet og dødelighet."
  },
  {
    "topic": "Fysisk aktivitet og helse",
    "sessions": "Økt 15–16 (2 økter)",
    "question": "Hva måler Borgs RPE-skala (6–20)?",
    "options": [
      "Subjektiv opplevd anstrengelse fra 6 (ingen) til 20 (maksimal)",
      "Lungens gjenværende residualvolum etter en maksimal utånding",
      "Blodets pH-verdi målt direkte i kapillærblod under intervalltrening",
      "Antall gram karbohydrat som forbrennes per minutt under arbeid"
    ],
    "correctIndex": 0,
    "explanation": "Borgs RPE-skala (6–20) er et validert verktøy for å vurdere opplevd anstrengelse under arbeid (12–13 = moderat/talevennlig, 15–16 = anstrengende)."
  },
  {
    "topic": "Fysisk aktivitet og helse",
    "sessions": "Økt 15–16 (2 økter)",
    "question": "Hvilken type fysisk aktivitet er spesielt viktig for å stimulere økt beinmineraltetthet og forebygge benskjørhet (osteoporose)?",
    "options": [
      "Rolig svømming og sykling i helt flatt terreng uten støtbelastning",
      "Vektbærende aktivitet med støtbelastning og tung styrketrening",
      "Avspenningsøvelser og lett bevegelighetstrening i oppvarmet basseng",
      "Rolig statisk tøying i sittende stilling uten ytre vektbelastning"
    ],
    "correctIndex": 1,
    "explanation": "Skjelettet tilpasser seg mekanisk belastning og drag fra sener/støt (Wolffs lov), slik at vektbærende og eksplosive aktiviteter gir best osteogen stimulus."
  },
  {
    "topic": "Fysisk aktivitet og helse",
    "sessions": "Økt 15–16 (2 økter)",
    "question": "Hvilke tiltak på samfunns- og nærmiljønivå regnes som effektive for å fremme fysisk aktivitet hos barn, unge og voksne?",
    "options": [
      "Trygge gang-/sykkelveier, aktive skolehverdager, nærmiljøanlegg og tiltak på jobb",
      "Å fjerne gang- og sykkelveier i byene for å gi bedre plass til mer biltrafikk",
      "Å forby fysisk aktivitet og ballspill i friminuttene på barne- og ungdomsskolen",
      "Å innføre strenge karakterkrav i den organiserte barneidretten fra 6-årsalderen"
    ],
    "correctIndex": 0,
    "explanation": "Strukturelle tiltak som gjør det enkelt og trygt å velge aktivitet i hverdagen (aktiv transport, skole, arbeidsplass, nærmiljø) har bred og varig effekt i befolkningen."
  },
  {
    "topic": "Fysisk aktivitet og helse",
    "sessions": "Økt 15–16 (2 økter)",
    "question": "Hvordan påvirkes arteriovenøs oksygendifferanse (a-v O₂-diff) ved maksimal anstrengelse etter en lengre periode med utholdenhetstrening?",
    "options": [
      "Forblir helt uendret fordi arteriovenøs O₂-diff ikke kan trenes opp",
      "Øker fordi flere kapillærer og mitokondrier lar musklene trekke ut mer O₂",
      "Faller ned mot null fordi blodet strømmer for raskt gjennom kapillærene",
      "Synker fordi trente muskler bruker mindre oksygen på samme belastning"
    ],
    "correctIndex": 1,
    "explanation": "Både sentrale (økt minuttvolum) og perifere (økt a-v O₂-diff gjennom flere kapillærer og mitokondrier) faktorer bidrar til høyere VO₂maks."
  },
  {
    "topic": "Væskebalanse og temperaturregulering",
    "sessions": "Økt 17 (1 økt)",
    "question": "Hva er forskjellen på likevarme (endoterme) og vekselvarme (ektoterme) organismer?",
    "options": [
      "Likevarme organismer mangler svettekjertler og indre varmeproduksjon i hvile",
      "Vekselvarme organismer kan kun leve i varmt klima og overlever ikke i vann",
      "Likevarme holder stabil indre temperatur selv; vekselvarme følger omgivelsene",
      "Likevarme dyr har samme temperatur som omgivelsene; vekselvarme holder 37 °C"
    ],
    "correctIndex": 2,
    "explanation": "Mennesket er likevarmt og regulerer kjernetemperaturen tett rundt ca. 37 °C ved å balansere varmeproduksjon og varmetap."
  },
  {
    "topic": "Væskebalanse og temperaturregulering",
    "sessions": "Økt 17 (1 økt)",
    "question": "Hvor i hjernen ligger kroppens temperaturreguleringssenter ('termostaten')?",
    "options": [
      "I bakhodelappen",
      "I ryggmargen",
      "I lillehjernen",
      "I hypotalamus"
    ],
    "correctIndex": 3,
    "explanation": "Hypotalamus mottar informasjon fra temperaturreseptorer i huden og i indre organer/blodet, og setter i gang varmebevarende eller varmeavgivende tiltak."
  },
  {
    "topic": "Væskebalanse og temperaturregulering",
    "sessions": "Økt 17 (1 økt)",
    "question": "Hvilken varmeoverføringsmekanisme er den ENESTE måten kroppen kan kvitte seg med varme på når omgivelsestemperaturen er høyere enn hudtemperaturen?",
    "options": [
      "Fordampning (evaporasjon av svette)",
      "Varmestråling (radiasjon)",
      "Varmestrømning (konveksjon)",
      "Varmeledning (konduksjon)"
    ],
    "correctIndex": 0,
    "explanation": "Ved stråling, ledning og konveksjon går varme alltid fra varmt til kaldt. Er omgivelsene varmere enn huden, vil kroppen ta opp varme via disse tre mekanismene, og fordampning av svette er eneste mulige varmetap."
  },
  {
    "topic": "Væskebalanse og temperaturregulering",
    "sessions": "Økt 17 (1 økt)",
    "question": "Hvorfor er svetting lite effektivt for å kjøle ned kroppen i svært høy luftfuktighet?",
    "options": [
      "Luften er mettet med vanndamp så svetten ikke fordamper, men bare renner av",
      "Kroppstemperaturen synker av seg selv i fuktig luft uten behov for svetting",
      "Høy luftfuktighet øker varmeledning direkte fra huden og inn i kjernen",
      "Svettekjertlene slutter å produsere svette når luftfuktigheten overstiger 80 %"
    ],
    "correctIndex": 0,
    "explanation": "Det er selve faseovergangen fra væske til gass (fordampning) som krever varmeenergi fra huden. Svette som drypper av kjøler ikke kroppen."
  },
  {
    "topic": "Væskebalanse og temperaturregulering",
    "sessions": "Økt 17 (1 økt)",
    "question": "Hva menes med varmeoverføring ved 'konveksjon'?",
    "options": [
      "Varmeoverføring ved at oppvarmet luft eller vann rundt huden strømmer bort",
      "Varmeoverføring utelukkende ved fordampning av vanndamp fra luftveiene",
      "Varmeoverføring ved direkte kontakt når man sitter på et kaldt fjell",
      "Varmeoverføring via elektromagnetiske bølger uten direkte fysisk kontakt"
    ],
    "correctIndex": 0,
    "explanation": "Konveksjon skjer ved bevegelse i luft eller vann rundt kroppen. Vind (vindavkjøling) eller svømming i kaldt vann øker konveksjonstapet dramatisk."
  },
  {
    "topic": "Væskebalanse og temperaturregulering",
    "sessions": "Økt 17 (1 økt)",
    "question": "Hvilke fysiologiske tilpasninger skjer ved varmeakklimatisering etter 1–2 uker med trening i varmt klima?",
    "options": [
      "Tidligere og større svetting, mindre salttap i svetten og økt plasmavolum",
      "Hvilepulsen stiger med 30 slag i minuttet for å kjøle ned kjernen raskere",
      "Hudblodstrømmen stanses helt slik at varmen holdes isolert inne i kroppen",
      "Man slutter å svette for å spare væske, og det totale blodvolumet synker"
    ],
    "correctIndex": 0,
    "explanation": "Varmeakklimatisering gir økt plasmavolum, større og mer effektiv svettekapasitet samt økt aldosteronvirkning som sparer natrium i svetten."
  },
  {
    "topic": "Væskebalanse og temperaturregulering",
    "sessions": "Økt 17 (1 økt)",
    "question": "Hva menes med tilstanden heteslag (heat stroke)?",
    "options": [
      "Livstruende svikt i temperaturreguleringen med kjernetemperatur over 40–41 °C",
      "En alvorlig nedkjølingstilstand der kjernetemperaturen faller under 35 °C",
      "En lokal allergisk hudreaksjon mot solkrem og UV-stråling i varmt vær",
      "En mild og helt ufarlig muskelkrampe i leggene etter hard utholdenhetstrening"
    ],
    "correctIndex": 0,
    "explanation": "Heteslag er en akutt medisinsk nødsituasjon som krever umiddelbar og rask nedkjøling av kroppen."
  },
  {
    "topic": "Væskebalanse og temperaturregulering",
    "sessions": "Økt 17 (1 økt)",
    "question": "Hvilke to hormoner er viktigst for å regulere kroppens væske- og saltbalanse ved dehydrering?",
    "options": [
      "Veksthormon og prolaktin fra hypofysen",
      "Insulin og glukagon fra bukspyttkjertelen",
      "Antidiuretisk hormon (ADH) og aldosteron",
      "Tyroksin og melatonin fra hjernen"
    ],
    "correctIndex": 2,
    "explanation": "ADH (fra hypofysens baklapp) gjør samlerørene i nyrene mer gjennomtrengelige for vann, mens aldosteron (fra binyrebarken) sparer Na⁺ og vann."
  },
  {
    "topic": "Hormonsystemet",
    "sessions": "Økt 18 (1 økt)",
    "question": "Hva er en hovedforskjell mellom signaloverføring i nervesystemet og i hormonsystemet (det endokrine systemet)?",
    "options": [
      "Nervesystemet sender raske impulsesignaler; hormonsystemet bruker blodet saktere",
      "Nervesystemet bruker blodbanen til transport, mens hormonsystemet bruker nerveaksoner",
      "Det finnes ingen spesifikke reseptorer for hormoner på kroppens ulike målceller",
      "Hormonsystemet virker utelukkende på skjelettmuskler og aldri på indre organer"
    ],
    "correctIndex": 0,
    "explanation": "Hormoner fraktes med blodet til hele kroppen, men påvirker kun målceller som har spesifikke reseptorer for det aktuelle hormonet."
  },
  {
    "topic": "Hormonsystemet",
    "sessions": "Økt 18 (1 økt)",
    "question": "Hva er forskjellen på virkningsmekanismen til vannløselige hormoner (peptidhormoner/aminhormoner) og fettløselige hormoner (steroidhormoner)?",
    "options": [
      "Begge hormontyper utøver sin virkning i cellen uten å binde til noen reseptor",
      "Vannløselige binder membranreseptorer; fettløselige binder intracellulært",
      "Vannløselige peptidhormoner passerer rett inn og binder direkte til DNA i kjernen",
      "Fettløselige steroidhormoner kan ikke passere cellemembranen og virker på utsiden"
    ],
    "correctIndex": 1,
    "explanation": "Steroidhormoner (f.eks. testosteron, østrogen, kortisol) er fettløselige, diffunderer gjennom fosfolipidmembranen og regulerer genuttrykk direkte."
  },
  {
    "topic": "Hormonsystemet",
    "sessions": "Økt 18 (1 økt)",
    "question": "Hvilken overordnet rolle har hypotalamus i hormonsystemet?",
    "options": [
      "Produserer og skiller ut insulin og glukagon direkte i blodet for blodsukkeret",
      "Kobler nerve- og hormonsystemet ved å styre hypofysen og lage ADH og oksytocin",
      "Produserer nye røde blodceller og blodplater ved lavt oksygentrykk i arteriene",
      "Sitter øverst på nyrene og skiller ut adrenalin og kortisol ved akutt stress"
    ],
    "correctIndex": 1,
    "explanation": "Hypotalamus fungerer som overordnet kontrollsenter for det endokrine systemet via styring av hypofysen."
  },
  {
    "topic": "Hormonsystemet",
    "sessions": "Økt 18 (1 økt)",
    "question": "Hvilke hormoner produseres i hypofysens forlapp (adenohypofysen)?",
    "options": [
      "Veksthormon (GH), TSH, ACTH, FSH, LH og prolaktin",
      "Aldosteron, kortisol, østrogen og testosteron",
      "Insulin, glukagon, adrenalin og noradrenalin",
      "Tyroksin (T4), melatonin og erytropoietin"
    ],
    "correctIndex": 0,
    "explanation": "Adenohypofysen produserer og skiller ut GH, TSH (til skjoldbruskkjertelen), ACTH (til binyrebarken), FSH og LH (til kjønnskjertlene) og prolaktin."
  },
  {
    "topic": "Hormonsystemet",
    "sessions": "Økt 18 (1 økt)",
    "question": "Hvilke to hormoner frigjøres fra hypofysens baklapp (nevrohypofysen), og hvilke hovedoppgaver har de?",
    "options": [
      "ADH (sparer vann i nyrene) og oksytocin (livmor og melkeutdrivning)",
      "Veksthormon og tyroksin (øker basalstoffskiftet og lengdeveksten)",
      "Adrenalin og noradrenalin (øker hjertefrekvensen og utvider luftveiene)",
      "Leptin og ghrelin (regulerer kroppens sult- og metthetsfølelse)"
    ],
    "correctIndex": 0,
    "explanation": "ADH og oksytocin syntetiseres i hypotalamus og fraktes via aksoner til hypofysens baklapp hvor de frigjøres til blodet."
  },
  {
    "topic": "Hormonsystemet",
    "sessions": "Økt 18 (1 økt)",
    "question": "Hvilke hormoner produseres i skjoldbruskkjertelen (thyreoidea), og hva er deres hovedfunksjon?",
    "options": [
      "Erytropoietin (EPO) – stimulerer beinmargen til å danne røde blodceller",
      "Melatonin og serotonin – styrer døgnrytmen og innsovning om kvelden",
      "Tyroksin (T4) og T3 – regulerer basalstoffskifte, varmeproduksjon og vekst",
      "Kortisol og aldosteron – regulerer saltbalansen og demper betennelser"
    ],
    "correctIndex": 2,
    "explanation": "T3 og T4 (som krever jod) øker forbrenningen og varmeproduksjonen i kroppens celler."
  },
  {
    "topic": "Hormonsystemet",
    "sessions": "Økt 18 (1 økt)",
    "question": "Hvor produseres hormonet erytropoietin (EPO), og hva er dets funksjon?",
    "options": [
      "I bukspyttkjertelen – senker blodsukkeret etter et karbohydratrikt måltid",
      "I hypofysens forlapp – stimulerer til økt muskelvekst og proteinsyntese",
      "I nyrene ved lavt oksygentrykk – stimulerer produksjon av røde blodceller",
      "I underhudsfettet – demper appetitten og øker kroppens fettforbrenning"
    ],
    "correctIndex": 2,
    "explanation": "Ved hypoksi (f.eks. ved opphold i høyden) skiller nyrene ut mer EPO, som øker produksjonen av røde blodceller og dermed blodets O₂-transportkapasitet."
  },
  {
    "topic": "Hormonsystemet",
    "sessions": "Økt 18 (1 økt)",
    "question": "Hvor produseres hormonene leptin og ghrelin, og hvordan påvirker de appetittreguleringen?",
    "options": [
      "Leptin fra fettceller gir metthet; ghrelin fra magesekken stimulerer sult",
      "Begge produseres i skjoldbruskkjertelen og øker hvilepulsen under faste",
      "Leptin produseres i nyrene og ghrelin produseres i lungealveolene",
      "Leptin stimulerer til økt sultfølelse og ghrelin gir rask metthet"
    ],
    "correctIndex": 0,
    "explanation": "Ghrelin ('sulthormonet' fra magesekken) stiger før måltid og stimulerer appetittsenteret i hypotalamus, mens leptin (fra fettvev) signaliserer energilagre og metthet."
  }
];
