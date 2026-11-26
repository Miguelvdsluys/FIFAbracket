const footballFacts = [
  'Uruguay organiseerde én won het eerste WK voor mannen in 1930. In de finale versloeg het Argentinië met 4–2.',
  'Bij het eerste WK voor vrouwen, in 1991, won de Verenigde Staten de finale met 2–1 van Noorwegen.',
  'Pelé was 17 jaar toen hij in 1958 twee keer scoorde in de WK-finale tegen Zweden.',
  'Nederland won het EK van 1988 met 2–0 van de Sovjet-Unie. Marco van Basten scoorde met een volley vanuit een scherpe hoek.',
  'De Oranje Leeuwinnen werden in 2017 Europees kampioen door Denemarken in de finale met 4–2 te verslaan.',
  'Nottingham Forest won de Europacup I in 1979 en 1980. De club heeft daarmee meer Europacups I dan Engelse landstitels.',
  'In de Champions League-finale van 2005 stond Liverpool bij rust met 3–0 achter tegen AC Milan. Liverpool kwam terug tot 3–3 en won na strafschoppen.',
  'De oudste nationale bekercompetitie is de FA Cup. Wanderers won de eerste editie in 1872.',
  'Denemarken kreeg kort voor het EK van 1992 alsnog een plek en won het toernooi. In de finale werd Duitsland met 2–0 verslagen.',
  'Japan won in 2011 als eerste Aziatische land het WK voetbal voor vrouwen, na strafschoppen tegen de Verenigde Staten.',
  'Ajax won de Europacup I drie keer op rij, in 1971, 1972 en 1973.',
  'In 1992 veranderde de terugspeelregel. Sindsdien mag een keeper een bal die een ploeggenoot bewust met de voet terugspeelt niet met de handen oppakken.',
  'Je kunt rechtstreeks scoren uit een hoekschop. Zo’n doelpunt heet ook wel een olympisch doelpunt.',
  'Wie de bal rechtstreeks uit een inworp, hoekschop of doelschop krijgt, kan op dat moment geen buitenspel maken.',
  'Panenka gaf zijn naam aan de stiftpenalty door Tsjechoslowakije er in de EK-finale van 1976 de titel mee te bezorgen.',
  'De kortste afstand van de strafschopstip tot de doellijn is 11 meter. De stip ligt recht voor het midden van het doel.',
  'Een standaarddoel bij seniorenvoetbal is 7,32 meter breed en 2,44 meter hoog.',
  'De oude WK-trofee, de Jules Rimet-beker, werd in 1966 gestolen. Een hond genaamd Pickles vond hem terug in Londen.',
  'PSV won de Europacup I in 1988 door Benfica na een doelpuntloze finale met strafschoppen te verslaan.',
  'Feyenoord werd in 1970 de eerste Nederlandse winnaar van de Europacup I, na een 2–1-zege op Celtic.',
  'Marokko bereikte in 2022 als eerste Afrikaanse land de halve finale van het WK voor mannen.',
  'Op het WK van 2002 werd Zuid-Korea het eerste Aziatische land dat de halve finale van het mannentoernooi haalde.',
  'Engeland won het WK van 1966 dankzij onder meer een hattrick van Geoff Hurst in de finale tegen West-Duitsland.',
  'Kylian Mbappé scoorde drie keer in de WK-finale van 2022, maar Argentinië won na strafschoppen.',
  'De eerste Champions League-finale voor vrouwen onder die naam werd in 2010 gewonnen door Turbine Potsdam, na strafschoppen tegen Lyon.',
  'Real Madrid won de eerste vijf edities van de Europacup I, van 1956 tot en met 1960.',
  'Geel en rood werden voor het eerst gebruikt op een WK voor mannen in 1970, in Mexico.',
  'IJsland schakelde Engeland uit op het EK van 2016 met een 2–1-zege in de achtste finale.',
  'Leicester City begon het Premier League-seizoen 2015–16 als outsider en eindigde als landskampioen.',
  'Canada werd olympisch kampioen bij de vrouwen op de Spelen van Tokio, na strafschoppen tegen Zweden.',
  'De eerste officiële interland voor mannen werd in 1872 gespeeld. Schotland en Engeland speelden met 0–0 gelijk.',
  'Lyon won de Champions League voor vrouwen vijf keer achter elkaar, van 2016 tot en met 2020.',
];

const calendar = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Europe/Amsterdam',
  year: 'numeric',
  month: 'numeric',
  day: 'numeric',
});

export function dailyFootballFact(date = new Date()) {
  const { year, month, day } = Object.fromEntries(
    calendar.formatToParts(date).map(({ type, value }) => [type, value]),
  );
  const dayNumber = Date.UTC(Number(year), Number(month) - 1, Number(day)) / 86_400_000;
  return footballFacts[((dayNumber % footballFacts.length) + footballFacts.length) % footballFacts.length];
}
