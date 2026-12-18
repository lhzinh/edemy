'use client';

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { buttonVariants } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { ArrowRightIcon } from 'lucide-react';
import Link from 'next/link';

const FAQ_ITEMS = [
  {
    id: 'faq-0',
    question: 'Are there free courses I can start right away?',
    answer:
      'Yes. You can filter the catalog for Free courses and begin practicing interactive lessons immediately before upgrading to paid career tracks.',
  },
  {
    id: 'faq-1',
    question: 'How do XP and playable lessons work?',
    answer:
      'Each cleared lesson grants experience points (XP) tracked automatically on your learner profile. You can also test micro-challenges directly on the home page.',
  },
  {
    id: 'faq-2',
    question: 'How do I receive a completion certificate?',
    answer:
      'When you complete all required lessons and evaluations in a course, Edemy automatically issues a downloadable PDF certificate containing your name, course title, and completion date.',
  },
  {
    id: 'faq-3',
    question: 'Do instructors review assignments and quizzes?',
    answer:
      'Yes. Courses include quizzes and practical submissions where instructors grade your work and leave personalized feedback.',
  },
] as const;

/** FAQ accordion paired with a closing conversion banner. */
export default function LandingFaq() {
  return (
    <section className="py-16 sm:py-20">
      <div className="mx-auto grid max-w-7xl items-start gap-10 px-4 sm:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14 lg:px-8">
        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <h2 className="text-primary font-heading text-2xl font-bold tracking-tight sm:text-3xl">
              Frequently asked questions
            </h2>
            <p className="text-muted-foreground text-sm leading-relaxed sm:text-base">
              Everything you need to know about playable tracks, XP progression,
              and certificates.
            </p>
          </div>

          <Accordion defaultValue={['faq-0']}>
            {FAQ_ITEMS.map((item) => (
              <AccordionItem key={item.id} value={item.id}>
                <AccordionTrigger>{item.question}</AccordionTrigger>
                <AccordionContent>
                  <p className="text-muted-foreground leading-relaxed">
                    {item.answer}
                  </p>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        <Card className="border-border shadow-md">
          <CardHeader>
            <CardTitle className="font-heading text-xl">
              Ready to earn your first XP?
            </CardTitle>
            <CardDescription className="leading-relaxed">
              Browse the live course directory, pick a track that fits your
              goals, and turn daily practice into verified credentials.
            </CardDescription>
          </CardHeader>

          <CardContent className="text-muted-foreground text-sm leading-relaxed">
            Start with free interactive fundamentals or compare membership
            options on the pricing page.
          </CardContent>

          <CardFooter className="flex-wrap gap-3">
            <Link
              href="/courses"
              className={buttonVariants({
                size: 'lg',
                className: 'font-pixel text-xs',
              })}
            >
              Explore all courses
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
              Compare plans
            </Link>
          </CardFooter>
        </Card>
      </div>
    </section>
  );
}
