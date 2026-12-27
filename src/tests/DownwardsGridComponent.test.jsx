
import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import DownwardsGridsComponent from '../components/single-usage/DownwardsGridComponent.jsx';

describe('DownwardsGridsComponent', () => {
    const props = {
        image: '/assets/images/exterior.webp',
        title: 'Explore the Outdoors',
        subs: 'Discover the beautiful surrounding landscape.'
    };

    it('renders the supplied title', () => {
        render(<DownwardsGridsComponent {...props} />);

        expect(
            screen.getByRole('heading', { name: 'Explore the Outdoors' })
        ).toBeInTheDocument();
    });

    it('renders the supplied description', () => {
        render(<DownwardsGridsComponent {...props} />);

        expect(
            screen.getByText('Discover the beautiful surrounding landscape.')
        ).toBeInTheDocument();
    });

    it('renders the supplied image', () => {
        render(<DownwardsGridsComponent {...props} />);

        const image = screen.getByRole('img', { name: 'Image' });

        expect(image).toHaveAttribute(
            'src',
            '/assets/images/exterior.webp'
        );
    });

    it('calls onClick when the component is clicked', () => {
        const onClick = vi.fn();

        const { container } = render(
            <DownwardsGridsComponent {...props} onClick={onClick} />
        );

        fireEvent.click(container.firstChild);

        expect(onClick).toHaveBeenCalledTimes(1);
    });

    it('does not throw when onClick is not supplied', () => {
        const { container } = render(
            <DownwardsGridsComponent {...props} />
        );

        expect(() => {
            fireEvent.click(container.firstChild);
        }).not.toThrow();
    });
});
