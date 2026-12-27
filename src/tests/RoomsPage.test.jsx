
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import RoomsPage from '../components/pages/RoomsPage.jsx';
import * as arrays from '../components/arrays.js';

// Resolve an image's index whether its image set is an array or object.
function getImageIndex(imageSet, imageIdentifier) {
    if (Array.isArray(imageSet)) {
        return imageSet.findIndex(
            item =>
                item === imageIdentifier ||
                item?.id === imageIdentifier ||
                item?.src?.includes(imageIdentifier)
        );
    }

    return Object.keys(imageSet).indexOf(imageIdentifier);
}

vi.mock('../components/general/MenuComponent.jsx', () => ({
    default: () => <nav>Navigation</nav>,
}));

vi.mock('../components/general/FooterComponent.jsx', () => ({
    default: () => <footer>Footer</footer>,
}));

vi.mock('../components/general/InformationGridComponent.jsx', () => ({
    default: ({ title }) => (
        <div data-testid="property-feature">{title}</div>
    ),
}));

vi.mock('../components/single-usage/DownwardsGridComponent', () => ({
    default: ({ title, subs, onClick }) => (
        <button type="button" onClick={onClick}>
            {title}: {subs}
        </button>
    ),
}));

vi.mock('../components/general/FeatureListComponent', () => ({
    default: ({ items }) => (
        <ul data-testid="feature-list">
            {items.map((item, index) => (
                <li key={index}>{item}</li>
            ))}
        </ul>
    ),
}));

vi.mock('../components/transitions/FadeTransition', () => ({
    default: ({ children }) => <div>{children}</div>,
}));

vi.mock('../components/general/DividingLine', () => ({
    default: () => <hr />,
}));

vi.mock('../components/general/AreaInformationComponent', () => ({
    default: ({ title, features, onImageClick, image3 }) => (
        <section aria-label={title}>
            <h2>{title}</h2>
            <button
                type="button"
                onClick={() => onImageClick(image3)}
            >
                Select {title} image
            </button>
            <ul>
                {features.map((item, index) => (
                    <li key={index}>{item}</li>
                ))}
            </ul>
        </section>
    ),
}));

vi.mock('../components/single-usage/FullScreenImageComponentWithoutWeirdLists', () => ({
    default: ({ imageList, id, onClose }) => (
        <div role="dialog" aria-label="Fullscreen image viewer">
            <span data-testid="selected-image-index">{id}</span>
            <span data-testid="selected-image-set">
                {Object.keys(imageList).join(',')}
            </span>
            <button type="button" onClick={onClose}>
                Close viewer
            </button>
        </div>
    ),
}));

