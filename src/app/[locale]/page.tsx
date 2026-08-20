import Image from 'next/image';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import {
  bookingDoors,
  gamfUrl,
  gapUrl,
  herzl,
  house,
  locations,
  medfarUrl,
  servicesOpenToAll,
  servicesRegistered,
} from '@/content/house';
import { Link } from '@/i18n/navigation';
import type { Locale } from '@/i18n/routing';

type Props = {
  params: Promise<{ locale: string }>;
};

export default async function HomePage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('home');
  const lang = locale as Locale;
  const site = locations[0];

  return (
    <>
      <section className="relative isolate overflow-hidden bg-navy">
        <div className="relative min-h-[min(72vh,42rem)]">
          <Image
            src="/hero-lobby.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
          <div
            className="absolute inset-0 z-[2] bg-gradient-to-t from-navy/40 via-transparent to-navy/10"
            aria-hidden="true"
          />
          <div className="relative z-10 mx-auto flex min-h-[min(72vh,42rem)] max-w-[1280px] flex-col justify-end px-6 pb-24 pt-28">
            <div className="max-w-xl bg-navy/75 p-6 backdrop-blur-[2px] md:p-8">
              <p className="text-[0.72rem] tracking-[0.28em] text-gold uppercase">{t('kicker')}</p>
              <h1 className="mt-4 font-heading text-[3.2rem] leading-[0.92] font-light text-paper md:text-[5.2rem]">
                {t('title')}
              </h1>
              <p className="mt-5 text-lg font-light text-paper/90">{t('lead')}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href={medfarUrl(lang)} className="btn bg-accent text-paper hover:bg-[#186a96]">
                  {t('ctaPortal')}
                </a>
                <Link href="/appointment" className="btn btn-frost">
                  {t('ctaBook')}
                </Link>
                <a href={site.phoneHref} className="btn btn-frost">
                  {t('ctaCall')}
                </a>
              </div>
            </div>
          </div>
        </div>
        <div className="relative z-20 mx-auto grid max-w-[1280px] -mt-10 grid-cols-2 md:grid-cols-4">
          <Link href="/locations" className="bg-[#1f7eb0] px-4 py-8 text-center text-paper hover:bg-[#186a96]">
            <span className="block text-[0.78rem] tracking-[0.16em] uppercase">{t('tileHours')}</span>
            <span className="mt-1 block text-xs text-paper/80">{t('tileHoursSub')}</span>
          </Link>
          <Link href="/walk-in" className="bg-[#2b91c4] px-4 py-8 text-center text-paper hover:bg-[#1f7eb0]">
            <span className="block text-[0.78rem] tracking-[0.16em] uppercase">{t('tileHerzl')}</span>
            <span className="mt-1 block text-xs text-paper/80">{t('tileHerzlSub')}</span>
          </Link>
          <Link href="/appointment" className="bg-[#4aa3c7] px-4 py-8 text-center text-paper hover:bg-[#2b91c4]">
            <span className="block text-[0.78rem] tracking-[0.16em] uppercase">{t('tileBook')}</span>
            <span className="mt-1 block text-xs text-paper/80">{t('tileBookSub')}</span>
          </Link>
          <Link href="/team" className="bg-[#7eb8d4] px-4 py-8 text-center text-navy hover:bg-[#4aa3c7]">
            <span className="block text-[0.78rem] tracking-[0.16em] uppercase">{t('tileTeam')}</span>
            <span className="mt-1 block text-xs text-navy/70">{t('tileTeamSub')}</span>
          </Link>
        </div>
      </section>

      <p className="bg-wash py-4 text-center text-[0.72rem] tracking-[0.18em] text-muted uppercase">{t('strip')}</p>

      <section className="mx-auto max-w-[1080px] px-6 py-20">
        <h2 className="text-4xl font-light md:text-6xl">{t('bookTitle')}</h2>
        <p className="mt-6 max-w-2xl text-lg text-muted">{t('bookLead')}</p>
        <ul className="mt-10 grid gap-6 md:grid-cols-2">
          {bookingDoors.map((door) => {
            const href =
              lang === 'en' && 'hrefEn' in door && door.hrefEn
                ? door.hrefEn
                : lang === 'fr' && 'hrefFr' in door && door.hrefFr
                  ? door.hrefFr
                  : door.href;
            return (
              <li key={door.id} className="border border-line p-6">
                <h3 className="text-2xl font-light">{door.title[lang]}</h3>
                <p className="mt-3 text-muted">{door.body[lang]}</p>
                <a href={href} className="mt-5 inline-block text-sm tracking-[0.12em] uppercase">
                  {door.cta[lang]} →
                </a>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="mx-auto max-w-[1080px] px-6 pb-20">
        <p className="text-[0.72rem] tracking-[0.28em] text-muted uppercase">{t('svcKicker')}</p>
        <h2 className="mt-3 text-4xl font-light md:text-6xl">{t('svcTitle')}</h2>
        <p className="mt-6 max-w-2xl text-lg text-muted">{t('svcLead')}</p>
        <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[...servicesOpenToAll, ...servicesRegistered].map((item) => (
            <li key={item.id} className="border border-line p-6">
              <h3 className="text-xl font-light">{item.title[lang]}</h3>
              <p className="mt-3 text-sm text-muted">{item.body[lang]}</p>
            </li>
          ))}
        </ul>
        <Link href="/services" className="mt-8 inline-block text-sm tracking-[0.12em] uppercase">
          {t('svcMore')} →
        </Link>
      </section>

      <section className="bg-wash">
        <div className="mx-auto max-w-[1080px] px-6 py-20">
          <h2 className="text-4xl font-light md:text-6xl">{t('teamTitle')}</h2>
          <p className="mt-6 max-w-2xl text-lg text-muted">{t('teamLead')}</p>
          <Link href="/team" className="mt-8 inline-block text-sm tracking-[0.12em] uppercase">
            {t('teamCta')} →
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-[1080px] px-6 py-20">
        <h2 className="text-4xl font-light md:text-6xl">{t('gmfTitle')}</h2>
        <p className="mt-6 max-w-2xl text-lg text-muted">{t('gmfLead')}</p>
        <article className="mt-12 max-w-xl">
          <h3 className="text-2xl font-light">{site.name[lang]}</h3>
          <p className="mt-2 text-muted">{site.addressLines.join(', ')}</p>
          <a href={site.phoneHref} className="mt-3 block text-ink">
            {site.phone} · {site.phoneAlt}
          </a>
          <p className="mt-3 text-sm text-muted">
            <span className="block text-[0.68rem] tracking-[0.14em] uppercase">{t('hoursVisit')}</span>
            {site.visitHours[lang]}
          </p>
          <p className="mt-2 text-sm text-muted">{site.businessHours[lang]}</p>
          <p className="mt-4 text-sm text-muted">{herzl.name} — {herzl.address}</p>
        </article>
      </section>

      <section className="border-t border-line bg-wash/60">
        <div className="mx-auto max-w-[1080px] px-6 py-16">
          <h2 className="text-3xl font-light">{t('registerTitle')}</h2>
          <p className="mt-4 max-w-2xl text-lg text-muted">{t('registerLead')}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={gamfUrl(lang)} className="btn btn-solid">
              {t('registerGamf')}
            </a>
            <a href={gapUrl(lang)} className="btn btn-ghost">
              {t('registerGap')}
            </a>
            <a href={medfarUrl(lang)} className="btn btn-ghost">
              {t('registerPortal')}
            </a>
          </div>
          <p className="mt-10 text-sm text-muted">{t('alertHint')}</p>
        </div>
      </section>
    </>
  );
}
