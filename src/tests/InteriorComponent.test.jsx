
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, useLocation } from 'react-router-dom';
import InteriorComponent from '../components/single-usage/InteriorComponent.jsx';

function LocationDisplay() {
    const location = useLocation();
    return <div data-testid="location">{location.pathname}</div>;
}

function renderInterior() {
    return render(
        <MemoryRouter initialEntries={['/']}>
            <InteriorComponent />
            <LocationDisplay />
        </MemoryRouter>
    );
}

describe('InteriorComponent', () => {
    it('renders the interior image with the correct source and alt text', () => {
        renderInterior();

        const image = screen.getByRole('img', {
            name: 'Image of the houses interior!'
        });

        expect(image).toHaveAttribute('src', '/assets/interior.jpg');
        expect(image).toHaveAttribute('loading', 'lazy');
    });

    it('renders the promotional heading and description', () => {
        renderInterior();

        expect(
            screen.getByRole('heading', { name: 'Cozy Interior' })
        ).toBeInTheDocument();

        expect(screen.getByText(/Fantastic Bedrooms/))
            .toBeInTheDocument();
    });

    it('marks the decorative icon as hidden from assistive technology', () => {
        renderInterior();

        const icon = document.querySelector(
            'img[aria-hidden="true"]'
        );

        expect(icon).toBeInTheDocument();
        expect(icon).toHaveAttribute('alt', '');
        expect(icon).toHaveAttribute('src', '/assets/svg/bed.svg');
    });

    it('renders the View More link with the correct destination', () => {
        renderInterior();

        expect(
            screen.getByRole('link', { name: 'View More' })
        ).toHaveAttribute('href', '/the-house');
    });

    it('navigates to the house page when View More is clicked', async () => {
        const user = userEvent.setup();

        renderInterior();

        await user.click(
            screen.getByRole('link', { name: 'View More' })
        );

        expect(screen.getByTestId('location'))
            .toHaveTextContent('/the-house');
    });
});
