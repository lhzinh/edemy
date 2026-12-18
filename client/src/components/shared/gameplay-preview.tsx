'use client';

import { Badge } from '@/components/ui/badge';
import { Button, buttonVariants } from '@/components/ui/button';
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group';
import {
  ArrowRightIcon,
  CheckCircle2Icon,
  RotateCcwIcon,
  TrophyIcon,
  XCircleIcon,
} from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';

interface Challenge {
  id: string;
  label: string;
  title: string;
  prompt: string;
  snippet: string;
  options: Array<{
    id: string;
    label: string;
    isCorrect: boolean;
    feedback: string;
  }>;
  xpReward: number;
}

const CHALLENGES: Challenge[] = [
  {
    id: 'django',
    label: 'Django ORM',
    title: 'Filter courses case-insensitively',
    prompt:
      'Which queryset call matches a category slug regardless of letter case?',
    snippet: 'Course.objects.???("web-development")',
    xpReward: 50,
    options: [
      {
        id: 'django-a',
        label: 'filter(category__slug__iexact=slug)',
        isCorrect: true,
        feedback:
          'Lesson cleared! Lookup __iexact performs a case-insensitive exact match on the related Category slug.',
      },
      {
        id: 'django-b',
        label: 'get(category=slug)',
        isCorrect: false,
        feedback:
          'Not quite — get() expects a single model instance and raises an error when multiple courses share a category.',
      },
      {
        id: 'django-c',
        label: 'exclude(slug__contains=slug)',
        isCorrect: false,
        feedback:
          'Not quite — exclude() removes matching rows instead of selecting courses in that category.',
      },
    ],
  },
  {
    id: 'nextjs',
    label: 'Next.js',
    title: 'Stream async server data cleanly',
    prompt:
      'How do you stream a cached async Server Component without blocking the initial shell?',
    snippet: 'export default function Home() { return <CourseLoader />; }',
    xpReward: 50,
    options: [
      {
        id: 'next-a',
        label: 'Wrap it in <Suspense> with a Skeleton fallback',
        isCorrect: true,
        feedback:
          'Lesson cleared! Suspense streams the resolved course grid while keeping the hero interactive immediately.',
      },
      {
        id: 'next-b',
        label: 'Move the database fetch into useEffect',
        isCorrect: false,
        feedback:
          'Not quite — client-side useEffect delays rendering and exposes backend internals unnecessarily.',
      },
      {
        id: 'next-c',
        label: 'Disable caching on the entire root layout',
        isCorrect: false,
        feedback:
          'Not quite — disabling caching forces every request to wait instead of streaming cached shells.',
      },
    ],
  },
  {
    id: 'ai',
    label: 'AI Logic',
    title: 'Prevent hallucinated schema outputs',
    prompt:
      'Which approach guarantees a quiz generator returns valid JSON fields every run?',
    snippet: 'generateQuiz({ topic: "TypeScript", count: 3 })',
    xpReward: 50,
    options: [
      {
        id: 'ai-a',
        label: 'Ask politely in the system prompt only',
        isCorrect: false,
        feedback:
          'Not quite — prose instructions alone can still drift into markdown fences or missing keys.',
      },
      {
        id: 'ai-b',
        label: 'Enforce a strict JSON Schema response format',
        isCorrect: true,
        feedback:
          'Lesson cleared! Schema-constrained decoding guarantees every question, option, and XP field matches your contract.',
      },
      {
        id: 'ai-c',
        label: 'Increase model temperature to 1.8',
        isCorrect: false,
        feedback:
          'Not quite — higher temperature increases randomness rather than structural reliability.',
      },
    ],
  },
];

const MAX_XP = CHALLENGES.reduce((sum, item) => sum + item.xpReward, 0);

