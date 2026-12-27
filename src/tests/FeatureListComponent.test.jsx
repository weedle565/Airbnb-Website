
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import FeatureListComponent from '../components/general/FeatureListComponent.jsx';

describe('FeatureListComponent', () => {
    it('renders all supplied items', () => {
        const items = [
            'Beautiful mountain views',
            'Private outdoor area',
            'Fully equipped kitchen'
        ];

        render(<FeatureListComponent items={items} />);

        items.forEach((item) => {
            expect(screen.getByText(item)).toBeInTheDocument();
        });
    });

    it('renders each item as a separate list entry', () => {
        const items = ['Feature one', 'Feature two', 'Feature three'];

        const { container } = render(
            <FeatureListComponent items={items} />
        );

        expect(container.querySelectorAll('li')).toHaveLength(3);
    });

    it('renders an empty list when no items are supplied', () => {
        const { container } = render(
            <FeatureListComponent items={[]} />
        );

        expect(container.querySelectorAll('li')).toHaveLength(0);
    });

    it('renders the list using a semantic unordered list', () => {
        render(
            <FeatureListComponent items={['Feature one']} />
        );

        expect(screen.getByRole('list')).toBeInTheDocument();
        expect(screen.getAllByRole('listitem')).toHaveLength(1);
    });
});
