import {
  CourseShowcaseLoader,
  CourseShowcaseSkeleton,
} from '@/components/shared/course-showcase-loader';
import Hero from '@/components/shared/hero';
import LandingFaq from '@/components/shared/landing-faq';
import LearnerOutcomes from '@/components/shared/learner-outcomes';
import LearningLoop from '@/components/shared/learning-loop';
import { Suspense } from 'react';


export default function Home() {
  return (
    <div>
      <Hero />
      <Suspense fallback={<CourseShowcaseSkeleton />}>
        <CourseShowcaseLoader />
      </Suspense>
      <LearningLoop />
      <LearnerOutcomes />
      <LandingFaq />
    </div>
  );
}
