'use client';

import { useTranslations } from 'next-intl';
import { medfarUrl } from '@/content/house';
import { useLocale } from 'next-intl';
import type { Locale } from '@/i18n/routing';

export function WalkinBar() {
  const hours = useTranslations('hours');
  const locale = useLocale() as Locale;

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 bg-accent text-paper">
      <div className="mx-auto flex max-w-[1280px] flex-col gap-1 px-4 py-2.5 sm:flex-row sm:items-center sm:justify-between md:px-6">
        <p className="text-[0.62rem] tracking-[0.04em] text-paper/90 sm:text-[0.68rem]">{hours('banner')}</p>
        <a
          href={medfarUrl(locale)}
          className="text-[0.72rem] font-medium tracking-[0.04em] text-paper underline-offset-2 hover:underline"
        >
          Medfar
        </a>
      </div>
    </div>
  );
}
