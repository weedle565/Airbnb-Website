
import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, useLocation } from 'react-router-dom';
import MenuComponent from '../components/general/MenuComponent.jsx';

// Displays the current route so we can verify navigation.
function LocationDisplay() {
    const location = useLocation();

    return <div data-testid="location">{location.pathname}</div>;
}

function renderMenu(initialRoute = '/') {
    return render(
        <MemoryRouter initialEntries={[initialRoute]}>
            <MenuComponent />
            <LocationDisplay />
        </MemoryRouter>
    );
}

afterEach(() => {
    vi.restoreAllMocks();
});

describe('MenuComponent', () => {
    it('renders the main navigation and its links', () => {
        renderMenu();

        expect(
            screen.getByRole('navigation', { name: 'Main navigation' })
        ).toBeInTheDocument();

        expect(screen.getByRole('link', { name: 'Go to homepage' }))
            .toHaveAttribute('href', '/');

        expect(screen.getAllByRole('link', { name: 'Explore' }).length)
            .toBeGreaterThan(0);

        expect(screen.getAllByRole('link', { name: 'Gallery' }).length)
            .toBeGreaterThan(0);
    });

    it('starts with the mobile navigation closed', () => {
        renderMenu();

        const menuButton = screen.getByRole('button', {
            name: 'Open navigation menu'
        });

        expect(menuButton).toHaveAttribute('aria-expanded', 'false');
        expect(screen.queryByRole('navigation', {
            name: 'Mobile navigation'
        })).not.toBeInTheDocument();

        expect(document.getElementById('mobile-navigation'))
            .not.toBeInTheDocument();
    });

    it('opens and closes the mobile navigation', async () => {
        const user = userEvent.setup();

        renderMenu();

        await user.click(
            screen.getByRole('button', { name: 'Open navigation menu' })
        );

        expect(
            screen.getByRole('button', { name: 'Close navigation menu' })
        ).toHaveAttribute('aria-expanded', 'true');

        expect(document.getElementById('mobile-navigation'))
            .toBeInTheDocument();

        await user.click(
            screen.getByRole('button', { name: 'Close navigation menu' })
        );

        expect(
            screen.getByRole('button', { name: 'Open navigation menu' })
        ).toHaveAttribute('aria-expanded', 'false');

        expect(document.getElementById('mobile-navigation'))
            .not.toBeInTheDocument();
    });

    it('closes the mobile navigation after selecting a page', async () => {
        const user = userEvent.setup();

        renderMenu();

        await user.click(
            screen.getByRole('button', { name: 'Open navigation menu' })
        );

        const mobileMenu = document.getElementById('mobile-navigation');

        await user.click(
            within(mobileMenu).getByRole('link', { name: 'Gallery' })
        );

        expect(screen.getByTestId('location'))
            .toHaveTextContent('/gallery');

        expect(document.getElementById('mobile-navigation'))
            .not.toBeInTheDocument();
    });

    it('navigates to the homepage and closes the mobile menu', async () => {
        const user = userEvent.setup();

        renderMenu('/gallery');

        await user.click(
            screen.getByRole('button', { name: 'Open navigation menu' })
        );

        await user.click(
            screen.getByRole('link', { name: 'Go to homepage' })
        );

        expect(screen.getByTestId('location'))
            .toHaveTextContent('/');

        expect(document.getElementById('mobile-navigation'))
            .not.toBeInTheDocument();
    });

    it('highlights the active navigation link', () => {
        renderMenu('/the-house');

        expect(screen.getByRole('link', { name: 'Explore' }))
            .toHaveClass('bg-[#E8C9A5]');
    });

    it('closes the mobile menu and triggers the reservation action', async () => {
        const user = userEvent.setup();
        const alertSpy = vi.spyOn(window, 'alert')
            .mockImplementation(() => {});

        renderMenu();

        await user.click(
            screen.getByRole('button', { name: 'Open navigation menu' })
        );

        const mobileMenu = document.getElementById('mobile-navigation');

        await user.click(
            within(mobileMenu).getByRole('button', { name: 'Reserve' })
        );

        expect(alertSpy).toHaveBeenCalledWith('reserve');

        expect(document.getElementById('mobile-navigation'))
            .not.toBeInTheDocument();
    });
});
