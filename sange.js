// SANGE TIL QUIZZEN – 6 kategorier × 5 sange (100, 200, 300, 400, 500 i rækkefølge, let → svær).
// Skriv hver sang som "Titel - Kunstner". Valgfrit: " @ 45", " @ 14,5" eller " @ 1:02" = hvor omkvædet starter.
// " > 0,5" = spring stille start over (klippene starter 0,5 sek inde).
// omkvaed: true = klippene i den kategori starter i omkvædet i stedet for i starten af sangen.
const KATEGORIER = [
  { navn: "2026", sange: [
    "Shen Mao - Kundo",
    "Ham Med Guitaren - Christopher",
    "FEVER DREAM - Alex Warren",
    "drop dead - Olivia Rodrigo",
    "Secondhand - Don Toliver",
  ]},
  { navn: "2010'erne", sange: [
    "We Found Love - Rihanna",
    "I Mine Øjne - Rasmus Seebach",
    "Alright - Kendrick Lamar",
    "Shallow - Lady Gaga",
    "Mest Ondt - Burhan G",
  ]},
  { navn: "2000'erne", sange: [
    "Oops!...I Did It Again - Britney Spears",
    "Kun for mig - Medina",
    "Seven Nation Army - The White Stripes > 0,5",
    "Smuk som et stjerneskud - Brødrene Olsen",
    "Complicated - Avril Lavigne",
  ]},
  { navn: "1990'erne", sange: [
    "Iris - The Goo Goo Dolls",
    "Gangsta's Paradise - Coolio",
    "No Scrubs - TLC",
    "Kiss Me - Sixpence None The Richer > 1",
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
