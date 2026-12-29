import { act, fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import App from './App';

describe('Chirag Reshi Portfolio', () => {
  it('renders hero heading and primary CTA', () => {
    render(<App />);
    expect(screen.getByRole('heading', { name: 'Chirag Reshi' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /explore my work/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Chirag Reshi on GitHub' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Chirag Reshi on LinkedIn' })).toBeInTheDocument();
  });

  it('opens and closes project case study dialog with Escape', async () => {
    const user = userEvent.setup();
    render(<App />);

    const projectsSection = screen.getByRole('region', { name: 'Featured Work' });
    expect(within(projectsSection).getAllByRole('article')).toHaveLength(3);
    expect(within(projectsSection).queryByText('2026')).not.toBeInTheDocument();
    expect(within(projectsSection).queryByText('2023')).not.toBeInTheDocument();
    expect(within(projectsSection).queryByText('Featured')).not.toBeInTheDocument();

    await user.click(
      screen.getByRole('button', { name: /view details for movies recommendation system/i }),
    );
    expect(screen.getByRole('dialog')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /open repository/i })).toHaveAttribute(
      'href',
      'https://github.com/ChiragReshi/Movies-Recommendation-System',
    );
    expect(
      screen.queryByRole('link', { name: /Movies-ChiragReshi-Movies-Recommendation/i }),
    ).not.toBeInTheDocument();

    await user.keyboard('{Escape}');
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('renders contact actions with the profile links', () => {
    render(<App />);
    expect(screen.getByRole('button', { name: 'Copy email address' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'LinkedIn' })).toHaveAttribute(
      'href',
      'https://www.linkedin.com/in/chirag-reshi-295915169',
    );
    expect(screen.getByRole('link', { name: 'GitHub' })).toHaveAttribute(
      'href',
      'https://github.com/ChiragReshi',
    );
  });

  it('gives different feedback for left and right clicks on background characters', async () => {
    render(<App />);
    const ninja = screen.getByRole('button', {
      name: 'Interactive cartoon ninja with left or right click',
    });

    fireEvent.click(ninja);
    expect(screen.getByText('Hiya! 🥷')).toBeInTheDocument();

    const contextMenu = new MouseEvent('contextmenu', { bubbles: true, cancelable: true });
    act(() => {
      ninja.dispatchEvent(contextMenu);
    });
    expect(contextMenu.defaultPrevented).toBe(true);
    expect(await screen.findByText('Shadow mode!')).toBeInTheDocument();
  });

  it('opens command palette and filters commands', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('button', { name: /open command palette/i }));
    const input = screen.getByRole('textbox', { name: /search commands/i });
    expect(input).toBeInTheDocument();

    await user.type(input, 'github');
    expect(screen.getByRole('button', { name: /open github/i })).toBeInTheDocument();

    await user.keyboard('{Escape}');
    expect(screen.queryByRole('dialog', { name: /command palette/i })).not.toBeInTheDocument();
  });
});
