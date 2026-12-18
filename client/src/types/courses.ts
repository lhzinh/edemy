/** Course category returned by `GET /categories/`. */
export interface Category {
  slug: string;
  name: string;
}

/** Course summary returned by `GET /courses/` and `GET /courses/{slug}/`. */
export interface Course {
  slug: string;
  title: string;
  description: string;
  price: string;
  date_created: string;
}

/** Standard LimitOffsetPagination payload returned by DRF list endpoints. */
export interface PaginatedResponse<T> {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
}

/** Supported query parameters from `CourseFilter` and DRF LimitOffsetPagination. */
export interface CourseQueryParams {
  category?: string;
  price_min?: number;
  price_max?: number;
  latest?: number;
  limit?: number;
  offset?: number;
}

export const EMPTY_COURSES_RESPONSE: PaginatedResponse<Course> = {
  count: 0,
  next: null,
  previous: null,
  results: [],
};

/** Build the `/courses/` path with `CourseFilter` and pagination query params. */
export function buildCoursesPath(params: CourseQueryParams = {}): string {
  const searchParams = new URLSearchParams();
  const entries: Array<[keyof CourseQueryParams, unknown]> = [
    ['category', params.category],
    ['price_min', params.price_min],
    ['price_max', params.price_max],
    ['latest', params.latest],
    ['limit', params.limit],
    ['offset', params.offset],
  ];

  for (const [key, value] of entries) {
    if (value === undefined || value === null || value === '') {
      continue;
    }
    searchParams.set(key, String(value));
  }

  const query = searchParams.toString();
  if (!query) {
    return '/courses/';
  }
  return `/courses/?${query}`;
}

/** Format a DRF Decimal price string into "Free" or localized USD currency. */
export function formatCoursePrice(price: string | number): string {
  const numericPrice = typeof price === 'number' ? price : Number(price);
  if (!Number.isFinite(numericPrice) || numericPrice <= 0) {
    return 'Free';
  }
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(numericPrice);
}

/** Format an ISO timestamp into a readable release date for course cards. */
export function formatCourseDate(isoDate: string): string {
  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) {
    return 'Recently added';
  }
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(parsed);
}
