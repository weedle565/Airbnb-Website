
import { useEffect, useState } from "react";

import {
    Cloud,
    CloudDrizzle,
    CloudFog,
    CloudLightning,
    CloudRain,
    CloudSnow,
    Moon,
    Sun,
} from "lucide-react";

const LAT = -34.4792;
const LON = 150.4181;
const LOCATION = "Bowral";

function getWeatherMetadata(code, isDay = 1) {

    if (code === 0 || code === 1) {
        return {
            label: code === 0 ? "clear sky" : "mainly clear",
            Icon: isDay ? Sun : Moon,
        };
    }

    if (code === 2 || code === 3) {
        return {
            label: code === 2 ? "partly cloudy" : "overcast",
            Icon: Cloud,
        };
    }

    if (code === 45 || code === 48) {
        return { label: "fog", Icon: CloudFog };
    }

    if (code >= 51 && code <= 57) {
        return { label: "drizzle", Icon: CloudDrizzle };
    }

    if ([71, 73, 75, 77, 85, 86].includes(code)) {
        return { label: "snow", Icon: CloudSnow };
    }

    if (
        (code >= 61 && code <= 67) ||
        (code >= 80 && code <= 82)
    ) {
        return { label: "rain", Icon: CloudRain };
    }

    if (code >= 95 && code <= 99) {
        return { label: "thunderstorm", Icon: CloudLightning };
    }

    return { label: "cloudy", Icon: Cloud };
}

function formatWeekday(isoDate) {

    const [year, month, day] = isoDate.split("-").map(Number);

    const date = new Date(Date.UTC(year, month - 1, day, 12));

    return new Intl.DateTimeFormat("en-AU", {
        weekday: "long",
        timeZone: "UTC",
    }).format(date);

}

export function WeatherComponent() {

    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);

    useEffect(() => {

        const controller = new AbortController();

        async function fetchWeather() {

            try {

                setLoading(true);
                setError(false);

                const url =
                    `https://api.open-meteo.com/v1/forecast` +
                    `?latitude=${LAT}&longitude=${LON}` +
                    `&current=temperature_2m,weather_code,is_day` +
                    `&daily=weather_code,temperature_2m_max,temperature_2m_min` +
                    `&timezone=Australia%2FSydney&forecast_days=7`;

                const response = await fetch(url, {signal: controller.signal,});

                if (!response.ok) throw new Error("Weather request failed");

                const json = await response.json();

                if (!json.current || !json.daily) throw new Error("Invalid weather data");

                setData(json);

            } catch (err) {
                if (err.name !== "AbortError") setError(true);
            } finally {
                if (!controller.signal.aborted) setLoading(false);
            }
        }

        fetchWeather();

        return () => controller.abort();

    }, []);

    if (loading) {
        return (
            <section aria-label={`${LOCATION} weather forecast`} aria-live="polite" className="w-full py-4 text-center text-neutral-700">
                Loading weather...
            </section>
        );
    }

    if (error || !data?.current || !data?.daily) {
        return (
            <section aria-label={`${LOCATION} weather forecast`} className="w-full py-4 text-center text-neutral-700" role="status">
                Weather information is currently unavailable.
            </section>
        );
    }

    const currentMeta = getWeatherMetadata(data.current.weather_code, data.current.is_day);

    const CurrentIcon = currentMeta.Icon;

    return (

        <section aria-labelledby="weather-heading" className="w-full text-neutral-900">

            <h2 id="weather-heading" className="sr-only">
                {LOCATION} seven-day weather forecast
            </h2>

            <div role="region" aria-label="Current weather and seven-day forecast" tabIndex={0}
                className="w-full overflow-x-auto focus-visible:outline-2 focus-visible:outline-offset-4"
            >

                <div className="mx-auto flex w-max items-center gap-8">

                    <div className="flex shrink-0 items-center gap-6">

                        <div className="text-sm leading-snug">
                            <p className="font-semibold">
                                {LOCATION}
                            </p>

                            <p className="text-neutral-700">
                                Current weather
                            </p>
                        </div>

                        <CurrentIcon aria-hidden="true" className="h-9 w-9 shrink-0" strokeWidth={1.5}/>

                        <div className="text-center leading-tight">

                            <p className="text-2xl font-normal tracking-tight tabular-nums">
                                {Math.round(data.current.temperature_2m)}°C
                            </p>

                            <p className="mt-0.5 text-xs text-neutral-700">
                                {currentMeta.label}
                            </p>

                        </div>

                    </div>

                    <div className="flex items-center gap-6">

                        {data.daily.time.map((dateStr, i) => {

                            const { Icon } = getWeatherMetadata(data.daily.weather_code[i]);

                            const high = Math.round(data.daily.temperature_2m_max[i]);

                            const low = Math.round(data.daily.temperature_2m_min[i]);

                            return (

                                <div key={dateStr} className="flex min-w-[68px] shrink-0 flex-col items-center gap-1.5 text-xs">

                                    <span className="text-neutral-800">
                                        {formatWeekday(dateStr)}
                                    </span>

                                    <Icon aria-hidden="true" className="h-6 w-6" strokeWidth={1.5}/>

                                    <div className="flex items-center gap-2 tabular-nums text-neutral-800"
                                        aria-label={`High ${high} degrees Celsius, low ${low} degrees Celsius`}>
                                        <span>{high}°</span>
                                        <span>{low}°</span>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
}
