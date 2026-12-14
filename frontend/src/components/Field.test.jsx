import { render, screen, fireEvent } from '@testing-library/react';
import { vi } from 'vitest';
import Field from './Field.jsx';

describe('Field', () => {
  it('shows the label and the value', () => {
    render(<Field label="Email" name="email" value="a@b.com" onChange={() => {}} />);
    expect(screen.getByLabelText('Email')).toHaveValue('a@b.com');
  });

  it('adds a star to the label when required', () => {
    render(<Field label="Email" name="email" value="" onChange={() => {}} required />);
    expect(screen.getByLabelText('Email *')).toBeRequired();
  });

  it('renders a textarea when textarea is true', () => {
    render(<Field label="Message" name="message" value="" onChange={() => {}} textarea />);
    expect(screen.getByLabelText('Message').tagName).toBe('TEXTAREA');
  });

  it('calls onChange when the user types', () => {
    const onChange = vi.fn();
    render(<Field label="Name" name="name" value="" onChange={onChange} />);
    fireEvent.change(screen.getByLabelText('Name'), { target: { value: 'Sam' } });
    expect(onChange).toHaveBeenCalledTimes(1);
  });
});
