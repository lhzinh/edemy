/* eslint-disable @typescript-eslint/no-explicit-any */
import Hero from '@/components/shared/hero';
import { getData } from '@/lib/data';
import Link from 'next/link';
import { Suspense } from 'react';

export default async function Home() {
  const { results } = await getData('courses');

  return (
    <div>
      <Hero />
      <Suspense fallback={<p>Loading...</p>}>
        <ul>
          {results?.map((course: any) => (
            <li key={course.slug}>
              <Link href={`/courses/${course.slug}`}>{course.title}</Link>
            </li>
          ))}
        </ul>
      </Suspense>
    </div>
  );
}
