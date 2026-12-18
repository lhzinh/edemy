import GameplayPreview from '@/components/shared/gameplay-preview';
import { Badge } from '@/components/ui/badge';
import { buttonVariants } from '@/components/ui/button';
import {
  ArrowRightIcon,
  AwardIcon,
  CheckIcon,
  Gamepad2Icon,
  SparklesIcon,
} from 'lucide-react';
import Link from 'next/link';

const HERO_PILLARS = [
  { icon: Gamepad2Icon, label: 'Playable lesson challenges' },
  { icon: SparklesIcon, label: 'Instant AI-guided feedback' },
  { icon: AwardIcon, label: 'Downloadable completion certificates' },
] as const;

/** Asymmetric Hero section pairing conversion copy with a live playable preview. */
export default function Hero() {
  return (
    <section className="border-border border-b py-14 sm:py-20 lg:py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:px-8">
        <div className="flex flex-col items-start gap-6">
          <Badge
            variant="secondary"
            className="font-pixel gap-1.5 px-3 py-1 text-[11px]"
          >
            <CheckIcon />
            Learn &amp; Gameplay Platform
          </Badge>

          <div className="flex flex-col gap-4">
            <h1 className="text-primary font-heading max-w-xl text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              Master real skills through playable lessons
            </h1>
            <p className="text-muted-foreground max-w-xl text-base leading-relaxed sm:text-lg">
              Skip passive video marathons. Solve interactive challenges, earn
              XP as you clear each lesson, get personalized instructor feedback,
              and unlock verified certificates when you finish.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/courses"
              className={buttonVariants({
                size: 'lg',
                className: 'font-pixel text-xs',
              })}
            >
              Start learning free
              <ArrowRightIcon data-icon="inline-end" />
            </Link>
            <Link
              href="/pricing"
              className={buttonVariants({
                variant: 'outline',
                size: 'lg',
                className: 'font-pixel text-xs',
              })}
            >
              View pricing
            </Link>
          </div>

          <ul className="flex flex-wrap gap-x-6 gap-y-2 pt-2">
            {HERO_PILLARS.map(({ icon: Icon, label }) => (
              <li
                key={label}
                className="text-muted-foreground flex items-center gap-2 text-sm"
              >
                <Icon className="text-primary size-4 shrink-0" />
                <span>{label}</span>
              </li>
            ))}
          </ul>
        </div>

        <GameplayPreview />
      </div>
    </section>
  );
}
