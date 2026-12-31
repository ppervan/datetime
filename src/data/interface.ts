import type { Slot } from '../lib/duration'
import type { CategoryId, Season } from './types'

/** Every text in the app that isn't part of an idea. Both languages must have the same entries. */
interface Texts {
  title: string
  description: string
  language: string
  slots: Record<Slot, string>
  /** Number and unit inside the circles. */
  dial: Record<Slot, [amount: string, unit: string]>
  /** Short labels under the slider. */
  ticks: Record<Slot, string>
  categories: Record<CategoryId, { name: string; hint: string }>
  seasons: Record<Season, string>
  free: string
  range: (min: number, max: number) => string

  howLong: string
  duration: string
  whatKind: string
  whatKindHint: string
  where: string
  places: Record<'sve' | 'kuca' | 'vani', string>
  freeOnly: string
  freeOnlyHint: string
  matches: (count: number) => string
  noMatches: string
  suggest: string

  start: string
  another: string
  share: string
  copied: string
  changeChoices: string
  prepare: string
  howItGoes: string
  moreFor: (slot: string) => string

  save: string
  saved: string
  saveIdea: (title: string) => string
  savedTitle: string
  savedNote: string
  savedEmpty: string
  findFirst: string

  stop: string
  sound: (on: boolean) => string
  step: (step: number, total: number) => string
  noRush: string
  timeUp: (button: string) => string
  back: string
  pause: string
  resume: string
  next: string
  finish: string
  question: (question: number, total: number) => string
  nextQuestion: string
  finishQuestions: string
  allPassed: string
  carryOn: string
  restartQuestions: string
  finished: string
  finishedTitle: string
  finishedText: string
  newIdea: string

  notFound: string
  notFoundTitle: string
  notFoundText: string
  toStart: string
}

const plural = new Intl.PluralRules('hr')

const hr: Texts = {
  title: 'Date Time: ideje za vas dvoje',
  description: 'Ideje za parove: odaberite koliko vremena imate i što vam se radi, a mi predlažemo ostalo.',
  language: 'Jezik',
  slots: {
    15: '15 minuta', 30: '30 minuta', 45: '45 minuta',
    60: '1 sat', 90: 'sat i pol', 120: '2 sata', 180: '3 sata',
  },
  dial: {
    15: ['15', 'min'], 30: ['30', 'min'], 45: ['45', 'min'],
    60: ['1', 'sat'], 90: ['1,5', 'sata'], 120: ['2', 'sata'], 180: ['3', 'sata'],
  },
  ticks: { 15: '15', 30: '30', 45: '45', 60: '1 h', 90: '1,5 h', 120: '2 h', 180: '3 h' },
  categories: {
    igre: { name: 'Igre', hint: 'Malo natjecanja, puno smijeha' },
    razgovor: { name: 'Razgovor', hint: 'Pitanja za koja nikad nema vremena' },
    dodir: { name: 'Dodir', hint: 'Masaža, zagrljaj, blizina' },
    kretanje: { name: 'Kretanje', hint: 'Ples, istezanje, bicikl' },
    kuhinja: { name: 'Kuhinja', hint: 'Kuhanje i kušanje u dvoje' },
    stvaranje: { name: 'Stvaranje', hint: 'Crtanje, glazba, fotografija' },
    izlazak: { name: 'Izlazak', hint: 'Mali izleti i nova mjesta' },
    uspomene: { name: 'Uspomene i planovi', hint: 'Što je bilo i što tek dolazi' },
  },
  seasons: {
    toplo: 'za toplije dane',
    hladno: 'za hladnije dane',
    zima: 'za zimu',
    blagdani: 'za blagdane',
  },
  free: 'besplatno',
  range: (min, max) => `${min} do ${max} min`,

  howLong: 'Koliko imate vremena jedno za drugo?',
  duration: 'Trajanje',
  whatKind: 'Što vam se radi?',
  whatKindHint: 'Odaberite jedno ili više. Ako preskočite, iznenadit ćemo vas.',
  where: 'Gdje?',
  places: { sve: 'Svejedno', kuca: 'Kod kuće', vani: 'Vani' },
  freeOnly: 'Samo besplatno',
  freeOnlyHint: 'Bez ulaznica, najma, posebne opreme i kupovine',
  matches: (n) => `${n} ${plural.select(n) === 'few' ? 'ideje' : 'ideja'} za vaš odabir`,
  noMatches: 'Za ovaj odabir još nemamo ideju. Promijenite trajanje ili neki od uvjeta.',
  suggest: 'Predloži nam ideju',

  start: 'Krenimo',
  another: 'Druga ideja',
  share: 'Pošalji drugoj osobi',
  copied: 'Poveznica je kopirana',
  changeChoices: 'Promijeni odabir',
  prepare: 'Pripremite',
  howItGoes: 'Kako ide',
  moreFor: (slot) => `Još za ${slot}`,

  save: 'Spremi',
  saved: 'Spremljeno',
  saveIdea: (title) => `Spremi: ${title}`,
  savedTitle: 'Spremljeno za poslije',
  savedNote: 'Ideje se čuvaju samo u ovom pregledniku, na ovom uređaju.',
  savedEmpty: 'Dodirnite srce uz ideju koja vam se sviđa i čekat će vas ovdje, na ovom uređaju.',
  findFirst: 'Pronađi prvu ideju',

  stop: 'Prekini',
  sound: (on) => `Zvuk: ${on ? 'uključen' : 'isključen'}`,
  step: (step, total) => `korak ${step} od ${total}`,
  noRush: 'Bez žurbe',
  timeUp: (button) => `Vrijeme za ovaj korak je prošlo. Kad ste spremni, dodirnite „${button}”.`,
  back: 'Natrag',
  pause: 'Pauza',
  resume: 'Nastavi',
  next: 'Dalje',
  finish: 'Završi',
  question: (question, total) => `Pitanje ${question} od ${total}`,
  nextQuestion: 'Sljedeće pitanje',
  finishQuestions: 'Završi pitanja',
  allPassed: 'Prošli ste sva pitanja.',
  carryOn: 'Nastavite razgovor ili krenite dalje.',
  restartQuestions: 'Pitanja ispočetka',
  finished: 'Gotovo',
  finishedTitle: 'To je bilo vaše vrijeme.',
  finishedText: 'Ako vam je lijepo, ostanite još malo. Nitko ne mjeri.',
  newIdea: 'Nova ideja',

  notFound: 'Nije pronađeno',
  notFoundTitle: 'Ove stranice nema',
  notFoundText: 'Poveznica je možda stara ili nepotpuna.',
  toStart: 'Na početak',
}

