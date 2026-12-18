import 'server-only';
import { cacheLife } from 'next/cache';
import {
  buildCoursesPath,
  EMPTY_COURSES_RESPONSE,
  type Category,
  type Course,
  type CourseQueryParams,
  type PaginatedResponse,
} from '@/types/courses';

export {
  buildCoursesPath,
  EMPTY_COURSES_RESPONSE,
  formatCourseDate,
  formatCoursePrice,
  type Category,
  type Course,
  type CourseQueryParams,
  type PaginatedResponse,
} from '@/types/courses';

/** Resolve backend API base URL without trailing slash. */
function getApiBaseUrl(): string {
  const baseUrl = process.env.API_URL ?? 'http://localhost:8000';
  return baseUrl.replace(/\/+$/, '');
}

/** Execute a JSON fetch request and throw on non-2xx responses. */
async function requestJson<T>(url: string, fetcher: typeof fetch): Promise<T> {
  const res = await fetcher(url);
  if (!res.ok) {
    throw new Error(`API request failed with status ${res.status}`);
  }
  return res.json() as Promise<T>;
}

/** Cached server-side JSON fetch using Next.js Cache Components. */
export async function fetchCachedJson<T>(url: string): Promise<T> {
  'use cache';
  cacheLife('hours');
  return requestJson<T>(url, fetch);
}

/** Dispatch request either through injected fetcher (tests) or cached fetch. */
async function fetchEndpoint<T>(
  path: string,
  fetcher?: typeof fetch,
): Promise<T> {
  const url = `${getApiBaseUrl()}${path}`;
  if (fetcher) {
    return requestJson<T>(url, fetcher);
  }
  return fetchCachedJson<T>(url);
}

/** Fetch all active categories from `GET /categories/`. */
export async function getCategories(
  fetcher?: typeof fetch,
): Promise<Category[]> {
  try {
    const data = await fetchEndpoint<Category[]>('/categories/', fetcher);
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

/** Fetch paginated courses from `GET /courses/` with optional filters. */
export async function getCourses(
  params: CourseQueryParams = {},
  fetcher?: typeof fetch,
): Promise<PaginatedResponse<Course>> {
  try {
    const data = await fetchEndpoint<PaginatedResponse<Course>>(
      buildCoursesPath(params),
      fetcher,
    );
    if (!data || !Array.isArray(data.results)) {
      return EMPTY_COURSES_RESPONSE;
    }
    return data;
  } catch {
    return EMPTY_COURSES_RESPONSE;
  }
}

/** Legacy endpoint helper retained for existing routes. */
export async function getData(endpoint: string) {
  'use cache';
  cacheLife('hours');
  const res = await fetch(`${getApiBaseUrl()}/${endpoint}/`);
  return res.json();
}
