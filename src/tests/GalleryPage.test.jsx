import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import GalleryPage from '../components/pages/GalleryPage.jsx';

vi.mock('../components/general/MenuComponent.jsx', () => ({
    default: () => <nav>Navigation</nav>,
}));

vi.mock('../components/general/FooterComponent.jsx', () => ({
    default: () => <footer>Footer</footer>,
}));

vi.mock('../components/single-usage/CollageComponent', () => ({
    default: () => <div>Collage Component</div>,
}));

vi.mock('../components/general/GalleryComponent.jsx', () => ({
    default: ({ set }) => (
        <div data-testid="gallery-component">
            {Object.entries(set).map(([key, src]) => (
                <img key={key} src={src} alt={key} />
            ))}
        </div>
    ),
}));

vi.mock('../components/transitions/FadeTransition', () => ({
    default: ({ children }) => <div>{children}</div>,
}));

vi.mock('../components/general/DividingLine', () => ({
    default: () => <hr />,
}));

describe('GalleryPage', () => {
    const renderPage = () =>
        render(
            <MemoryRouter>
                <GalleryPage />
            </MemoryRouter>
        );

    it('renders the navigation component', () => {
        renderPage();

        expect(screen.getByText('Navigation')).toBeInTheDocument();
    });

    it('renders the gallery heading and introduction', () => {
        renderPage();

        expect(
            screen.getByRole('heading', { name: 'Gallery' })
        ).toBeInTheDocument();

        expect(
            screen.getByText(
                'Explore the beautiful interiors and peaceful surroundings of the property.'
            )
        ).toBeInTheDocument();
    });

    it('renders the collage component', () => {
        renderPage();

        expect(screen.getByText('Collage Component')).toBeInTheDocument();
    });

    it('renders the Book Now link pointing to the homepage', () => {
        renderPage();

        expect(
            screen.getByRole('link', { name: 'Book Now' })
        ).toHaveAttribute('href', '/');
    });

    it('renders all gallery sections', () => {
        renderPage();

        expect(screen.getByText('Bedrooms')).toBeInTheDocument();
        expect(screen.getByText('Living Spaces')).toBeInTheDocument();
        expect(screen.getByText('The Peaceful Garden')).toBeInTheDocument();

        expect(
            screen.getByText('The perfect place to rest')
        ).toBeInTheDocument();

        expect(
            screen.getByText('The perfect place to relax')
        ).toBeInTheDocument();

        expect(
            screen.getByText('The perfect place to unwind')
        ).toBeInTheDocument();
    });

    it('renders four gallery components', () => {
        renderPage();

        expect(screen.getAllByTestId('gallery-component')).toHaveLength(4);
    });

    it('passes the correct image sets to each gallery component', () => {
        renderPage();

        const galleries = screen.getAllByTestId('gallery-component');

        const expectedImageSets = [
            {
                tall: '/assets/images/image14.webp',
                tallTop: '/assets/images/image3.webp',
                tallBottom: '/assets/images/image6.webp',
                tallR: '/assets/images/image7.webp',
            },
            {
                tall: '/assets/images/image18.webp',
                tallTop: '/assets/images/image11.webp',
                tallBottom: '/assets/images/image10.webp',
                tallR: '/assets/images/image15.webp',
            },
            {
                tall: '/assets/images/image9.webp',
                tallTop: '/assets/images/image19.webp',
                tallBottom: '/assets/images/image1.webp',
                tallR: '/assets/images/image21.webp',
            },
            {
                tall: '/assets/images/image1.webp',
                tallTop: '/assets/images/image23.webp',
                tallBottom: '/assets/images/image22.webp',
                tallR: '/assets/images/image24.webp',
            },
        ];

        galleries.forEach((gallery, index) => {
            const images = gallery.querySelectorAll('img');

            expect(images).toHaveLength(4);

            Object.entries(expectedImageSets[index]).forEach(([key, src]) => {
                expect(
                    gallery.querySelector(`img[alt="${key}"]`)
                ).toHaveAttribute('src', src);
            });
        });
    });

    it('renders two dividing lines', () => {
        renderPage();

        expect(document.querySelectorAll('hr')).toHaveLength(2);
    });

    it('renders the footer component', () => {
        renderPage();

        expect(screen.getByText('Footer')).toBeInTheDocument();
    });
});
