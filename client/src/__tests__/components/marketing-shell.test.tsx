import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Footer from '@/components/shared/footer';
import { Menu, MobileMenu } from '@/components/shared/menu';
import { getCategories, getCourses } from '@/lib/data';

jest.mock('@/lib/data', () => ({
  getCategories: jest.fn(),
  getCourses: jest.fn(),
}));

const mockedGetCategories = getCategories as jest.MockedFunction<
  typeof getCategories
>;
const mockedGetCourses = getCourses as jest.MockedFunction<typeof getCourses>;

jest.setTimeout(15000);

describe('Marketing shell navigation and footer', () => {
  beforeEach(() => {
    mockedGetCategories.mockResolvedValue([
      { slug: 'ai-engineering', name: 'AI Engineering' },
    ]);
    mockedGetCourses.mockResolvedValue({
      count: 1,
      next: null,
      previous: null,
      results: [
        {
          slug: 'python-quests',
          title: 'Python Quests',
          description: 'Learn Python with playable challenges.',
          price: '0.00',
          date_created: '2026-12-01T10:00:00Z',
        },
      ],
    });
  });

  it('renders Menu navigation items without placeholder Backlog items', async () => {
    const ui = await Menu();
    render(ui);

    expect(screen.getByText('Courses')).toBeInTheDocument();
    expect(screen.getByText('Categories')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Guides' })).toHaveAttribute(
      'href',
      '/guides',
    );
    expect(screen.getByRole('link', { name: 'Pricing' })).toHaveAttribute(
      'href',
      '/pricing',
    );
    expect(screen.queryByText('Backlog')).not.toBeInTheDocument();
  });

  it('opens MobileMenu sheet with Edemy navigation links', async () => {
    const user = userEvent.setup({ delay: null });
    render(<MobileMenu />);

    const trigger = screen.getByRole('button', {
      name: /open navigation menu/i,
    });
    await user.click(trigger);

    expect(screen.getByText('Edemy Navigation')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Courses' })).toHaveAttribute(
      'href',
      '/courses',
    );
    expect(screen.getByRole('link', { name: 'Guides' })).toHaveAttribute(
      'href',
      '/guides',
    );
    expect(screen.getByRole('link', { name: 'Pricing' })).toHaveAttribute(
      'href',
      '/pricing',
    );
    expect(screen.queryByText('Edit profile')).not.toBeInTheDocument();
  });

  it('renders Footer with Edemy brand info and platform links', () => {
    render(<Footer />);

    expect(screen.getByText('Edemy')).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: 'Browse courses' }),
    ).toHaveAttribute('href', '/courses');
    expect(screen.getByRole('link', { name: 'Pricing' })).toHaveAttribute(
      'href',
      '/pricing',
    );
    expect(screen.getByText(/all rights reserved/i)).toBeInTheDocument();
  });
});
