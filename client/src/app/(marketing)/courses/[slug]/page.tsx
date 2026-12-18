/* eslint-disable @typescript-eslint/no-explicit-any */
import { getData } from '@/lib/data';
import { Suspense } from 'react';

export async function generateStaticParams() {
  const { results } = await getData('courses');
  return results.map((c: any) => ({ slug: c.slug }));
}

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const data = await getData(`courses/${slug}`);
  console.log(data);

  return (
    <Suspense fallback={<p>Loading...</p>}>
      {data ? (
        <div>
          <h1>{data.title}</h1>
          <p>{data.description}</p>
        </div>
      ) : (
        <p>No course</p>
      )}
    </Suspense>
  );
}
