'use client';

import CourseCard from '@/components/shared/course-card';
import { Badge } from '@/components/ui/badge';
import { Button, buttonVariants } from '@/components/ui/button';
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from '@/components/ui/empty';
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from '@/components/ui/input-group';
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group';
import type { Category, Course, PaginatedResponse } from '@/types/courses';
import {
  ArrowRightIcon,
  BookOpenIcon,
  SearchIcon,
  SlidersHorizontalIcon,
} from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';

type PriceFilter = 'all' | 'free' | 'paid';

function matchesCourseFilter(
  course: Course,
  priceFilter: PriceFilter,
  query: string,
): boolean {
  const numericPrice = Number(course.price);
  const isFree = !Number.isFinite(numericPrice) || numericPrice <= 0;

  if (priceFilter === 'free' && !isFree) {
    return false;
  }
  if (priceFilter === 'paid' && isFree) {
    return false;
  }

  const normalizedQuery = query.trim().toLowerCase();
  if (!normalizedQuery) {
    return true;
  }

  const titleMatches = course.title.toLowerCase().includes(normalizedQuery);
  const descriptionMatches = course.description
    .toLowerCase()
    .includes(normalizedQuery);
  return titleMatches || descriptionMatches;
}

/** Interactive featured courses section with price filtering, search, and Empty states. */
export default function CourseShowcase({
  courses,
  categories,
}: {
  courses: PaginatedResponse<Course>;
  categories: Category[];
}) {
  const [priceFilter, setPriceFilter] = useState<PriceFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const allResults = courses.results;
  const filteredResults = allResults.filter((course) =>
    matchesCourseFilter(course, priceFilter, searchQuery),
  );

  /** Update price filter from ToggleGroup while preserving a single selection. */
  function handlePriceChange(values: string[]) {
    const next = values[0] as PriceFilter | undefined;
    if (!next) {
      return;
    }
    setPriceFilter(next);
  }

  /** Reset local search and price filters back to defaults. */
  function handleResetFilters() {
    setPriceFilter('all');
    setSearchQuery('');
  }

  return (
    <section id="courses" className="border-border border-b py-16 sm:py-20">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="flex flex-col gap-2">
            <h2 className="text-primary font-heading text-2xl font-bold tracking-tight sm:text-3xl">
              Featured courses
            </h2>
            <p className="text-muted-foreground max-w-2xl text-sm leading-relaxed sm:text-base">
              Start with free interactive fundamentals or dive into full career
              tracks built with hands-on assessments.
            </p>
          </div>
          <Link
            href="/courses"
            className={buttonVariants({
              variant: 'outline',
              className: 'font-pixel text-xs',
            })}
          >
            Explore all courses
            <ArrowRightIcon data-icon="inline-end" />
          </Link>
        </div>

        {categories.length > 0 && (
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-muted-foreground mr-1 text-xs font-medium">
              Browse tracks:
            </span>
            {categories.map((category) => (
              <Badge
                key={category.slug}
                variant="outline"
                render={<Link href={`/courses?category=${category.slug}`} />}
              >
                {category.name}
              </Badge>
            ))}
          </div>
        )}

        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <ToggleGroup
            value={[priceFilter]}
            onValueChange={handlePriceChange}
            variant="outline"
            size="sm"
            spacing={2}
          >
            <ToggleGroupItem value="all">All</ToggleGroupItem>
            <ToggleGroupItem value="free">Free</ToggleGroupItem>
            <ToggleGroupItem value="paid">Paid</ToggleGroupItem>
          </ToggleGroup>

          <InputGroup className="w-full sm:max-w-xs">
            <InputGroupAddon align="inline-start">
              <SearchIcon />
            </InputGroupAddon>
            <InputGroupInput
              type="search"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Search courses..."
              aria-label="Search featured courses"
            />
          </InputGroup>
        </div>

        {allResults.length === 0 ? (
          <Empty className="border-border border">
            <EmptyHeader>
              <EmptyMedia variant="icon">
                <BookOpenIcon />
              </EmptyMedia>
              <EmptyTitle>Courses are loading soon</EmptyTitle>
              <EmptyDescription>
                New interactive courses are being synced with the catalog. Visit
                the full directory to check all tracks.
              </EmptyDescription>
            </EmptyHeader>
            <EmptyContent>
              <Link
                href="/courses"
                className={buttonVariants({ className: 'font-pixel text-xs' })}
              >
                Browse full catalog
                <ArrowRightIcon data-icon="inline-end" />
              </Link>
            </EmptyContent>
          </Empty>
        ) : filteredResults.length === 0 ? (
          <Empty className="border-border border">
            <EmptyHeader>
              <EmptyMedia variant="icon">
                <SlidersHorizontalIcon />
              </EmptyMedia>
              <EmptyTitle>No matching courses</EmptyTitle>
              <EmptyDescription>
                No featured courses matched your current filter or search term.
              </EmptyDescription>
            </EmptyHeader>
            <EmptyContent>
              <Button
                type="button"
                variant="outline"
                onClick={handleResetFilters}
              >
                Reset filters
              </Button>
            </EmptyContent>
          </Empty>
        ) : (
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredResults.map((course) => (
              <li key={course.slug}>
                <CourseCard course={course} />
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
