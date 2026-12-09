/* eslint-disable @typescript-eslint/no-explicit-any */
import { getData } from '@/lib/data';
import Link from 'next/link';
import { Suspense } from 'react';

export default async function Page() {
  const { results } = await getData('courses');

  return (
    <section>
      <h3 className="text-3xl">Explore Courses</h3>

      <Suspense fallback={<p>Loading...</p>}>
        <ul>
          {results?.map((course: any) => (
            <li key={course.slug}>
              <Link href={`/courses/${course.slug}`}>{course.title}</Link>
            </li>
          ))}
        </ul>
      </Suspense>
    </section>
  );
}
