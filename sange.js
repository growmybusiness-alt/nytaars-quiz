// SANGE TIL QUIZZEN – 6 kategorier × 5 sange (100, 200, 300, 400, 500 i rækkefølge, let → svær).
// Skriv hver sang som "Titel - Kunstner". Valgfrit: " @ 45", " @ 14,5" eller " @ 1:02" = hvor omkvædet starter.
// " > 0,5" = spring stille start over (klippene starter 0,5 sek inde). " @ " i de andre kategorier = hvor sangen spiller fra efter "Vis svar".
// omkvaed: true = klippene i den kategori starter i omkvædet i stedet for i starten af sangen.
const KATEGORIER = [
  { navn: "2026", sange: [
    "Shen Mao - Kundo",
    "Ham Med Guitaren - Christopher",
    "FEVER DREAM - Alex Warren @ 0:35",
    "Ran To Atlanta - Drake",
    "Great Expectation - SIENNA SPIRO > 1",
  ]},
  { navn: "2010'erne", sange: [
    "Beauty And A Beat - Justin Bieber",
    "Shallow - Lady Gaga @ 1:59",
    "I Mine Øjne - Rasmus Seebach @ 1:57",
    "Redbone - Childish Gambino",
    "Mest Ondt - Burhan G",
  ]},
  { navn: "2000'erne", sange: [
    "Oops!...I Did It Again - Britney Spears",
    "Kun for mig - Medina @ 2:08",
    "Seven Nation Army - The White Stripes > 0,5 @ 2:04",
    "Complicated - Avril Lavigne @ 1:00",
    "Smuk som et stjerneskud - Brødrene Olsen > 1,7 @ 1:35",
  ]},
  { navn: "1990'erne", sange: [
    "Iris - The Goo Goo Dolls @ 1:33",
    "Gangsta's Paradise - Coolio @ 0:47",
    "No Scrubs - TLC",
    "Kiss Me - Sixpence None The Richer > 1 @ 0:38",
    "Zombie - The Cranberries",
  ]},
  { navn: "Omkvæd først", omkvaed: true, sange: [
    "Never Gonna Give You Up - Rick Astley @ 43",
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
