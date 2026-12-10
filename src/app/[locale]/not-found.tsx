import Link from 'next/link';
import { buttonClass, Logo } from '@/components/elements';
import { en } from '@/content/locales/en';

export default function NotFound() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-6 px-6 text-center">
      <Logo className="w-28" title={en.common.logoAlt} />
      <h1 className="text-4xl font-bold">{en.notFound.title}</h1>
      <p className="text-muted">{en.notFound.text}</p>
      <Link href="/en" className={buttonClass()}>
        {en.notFound.back}
      </Link>
    </main>
  );
}
