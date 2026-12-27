
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, useLocation } from 'react-router-dom';
import ExteriorComponent from '../components/single-usage/ExteriorComponent.jsx';

function LocationDisplay() {
    const location = useLocation();
    return <div data-testid="location">{location.pathname}</div>;
}

function renderExterior() {
    return render(
        <MemoryRouter initialEntries={['/']}>
            <ExteriorComponent />
            <LocationDisplay />
        </MemoryRouter>
    );
}

describe('ExteriorComponent', () => {
    it('renders the exterior image with the correct source and alt text', () => {
        renderExterior();

        const image = screen.getByRole('img', { name: 'exterior' });

        expect(image).toHaveAttribute('src', '/assets/exterior.jpg');
    });

    it('renders the promotional text', () => {
        renderExterior();

        expect(screen.getByText('Peaceful Exterior')).toBeInTheDocument();
        expect(screen.getByText(/Beautiful Garden/)).toBeInTheDocument();
        expect(screen.getByText(/Perfect Fireplace/)).toBeInTheDocument();
    });

    it('marks decorative icons as hidden from assistive technology', () => {
        renderExterior();

        const icons = document.querySelectorAll(
            'img[aria-hidden="true"]'
        );

        expect(icons).toHaveLength(2);

        icons.forEach((icon) => {
            expect(icon).toHaveAttribute('alt', '');
        });
    });

    it('renders the View More link with the correct destination', () => {
        renderExterior();

        expect(
            screen.getByRole('link', { name: 'View More' })
        ).toHaveAttribute('href', '/the-house');
    });

    it('navigates to the house page when View More is clicked', async () => {
        const user = userEvent.setup();

        renderExterior();

        await user.click(
            screen.getByRole('link', { name: 'View More' })
        );

        expect(screen.getByTestId('location'))
            .toHaveTextContent('/the-house');
    });
});
