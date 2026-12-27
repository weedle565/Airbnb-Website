
import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import CollageComponent, {
    CollageCard,
    IMAGES
} from '../components/single-usage/CollageComponent.jsx';

describe('CollageCard', () => {
    it('renders the supplied image correctly', () => {
        render(
            <CollageCard
                image={IMAGES[0]}
                isActive={false}
            />
        );

        const image = screen.getByRole('img', {
            name: IMAGES[0].alt
        });

        expect(image).toHaveAttribute('src', IMAGES[0].src);
        expect(image).toHaveAttribute('draggable', 'false');
    });

    it('renders the correct accessible label', () => {
        render(
            <CollageCard
                image={IMAGES[0]}
                isActive={false}
            />
        );

        expect(
            screen.getByRole('button', {
                name: 'Bring first property photograph to the front'
            })
        ).toBeInTheDocument();
    });

    it('reflects whether the card is active', () => {
        const { rerender } = render(
            <CollageCard image={IMAGES[0]} isActive={false} />
        );

        const button = screen.getByRole('button');

        expect(button).toHaveAttribute('aria-pressed', 'false');

        rerender(
            <CollageCard image={IMAGES[0]} isActive={true} />
        );

        expect(button).toHaveAttribute('aria-pressed', 'true');
    });

    it('calls onClick when the card is clicked', async () => {
        const user = userEvent.setup();
        const onClick = vi.fn();

        render(
            <CollageCard
                image={IMAGES[0]}
                isActive={false}
                onClick={onClick}
            />
        );

        await user.click(screen.getByRole('button'));

        expect(onClick).toHaveBeenCalledTimes(1);
    });

    it('applies the supplied object position to the image', () => {
        render(
            <CollageCard
                image={IMAGES[0]}
                isActive={false}
            />
        );

        const image = screen.getByRole('img');

        expect(image.getAttribute('style')).toContain(
            'object-position: center'
        );
    });
});

describe('CollageComponent', () => {
    it('renders all three collage cards', () => {
        render(<CollageComponent />);

        const buttons = screen.getAllByRole('button');

        expect(buttons).toHaveLength(3);

        IMAGES.forEach((image) => {
            expect(
                screen.getByRole('img', { name: image.alt })
            ).toBeInTheDocument();
        });
    });

    it('initially places the second image at the front', () => {
        render(<CollageComponent />);

        const buttons = screen.getAllByRole('button');

        expect(buttons[0]).toHaveAttribute('aria-pressed', 'false');
        expect(buttons[1]).toHaveAttribute('aria-pressed', 'true');
        expect(buttons[2]).toHaveAttribute('aria-pressed', 'false');
    });

    it('brings the clicked image to the front', async () => {
        const user = userEvent.setup();

        render(<CollageComponent />);

        await user.click(
            screen.getByRole('button', {
                name: 'Bring first property photograph to the front'
            })
        );

        expect(
            screen.getByRole('button', {
                name: 'Bring first property photograph to the front'
            })
        ).toHaveAttribute('aria-pressed', 'true');

        expect(
            screen.getByRole('button', {
                name: 'Bring second property photograph to the front'
            })
        ).toHaveAttribute('aria-pressed', 'false');
    });

    it('updates the stacking order when a different image is selected', async () => {
        const user = userEvent.setup();

        render(<CollageComponent />);

        const firstCard = screen.getByRole('button', {
            name: 'Bring first property photograph to the front'
        });

        const secondCard = screen.getByRole('button', {
            name: 'Bring second property photograph to the front'
        });

        expect(firstCard).toHaveClass('z-10');
        expect(secondCard).toHaveClass('z-30');

        await user.click(firstCard);

        expect(firstCard).toHaveClass('z-30');
        expect(secondCard).toHaveClass('z-10');
    });

    it('provides an accessible section label', () => {
        render(<CollageComponent />);

        expect(
            screen.getByRole('region', {
                name: 'Featured property photographs'
            })
        ).toBeInTheDocument();
    });
});
