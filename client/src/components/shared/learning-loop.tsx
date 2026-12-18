'use client';

import { Badge } from '@/components/ui/badge';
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
import { Separator } from '@/components/ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  AwardIcon,
  CheckCircle2Icon,
  CompassIcon,
  Gamepad2Icon,
} from 'lucide-react';

const LOOP_STAGES = [
  {
    value: 'path',
    label: 'Pick a guided path',
    icon: CompassIcon,
    title: 'Structured tracks tailored to your skill goal',
    summary:
      'Filter by topic, difficulty, or free starter modules to map out your next build without guessing what to learn next.',
    points: [
      'Curated course sequences with clear lesson milestones',
      'Instant access to free introductory tracks',
      'Built-in assignments and reference materials',
    ],
  },
  {
    value: 'play',
    label: 'Play & earn XP',
    icon: Gamepad2Icon,
    title: 'Clear interactive lessons instead of passive videos',
    summary:
      'Every lesson pairs concise instruction with hands-on checkpoints. Clearing a lesson grants XP and updates your live progress bar.',
    points: [
      'Real-time validation on coding and conceptual tasks',
      'Automatic XP rewards tracked per cleared lesson',
      'Personalized instructor grading and feedback on submissions',
    ],
  },
  {
    value: 'certify',
    label: 'Earn your certificate',
    icon: AwardIcon,
    title: 'Graduate with a verifiable, downloadable credential',
    summary:
      'Once you complete all lessons and evaluations in a course, Edemy automatically issues a downloadable PDF credential.',
    points: [
      'Includes course title, learner name, and completion date',
      'Shareable proof of completed projects and assessments',
      'Stored in your profile for one-click re-download anytime',
    ],
  },
] as const;

/** Three-stage interactive Learn & Gameplay showcase with certificate preview. */
export default function LearningLoop() {
  return (
    <section
      id="how-it-works"
      className="border-border border-b py-16 sm:py-20"
    >
      <div className="mx-auto grid max-w-7xl items-start gap-10 px-4 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14 lg:px-8">
        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <h2 className="text-primary font-heading text-2xl font-bold tracking-tight sm:text-3xl">
              How Edemy turns practice into proof
            </h2>
            <p className="text-muted-foreground max-w-xl text-sm leading-relaxed sm:text-base">
              Move smoothly from selecting a track to clearing playable lessons
              and earning a credential you can share with employers.
            </p>
          </div>

          <Tabs defaultValue="path" className="gap-4">
            <TabsList className="w-full flex-wrap sm:w-fit">
              {LOOP_STAGES.map(({ value, label, icon: Icon }) => (
                <TabsTrigger key={value} value={value}>
                  <Icon />
                  {label}
                </TabsTrigger>
              ))}
            </TabsList>

            {LOOP_STAGES.map((stage) => (
              <TabsContent key={stage.value} value={stage.value}>
                <Card className="border-border">
                  <CardHeader>
                    <CardTitle className="text-lg">{stage.title}</CardTitle>
                    <CardDescription className="leading-relaxed">
                      {stage.summary}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="flex flex-col gap-2.5">
                      {stage.points.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2.5 text-sm"
                        >
                          <CheckCircle2Icon className="text-xp mt-0.5 size-4 shrink-0" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </TabsContent>
            ))}
          </Tabs>
        </div>

        <Card className="border-border shadow-md">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <AwardIcon className="text-highlight size-4" />
              Course Completion Certificate
            </CardTitle>
            <CardDescription>
              Issued automatically when every lesson and assessment is cleared.
            </CardDescription>
            <CardAction>
              <Badge className="bg-highlight text-highlight-foreground font-pixel">
                Verified PDF
              </Badge>
            </CardAction>
          </CardHeader>

          <CardContent className="flex flex-col gap-5">
            <div className="bg-muted/50 border-border flex flex-col gap-4 rounded-xl border p-5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-muted-foreground font-pixel text-[11px]">
                  Edemy Credential
                </span>
                <Badge className="bg-xp text-xp-foreground font-pixel">
                  1,250 XP
                </Badge>
              </div>

              <div className="flex flex-col gap-1">
                <p className="text-muted-foreground text-xs">Awarded to</p>
                <p className="font-heading text-xl font-bold tracking-tight">
                  Linh Nguyen
                </p>
                <p className="text-muted-foreground text-sm">
                  for completing Full-Stack AI Systems &amp; Architecture
                </p>
              </div>

              <Separator />

              <div className="flex items-center justify-between gap-4 text-xs">
                <div className="flex flex-col gap-0.5">
                  <span className="text-muted-foreground">Completion date</span>
                  <span className="font-medium">December 18, 2026</span>
                </div>
                <div className="flex flex-col gap-0.5 text-right">
                  <span className="text-muted-foreground">Lessons cleared</span>
                  <span className="font-mono font-medium">25 / 25</span>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between text-xs">
                <span className="text-muted-foreground">Mastery progress</span>
                <span className="font-mono font-medium">100%</span>
              </div>
              <Progress value={100} aria-label="Course mastery progress" />
            </div>
          </CardContent>

          <CardFooter className="text-muted-foreground justify-between text-xs">
            <span>Includes downloadable PDF format</span>
            <span className="font-mono">ID #EDM-2026-841</span>
          </CardFooter>
        </Card>
      </div>
    </section>
  );
}
