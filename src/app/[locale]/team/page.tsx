import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import {
  familyPhysicians,
  licensedPracticalNurses,
  nurseClinicians,
  nutritionist,
  satellites,
  socialWork,
  specialists,
} from '@/content/house';
import type { Locale } from '@/i18n/routing';

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'team' });
  return { title: t('title') };
}

export default async function TeamPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('team');
  const lang = locale as Locale;

  return (
    <section className="mx-auto max-w-[960px] px-6 py-16 md:py-24">
      <p className="text-[0.72rem] tracking-[0.28em] text-muted uppercase">{t('kicker')}</p>
      <h1 className="mt-3 text-5xl font-light md:text-7xl">{t('title')}.</h1>
      <p className="mt-6 max-w-2xl text-lg text-muted">{t('lead')}</p>

      <h2 className="mt-14 text-3xl font-light">{t('fp')}</h2>
      <ul className="mt-4 grid gap-2 sm:grid-cols-2">
        {familyPhysicians.map((name) => (
          <li key={name} className="border-t border-line pt-2">
            {name}
          </li>
        ))}
      </ul>

      <h2 className="mt-14 text-3xl font-light">{t('spec')}</h2>
      <ul className="mt-4 space-y-2">
        {specialists.map((row) => (
          <li key={row.name} className="border-t border-line pt-2">
            {row.name} — {row.role[lang]}
          </li>
        ))}
      </ul>

      <h2 className="mt-14 text-3xl font-light">{t('nurses')}</h2>
      <ul className="mt-4 space-y-2">
        {nurseClinicians.map((name) => (
          <li key={name}>{name}</li>
        ))}
      </ul>

      <h2 className="mt-14 text-3xl font-light">{t('np')}</h2>
      <p className="mt-3 text-muted">{t('npNote')}</p>

      <h2 className="mt-14 text-3xl font-light">{t('nutrition')}</h2>
      <ul className="mt-4 space-y-2">
        {nutritionist.map((name) => (
          <li key={name}>{name}</li>
        ))}
      </ul>

      <h2 className="mt-14 text-3xl font-light">{t('social')}</h2>
      <ul className="mt-4 space-y-2">
        {socialWork.map((name) => (
          <li key={name}>{name}</li>
        ))}
      </ul>

      <h2 className="mt-14 text-3xl font-light">{t('lpn')}</h2>
      <ul className="mt-4 space-y-2">
        {licensedPracticalNurses.map((name) => (
          <li key={name}>{name}</li>
        ))}
      </ul>

      <h2 className="mt-14 text-3xl font-light">{t('satellites')}</h2>
      <ul className="mt-4 space-y-4">
        {satellites.map((row) => (
          <li key={row.name}>
            <span className="block">{row.name}</span>
            <span className="block text-sm text-muted">{row.address}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
