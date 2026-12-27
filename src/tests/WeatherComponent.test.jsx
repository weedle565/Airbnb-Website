import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import {WeatherComponent} from "../components/single-usage/WeatherComponent.jsx";

// Mock weather response
const mockWeatherData = {
    current: {
        temperature_2m: 21.6,
        weather_code: 0,
        is_day: 1,
    },
    daily: {
        time: [
            '2026-12-26',
            '2026-12-27',
            '2026-12-28',
        ],
        weather_code: [0, 2, 61],
        temperature_2m_max: [25.4, 23.2, 20.8],
        temperature_2m_min: [14.2, 15.6, 12.3],
    },
};

describe('WeatherComponent', () => {
    beforeEach(() => {
        vi.stubGlobal('fetch', vi.fn());
    });

    afterEach(() => {
        vi.unstubAllGlobals();
    });

    it('shows a loading message while fetching weather', () => {
        fetch.mockReturnValue(new Promise(() => {}));

        render(<WeatherComponent />);

        expect(screen.getByText('Loading weather...')).toBeInTheDocument();
        expect(screen.getByLabelText('Bowral weather forecast')).toBeInTheDocument();
    });

    it('renders current weather after a successful request', async () => {
        fetch.mockResolvedValue({
            ok: true,
            json: async () => mockWeatherData,
        });

        render(<WeatherComponent />);

        expect(await screen.findByText('Bowral')).toBeInTheDocument();
        expect(screen.getByText('Current weather')).toBeInTheDocument();
        expect(screen.getByText('22°C')).toBeInTheDocument();
        expect(screen.getByText('clear sky')).toBeInTheDocument();
    });

    it('renders the daily forecast', async () => {
        fetch.mockResolvedValue({
            ok: true,
            json: async () => mockWeatherData,
        });

        render(<WeatherComponent />);

        expect(await screen.findByText('Saturday')).toBeInTheDocument();
        expect(screen.getByText('Sunday')).toBeInTheDocument();
        expect(screen.getByText('Monday')).toBeInTheDocument();

        expect(screen.getByText('25°')).toBeInTheDocument();
        expect(screen.getByText('14°')).toBeInTheDocument();
        expect(screen.getByText('23°')).toBeInTheDocument();
        expect(screen.getByText('16°')).toBeInTheDocument();
    });

    it('requests weather using the expected location and forecast parameters', async () => {
        fetch.mockResolvedValue({
            ok: true,
            json: async () => mockWeatherData,
        });

        render(<WeatherComponent />);

        await screen.findByText('Bowral');

        const [url, options] = fetch.mock.calls[0];

        expect(url).toContain('latitude=-34.4792');
        expect(url).toContain('longitude=150.4181');
        expect(url).toContain('timezone=Australia%2FSydney');
        expect(url).toContain('forecast_days=7');
        expect(options.signal).toBeInstanceOf(AbortSignal);
    });

    it('shows an unavailable message when the request fails', async () => {
        fetch.mockRejectedValue(new Error('Network error'));

        render(<WeatherComponent />);

        expect(
            await screen.findByText('Weather information is currently unavailable.')
        ).toBeInTheDocument();
    });

    it('shows an unavailable message when the response is not successful', async () => {
        fetch.mockResolvedValue({
            ok: false,
        });

        render(<WeatherComponent />);

        expect(
            await screen.findByText('Weather information is currently unavailable.')
        ).toBeInTheDocument();
    });

    it('shows an unavailable message when the response has invalid data', async () => {
        fetch.mockResolvedValue({
            ok: true,
            json: async () => ({
                current: null,
                daily: null,
            }),
        });

        render(<WeatherComponent />);

        expect(
            await screen.findByText('Weather information is currently unavailable.')
        ).toBeInTheDocument();
    });

    it('aborts the weather request when the component unmounts', () => {
        fetch.mockReturnValue(new Promise(() => {}));

        const { unmount } = render(<WeatherComponent />);

        const signal = fetch.mock.calls[0][1].signal;

        expect(signal.aborted).toBe(false);

        unmount();

        expect(signal.aborted).toBe(true);
    });
});
