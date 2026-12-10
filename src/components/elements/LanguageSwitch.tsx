import Link from 'next/link';
import { localeLabels, locales, type Locale } from '@/lib/i18n';
import { cn } from '@/lib/cn';

interface LanguageSwitchProps {
  current: Locale;
  label: string;
  /** For dark (plum) backgrounds. */
  light?: boolean;
  className?: string;
}

/** EN | عربي segmented switch. Each option links to the same page in the other language. */
export function LanguageSwitch({ current, label, light, className }: LanguageSwitchProps) {
  return (
    <div
      role="group"
      aria-label={label}
      className={cn(
        'inline-flex items-center gap-0.5 rounded-full border-[1.5px] p-0.75',
        light ? 'border-white/45' : 'border-line',
        className,
      )}
    >
      {locales.map((locale) => {
        const active = locale === current;
        const seg = cn(
          'inline-flex min-h-9 min-w-11 items-center justify-center rounded-full px-3 text-sm font-bold',
          locale === 'ar' && 'font-arabic',
        );
        return active ? (
          <span
            key={locale}
            aria-current="true"
            lang={locale}
            className={cn(seg, light ? 'bg-white text-plum' : 'bg-plum text-white')}
          >
            {localeLabels[locale]}
          </span>
        ) : (
          <Link
            key={locale}
            href={`/${locale}`}
            lang={locale}
            hrefLang={locale}
            className={cn(seg, light ? 'text-white hover:text-white' : 'text-plum hover:bg-plum/8')}
          >
            {localeLabels[locale]}
          </Link>
        );
      })}
    </div>
  );
}
