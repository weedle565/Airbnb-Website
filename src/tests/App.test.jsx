import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import App from "../App.jsx";

// Mock page components so we only test App's routing behaviour
vi.mock('../components/pages/LandingPage.jsx', () => ({
    default: () => <div>Landing Page Content</div>
}));

vi.mock('../components/pages/RoomsPage.jsx', () => ({
    default: () => <div>Rooms Page Content</div>
}));

vi.mock('../components/pages/GalleryPage.jsx', () => ({
    default: () => <div>Gallery Page Content</div>
}));

vi.mock('../components/transitions/PageTransition.jsx', () => ({
    default: ({ children }) => <div>{children}</div>
}));

describe('App', () => {

    beforeEach(() => {
        window.history.pushState({}, '', '/');
    });

    it('renders the landing page at the root route', () => {
        render(<App />);

        expect(screen.getByText('Landing Page Content'))
            .toBeInTheDocument();
    });

    it('renders the rooms page at /the-house', () => {
        window.history.pushState({}, '', '/the-house');

        render(<App />);

        expect(screen.getByText('Rooms Page Content'))
            .toBeInTheDocument();
    });

    it('renders the gallery page at /gallery', () => {
        window.history.pushState({}, '', '/gallery');

        render(<App />);

        expect(screen.getByText("Gallery Page Content"))
            .toBeInTheDocument();
    });

    it('does not render the other pages on the landing route', () => {
        render(<App />);

        expect(screen.queryByText('Rooms Page Content'))
            .not.toBeInTheDocument();

        expect(screen.queryByText('Gallery Page Content'))
            .not.toBeInTheDocument();
    });

    it('does not render the other pages on the rooms route', () => {
        window.history.pushState({}, '', '/the-house');

        render(<App />);

        expect(screen.queryByText('Landing Page Content'))
            .not.toBeInTheDocument();

        expect(screen.queryByText('Gallery Page Content'))
            .not.toBeInTheDocument();
    });

    it('does not render the other pages on the gallery route', () => {
        window.history.pushState({}, '', '/gallery');

        render(<App />);

        expect(screen.queryByText('Landing Page Content'))
            .not.toBeInTheDocument();

        expect(screen.queryByText('Rooms Page Content'))
            .not.toBeInTheDocument();
    });

});