/** Interactive Hero challenge card showcasing Edemy's playable XP loop. */
export default function GameplayPreview() {
  const [activeId, setActiveId] = useState<string>(CHALLENGES[0].id);
  const [selectedByChallenge, setSelectedByChallenge] = useState<
    Record<string, string>
  >({});
  const [clearedIds, setClearedIds] = useState<string[]>([]);

  const challenge =
    CHALLENGES.find((item) => item.id === activeId) ?? CHALLENGES[0];
  const selectedOptionId = selectedByChallenge[challenge.id];
  const selectedOption = challenge.options.find(
    (option) => option.id === selectedOptionId,
  );
  const totalXp = clearedIds.reduce((sum, id) => {
    const matched = CHALLENGES.find((item) => item.id === id);
    return sum + (matched ? matched.xpReward : 0);
  }, 0);
  const progressValue = Math.round((totalXp / MAX_XP) * 100);

  /** Switch the active challenge track while keeping a valid selection. */
  function handleTrackChange(values: string[]) {
    const nextId = values[0];
    if (!nextId) {
      return;
    }
    setActiveId(nextId);
  }

  /** Record the chosen option and award XP once if the answer is correct. */
  function handleSelectOption(optionId: string, isCorrect: boolean) {
    setSelectedByChallenge((prev) => ({ ...prev, [challenge.id]: optionId }));
    if (!isCorrect) {
      return;
    }
    setClearedIds((prev) =>
      prev.includes(challenge.id) ? prev : [...prev, challenge.id],
    );
  }

  /** Reset interactive preview state so visitors can replay from 0 XP. */
  function handleReset() {
    setSelectedByChallenge({});
    setClearedIds([]);
    setActiveId(CHALLENGES[0].id);
  }

  return (
    <Card className="border-border shadow-lg">
      <CardHeader className="border-border border-b pb-4">
        <div className="flex flex-col gap-1">
          <CardTitle className="flex items-center gap-2 text-base">
            <TrophyIcon className="text-highlight size-4" />
            Try a playable lesson
          </CardTitle>
          <CardDescription>
            Answer a real micro-challenge to earn XP live.
          </CardDescription>
        </div>
        <CardAction>
          <Badge className="bg-xp text-xp-foreground font-pixel">
            {totalXp} XP
          </Badge>
        </CardAction>
      </CardHeader>

      <CardContent className="flex flex-col gap-4 pt-2">
        <div className="flex flex-col gap-2">
          <div className="text-muted-foreground flex items-center justify-between text-xs">
            <span className="font-pixel text-[11px]">Session progress</span>
            <span className="font-pixel text-[11px] tabular-nums">
              {clearedIds.length} / {CHALLENGES.length} cleared
            </span>
          </div>
          <Progress
            value={progressValue}
            aria-label="Playable preview XP progress"
          />
        </div>

        <ToggleGroup
          value={[activeId]}
          onValueChange={handleTrackChange}
          variant="outline"
          size="sm"
          spacing={2}
          className="flex-wrap"
        >
          {CHALLENGES.map((item) => (
            <ToggleGroupItem
              key={item.id}
              value={item.id}
              className="font-pixel text-[11px]"
            >
              {item.label}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>

        <div className="flex flex-col gap-2">
          <p className="text-sm font-medium">{challenge.title}</p>
          <p className="text-muted-foreground text-sm">{challenge.prompt}</p>
          <pre className="bg-muted text-foreground overflow-x-auto rounded-lg border px-3 py-2.5 font-mono text-xs">
            <code>{challenge.snippet}</code>
          </pre>
        </div>

        <div className="flex flex-col gap-2">
          {challenge.options.map((option) => {
            const isSelected = selectedOptionId === option.id;
            const variant = isSelected ? 'secondary' : 'outline';
            return (
              <Button
                key={option.id}
                type="button"
                variant={variant}
                className="h-auto justify-start px-3 py-2.5 text-left whitespace-normal"
                onClick={() => handleSelectOption(option.id, option.isCorrect)}
              >
                <span className="font-mono text-xs">{option.label}</span>
              </Button>
            );
          })}
        </div>

        {selectedOption && (
          <div
            role="status"
            className="bg-muted/70 border-border flex items-start gap-2.5 rounded-lg border p-3 text-xs leading-relaxed"
          >
            {selectedOption.isCorrect ? (
              <CheckCircle2Icon className="text-xp mt-0.5 size-4 shrink-0" />
            ) : (
              <XCircleIcon className="text-destructive mt-0.5 size-4 shrink-0" />
            )}
            <p className="text-foreground">{selectedOption.feedback}</p>
          </div>
        )}
      </CardContent>

      <CardFooter className="justify-between gap-2">
        <Button type="button" variant="ghost" size="sm" onClick={handleReset}>
          <RotateCcwIcon data-icon="inline-start" />
          Reset
        </Button>
        <Link
          href="/courses"
          className={buttonVariants({
            size: 'sm',
            className: 'font-pixel text-xs',
          })}
        >
          Keep earning XP
          <ArrowRightIcon data-icon="inline-end" />
        </Link>
      </CardFooter>
    </Card>
  );
}
