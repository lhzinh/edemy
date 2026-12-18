import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

const LEARNER_STORIES = [
  {
    name: 'Minh Tran',
    initials: 'MT',
    role: 'Backend Developer',
    badge: '+1,400 XP earned',
    quote:
      'Turning Django queryset exercises into short playable checkpoints kept me practicing every evening instead of dropping off halfway through.',
  },
  {
    name: 'Hannah Park',
    initials: 'HP',
    role: 'Product Designer',
    badge: '2 certificates',
    quote:
      'Clear module progress and fast feedback on assignments made it easy to build my first production Next.js portfolio project.',
  },
  {
    name: 'David Chen',
    initials: 'DC',
    role: 'Course Instructor',
    badge: '94% completion',
    quote:
      'Learners show up prepared because every lesson includes an interactive gate and focused feedback before moving to the next sprint.',
  },
] as const;

/** Learner and instructor outcome cards highlighting engagement and completion. */
export default function LearnerOutcomes() {
  return (
    <section className="border-border border-b py-16 sm:py-20">
      <div className="mx-auto flex max-w-7xl flex-col gap-10 px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-2">
          <h2 className="text-primary font-heading text-2xl font-bold tracking-tight sm:text-3xl">
            Built for active learners and hands-on instructors
          </h2>
          <p className="text-muted-foreground max-w-2xl text-sm leading-relaxed sm:text-base">
            Short interactive sprints, direct instructor reviews, and verifiable
            certificates help learners finish what they start.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {LEARNER_STORIES.map((story) => (
            <Card key={story.name} className="border-border justify-between">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <Avatar size="lg">
                    <AvatarFallback>{story.initials}</AvatarFallback>
                  </Avatar>
                  <div className="flex flex-col gap-0.5">
                    <CardTitle className="font-pixel-display">{story.name}</CardTitle>
                    <CardDescription>{story.role}</CardDescription>
                  </div>
                </div>
              </CardHeader>

              <CardContent>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  &ldquo;{story.quote}&rdquo;
                </p>
              </CardContent>

              <CardFooter>
                <Badge variant="secondary" className="font-pixel">
                  {story.badge}
                </Badge>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