const en: Texts = {
  title: 'Date Time: ideas for the two of you',
  description: 'Ideas for couples: choose how much time you have and what you feel like doing, and we’ll suggest the rest.',
  language: 'Language',
  slots: {
    15: '15 minutes', 30: '30 minutes', 45: '45 minutes',
    60: '1 hour', 90: '1.5 hours', 120: '2 hours', 180: '3 hours',
  },
  dial: {
    15: ['15', 'min'], 30: ['30', 'min'], 45: ['45', 'min'],
    60: ['1', 'hour'], 90: ['1.5', 'hours'], 120: ['2', 'hours'], 180: ['3', 'hours'],
  },
  ticks: { 15: '15', 30: '30', 45: '45', 60: '1 h', 90: '1.5 h', 120: '2 h', 180: '3 h' },
  categories: {
    igre: { name: 'Games', hint: 'A little rivalry, a lot of laughter' },
    razgovor: { name: 'Conversation', hint: 'The questions there’s never time for' },
    dodir: { name: 'Touch', hint: 'Massage, hugs, closeness' },
    kretanje: { name: 'Movement', hint: 'Dancing, stretching, cycling' },
    kuhinja: { name: 'Kitchen', hint: 'Cooking and tasting together' },
    stvaranje: { name: 'Creating', hint: 'Drawing, music, photography' },
    izlazak: { name: 'Going out', hint: 'Small trips and new places' },
    uspomene: { name: 'Memories and plans', hint: 'What has been and what’s to come' },
  },
  seasons: {
    toplo: 'for warmer days',
    hladno: 'for colder days',
    zima: 'for winter',
    blagdani: 'for the holidays',
  },
  free: 'free',
  range: (min, max) => `${min} to ${max} min`,

  howLong: 'How much time do you have for each other?',
  duration: 'Length',
  whatKind: 'What do you feel like doing?',
  whatKindHint: 'Choose one or more. Skip this and we’ll surprise you.',
  where: 'Where?',
  places: { sve: 'Anywhere', kuca: 'At home', vani: 'Out' },
  freeOnly: 'Free only',
  freeOnlyHint: 'No tickets, rental, special gear or shopping',
  matches: (n) => (n === 1 ? '1 idea matches your choices' : `${n} ideas match your choices`),
  noMatches: 'We don’t have an idea for these choices yet. Change the length or one of the options.',
  suggest: 'Suggest an idea',

  start: 'Let’s start',
  another: 'Another idea',
  share: 'Send to your partner',
  copied: 'Link copied',
  changeChoices: 'Change choices',
  prepare: 'You’ll need',
  howItGoes: 'How it goes',
  moreFor: (slot) => `More for ${slot}`,

  save: 'Save',
  saved: 'Saved',
  saveIdea: (title) => `Save: ${title}`,
  savedTitle: 'Saved for later',
  savedNote: 'Your ideas are kept only in this browser, on this device.',
  savedEmpty: 'Tap the heart next to an idea you like and it will wait for you here, on this device.',
  findFirst: 'Find your first idea',

  stop: 'Stop',
  sound: (on) => `Sound: ${on ? 'on' : 'off'}`,
  step: (step, total) => `step ${step} of ${total}`,
  noRush: 'No rush',
  timeUp: (button) => `The time for this step is up. When you’re ready, tap “${button}”.`,
  back: 'Back',
  pause: 'Pause',
  resume: 'Resume',
  next: 'Next',
  finish: 'Finish',
  question: (question, total) => `Question ${question} of ${total}`,
  nextQuestion: 'Next question',
  finishQuestions: 'Finish questions',
  allPassed: 'You’ve been through all the questions.',
  carryOn: 'Keep talking or move on.',
  restartQuestions: 'Start questions again',
  finished: 'Finished',
  finishedTitle: 'That was your time together.',
  finishedText: 'If it feels good, stay a little longer. Nobody’s counting.',
  newIdea: 'New idea',

  notFound: 'Not found',
  notFoundTitle: 'This page doesn’t exist',
  notFoundText: 'The link may be old or incomplete.',
  toStart: 'Go to the start',
}

export const INTERFACE = { hr, en }
