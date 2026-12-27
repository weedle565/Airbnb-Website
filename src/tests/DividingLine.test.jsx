import { describe, it, expect } from 'vitest';
import { render } from '@testing-library/react';
import DividingLine from '../components/general/DividingLine.jsx';

describe('DividingLine', () => {
    it('renders the dividing line', () => {
        const { container } = render(<DividingLine />);

        const line = container.querySelector('[aria-hidden="true"]');

        expect(line).toBeInTheDocument();
    });

    it('applies the expected styling classes', () => {
        const { container } = render(<DividingLine />);

        const line = container.querySelector('[aria-hidden="true"]');

        expect(line).toHaveClass('w-full', 'h-[2px]', 'bg-[#F0CC9C]');
    });

    it('marks the decorative line as hidden from assistive technology', () => {
        const { container } = render(<DividingLine />);

        const line = container.querySelector('[aria-hidden="true"]');

        expect(line).toHaveAttribute('aria-hidden', 'true');
    });
});