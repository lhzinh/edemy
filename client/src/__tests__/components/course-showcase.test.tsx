import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import CourseShowcase from '@/components/shared/course-showcase';
import {
  CourseShowcaseLoader,
  CourseShowcaseSkeleton,
} from '@/components/shared/course-showcase-loader';
import type { Category, Course, PaginatedResponse } from '@/types/courses';
import { getCategories, getCourses } from '@/lib/data';

jest.mock('@/lib/data', () => ({
  getCategories: jest.fn(),
  getCourses: jest.fn(),
}));

const mockedGetCategories = getCategories as jest.MockedFunction<
  typeof getCategories
>;
const mockedGetCourses = getCourses as jest.MockedFunction<typeof getCourses>;

const MOCK_CATEGORIES: Category[] = [
  { slug: 'web-development', name: 'Web Development' },
  { slug: 'ai-engineering', name: 'AI Engineering' },
];

const MOCK_COURSES: PaginatedResponse<Course> = {
  count: 3,
  next: null,
  previous: null,
  results: [
    {
      slug: 'nextjs-mastery',
      title: 'Next.js App Router Studio',
      description: 'Build streaming server components with shadcn/ui.',
      price: '0.00',
      date_created: '2026-12-01T10:00:00Z',
    },
    {
      slug: 'django-api-craft',
      title: 'Django REST Craft',
      description: 'Design versioned APIs with filters and pagination.',
      price: '49.00',
      date_created: '2026-11-18T10:00:00Z',
    },
  ],
};

jest.setTimeout(30000);

describe('CourseShowcase', () => {
  it('renders fetched courses with formatted prices, dates, and category links', () => {
    render(
      <CourseShowcase courses={MOCK_COURSES} categories={MOCK_CATEGORIES} />,
    );

    expect(screen.getByText('Next.js App Router Studio')).toBeInTheDocument();
    expect(screen.getAllByText('Free')).toHaveLength(2);
    expect(screen.getByText('Updated Dec 1, 2026')).toBeInTheDocument();

    expect(screen.getByText('Django REST Craft')).toBeInTheDocument();
    expect(screen.getByText('$49.00')).toBeInTheDocument();

    expect(
      screen.getByRole('link', { name: 'Web Development' }),
    ).toHaveAttribute('href', '/courses?category=web-development');
  });

  it('filters courses by Free/Paid toggle and keyword search, then resets cleanly', async () => {
    const user = userEvent.setup({ delay: null });
    render(
      <CourseShowcase courses={MOCK_COURSES} categories={MOCK_CATEGORIES} />,
    );

    await user.click(screen.getByRole('button', { name: 'Free' }));
    expect(screen.getByText('Next.js App Router Studio')).toBeInTheDocument();
    expect(screen.queryByText('Django REST Craft')).not.toBeInTheDocument();

    const searchInput = screen.getByPlaceholderText(/search courses/i);
    await user.type(searchInput, 'nonexistent');

    expect(screen.getByText(/no matching courses/i)).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /reset filters/i }));
    expect(screen.getByText('Next.js App Router Studio')).toBeInTheDocument();
    expect(screen.getByText('Django REST Craft')).toBeInTheDocument();
  });

  it('renders an empty state with catalog CTA when the backend returns zero courses', () => {
    render(
      <CourseShowcase
        courses={{ count: 0, next: null, previous: null, results: [] }}
        categories={[]}
      />,
    );

    expect(screen.getByText(/courses are loading soon/i)).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: /browse full catalog/i }),
    ).toHaveAttribute('href', '/courses');
  });

  it('loads live courses and categories through CourseShowcaseLoader and renders skeleton fallback', async () => {
    mockedGetCourses.mockResolvedValueOnce(MOCK_COURSES);
    mockedGetCategories.mockResolvedValueOnce(MOCK_CATEGORIES);

    const ui = await CourseShowcaseLoader();
    render(ui);

    expect(mockedGetCourses).toHaveBeenCalledWith({ limit: 6 });
    expect(mockedGetCategories).toHaveBeenCalled();
    expect(screen.getByText('Next.js App Router Studio')).toBeInTheDocument();

    const { container } = render(<CourseShowcaseSkeleton />);
    expect(
      container.querySelectorAll('[data-slot="skeleton"]').length,
    ).toBeGreaterThan(0);
  });
});
