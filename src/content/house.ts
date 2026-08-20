import type { Locale } from '@/i18n/routing';

export const house = {
  name: 'Clinique Santé Médic',
  shortName: 'Santé Médic',
  email: 'info@santemedic.ca',
  founded: 1995,
  renamed: 2015,
  liveSite: 'https://www.santemedic.ca/',
  medfar: 'https://santemedic.portail.medfarsolutions.com/fr/login',
  medfarEn: 'https://santemedic.portail.medfarsolutions.com/en/login',
  std: 'https://santemedic.com/std/fr',
  covidTravel: 'https://covidtest.santemedic.ca/fr',
  facebook: '',
} as const;

export function medfarUrl(locale: Locale) {
  return locale === 'en' ? house.medfarEn : house.medfar;
}

export function gapUrl(locale: Locale) {
  return locale === 'fr'
    ? 'https://gap.soinsvirtuels.gouv.qc.ca/fr'
    : 'https://gap.soinsvirtuels.gouv.qc.ca/en';
}

export function gamfUrl(locale: Locale) {
  return locale === 'fr'
    ? 'https://www.quebec.ca/sante/trouver-une-ressource/inscription-aupres-dun-medecin-de-famille'
    : 'https://www.quebec.ca/en/health/finding-a-resource/registering-with-a-family-doctor';
}

export type LocationId = 'tmr';

export const locations = [
  {
    id: 'tmr' as const,
    slug: 'tmr',
    name: { en: 'Santé Médic — Town of Mount Royal', fr: 'Santé Médic — Ville Mont-Royal' },
    area: { en: 'Town of Mount Royal', fr: 'Ville Mont-Royal' },
    addressLines: ['3333 Graham Blvd, suite 220', 'Mount Royal, QC'],
    postal: 'H3R 3L5',
    phone: '514-733-7381',
    phoneAlt: '514-731-1186',
    phoneHref: 'tel:+15147337381',
    fax: '',
    faxHref: '',
    mapUrl:
      'https://www.google.com/maps/search/?api=1&query=3333+Graham+Blvd+Mount+Royal+QC+H3R+3L5',
    phoneHours: {
      en: 'Weekdays as published with visit hours. Saturday and Sunday: call — they send registered patients to Herzl.',
      fr: 'En semaine, selon les heures de visite. Samedi et dimanche : téléphonez — ils dirigent les inscrits vers Herzl.',
    },
    visitHours: {
      en: 'Mon–Thu 8:00–18:00 · Fri 8:00–17:00 · Sat–Sun: call us',
      fr: 'Lun–jeu 8 h – 18 h · Ven 8 h – 17 h · Sam–dim : contactez-nous',
    },
    businessHours: {
      en: 'Weekends: registered patients call so they can send you to Clinique Herzl, 5858 Côte-des-Neiges #500 — as they write it.',
      fr: 'Fins de semaine : les patients inscrits appellent pour être dirigés vers la clinique Herzl, 5858 Côte-des-Neiges #500 — comme ils l’écrivent.',
    },
  },
] as const;

export function locationById(_id: LocationId) {
  return locations[0];
}

export const satellites = [
  {
    name: 'Dr. M. Zigman',
    phone: '',
    href: '',
    address: '5885 Côte-des-Neiges #506, Montréal — as on their team page',
  },
] as const;

export const herzl = {
  name: 'Clinique Herzl',
  address: '5858 Côte-des-Neiges #500, Montréal',
  note: {
    en: 'Weekend urgent visits for registered family-medicine patients, after you call Santé Médic.',
    fr: 'Urgence de fin de semaine pour les patients inscrits, après un appel à Santé Médic.',
  },
} as const;

export const familyPhysicians = [
  'Dr. L. Campbell',
  'Dr. M-A. Levan',
  'Dr. N. Maalouf-Sfeir',
  'Dr. Z. Mamalingas',
  'Dr. E. Marois-Pagé',
  'Dr. M-C. Nguyen',
  'Dr. A. Raj',
  'Dr. A. Sairam',
  'Dr. K. Sidani',
  'Dr. A. Srinivasan',
  'Dr. K. Sun',
  'Dt. T. Tulandi',
  'Dr. T. Waly',
  'Dr. T. Yatsevska',
  'Dr. M. Zigman',
] as const;

export const specialists = [
  { name: 'Dr. A. Akkouche', role: { en: 'General surgery', fr: 'Chirurgie générale' } },
  { name: 'Dr. A. El Fakir', role: { en: 'Gynaecology', fr: 'Gynécologie' } },
  { name: 'Dr. M. Lipnowski', role: { en: 'Endocrinology', fr: 'Endocrinologie' } },
  { name: 'Dr. A. Saxena', role: { en: 'Dermatology', fr: 'Dermatologie' } },
  { name: 'Dr. C. Sairam', role: { en: 'Internal medicine', fr: 'Médecine interne' } },
  { name: 'Dr. R. Orenman', role: { en: 'Psychiatry', fr: 'Psychiatrie' } },
] as const;

export const nurseClinicians = ['M-A. Yang', 'K. Lillico'] as const;
export const nutritionist = ['J. Perez'] as const;
export const socialWork = ['F. Khan'] as const;
export const licensedPracticalNurses = ['C. Pollice', 'G. Corrente'] as const;

