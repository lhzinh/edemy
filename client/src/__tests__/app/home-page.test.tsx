import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import LearningLoop from '@/components/shared/learning-loop';
import LearnerOutcomes from '@/components/shared/learner-outcomes';
import LandingFaq from '@/components/shared/landing-faq';
import Home from '@/app/(marketing)/page';

jest.mock('@/components/shared/course-showcase-loader', () => {
  const actual = jest.requireActual(
    '@/components/shared/course-showcase-loader',
  );
  return {
    ...actual,
    CourseShowcaseLoader: () => (
      <section data-testid="course-showcase-stub">
        Featured courses stub
      </section>
    ),
  };
});

jest.setTimeout(15000);

describe('Home marketing sections and page composition', () => {
  it('switches stages in LearningLoop tabs and displays the certificate preview', async () => {
    const user = userEvent.setup({ delay: null });
    render(<LearningLoop />);

    expect(
      screen.getByRole('heading', {
        name: /how edemy turns practice into proof/i,
      }),
    ).toBeInTheDocument();

    await user.click(
      screen.getByRole('tab', { name: /earn your certificate/i }),
    );
    expect(
      screen.getByText(/downloadable pdf credential/i),
    ).toBeInTheDocument();
  });

  it('renders LearnerOutcomes cards with learner avatars and roles', () => {
    render(<LearnerOutcomes />);

    expect(
      screen.getByRole('heading', { name: /built for active learners/i }),
    ).toBeInTheDocument();
    expect(screen.getByText('Minh Tran')).toBeInTheDocument();
  });

  it('toggles FAQ accordion items and displays the closing conversion CTA', async () => {
    const user = userEvent.setup({ delay: null });
    render(<LandingFaq />);

    const question = screen.getByRole('button', {
      name: /how do xp and playable lessons work/i,
    });
    await user.click(question);

    expect(
      screen.getByText(/each cleared lesson grants experience points/i),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: /explore all courses/i }),
    ).toHaveAttribute('href', '/courses');
  });

  it('renders the Home page layout with Hero, LearningLoop, LearnerOutcomes, and LandingFaq', () => {
    render(<Home />);

    expect(
      screen.getByRole('heading', {
        name: /master real skills through playable lessons/i,
      }),
    ).toBeInTheDocument();
    expect(screen.getByTestId('course-showcase-stub')).toBeInTheDocument();
    expect(
      screen.getByRole('heading', {
        name: /how edemy turns practice into proof/i,
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: /built for active learners/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: /frequently asked questions/i }),
    ).toBeInTheDocument();
  });
});
