// Content for the city landing pages (/muuttopalvelu-helsinki etc.).
// Each page targets "muuttopalvelu <city>", so keep the copy genuinely specific
// to the city: near-identical pages are treated as doorway pages by Google.

import { priceFromText } from "./site";

export type Area = {
  slug: string;
  city: string;
  /** "Helsingissä" */
  inCity: string;
  title: string;
  description: string;
  lead: string;
  districtsIntro: string;
  districts: string[];
  tips: { title: string; text: string }[];
  faqs: { q: string; a: string }[];
};

export const areas: Area[] = [
  {
    slug: "muuttopalvelu-helsinki",
    city: "Helsinki",
    inCity: "Helsingissä",
    title: `Muuttopalvelu Helsinki ${priceFromText}`,
    description:
      `Edullinen muuttopalvelu Helsingissä: kotimuutot, yritysmuutot ja pakkaus kantakaupungista lähiöihin. Muutot ${priceFromText}, kiinteä hinta. Pyydä tarjous!`,
    lead: "Kotimuutot ja yritysmuutot koko Helsingissä, Kallion hissittömistä taloista Vuosaaren kerrostaloihin. Kerro muuton tiedot, niin saat kiinteän hinnan etukäteen.",
    districtsIntro:
      "Helsingissä muuton sujuvuus riippuu paljon siitä, missä päin kaupunkia asut. Kantakaupungissa työn tahdin määräävät portaat, pienet hissit ja kadunvarsipysäköinti. Lähiöissä auto pääsee usein lähemmäs ovea, mutta matkaa kertyy enemmän. Huomioimme tämän jo tarjouksessa. Teemme muuttoja muun muassa näillä alueilla:",
    districts: [
      "Kallio ja Sörnäinen",
      "Töölö",
      "Punavuori ja Kamppi",
      "Kruununhaka",
      "Lauttasaari",
      "Pasila",
      "Haaga ja Kannelmäki",
      "Malmi",
      "Herttoniemi",
      "Itäkeskus ja Kontula",
      "Vuosaari",
    ],
    tips: [
      {
        title: "Mittaa hissi ja porraskäytävä",
        text: "Vanhoissa kerrostaloissa hissi voi olla niin pieni, ettei sohva tai sängynrunko mahdu kyytiin. Kerro kerros ja hissin koko tarjouspyynnössä, niin varaamme työhön oikean ajan.",
      },
      {
        title: "Mieti autolle paikka valmiiksi",
        text: "Kantakaupungissa kadunvarsipaikat ovat tiukassa ja pääosin maksullisia. Kerro, pääseekö sisäpihalle tai onko talon edessä lastauspaikka. Lyhyt kantomatka nopeuttaa muuttoa.",
      },
      {
        title: "Ilmoita muutosta taloyhtiölle",
        text: "Kysy isännöitsijältä, saako hissin varattua ja mihin aikaan rappukäytävässä voi kantaa tavaroita.",
      },
    ],
    faqs: [
      {
        q: "Paljonko muutto Helsingissä maksaa?",
        a: `Muutot ${priceFromText}. Lopullinen hinta riippuu asunnon koosta, tavaroiden määrästä, kerroksista, hissistä ja osoitteiden välimatkasta. Saat kiinteän hinnan etukäteen, kun täytät tarjouspyynnön tai soitat meille.`,
      },
      {
        q: "Onnistuuko muutto hissittömästä talosta?",
        a: "Onnistuu. Merkitse tarjouspyyntöön kerros ja se, ettei talossa ole hissiä, niin osaamme varata kantamiseen riittävästi aikaa.",
      },
      {
        q: "Teettekö muuttoja Helsingistä muihin kaupunkeihin?",
        a: "Teemme. Muutamme Helsingistä Espooseen, Vantaalle ja Kirkkonummelle, ja pidemmätkin kotimaan muutot onnistuvat sopimuksen mukaan.",
      },
    ],
  },
  {
    slug: "muuttopalvelu-espoo",
    city: "Espoo",
    inCity: "Espoossa",
    title: `Muuttopalvelu Espoo ${priceFromText}`,
    description:
      `Edullinen muuttopalvelu Espoossa: kotimuutot, yritysmuutot ja pakkaus Leppävaarasta Espoonlahteen. Muutot ${priceFromText}, kiinteä hinta. Pyydä tarjous!`,
    lead: "Luotettava muuttoapu Espoossa kerrostaloon, rivitaloon ja omakotitaloon. Pakkaamme, kannamme ja kuljetamme, ja tiedät hinnan ennen muuttopäivää.",
    districtsIntro:
      "Espoossa ei ole yhtä keskustaa vaan viisi kaupunkikeskusta, ja asuminen vaihtelee Otaniemen opiskelija-asunnoista suuriin omakotitaloihin. Siksi kaksi Espoon sisäistä muuttoa voi olla hyvin erilaisia: yksiö siirtyy nopeasti, mutta omakotitalossa tavaraa löytyy myös autotallista, varastosta ja pihalta. Teemme muuttoja muun muassa näillä alueilla:",
    districts: [
      "Leppävaara",
      "Tapiola",
      "Otaniemi",
      "Matinkylä ja Olari",
      "Espoonlahti",
      "Kivenlahti",
      "Espoon keskus",
      "Kauklahti",
      "Kilo",
      "Niittykumpu",
    ],
    tips: [
      {
        title: "Laske mukaan varasto ja autotalli",
        text: "Rivi- ja omakotitaloissa iso osa tavarasta on asunnon ulkopuolella. Kerro tarjouspyynnössä myös varaston, autotallin ja pihan tavarat, niin auton koko osuu kerralla oikeaan.",
      },
      {
        title: "Tarkista pihatien kulku",
        text: "Moneen taloyhtiöön ajetaan puomin tai kapean pihatien kautta. Hanki puomin avain tai koodi valmiiksi ja kerro, jos isompi auto ei mahdu oven eteen.",
      },
      {
        title: "Opiskelijamuutto: pakkaa itse",
        text: "Pienen asunnon muutto on edullisin, kun tavarat ovat laatikoissa ja huonekalut purettuina ennen kuin tulemme.",
      },
    ],
    faqs: [
      {
        q: "Paljonko muuttopalvelu Espoossa maksaa?",
        a: `Muutot ${priceFromText}. Lopulliseen hintaan vaikuttavat asunnon koko, tavaroiden määrä, kerrokset ja hissi sekä välimatka. Annamme kiinteän hinnan tarjouspyynnön perusteella, joten loppusumma ei yllätä.`,
      },
      {
        q: "Muutatteko omakotitaloja ja rivitaloja Espoossa?",
        a: "Kyllä. Muutamme kaikenkokoisia koteja yksiöistä omakotitaloihin. Ilmoita myös varaston ja autotallin tavarat, jotta varaamme oikean kokoisen auton.",
      },
      {
        q: "Teettekö toimistomuuttoja Espoossa?",
        a: "Teemme. Yritys- ja toimistomuutot onnistuvat myös iltaisin ja viikonloppuisin, jolloin työt eivät keskeydy.",
      },
    ],
  },
  {
    slug: "muuttopalvelu-vantaa",
    city: "Vantaa",
    inCity: "Vantaalla",
    title: `Muuttopalvelu Vantaa ${priceFromText}`,
    description:
      `Edullinen muuttopalvelu Vantaalla: kotimuutot, yritysmuutot ja pakkaus Tikkurilasta Myyrmäkeen ja Kivistöön. Muutot ${priceFromText}. Pyydä tarjous!`,
    lead: "Muuttofirma Vantaalla koteihin ja yrityksille. Hoidamme muuton Tikkurilasta Myyrmäkeen ja Korsosta Kivistöön kiinteällä, etukäteen sovitulla hinnalla.",
    districtsIntro:
      "Vantaa on leveä kaupunki: lännen Myyrmäestä idän Hakunilaan tai pohjoisen Korsoon on matkaa, vaikka muutto pysyy kaupungin sisällä. Kehä III ja Tuusulanväylä ruuhkautuvat aamuisin ja iltapäivisin, joten lähtöajalla on väliä. Teemme muuttoja muun muassa näillä alueilla:",
    districts: [
      "Tikkurila",
      "Myyrmäki",
      "Martinlaakso",
      "Kivistö",
      "Aviapolis",
      "Koivukylä",
      "Korso",
      "Hakunila",
      "Hiekkaharju",
      "Pakkala",
    ],
    tips: [
      {
        title: "Vältä ruuhka-ajat",
        text: "Jos muutat kaupungin laidalta toiselle, aloitus aamuruuhkan jälkeen lyhentää ajoaikaa. Ehdotamme sopivaa kellonaikaa, kun tiedämme osoitteet.",
      },
      {
        title: "Uudiskohteessa on omat sääntönsä",
        text: "Uusissa kerrostaloissa moni muuttaa samalla viikolla. Kysy taloyhtiöltä tai rakennuttajalta, onko hissille varausvuoroja ja mihin auton saa pysäyttää.",
      },
      {
        title: "Yritys: suunnittele katko etukäteen",
        text: "Toimiston tai varaston muutto kannattaa ajoittaa iltaan tai viikonloppuun. Merkitse laatikot huoneittain, niin työt jatkuvat nopeammin uudessa tilassa.",
      },
    ],
    faqs: [
      {
        q: "Paljonko muutto Vantaalla maksaa?",
        a: `Muutot ${priceFromText}. Lopullinen hinta määräytyy tavaroiden määrän, asunnon koon, kerrosten, hissin ja välimatkan mukaan. Lähetä tarjouspyyntö, niin saat kiinteän hinnan ilman piilokuluja.`,
      },
      {
        q: "Muutatteko Vantaalta Helsinkiin tai Espooseen?",
        a: "Kyllä. Kuntarajan ylittävät muutot pääkaupunkiseudulla ovat meille tavallista työtä, ja saat niistäkin kiinteän hinnan.",
      },
      {
        q: "Saako teiltä pakkausapua Vantaalla?",
        a: "Saa. Pakkaamme tavarat muuttolaatikoihin ja merkitsemme laatikot. Valitse pakkauspalvelu tarjouslomakkeen lisäpalveluista.",
      },
    ],
  },
  {
    slug: "muuttopalvelu-kirkkonummi",
    city: "Kirkkonummi",
    inCity: "Kirkkonummella",
    title: `Muuttopalvelu Kirkkonummi ${priceFromText}`,
    description:
      `Edullinen muuttopalvelu Kirkkonummella: kotimuutot, yritysmuutot ja pakkaus keskustassa, Masalassa ja Veikkolassa. Muutot ${priceFromText}. Pyydä tarjous!`,
    lead: "Muuttoapua Kirkkonummen keskustaan, Masalaan, Veikkolaan ja kyliin. Hoidamme muutot kunnan sisällä sekä Kirkkonummen ja pääkaupunkiseudun välillä kiinteällä hinnalla.",
    districtsIntro:
      "Kirkkonummen suurimmat asuinalueet ovat kunnan keskusta, Masala ja Veikkola, ja niiden ympärillä on useita pienempiä kyliä. Keskustaan ja Masalaan ajetaan Länsiväylän suunnasta, Veikkolaan Turunväylää. Välimatkat ovat pidempiä kuin kaupungissa, joten yksi oikein mitoitettu kuorma on edullisempi kuin kaksi ajoa. Teemme muuttoja muun muassa näillä alueilla:",
    districts: [
      "Kirkkonummen keskusta",
      "Masala",
      "Veikkola",
      "Kantvik",
      "Sundsberg",
      "Jorvas",
      "Lapinkylä",
      "Långvik",
      "Evitskog",
    ],
    tips: [
      {
        title: "Kerro koko tavaramäärä",
        text: "Omakotitalon muutossa varasto, autotalli ja puutarhakalusteet unohtuvat helposti. Kun ne ovat mukana arviossa, vältetään toinen ajo.",
      },
      {
        title: "Varmista, että auto pääsee pihaan",
        text: "Kapea tai jyrkkä pihatie voi olla talvella hankala muuttoautolle. Auraa ja hiekoita reitti ja kerro, jos kääntöpaikkaa ei ole.",
      },
      {
        title: "Muutto Helsingistä tai Espoosta",
        text: "Ilmoita molempien osoitteiden kerros ja hissi. Lähtöosoitteen portaat vaikuttavat työaikaan usein enemmän kuin ajomatka Kirkkonummelle.",
      },
    ],
    faqs: [
      {
        q: "Paljonko muutto Kirkkonummelle maksaa?",
        a: `Muutot ${priceFromText}. Lopulliseen hintaan vaikuttavat tavaroiden määrä, asuntojen koko ja kerrokset sekä ajomatka. Saat kiinteän hinnan etukäteen, kun lähetät molemmat osoitteet tarjouspyynnössä.`,
      },
      {
        q: "Teettekö muuttoja myös Masalassa ja Veikkolassa?",
        a: "Kyllä. Teemme muuttoja koko Kirkkonummella: keskustassa, Masalassa, Veikkolassa ja pienemmissä kylissä.",
      },
      {
        q: "Muutatteko Kirkkonummelta Helsinkiin, Espooseen tai Vantaalle?",
        a: "Kyllä, molempiin suuntiin. Ilmoita tarjouspyynnössä kumpikin osoite, niin ajomatka on mukana kiinteässä hinnassa.",
      },
    ],
  },
];