export const bookingDoors = [
  {
    id: 'registered',
    title: { en: 'Registered here', fr: 'Inscrit ici' },
    body: {
      en: 'Family doctor at Santé Médic: their Medfar patient portal, or call 514-733-7381 / 514-731-1186. This site does not book a slot.',
      fr: 'Médecin de famille à Santé Médic : portail patient Medfar, ou 514-733-7381 / 514-731-1186. Ce site ne réserve pas de plage.',
    },
    href: house.medfar,
    hrefEn: house.medfarEn,
    cta: { en: 'Medfar portal', fr: 'Portail Medfar' },
  },
  {
    id: 'weekend',
    title: { en: 'Weekend urgent care', fr: 'Urgence de fin de semaine' },
    body: {
      en: 'Saturday and Sunday they print “call us.” Registered patients are sent to Clinique Herzl, 5858 Côte-des-Neiges #500.',
      fr: 'Samedi et dimanche, ils écrivent « contactez-nous ». Les inscrits sont dirigés vers Herzl, 5858 Côte-des-Neiges #500.',
    },
    href: 'tel:+15147337381',
    cta: { en: 'Call 514-733-7381', fr: 'Appeler 514-733-7381' },
  },
  {
    id: 'gamf',
    title: { en: 'No family doctor yet', fr: 'Pas de médecin de famille' },
    body: {
      en: 'Register on GAMF. GAP is collective inscription, not a replacement family doctor. We do not invent a public walk-in they do not publish.',
      fr: 'Inscrivez-vous au GAMF. Le GAP est une inscription collective, pas un médecin de famille de remplacement. Pas de sans rendez-vous public qu’ils n’écrivent pas.',
    },
    href: 'https://www.quebec.ca/en/health/finding-a-resource/registering-with-a-family-doctor',
    hrefFr:
      'https://www.quebec.ca/sante/trouver-une-ressource/inscription-aupres-dun-medecin-de-famille',
    cta: { en: 'GAMF', fr: 'GAMF' },
  },
  {
    id: 'std',
    title: { en: 'STI screening', fr: 'Dépistage ITSS' },
    body: {
      en: 'Their menu still points at santemedic.com/std. We send you there — we do not invent a price.',
      fr: 'Leur menu envoie encore vers santemedic.com/std. On vous y envoie — on n’invente pas de tarif.',
    },
    href: house.std,
    cta: { en: 'STI page', fr: 'Page ITSS' },
  },
] as const;

export const servicesOpenToAll = [
  {
    id: 'std',
    title: { en: 'STI screening', fr: 'Dépistage ITSS' },
    body: {
      en: 'Listed on their homepage as a public door, separate from family-medicine booking.',
      fr: 'Listé sur leur accueil comme une porte publique, à part de la médecine de famille.',
    },
  },
  {
    id: 'building',
    title: { en: 'Radiology and physiotherapy', fr: 'Radiologie et physiothérapie' },
    body: {
      en: 'Same floor, with partners: X-ray, ultrasound, mammography, physiotherapy — as they write it.',
      fr: 'Même étage, avec des partenaires : radiographie, échographie, mammographie, physiothérapie — selon eux.',
    },
  },
] as const;

export const servicesRegistered = [
  {
    id: 'family',
    title: { en: 'Family medicine', fr: 'Médecine de famille' },
    body: {
      en: 'Registered patients, weekdays. Urgent visits with your family doctor during opening hours, or another GP at the clinic.',
      fr: 'Patients inscrits, en semaine. Urgence avec votre médecin de famille pendant les heures, ou un autre omnipraticien à la clinique.',
    },
  },
  {
    id: 'np',
    title: { en: 'Nurse practitioner', fr: 'IPS' },
    body: {
      en: 'The homepage says one full-time NP. The team page does not name an NP — we keep both facts.',
      fr: 'L’accueil dit une IPS à temps plein. La page équipe n’en nomme pas — on garde les deux faits.',
    },
  },
  {
    id: 'nursing',
    title: { en: 'Nursing', fr: 'Soins infirmiers' },
    body: {
      en: 'Two nurse clinicians and two licensed practical nurses named on the team page.',
      fr: 'Deux infirmières cliniciennes et deux infirmières auxiliaires nommées sur la page équipe.',
    },
  },
  {
    id: 'mental',
    title: { en: 'Social work', fr: 'Travail social' },
    body: {
      en: 'F. Khan, as listed.',
      fr: 'F. Khan, selon la liste.',
    },
  },
  {
    id: 'nutrition',
    title: { en: 'Nutrition', fr: 'Nutrition' },
    body: {
      en: 'J. Perez, as listed.',
      fr: 'J. Perez, selon la liste.',
    },
  },
  {
    id: 'specialists',
    title: { en: 'Specialists on site', fr: 'Spécialistes sur place' },
    body: {
      en: 'General surgery, gynaecology, endocrinology, dermatology, internal medicine, psychiatry — named on their team page.',
      fr: 'Chirurgie générale, gynécologie, endocrinologie, dermatologie, médecine interne, psychiatrie — nommés sur leur page équipe.',
    },
  },
] as const;
