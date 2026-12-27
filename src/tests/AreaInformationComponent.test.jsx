
import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import AreaInformationComponent from '../components/general/AreaInformationComponent.jsx';

// Mock the animation wrapper so tests focus on component behaviour.
vi.mock('../components/transitions/FadeTransition.jsx', () => ({
    default: ({ children, className }) => (
        <div className={className}>{children}</div>
    )
}));

describe('AreaInformationComponent', () => {
    const props = {
        title: 'The Surrounding Area',
        primaryText: 'Explore the beautiful local scenery.',
        secondaryText: 'There is plenty to discover nearby.',
        image1: 'mountains',
        image2: 'forest',
        image3: 'lake',
        alt: 'Local scenery',
        features: ['Mountain walks', 'Local attractions', 'Scenic views']
    };

    it('renders the supplied title and text', () => {
        render(<AreaInformationComponent {...props} />);

        expect(
            screen.getByRole('heading', { name: 'The Surrounding Area' })
        ).toBeInTheDocument();

        expect(
            screen.getByText('Explore the beautiful local scenery.')
        ).toBeInTheDocument();

        expect(
            screen.getByText('There is plenty to discover nearby.')
        ).toBeInTheDocument();
    });

    it('renders all supplied features', () => {
        render(<AreaInformationComponent {...props} />);

        props.features.forEach((feature) => {
            expect(screen.getByText(feature)).toBeInTheDocument();
        });
    });

    it('renders all supplied images with the correct paths and alt text', () => {
        render(<AreaInformationComponent {...props} />);

        const images = screen.getAllByRole('img');

        expect(images).toHaveLength(3);

        expect(images[0]).toHaveAttribute(
            'src',
            '/assets/images/mountains.webp'
        );
        expect(images[1]).toHaveAttribute(
            'src',
            '/assets/images/forest.webp'
        );
        expect(images[2]).toHaveAttribute(
            'src',
            '/assets/images/lake.webp'
        );

        images.forEach((image) => {
            expect(image).toHaveAttribute('alt', 'Local scenery');
        });
    });

    it('does not render images when their props are missing', () => {
        render(
            <AreaInformationComponent
                {...props}
                image1="mountains"
                image2={undefined}
                image3={undefined}
            />
        );

        expect(screen.getAllByRole('img')).toHaveLength(1);
    });

    it('calls onImageClick with the clicked image identifier', () => {
        const onImageClick = vi.fn();

        render(
            <AreaInformationComponent
                {...props}
                onImageClick={onImageClick}
            />
        );

        fireEvent.click(screen.getAllByAltText('Local scenery')[0]);

        expect(onImageClick).toHaveBeenCalledTimes(1);
        expect(onImageClick).toHaveBeenCalledWith('mountains');
    });

    it('does not throw when onImageClick is not supplied', () => {
        render(<AreaInformationComponent {...props} />);

        expect(() => {
            fireEvent.click(screen.getAllByAltText('Local scenery')[0]);
        }).not.toThrow();
    });
});
