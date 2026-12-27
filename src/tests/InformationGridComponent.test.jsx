
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import InformationGridComponent from '../components/general/InformationGridComponent.jsx';

describe('InformationGridComponent', () => {
    const props = {
        title: 'Mountain Views',
        text: 'Enjoy beautiful views of the surrounding mountains.',
        image: 'mountain'
    };

    it('renders the supplied title', () => {
        render(<InformationGridComponent {...props} />);

        expect(
            screen.getByRole('heading', { name: 'Mountain Views' })
        ).toBeInTheDocument();
    });

    it('renders the supplied description', () => {
        render(<InformationGridComponent {...props} />);

        expect(
            screen.getByText('Enjoy beautiful views of the surrounding mountains.')
        ).toBeInTheDocument();
    });

    it('renders the correct image source', () => {
        render(<InformationGridComponent {...props} />);

        const image = document.querySelector('img');

        expect(image).toHaveAttribute(
            'src',
            'assets/svg/mountain.svg'
        );
    });

    it('marks the decorative image as hidden from assistive technology', () => {
        render(<InformationGridComponent {...props} />);

        const image = document.querySelector('img');

        expect(image).toHaveAttribute('alt', '');
        expect(image).toHaveAttribute('aria-hidden', 'true');
    });

    it('renders the decorative divider', () => {
        const { container } = render(
            <InformationGridComponent {...props} />
        );

        const divider = container.querySelector('[aria-hidden="true"]:not(img)');

        expect(divider).toBeInTheDocument();
        expect(divider).toHaveClass('w-3/4', 'h-px', 'bg-[#B8A38B]');
    });
});
