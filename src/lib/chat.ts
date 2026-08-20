import { gamfUrl, gapUrl, house, locations, medfarUrl } from '@/content/house';
import type { Locale } from '@/i18n/routing';

function fold(raw: string): string {
  return raw
    .toLowerCase()
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function has(text: string, ...needles: string[]): boolean {
  return needles.some((n) => text.includes(n));
}

function say(locale: Locale, lines: Record<Locale, string>): string {
  return lines[locale];
}

export function openingChat(locale: Locale): string {
  return say(locale, {
    en: 'Bonjour. Clinique Santé Médic — Town of Mount Royal. I can point you to Medfar, hours, or Herzl for the weekend. I do not book a slot. I cannot give medical advice.',
    fr: 'Bonjour. Clinique Santé Médic — Ville Mont-Royal. Je peux vous orienter vers Medfar, les heures ou Herzl pour la fin de semaine. Je ne réserve pas. Je ne donne pas de conseils médicaux.',
  });
}

export type BookStep = 'idle' | 'reason' | 'attached';
export type ChatLink = { href: string; label: string };
export type ChatReply = { reply: string; step: BookStep; reason: string; links: ChatLink[] };
export type BookState = { step: BookStep; reason: string };

export function emailNote(text: string) {
  const subject = encodeURIComponent('Question from the website');
  const body = encodeURIComponent(text);
  return `mailto:${house.email}?subject=${subject}&body=${body}`;
}

export function continueChat(raw: string, locale: Locale, _state?: BookState): ChatReply {
  const q = fold(raw);
  const empty = { step: 'idle' as const, reason: '', links: [] as ChatLink[] };
  const site = locations[0];

  if (has(q, '911', 'emergency', 'urgence', 'chest pain', 'suicide')) {
    return {
      ...empty,
      reply: say(locale, {
        en: 'If this cannot wait: 911 or a hospital emergency room. For something that can wait a little: 811.',
        fr: 'Si ça ne peut pas attendre : 911 ou l’urgence d’un hôpital. Un peu moins urgent : 811.',
      }),
      links: [{ href: 'tel:811', label: '811' }],
    };
  }

  if (has(q, 'herzl', 'weekend', 'samedi', 'dimanche', 'saturday', 'sunday', 'fin de semaine')) {
    return {
      ...empty,
      reply: say(locale, {
        en: 'Saturday and Sunday: call 514-733-7381 or 514-731-1186. Registered patients are sent to Clinique Herzl, 5858 Côte-des-Neiges #500.',
        fr: 'Samedi et dimanche : 514-733-7381 ou 514-731-1186. Les inscrits sont dirigés vers Herzl, 5858 Côte-des-Neiges #500.',
      }),
      links: [{ href: site.phoneHref, label: site.phone }],
    };
  }

  if (has(q, 'hour', 'open', 'horaire', 'ouvert', 'graham', 'mont royal', 'tmr', 'vmr')) {
    return {
      ...empty,
      reply: say(locale, {
        en: '3333 Graham Blvd, suite 220. Mon–Thu 8:00–18:00, Fri 8:00–17:00. Sat–Sun: call. 514-733-7381 or 514-731-1186.',
        fr: '3333 boul. Graham, bureau 220. Lun–jeu 8 h – 18 h, ven 8 h – 17 h. Sam–dim : téléphonez. 514-733-7381 ou 514-731-1186.',
      }),
      links: [{ href: site.phoneHref, label: site.phone }],
    };
  }

  if (has(q, 'medfar', 'portal', 'portail', 'login')) {
    return {
      ...empty,
      reply: say(locale, {
        en: 'Medfar is their patient portal for people already registered here. This site does not book a slot.',
        fr: 'Medfar est leur portail patient pour les personnes déjà inscrites ici. Ce site ne réserve pas.',
      }),
      links: [{ href: medfarUrl(locale), label: 'Medfar' }],
    };
  }

  if (has(q, 'gap', 'gamf', 'family doctor', 'medecin de famille')) {
    return {
      ...empty,
      reply: say(locale, {
        en: 'No family doctor: GAMF. Already registered here: Medfar. GAP is not a replacement family doctor.',
        fr: 'Pas de médecin : GAMF. Déjà inscrit ici : Medfar. Le GAP ne remplace pas un médecin de famille.',
      }),
      links: [
        { href: gamfUrl(locale), label: 'GAMF' },
        { href: gapUrl(locale), label: 'GAP' },
        { href: medfarUrl(locale), label: 'Medfar' },
      ],
    };
  }

  if (has(q, 'book', 'rendez', 'rdv', 'appointment', 'walk', 'covid', 'itss', 'std', 'mts')) {
    return {
      ...empty,
      reply: say(locale, {
        en: 'I do not book. Registered: Medfar. Weekends: call, then Herzl. STI: their std page. Their live homepage still sends “Book online” to a COVID travel test.',
        fr: 'Je ne réserve pas. Inscrit : Medfar. Fins de semaine : téléphonez, puis Herzl. ITSS : leur page std. Leur accueil envoie encore « Réserver en ligne » vers un test COVID voyage.',
      }),
      links: [
        { href: medfarUrl(locale), label: 'Medfar' },
        { href: house.std, label: 'ITSS' },
        { href: site.phoneHref, label: site.phone },
      ],
    };
  }

  return {
    ...empty,
    reply: say(locale, {
      en: 'I can help with hours, Medfar, weekends at Herzl, or GAMF. Urgent: 911 or 811.',
      fr: 'Je peux aider pour les heures, Medfar, Herzl la fin de semaine ou le GAMF. Urgent : 911 ou 811.',
    }),
    links: [
      { href: site.phoneHref, label: site.phone },
      { href: medfarUrl(locale), label: 'Medfar' },
    ],
  };
}
