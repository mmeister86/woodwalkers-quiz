/*
  20 Fragen (Spoiler erlaubt) zur gesamten Woodwalkers-Reihe von Katja Brandis.
  Alle Fragen sind jetzt Multiple-Choice (mcq) mit choices, answer, explanation, difficulty.
*/

const questions = [
  {
    question: "Welche Tierart ist Carag in seiner Tiergestalt?",
    type: "mcq",
    choices: ["Wolf", "Puma / Berglöwe", "Luchs", "Fuchs"],
    answer: "Puma / Berglöwe",
    explanation: "Carag ist ein Großkatzen‑Woodwalker — seine Tiergestalt ist ein Puma (Berglöwe).",
    difficulty: "Leicht"
  },
  {
    question: "Woodwalkers sind Gestaltwandler, die zwischen Mensch und Tier wechseln können. Wahr oder falsch?",
    type: "mcq",
    choices: ["Wahr", "Falsch"],
    answer: "Wahr",
    explanation: "Die Woodwalkers können ihre Gestalt wechseln und besitzen oft starke Instinkte ihrer Tiergestalt.",
    difficulty: "Leicht"
  },
  {
    question: "Welches zentrale Thema zieht sich durch die gesamte Reihe?",
    type: "mcq",
    choices: [
      "Identität und Zugehörigkeit zwischen Tier- und Menschenwelt",
      "Abenteuer und Schatzsuche",
      "Technologische Fortschritte",
      "Romantische Beziehungen"
    ],
    answer: "Identität und Zugehörigkeit zwischen Tier- und Menschenwelt",
    explanation: "Selbstfindung, Loyalität (Rudel vs. Menschenwelt) und Verantwortung gegenüber der Natur sind Kernthemen.",
    difficulty: "Leicht"
  },
  {
    question: "Worum geht es oft in den Konflikten zwischen Woodwalkern und Menschen?",
    type: "mcq",
    choices: ["Territorialkonflikte und Schutz des Lebensraums", "Wettkämpfe um Ressourcen im Schulpark", "Streit um Liebesbeziehungen", "Ein Vampir-Geheimbund"],
    answer: "Territorialkonflikte und Schutz des Lebensraums",
    explanation: "Viele Konflikte drehen sich um Lebensraum, illegale Jagd und menschliche Eingriffe in die Natur.",
    difficulty: "Mittel"
  },
  {
    question: "Welche Herausforderung haben viele Woodwalkers, wenn sie in die Menschenwelt kommen?",
    type: "mcq",
    choices: [
      "Heimlichkeit, Schule, Vorurteile und das Verbergen ihrer Natur",
      "Offene Integration und Akzeptanz",
      "Technische Überlegenheit gegenüber Menschen",
      "Keine Herausforderungen"
    ],
    answer: "Heimlichkeit, Schule, Vorurteile und das Verbergen ihrer Natur",
    explanation: "Die Anpassung an menschliche Regeln, Alltag und das Verbergen der Animalität sind schwierige Aufgaben.",
    difficulty: "Mittel"
  },
  {
    question: "Carag bleibt während der gesamten Serie ein einsamer Einzelgänger ohne enge Freundschaften. Wahr oder falsch?",
    type: "mcq",
    choices: ["Wahr", "Falsch"],
    answer: "Falsch",
    explanation: "Carag entwickelt tiefe Freundschaften und Bindungen; seine Entwicklung hin zu zugänglicheren Beziehungen ist zentral.",
    difficulty: "Leicht"
  },
  {
    question: "Welche Rolle spielen ältere Woodwalker (Mentoren / Älteste)?",
    type: "mcq",
    choices: ["Sie sind ausschließlich Antagonisten.", "Sie fungieren als Mentoren, Regelnwächter und moralische Kompasspunkte.", "Sie sind unsichtbar und treten nie auf.", "Sie sind nur Komiker."],
    answer: "Sie fungieren als Mentoren, Regelnwächter und moralische Kompasspunkte.",
    explanation: "Ältere geben Wissen weiter, überwachen Regeln und sind bedeutende Bezugspersonen.",
    difficulty: "Mittel"
  },
  {
    question: "Welches einschneidende Ereignis verändert Carags Leben nachhaltig?",
    type: "mcq",
    choices: [
      "Enthüllungen über Herkunft, Verluste oder ein entscheidender Kampf um Heimat",
      "Ein großer Schatzfund",
      "Eine Reise ins Weltall",
      "Ein Schulwechsel ohne Folgen"
    ],
    answer: "Enthüllungen über Herkunft, Verluste oder ein entscheidender Kampf um Heimat",
    explanation: "Mehrere Ereignisse (Enthüllungen, Verluste, Kämpfe) prägen Carags Stellung und Selbstverständnis.",
    difficulty: "Schwer"
  },
  {
    question: "Welche ethische Debatte zieht sich durch die Reihe?",
    type: "mcq",
    choices: [
      "Ob Woodwalkers in Politik einziehen sollen",
      "Wie viel Freiheit Tiere gegenüber Menschen zusteht und wie Menschen Lebensräume verändern dürfen",
      "Wie man am besten Kuchen backt",
      "Die optimale Schuluniformfarbe"
    ],
    answer: "Wie viel Freiheit Tiere gegenüber Menschen zusteht und wie Menschen Lebensräume verändern dürfen",
    explanation: "Die Romane thematisieren Mensch-Tier-Konflikte und Umweltschutz als wiederkehrende Debatte.",
    difficulty: "Mittel"
  },
  {
    question: "Innerhalb der Woodwalker-Gemeinschaften gibt es Regeln und Hierarchien. Wahr oder falsch?",
    type: "mcq",
    choices: ["Wahr", "Falsch"],
    answer: "Wahr",
    explanation: "Rudel, Leitfiguren und Regeln bestimmen oft, wie Gefahren oder Außenkontakte gehandhabt werden.",
    difficulty: "Schwer"
  },
  {
    question: "Welchem Genre ordnet man die Woodwalkers-Reihe hauptsächlich zu?",
    type: "mcq",
    choices: [
      "Historischer Roman",
      "Fantasie / Jugendroman mit Öko- und Coming-of-Age-Elementen",
      "Science-Fiction über Raumfahrt",
      "Kochbuch"
    ],
    answer: "Fantasie / Jugendroman mit Öko- und Coming-of-Age-Elementen",
    explanation: "Es sind Jugendfantasy-Romane mit starken Umwelt- und Identitätsthemen.",
    difficulty: "Leicht"
  },
  {
    question: "Nenne eine Entscheidung, bei der Carag zwischen Rudelpflicht und persönlichem Gefühl wählen muss.",
    type: "mcq",
    choices: [
      "Schutz eines Menschenfreundes vs. Pflicht gegenüber dem Rudel",
      "Wahl des Lieblingsessens",
      "Entscheidung über Schulfach",
      "Auswahl eines Haustiers"
    ],
    answer: "Schutz eines Menschenfreundes vs. Pflicht gegenüber dem Rudel",
    explanation: "Solche moralischen Entscheidungen ziehen sich durch die Reihe und treiben die Charakterentwicklung voran.",
    difficulty: "Mittel"
  },
  {
    question: "Wie verändert sich Carags Verhältnis zu Menschen im Verlauf der Reihe?",
    type: "mcq",
    choices: [
      "Von Misstrauen zu differenzierterem Verständnis",
      "Bleibt immer misstrauisch",
      "Wird feindselig gegenüber allen Menschen",
      "Ignoriert Menschen komplett"
    ],
    answer: "Von Misstrauen zu differenzierterem Verständnis",
    explanation: "Kontakte, Freundschaften und Verluste führen zu einer reiferen Sicht auf Menschen.",
    difficulty: "Schwer"
  },
  {
    question: "Welche Rolle spielt Humor / Alltag in der Serie?",
    type: "mcq",
    choices: [
      "Gar keine — alles ist düster.",
      "Er mildert die Spannung; Alltagsmomente geben Figuren Menschlichkeit.",
      "Nur Slapstick ohne Sinn.",
      "Unangemessene Comedy-Shows."
    ],
    answer: "Er mildert die Spannung; Alltagsmomente geben Figuren Menschlichkeit.",
    explanation: "Alltags- und Schulmomente geben Nähe zur jugendlichen Leserschaft und bieten Auflockerung.",
    difficulty: "Mittel"
  },
  {
    question: "Nenne ein wiederkehrendes Symbol oder Motiv (z. B. Naturbild).",
    type: "mcq",
    choices: [
      "Der Wald als Heim & Konfliktzone",
      "Ein Raumschiff",
      "Eine Schatzkarte",
      "Ein magischer Zauberstab"
    ],
    answer: "Der Wald als Heim & Konfliktzone",
    explanation: "Naturmotive spiegeln innere Zustände und dienen als wiederkehrende Bildsprache.",
    difficulty: "Schwer"
  },
  {
    question: "Die politischen Strukturen zwischen Woodwalkern und Menschen ändern sich nie. Wahr oder falsch?",
    type: "mcq",
    choices: ["Wahr", "Falsch"],
    answer: "Falsch",
    explanation: "Im Verlauf entstehen Bündnisse, Konflikte und Machtverschiebungen — nichts bleibt statisch.",
    difficulty: "Mittel"
  },
  {
    question: "Für welche Zielgruppe sind die Woodwalkers-Bücher primär gedacht?",
    type: "mcq",
    choices: [
      "Kleinkinder (0–6)",
      "Kinder / Jugendliche (10–16)",
      "Senioren (65+)",
      "Fachwissenschaftler"
    ],
    answer: "Kinder / Jugendliche (10–16)",
    explanation: "Die Serie richtet sich an jüngere Leser (Middle‑Grade/YA), bleibt aber auch für Erwachsene spannend.",
    difficulty: "Leicht"
  },
  {
    question: "Beschreibe eine Wendung, die das Gleichgewicht zwischen Mensch und Tier nachhaltig beeinflusst.",
    type: "mcq",
    choices: [
      "Ein Bündnis oder eine Rettungsaktion / Enthüllung, die Regeln und Allianzen verändert",
      "Ein neues Computerspiel",
      "Ein Sportwettkampf",
      "Eine Schulaufführung"
    ],
    answer: "Ein Bündnis oder eine Rettungsaktion / Enthüllung, die Regeln und Allianzen verändert",
    explanation: "Kooperation oder Konfrontation führen zu neuen Allianzen und veränderten Regeln.",
    difficulty: "Schwer"
  },
  {
    question: "Welche emotionale Entwicklung ist typisch für Protagonisten in Woodwalkers?",
    type: "mcq",
    choices: [
      "Von naiver Einfachheit zu komplexer Verantwortung und Fürsorge für andere",
      "Immer gleichbleibende Kindlichkeit",
      "Plötzlicher Wechsel zu Bösem ohne Grund",
      "Volle Transformation in Roboter"
    ],
    answer: "Von naiver Einfachheit zu komplexer Verantwortung und Fürsorge für andere",
    explanation: "Die Figuren wachsen, übernehmen Verantwortung und lernen, schwierige Entscheidungen zu treffen.",
    difficulty: "Mittel"
  },
  {
    question: "Nach dem Lesen der gesamten Reihe: Welche zentrale Botschaft bleibt?",
    type: "mcq",
    choices: [
      "Respekt vor der Natur, Verantwortung und die Bedeutung von Gemeinschaft",
      "Technologische Überlegenheit",
      "Individuelle Isolation",
      "Ignoranz gegenüber Umwelt"
    ],
    answer: "Respekt vor der Natur, Verantwortung und die Bedeutung von Gemeinschaft",
    explanation: "Die Reihe hebt Verantwortungsbewusstsein, Mitgefühl und das Zusammenleben von Menschen und Tieren hervor.",
    difficulty: "Schwer"
  }
];

export default questions;
