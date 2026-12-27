
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import GalleryComponent from '../components/general/GalleryComponent.jsx';

// Mock the fullscreen viewer to isolate gallery behaviour.
vi.mock('../components/single-usage/FullScreenImageComponent', () => ({
    default: ({ id, onClose }) => (
        <div role="dialog" aria-label="Fullscreen image">
            <p data-testid="selected-image">{id}</p>
            <button onClick={onClose}>Close fullscreen</button>
        </div>
    )
}));

describe('GalleryComponent', () => {
    const imageSet = {
        tall: '/assets/images/tall.webp',
        tallTop: '/assets/images/tall-top.webp',
        tallBottom: '/assets/images/tall-bottom.webp',
        tallR: '/assets/images/tall-right.webp'
    };

    beforeEach(() => {
        document.body.style.overflow = 'auto';
    });

    afterEach(() => {
        document.body.style.overflow = '';
        vi.restoreAllMocks();
    });

    it('renders all four gallery images', () => {
        render(<GalleryComponent set={imageSet} />);

        const images = screen.getAllByRole('img');

        expect(images).toHaveLength(4);

        expect(images[0]).toHaveAttribute('src', imageSet.tall);
        expect(images[1]).toHaveAttribute('src', imageSet.tallTop);
        expect(images[2]).toHaveAttribute('src', imageSet.tallBottom);
        expect(images[3]).toHaveAttribute('src', imageSet.tallR);
    });

    it('renders each image with its corresponding accessible label', () => {
        render(<GalleryComponent set={imageSet} />);

        expect(screen.getByRole('button', {
            name: 'View larger image: Description of the main photograph'
        })).toBeInTheDocument();

        expect(screen.getByRole('button', {
            name: 'View larger image: Description of the upper photograph'
        })).toBeInTheDocument();

        expect(screen.getByRole('button', {
            name: 'View larger image: Description of the lower photograph'
        })).toBeInTheDocument();

        expect(screen.getByRole('button', {
            name: 'View larger image: Description of the right photograph'
        })).toBeInTheDocument();
    });

    it('opens the fullscreen viewer with the selected image', async () => {
        const user = userEvent.setup();

        render(<GalleryComponent set={imageSet} />);

        await user.click(screen.getByRole('button', {
            name: 'View larger image: Description of the upper photograph'
        }));

        expect(screen.getByRole('dialog', {
            name: 'Fullscreen image'
        })).toBeInTheDocument();

        expect(screen.getByTestId('selected-image'))
            .toHaveTextContent('tallTop');
    });

    it('opens the correct fullscreen image for each gallery image', async () => {
        const user = userEvent.setup();

        render(<GalleryComponent set={imageSet} />);

        const imageOptions = [
            ['Description of the main photograph', 'tall'],
            ['Description of the upper photograph', 'tallTop'],
            ['Description of the lower photograph', 'tallBottom'],
            ['Description of the right photograph', 'tallR']
        ];

        for (const [alt, id] of imageOptions) {
            await user.click(screen.getByRole('button', {
                name: `View larger image: ${alt}`
            }));

            expect(screen.getByTestId('selected-image'))
                .toHaveTextContent(id);

            await user.click(screen.getByRole('button', {
                name: 'Close fullscreen'
            }));
        }
    });

    it('closes the fullscreen viewer when Escape is pressed', async () => {
        const user = userEvent.setup();

        render(<GalleryComponent set={imageSet} />);

        await user.click(screen.getByRole('button', {
            name: 'View larger image: Description of the main photograph'
        }));

        expect(screen.getByRole('dialog')).toBeInTheDocument();

        await user.keyboard('{Escape}');

        expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    });

    it('disables background scrolling while the fullscreen viewer is open', async () => {
        const user = userEvent.setup();

        render(<GalleryComponent set={imageSet} />);

        await user.click(screen.getByRole('button', {
            name: 'View larger image: Description of the main photograph'
        }));

        expect(document.body.style.overflow).toBe('hidden');
    });

    it('restores background scrolling when the fullscreen viewer closes', async () => {
        const user = userEvent.setup();

        render(<GalleryComponent set={imageSet} />);

        await user.click(screen.getByRole('button', {
            name: 'View larger image: Description of the main photograph'
        }));

        await user.click(screen.getByRole('button', {
            name: 'Close fullscreen'
        }));

        expect(document.body.style.overflow).toBe('auto');
    });

    it('restores background scrolling when the component unmounts', async () => {
        const user = userEvent.setup();

        const { unmount } = render(
            <GalleryComponent set={imageSet} />
        );

        await user.click(screen.getByRole('button', {
            name: 'View larger image: Description of the main photograph'
        }));

        expect(document.body.style.overflow).toBe('hidden');

        unmount();

        expect(document.body.style.overflow).toBe('auto');
    });
});
