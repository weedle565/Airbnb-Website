
import { describe, it, expect } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import { MemoryRouter, useLocation } from 'react-router-dom';
import userEvent from '@testing-library/user-event';
import FooterComponent from '../components/general/FooterComponent.jsx';

function LocationDisplay() {
    const location = useLocation();
    return <div data-testid="location">{location.pathname}</div>;
}

function renderFooter() {
    return render(
        <MemoryRouter initialEntries={['/']}>
            <FooterComponent />
            <LocationDisplay />
        </MemoryRouter>
    );
}

describe('FooterComponent', () => {
    it('renders the footer', () => {
        renderFooter();

        expect(screen.getByRole('contentinfo')).toBeInTheDocument();
    });

    it('renders the footer logo with the correct image source and alt text', () => {
        renderFooter();

        const logo = screen.getByRole('img', { name: 'Property name' });

        expect(logo).toHaveAttribute('src', '/assets/logo.png');
        expect(logo.closest('a')).toHaveAttribute('href', '/');
    });

    it('renders all footer section headings', () => {
        renderFooter();

        expect(screen.getByRole('heading', { name: 'Explore' }))
            .toBeInTheDocument();

        expect(screen.getByRole('heading', { name: 'Discover' }))
            .toBeInTheDocument();

        expect(screen.getByRole('heading', { name: 'Questions' }))
            .toBeInTheDocument();
    });

    it('renders all footer navigation links with their correct destinations', () => {
        renderFooter();

        const expectedLinks = [
            ['House', '/the-house'],
            ['Gallery', '/gallery'],
            ['Book', '/reserve'],
            ['About', '/the-house'],
            ['Location', '/location'],
            ['Reviews', '/reviews'],
            ['FAQs', '/faq']
        ];

        expectedLinks.forEach(([label, path]) => {
            expect(screen.getByRole('link', { name: label }))
                .toHaveAttribute('href', path);
        });
    });

    it('groups navigation links under the correct section headings', () => {
        renderFooter();

        const footerNav = screen.getByRole('navigation', {
            name: 'Footer navigation'
        });

        const exploreSection = footerNav.querySelector('div');

        expect(within(exploreSection).getByRole('link', {
            name: 'House'
        })).toBeInTheDocument();

        expect(within(exploreSection).getByRole('link', {
            name: 'Gallery'
        })).toBeInTheDocument();

        expect(within(exploreSection).getByRole('link', {
            name: 'Book'
        })).toBeInTheDocument();
    });

    it('navigates to the correct route when a footer link is clicked', async () => {
        const user = userEvent.setup();

        renderFooter();

        await user.click(screen.getByRole('link', { name: 'Gallery' }));

        expect(screen.getByTestId('location'))
            .toHaveTextContent('/gallery');
    });

    it('renders the current year in the copyright notice', () => {
        renderFooter();

        expect(
            screen.getByText(
                `© ${new Date().getFullYear()} Possum Pines. All rights reserved.`
            )
        ).toBeInTheDocument();
    });
});