describe('RoomsPage', () => {
    beforeEach(() => {
        document.body.style.overflow = '';
    });

    afterEach(() => {
        document.body.style.overflow = '';
    });

    it('renders the navigation and footer', () => {
        render(<RoomsPage />);

        expect(screen.getByText('Navigation')).toBeInTheDocument();
        expect(screen.getByText('Footer')).toBeInTheDocument();
    });

    it('renders the main property image', () => {
        render(<RoomsPage />);

        const image = screen.getByRole('img', {
            name: 'Wine in front of the lit fireplace',
        });

        expect(image).toHaveAttribute('src', '/assets/images/image17.webp');
        expect(image).toHaveAttribute('loading', 'eager');
    });

    it('renders the property capacity information', () => {
        render(<RoomsPage />);

        expect(screen.getAllByText('8 Guests')).toHaveLength(1);
        expect(screen.getAllByText('4 Bedrooms')).toHaveLength(1);
        expect(screen.getAllByText('4 Bathrooms')).toHaveLength(1);
    });

    it('renders all property features', () => {
        render(<RoomsPage />);

        expect(screen.getAllByTestId('property-feature')).toHaveLength(
            arrays.propertyFeatures.length
        );

        arrays.propertyFeatures.forEach((feature) => {
            expect(screen.getByText(feature.title)).toBeInTheDocument();
        });
    });

    it('renders the three interior images', () => {
        render(<RoomsPage />);

        expect(screen.getByRole('img', {
            name: 'Spacious property interior',
        })).toHaveAttribute('src', '/assets/images/image18.webp');

        const interiorImages = screen.getAllByRole('img', {
            name: 'Property interior',
        });

        expect(interiorImages).toHaveLength(2);
        expect(interiorImages[0]).toHaveAttribute('src', '/assets/images/image15.webp');
        expect(interiorImages[1]).toHaveAttribute('src', '/assets/images/image16.webp');
    });

    it('renders the kitchen, living space and dining sections', () => {
        render(<RoomsPage />);

        expect(screen.getByRole('button', {
            name: /Kitchen: Perfect equipped kitchen/,
        })).toBeInTheDocument();

        expect(screen.getByRole('button', {
            name: /Living Space: The perfect relaxation spot/,
        })).toBeInTheDocument();

        expect(screen.getByRole('button', {
            name: /Dining: Perfect for feasting/,
        })).toBeInTheDocument();
    });

    it('renders the guest rooms and garden sections', () => {
        render(<RoomsPage />);

        expect(screen.getByRole('region', {
            name: 'Guest Rooms',
        })).toBeInTheDocument();

        expect(screen.getByRole('region', {
            name: 'Garden',
        })).toBeInTheDocument();
    });

    it('renders the floor plan', () => {
        render(<RoomsPage />);

        expect(screen.getByRole('heading', {
            name: 'Floor Plan',
        })).toBeInTheDocument();

        expect(screen.getByRole('img', {
            name: 'Floorplan of the property',
        })).toHaveAttribute('src', '/assets/images/floorplan.png');
    });

    it('renders the essentials, leisure, rest and kitchen feature sections', () => {
        render(<RoomsPage />);

        expect(screen.getByRole('heading', { name: 'Essentials' })).toBeInTheDocument();
        expect(screen.getByRole('heading', { name: 'Leisure' })).toBeInTheDocument();
        expect(screen.getByRole('heading', { name: 'Rest' })).toBeInTheDocument();
        expect(screen.getByRole('heading', { name: 'Kitchen' })).toBeInTheDocument();

        expect(screen.getAllByTestId('feature-list')).toHaveLength(4);
    });

    it('opens the fullscreen viewer with the correct kitchen image set', () => {
        render(<RoomsPage />);

        fireEvent.click(screen.getByRole('button', {
            name: /Kitchen:/,
        }));

        expect(screen.getByRole('dialog', {
            name: 'Fullscreen image viewer',
        })).toBeInTheDocument();

        expect(screen.getByTestId('selected-image-set')).toHaveTextContent(
            Object.keys(arrays.gridImages).join(',')
        );

        expect(screen.getByTestId('selected-image-index')).toHaveTextContent(
            String(getImageIndex(arrays.gridImages, 'image13'))
        );
    });

    it('opens the fullscreen viewer with the correct living space image set', () => {
        render(<RoomsPage />);

        fireEvent.click(screen.getByRole('button', {
            name: /Living Space:/,
        }));

        expect(screen.getByTestId('selected-image-set')).toHaveTextContent(
            Object.keys(arrays.gridImages).join(',')
        );

        expect(screen.getByTestId('selected-image-index')).toHaveTextContent(
            String(getImageIndex(arrays.gridImages, 'image10'))
        );
    });

    it('opens the fullscreen viewer with the correct dining image set', () => {
        render(<RoomsPage />);

        fireEvent.click(screen.getByRole('button', {
            name: /Dining:/,
        }));

        expect(screen.getByTestId('selected-image-index')).toHaveTextContent(
            String(getImageIndex(arrays.gridImages, 'image11'))
        );
    });

    it('opens the fullscreen viewer with the bedroom image set', () => {
        render(<RoomsPage />);

        fireEvent.click(screen.getByRole('button', {
            name: 'Select Guest Rooms image',
        }));

        expect(screen.getByTestId('selected-image-set')).toHaveTextContent(
            Object.keys(arrays.roomImages).join(',')
        );

        expect(screen.getByTestId('selected-image-index')).toHaveTextContent(
            String(getImageIndex(arrays.roomImages, 'image3'))
        );
    });

    it('opens the fullscreen viewer with the garden image set', () => {
        render(<RoomsPage />);

        fireEvent.click(screen.getByRole('button', {
            name: 'Select Garden image',
        }));

        expect(screen.getByTestId('selected-image-set')).toHaveTextContent(
            Object.keys(arrays.gardenImages).join(',')
        );

        expect(screen.getByTestId('selected-image-index')).toHaveTextContent(
            String(getImageIndex(arrays.gardenImages, 'image19'))
        );
    });

    it('locks body scrolling while the fullscreen viewer is open', () => {
        render(<RoomsPage />);

        fireEvent.click(screen.getByRole('button', {
            name: /Kitchen:/,
        }));

        expect(document.body.style.overflow).toBe('hidden');
    });

    it('closes the fullscreen viewer when Escape is pressed', () => {
        render(<RoomsPage />);

        fireEvent.click(screen.getByRole('button', {
            name: /Kitchen:/,
        }));

        expect(screen.getByRole('dialog')).toBeInTheDocument();

        fireEvent.keyDown(window, { key: 'Escape' });

        expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
        expect(document.body.style.overflow).toBe('');
    });

    it('closes the fullscreen viewer when its close callback is called', () => {
        render(<RoomsPage />);

        fireEvent.click(screen.getByRole('button', {
            name: /Kitchen:/,
        }));

        fireEvent.click(screen.getByRole('button', {
            name: 'Close viewer',
        }));

        expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
        expect(document.body.style.overflow).toBe('');
    });

    it('restores the previous body overflow value when the viewer closes', () => {
        document.body.style.overflow = 'auto';

        render(<RoomsPage />);

        fireEvent.click(screen.getByRole('button', {
            name: /Kitchen:/,
        }));

        expect(document.body.style.overflow).toBe('hidden');

        fireEvent.keyDown(window, { key: 'Escape' });

        expect(document.body.style.overflow).toBe('auto');
    });
});
