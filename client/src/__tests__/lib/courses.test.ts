import {
  buildCoursesPath,
  formatCourseDate,
  formatCoursePrice,
} from '@/types/courses';

describe('courses utilities', () => {
  it('builds a clean /courses/ path when no params are provided', () => {
    expect(buildCoursesPath()).toBe('/courses/');
    expect(buildCoursesPath({ category: '', limit: undefined })).toBe(
      '/courses/',
    );
  });

  it('serializes CourseFilter and pagination query parameters', () => {
    expect(
      buildCoursesPath({
        category: 'ai-engineering',
        price_min: 0,
        price_max: 50,
        latest: 1,
        limit: 6,
        offset: 12,
      }),
    ).toBe(
      '/courses/?category=ai-engineering&price_min=0&price_max=50&latest=1&limit=6&offset=12',
    );
  });

  it('formats zero, negative, or invalid prices as Free and positive values as USD', () => {
    expect(formatCoursePrice('0.00')).toBe('Free');
    expect(formatCoursePrice(0)).toBe('Free');
    expect(formatCoursePrice(-10)).toBe('Free');
    expect(formatCoursePrice('not-a-price')).toBe('Free');
    expect(formatCoursePrice('49.00')).toBe('$49.00');
    expect(formatCoursePrice(129.5)).toBe('$129.50');
  });

  it('formats ISO course creation dates and falls back cleanly on invalid dates', () => {
    expect(formatCourseDate('2026-12-01T10:00:00Z')).toBe('Dec 1, 2026');
    expect(formatCourseDate('invalid-date')).toBe('Recently added');
  });
});
