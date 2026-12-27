import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import LandingPage from '../components/pages/LandingPage.jsx';
import { propertyFeatures } from '../components/arrays.js';

vi.mock('../components/general/MenuComponent.jsx', () => ({
    default: () => <nav>Navigation</nav>,
}));

vi.mock('../components/single-usage/ExteriorComponent', () => ({
    default: () => <div>Exterior Component</div>,
}));

vi.mock('../components/single-usage/InteriorComponent', () => ({
    default: () => <div>Interior Component</div>,
}));

vi.mock('../components/general/InformationGridComponent', () => ({
    default: ({ title, text }) => (
        <div data-testid="property-feature">
            <h2>{title}</h2>
            <p>{text}</p>
        </div>
    ),
}));

vi.mock('../components/single-usage/WeatherComponent', () => ({
    WeatherComponent: () => <div>Weather Component</div>,
}));

vi.mock('../components/general/FooterComponent.jsx', () => ({
    default: () => <footer>Footer Component</footer>,
}));

vi.mock('../components/transitions/FadeTransition', () => ({
    default: ({ children }) => <div>{children}</div>,
}));

vi.mock('../components/general/DividingLine', () => ({
    default: () => <hr />,
}));

describe('LandingPage', () => {
    beforeEach(() => {
        vi.spyOn(window, 'alert').mockImplementation(() => {});
    });

    it('renders the navigation component', () => {
        render(<LandingPage />);

        expect(screen.getByText('Navigation')).toBeInTheDocument();
    });

    it('renders the property logo', () => {
        render(<LandingPage />);

        const logo = screen.getByRole('img', { name: 'Property Logo' });

        expect(logo).toHaveAttribute('src', '/assets/logo.png');
        expect(logo).toHaveAttribute('loading', 'eager');
    });

    it('renders the interior and exterior sections', () => {
        render(<LandingPage />);

        expect(screen.getByText('Interior Component')).toBeInTheDocument();
        expect(screen.getByText('Exterior Component')).toBeInTheDocument();

        expect(
            screen.getByRole('region', {
                name: 'Information on the interior and exterior of the property',
            })
        ).toBeInTheDocument();
    });

    it('renders all property features', () => {
        render(<LandingPage />);

        const features = screen.getAllByTestId('property-feature');

        expect(features).toHaveLength(propertyFeatures.length);

        propertyFeatures.forEach((feature) => {
            expect(screen.getByRole('heading', {
                name: feature.title,
            })).toBeInTheDocument();
        });
    });

    it('renders the property video with the expected configuration', () => {
        render(<LandingPage />);

        const video = document.querySelector('video');

        expect(video).toBeInTheDocument();
        expect(video.muted).toBe(true);
        expect(video.autoplay).toBe(true);
        expect(video.loop).toBe(true);
        expect(video.playsInline).toBe(true);
        expect(video.controls).toBe(true);

        expect(video.querySelector('source')).toHaveAttribute(
            'src',
            'https://suromvhiy2lbhb8u.public.blob.vercel-storage.com/video.mp4'
        );
    });

    it('renders the weather component', () => {
        render(<LandingPage />);

        expect(screen.getByText('Weather Component')).toBeInTheDocument();
    });

    it('renders the final promotional heading', () => {
        render(<LandingPage />);

        expect(
            screen.getByRole('heading', { name: 'Experience Tranquillity' })
        ).toBeInTheDocument();
    });

    it('renders the booking button', () => {
        render(<LandingPage />);

        expect(
            screen.getByRole('button', { name: 'Book Now' })
        ).toBeInTheDocument();
    });

    it('shows an alert when the booking button is clicked', () => {
        render(<LandingPage />);

        fireEvent.click(screen.getByRole('button', { name: 'Book Now' }));

        expect(window.alert).toHaveBeenCalledWith('Booking clicked');
        expect(window.alert).toHaveBeenCalledOnce();
    });

    it('renders the footer component', () => {
        render(<LandingPage />);

        expect(screen.getByText('Footer Component')).toBeInTheDocument();
    });

    it('renders three dividing lines', () => {
        render(<LandingPage />);

        expect(document.querySelectorAll('hr')).toHaveLength(3);
    });
});
