import { Icon, Reveal, type IconName } from '@/components/elements';

interface BookingStepProps {
  number: number;
  icon: IconName;
  title: string;
  text: string;
  delay: number;
}

/** One numbered step. Centred column on tablet/desktop, icon + text in a row on phones. */
export function BookingStep({ number, icon, title, text, delay }: BookingStepProps) {
  return (
    <Reveal
      as="li"
      delay={delay}
      className="flex items-start gap-4.5 text-start sm:flex-col sm:items-center sm:gap-3.5 sm:px-2 sm:text-center"
    >
      <Reveal
        as="span"
        from="pop"
        delay={delay}
        className="relative flex size-18 flex-none items-center justify-center rounded-full border-2 border-[#e8d9e6] bg-white text-plum sm:size-26"
      >
        <Icon name={icon} size={32} strokeWidth={1.8} />
        <span className="absolute -end-1 -top-1 flex size-8.5 items-center justify-center rounded-full bg-plum text-[15px] font-bold text-white">
          {number}
        </span>
      </Reveal>
      <div className="flex flex-col gap-2">
        <h3 className="text-[21px] font-bold">{title}</h3>
        <p className="text-base leading-normal text-muted sm:max-w-65">{text}</p>
      </div>
    </Reveal>
  );
}
