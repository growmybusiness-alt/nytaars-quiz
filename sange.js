// SANGE TIL QUIZZEN – 6 kategorier × 5 sange (100, 200, 300, 400, 500 i rækkefølge, let → svær).
// Skriv hver sang som "Titel - Kunstner". Valgfrit: " @ 45", " @ 14,5" eller " @ 1:02" = hvor omkvædet starter.
// " > 0,5" = spring stille start over (klippene starter 0,5 sek inde). " @ " i de andre kategorier = hvor sangen spiller fra efter "Vis svar".
// " ! 0:00" = hvor sangen spiller fra efter "Vis svar" (bruges i "Omkvæd først", hvor " @ " er klippenes start).
// omkvaed: true = klippene i den kategori starter i omkvædet i stedet for i starten af sangen.
const KATEGORIER = [
  { navn: "2026", sange: [
    "Shen Mao - Kundo",
    "Hader Ik Mig Selv Sammen Med Dig - Mille @ 0:49",
    "The Cure - Olivia Rodrigo @ 2:25",
    "Ran To Atlanta - Drake",
    "Great Expectation - SIENNA SPIRO > 1",
  ]},
  { navn: "2010'erne", sange: [
    "Beauty And A Beat - Justin Bieber @ 0:28",
    "Shallow - Lady Gaga @ 1:59",
    "Redbone - Childish Gambino",
    "Nights - Frank Ocean @ 1:53",
    "Mest Ondt - Burhan G",
  ]},
  { navn: "2000'erne", sange: [
    "Oops!...I Did It Again - Britney Spears",
    "Kun for mig - Medina @ 2:08",
    "Right Now - Akon @ 0:42",
    "Complicated - Avril Lavigne @ 1:00",
    "Smuk som et stjerneskud - Brødrene Olsen > 1,7 @ 1:35",
  ]},
  { navn: "1990'erne", sange: [
    "Iris - The Goo Goo Dolls @ 1:33",
    "Gangsta's Paradise - Coolio @ 0:47",
    "No Scrubs - TLC",
    "Black Or White - Michael Jackson",
    "Zombie - The Cranberries",
  ]},
  { navn: "Omkvæd først", omkvaed: true, sange: [
    "Never Gonna Give You Up - Rick Astley @ 43 ! 0:00",
    "Vai Amor - Gilli @ 15",
    "Former - Thøger Dixgaard @ 49,5",
    "Alting / Ingenting - Ukendt Kunstner @ 1:03",
    "Vienna - Billy Joel @ 15,5",
  ]},
  { navn: "Dansk", sange: [
    "Er Her - Artigeardit",
    "Stor Som En Sol - The Minds Of 99",
    "Uhh Det Er Så Svært At Være Så God - KIDD @ 1:33",
    "Veninder - TopGunn",
    "De smukke unge mennesker - Kim Larsen",
  ]},
];

// Sang over kåringen (podiet). " @ 0:20" = start 20 sek inde, så omkvædet (0:34) rammer, når vinderen stiger op på podiet.
const FINALE_SANG = "We Are The Champions - Queen @ 0:20";

// Tiebreaker: spilles, hvis to eller flere hold står lige i toppen til sidst. Spilles som et almindeligt felt (1 / 3 / 10 sek).
// Er det stadig uafgjort (fx uklart hvem der svarede først), trykker værten "Stadig uafgjort" → næste sang på listen.
const TIEBREAK_SANG = ["Tro På Os To - SEB", "Louisiana - Artigeardit"];
