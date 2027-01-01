import { describe, expect, it } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import App from '../App';

const renderAt = (path: string) =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  );

describe('routing and pages', () => {
  it('renders the home hero headline', async () => {
    renderAt('/');
    expect(
      await screen.findByRole('heading', { level: 1, name: /Building Digital\s+Experiences That\s+Move Ideas\s+Forward/i }),
    ).toBeInTheDocument();
  });

  it('renders the about page', async () => {
    renderAt('/about');
    expect(await screen.findByRole('heading', { level: 1, name: /the thing I wanted/i })).toBeInTheDocument();
  });

  it('renders the expertise page with evidence labels', async () => {
    renderAt('/expertise');
    expect(await screen.findByRole('heading', { level: 1, name: /Capability/i })).toBeInTheDocument();
    expect(screen.getByText('Demonstrated', { selector: 'p' })).toBeInTheDocument();
  });

  it('lists all four projects', async () => {
    renderAt('/projects');
    await screen.findByRole('heading', { level: 1, name: /Real work/i });
    expect(screen.getByRole('heading', { level: 2, name: 'NOVA' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: 'Sixora Technologies' })).toBeInTheDocument();
  });

  it('renders a project detail page and its external link', async () => {
    renderAt('/projects/dawn-public-school');
    expect(
      await screen.findByRole('heading', { level: 1, name: 'Dawn Public School' }),
    ).toBeInTheDocument();
    const link = screen.getByRole('link', { name: /Website/i });
    expect(link).toHaveAttribute('href', 'https://dawn-public-school.pages.dev/');
  });

  it('shows the missing-project state for an unknown slug', async () => {
    renderAt('/projects/nope');
    expect(await screen.findByRole('heading', { name: /does not exist/i })).toBeInTheDocument();
  });

  it('renders the journey timeline', async () => {
    renderAt('/journey');
    expect(await screen.findByRole('heading', { level: 1, name: /sequence/i })).toBeInTheDocument();
    expect(screen.getByText('Developing NOVA')).toBeInTheDocument();
  });

  it('renders the 404 page for an unknown route', async () => {
    renderAt('/unknown-route');
    expect(await screen.findByRole('heading', { name: /went missing/i })).toBeInTheDocument();
  });
});

describe('contact form', () => {
  it('shows validation errors and does not submit an empty form', async () => {
    const user = userEvent.setup();
    renderAt('/contact');
    await screen.findByRole('heading', { level: 1, name: /Tell me about the/i });

    await user.click(screen.getByRole('button', { name: /Send message/i }));

    expect(await screen.findByText('Please enter your name.')).toBeInTheDocument();
    expect(screen.getByText('Please enter an email address.')).toBeInTheDocument();
    expect(screen.getByText('Choose the closest project category.')).toBeInTheDocument();
  });

  it('validates the email format after the user types one', async () => {
    const user = userEvent.setup();
    renderAt('/contact');
    await screen.findByRole('heading', { level: 1, name: /Tell me about the/i });

    await user.type(screen.getByLabelText('Name'), 'Sara Khan');
    await user.type(screen.getByLabelText('Email'), 'bad-email');
    await user.click(screen.getByRole('button', { name: /Send message/i }));

    expect(await screen.findByText(/does not look valid/i)).toBeInTheDocument();
  });

  it('reports a delivery failure instead of falsely claiming success', async () => {
    const user = userEvent.setup();
    renderAt('/contact');
    await screen.findByRole('heading', { level: 1, name: /Tell me about the/i });

    await user.type(screen.getByLabelText('Name'), 'Sara Khan');
    await user.type(screen.getByLabelText('Email'), 'sara@example.com');
    await user.selectOptions(screen.getByLabelText('Project category'), 'Web development');
    await user.type(
      screen.getByLabelText('Project description'),
      'I need a school portal with admissions and notices for our district.',
    );
    await user.click(screen.getByRole('button', { name: /Send message/i }));

    await waitFor(() => {
      expect(screen.getByRole('alert')).toHaveTextContent(/not connected to a delivery service yet/i);
    });
  });
});
