import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import ThemeToggle from '@/components/shared/theme-toggle';

const mockSetTheme = jest.fn();
let mockResolvedTheme = 'dark';

jest.mock('next-themes', () => ({
  useTheme: () => ({
    resolvedTheme: mockResolvedTheme,
    setTheme: mockSetTheme,
  }),
}));

jest.setTimeout(15000);

describe('ThemeToggle', () => {
  beforeEach(() => {
    mockSetTheme.mockClear();
    mockResolvedTheme = 'dark';
  });

  it('switches from dark theme to light theme when clicked', async () => {
    const user = userEvent.setup({ delay: null });
    render(<ThemeToggle />);

    const button = screen.getByRole('button', { name: /toggle color theme/i });
    await user.click(button);

    expect(mockSetTheme).toHaveBeenCalledWith('light');
  });

  it('switches from light theme to dark theme when clicked', async () => {
    mockResolvedTheme = 'light';
    const user = userEvent.setup({ delay: null });
    render(<ThemeToggle />);

    const button = screen.getByRole('button', { name: /toggle color theme/i });
    await user.click(button);

    expect(mockSetTheme).toHaveBeenCalledWith('dark');
  });
});
