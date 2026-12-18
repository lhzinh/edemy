import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import GameplayPreview from '@/components/shared/gameplay-preview';

jest.setTimeout(30000);

describe('GameplayPreview', () => {
  it('starts at 0 XP and awards +50 XP once when the correct answer is selected', async () => {
    const user = userEvent.setup({ delay: null });
    render(<GameplayPreview />);

    expect(screen.getByText('0 XP')).toBeInTheDocument();

    const correctOption = screen.getByRole('button', {
      name: /filter\(category__slug__iexact=/i,
    });
    await user.click(correctOption);

    expect(screen.getByText('50 XP')).toBeInTheDocument();
    expect(screen.getByText(/lesson cleared/i)).toBeInTheDocument();

    // Selecting the same correct option again does not double-count XP
    await user.click(correctOption);
    expect(screen.getByText('50 XP')).toBeInTheDocument();
  });

  it('shows corrective guidance without awarding XP on an incorrect answer', async () => {
    const user = userEvent.setup({ delay: null });
    render(<GameplayPreview />);

    const wrongOption = screen.getByRole('button', {
      name: /get\(category=slug\)/i,
    });
    await user.click(wrongOption);

    expect(screen.getByText('0 XP')).toBeInTheDocument();
    expect(screen.getByText(/not quite/i)).toBeInTheDocument();
  });

  it('switches between challenge tracks and accumulates XP across cleared lessons', async () => {
    const user = userEvent.setup({ delay: null });
    render(<GameplayPreview />);

    await user.click(
      screen.getByRole('button', {
        name: /filter\(category__slug__iexact=/i,
      }),
    );
    expect(screen.getByText('50 XP')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Next.js' }));
    await user.click(
      screen.getByRole('button', { name: /wrap it in <suspense>/i }),
    );

    expect(screen.getByText('100 XP')).toBeInTheDocument();
  });
});
