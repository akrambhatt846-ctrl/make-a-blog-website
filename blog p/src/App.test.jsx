import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';

describe('Blog CRUD experience', () => {
  it('creates, edits, and deletes posts', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.type(screen.getByLabelText(/title/i), 'New article');
    await user.type(screen.getByLabelText(/content/i), 'A fresh blog entry');
    await user.click(screen.getByRole('button', { name: /publish post/i }));

    expect(screen.getByText('New article')).toBeInTheDocument();

    await user.click(screen.getAllByRole('button', { name: /edit/i })[1]);
    await user.clear(screen.getByLabelText(/title/i));
    await user.type(screen.getByLabelText(/title/i), 'Updated article');
    await user.click(screen.getByRole('button', { name: /update post/i }));

    expect(screen.getByText('Updated article')).toBeInTheDocument();

    await user.click(screen.getAllByRole('button', { name: /delete/i })[1]);
    expect(screen.queryByText('Updated article')).not.toBeInTheDocument();
  });
});
