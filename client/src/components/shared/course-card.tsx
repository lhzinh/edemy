import { Badge } from '@/components/ui/badge';
import { buttonVariants } from '@/components/ui/button';
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  type Course,
  formatCourseDate,
  formatCoursePrice,
} from '@/types/courses';
import { ArrowRightIcon, CalendarIcon } from 'lucide-react';
import Link from 'next/link';

/** Render a single course summary card using full shadcn Card composition. */
export default function CourseCard({ course }: { course: Course }) {
  const formattedPrice = formatCoursePrice(course.price);
  const isFree = formattedPrice === 'Free';
  const formattedDate = formatCourseDate(course.date_created);
  const description =
    course.description ||
    'Interactive lessons, playable challenges, and verifiable certification.';

  return (
    <Card className="border-border hover:border-primary/50 h-full justify-between transition-colors">
      <CardHeader>
        <CardTitle className="line-clamp-2 text-base font-pixel-display">{course.title}</CardTitle>
        <CardAction>
          <Badge
            variant={isFree ? 'default' : 'secondary'}
            className={
              isFree ? 'bg-xp text-xp-foreground font-pixel' : 'font-pixel'
            }
          >
            {formattedPrice}
          </Badge>
        </CardAction>
        <CardDescription className="line-clamp-2 leading-relaxed">
          {description}
        </CardDescription>
      </CardHeader>

      <CardContent className="text-muted-foreground flex items-center gap-2 text-xs">
        <CalendarIcon className="size-3.5 shrink-0" />
        <span>Updated {formattedDate}</span>
      </CardContent>

      <CardFooter className="justify-between gap-2">
        <span className="text-muted-foreground font-pixel text-[11px]">
          Playable track
        </span>
        <Link
          href={`/courses/${course.slug}`}
          className={buttonVariants({ variant: 'ghost', size: 'sm' })}
        >
          View course
          <ArrowRightIcon data-icon="inline-end" />
        </Link>
      </CardFooter>
    </Card>
  );
}
