import CourseShowcase from '@/components/shared/course-showcase';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { getCategories, getCourses } from '@/lib/data';

/** Fetch live courses and categories on the server for the landing page showcase. */
export async function CourseShowcaseLoader() {
  const [courses, categories] = await Promise.all([
    getCourses({ limit: 6 }),
    getCategories(),
  ]);

  return <CourseShowcase courses={courses} categories={categories} />;
}

/** Loading skeleton matching the featured courses section layout. */
export function CourseShowcaseSkeleton() {
  return (
    <section className="border-border border-b py-16 sm:py-20">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-2">
          <Skeleton className="h-8 w-48" />
          <Skeleton className="h-4 w-80 max-w-full" />
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 3 }).map((_, index) => (
            <Card key={index} className="border-border">
              <CardHeader>
                <Skeleton className="h-5 w-3/4" />
                <Skeleton className="h-4 w-full" />
              </CardHeader>
              <CardContent>
                <Skeleton className="h-4 w-32" />
              </CardContent>
              <CardFooter className="justify-between">
                <Skeleton className="h-4 w-20" />
                <Skeleton className="h-7 w-24" />
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
