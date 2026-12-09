import { getCategories, getCourses } from '@/lib/data';

describe('API data client', () => {
  const originalApiUrl = process.env.API_URL;

  beforeEach(() => {
    process.env.API_URL = 'http://localhost:8000';
  });

  afterEach(() => {
    process.env.API_URL = originalApiUrl;
    jest.restoreAllMocks();
  });

  it('fetches categories from /categories/', async () => {
    const mockCategories = [
      { slug: 'web-development', name: 'Web Development' },
      { slug: 'data-science', name: 'Data Science' },
    ];
    const mockFetch = jest.fn().mockResolvedValue({
      ok: true,
      json: async () => mockCategories,
    });

    const categories = await getCategories(
      mockFetch as unknown as typeof fetch,
    );

    expect(mockFetch).toHaveBeenCalledWith('http://localhost:8000/categories/');
    expect(categories).toEqual(mockCategories);
  });

  it('fetches paginated courses with CourseFilter query parameters', async () => {
    const mockPayload = {
      count: 1,
      next: null,
      previous: null,
      results: [
        {
          slug: 'nextjs-mastery',
          title: 'Next.js Mastery',
          description: 'Build production apps with Next.js.',
          price: '0.00',
          date_created: '2026-12-01T10:00:00Z',
        },
      ],
    };
    const mockFetch = jest.fn().mockResolvedValue({
      ok: true,
      json: async () => mockPayload,
    });

    const courses = await getCourses(
      { category: 'web-development', price_max: 0, latest: 6, limit: 6 },
      mockFetch as unknown as typeof fetch,
    );

    expect(mockFetch).toHaveBeenCalledWith(
      'http://localhost:8000/courses/?category=web-development&price_max=0&latest=6&limit=6',
    );
    expect(courses).toEqual(mockPayload);
  });

  it('returns safe empty fallbacks when the API responds with an error or network failure', async () => {
    const failingFetch = jest.fn().mockResolvedValue({
      ok: false,
      status: 503,
      json: async () => ({}),
    });
    const rejectingFetch = jest
      .fn()
      .mockRejectedValue(new Error('Network down'));

    const categories = await getCategories(
      failingFetch as unknown as typeof fetch,
    );
    const courses = await getCourses(
      {},
      rejectingFetch as unknown as typeof fetch,
    );

    expect(categories).toEqual([]);
    expect(courses).toEqual({
      count: 0,
      next: null,
      previous: null,
      results: [],
    });
  });
});
