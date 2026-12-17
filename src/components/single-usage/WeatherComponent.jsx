import { useEffect, useState } from "react";
import {
    Cloud,
    CloudDrizzle,
    CloudFog,
    CloudLightning,
    CloudRain,
    Moon,
    Sun,
} from "lucide-react";

const lat = -34.4792;
const lon = 150.4181;
const location = "Bowral";
// set the label and icon to the correct given icon and label based off the given weather code
function getWeatherMetadata(code, isDay = 1) {

    if (code === 0 || code === 1) setDayNightIconAndLabel(code, isDay);

    if (code === 2 || code === 3) setPartlyCloudyOrOvercast(code);

    if (code === 45 || code === 48) return { label: "fog", Icon: CloudFog };

    if (code >= 51 && code <= 57) return { label: "drizzle", Icon: CloudDrizzle };

    if ((code >= 61 && code <= 67) || (code >= 80 && code <= 82)) return { label: "rain", Icon: CloudRain };

    if (code >= 95) return { label: "thunderstorm", Icon: CloudLightning };

    return { label: "cloudy", Icon: Cloud };
}

/**
 Sets the label to clear sky if the code is 0, and mainly clear if code is 1. Then sets whether the icon is a sun or moon
 dependent on whether it is currently day or night for the given time.
 */
function setDayNightIconAndLabel(code, isDay) {
    return {label: code === 0 ? "clear sky" : "mainly clear", Icon: isDay ? Sun : Moon,}
}

function setPartlyCloudyOrOvercast(code) {
    return { label: code === 2 ? "partly cloudy" : "overcast", Icon: Cloud };
}

function formatWeekday(isoDate) {
    const [year, month, day] = isoDate.split("-").map(Number);
    const date = new Date(Date.UTC(year, month - 1, day, 12));
    return new Intl.DateTimeFormat("en-AU", {
        weekday: "long",
        timeZone: "UTC",
    }).format(date);
}

/**
 * @typedef {Object} OpenMeteoCurrent
 * @property {number} temperature_2m
 * @property {number} weather_code
 * @property {number} is_day
 */

/**
 * @typedef {Object} OpenMeteoDaily
 * @property {string[]} time
 * @property {number[]} weather_code
 * @property {number[]} temperature_2m_max
 * @property {number[]} temperature_2m_min
 */

/**
 * @typedef {Object} OpenMeteoResponse
 * @property {OpenMeteoCurrent} current
 * @property {OpenMeteoDaily} daily
 */
export function WeatherComponent() {

    const [data, setData] = useState(null);

    useEffect(() => {
        const url =
            `https://api.open-meteo.com/v1/forecast` +
            `?latitude=${lat}&longitude=${lon}` +
            `&current=temperature_2m,weather_code,is_day` +
            `&daily=weather_code,temperature_2m_max,temperature_2m_min` +
            `&timezone=Australia%2FSydney&forecast_days=7`;

        fetch(url)
            .then((res) => res.json())
            .then((json) => setData(json))
            .catch(() => setData(null));
    }, []);

    if (!data?.current || !data?.daily) return null;

    const currentMeta = getWeatherMetadata(
        data.current.weather_code,
        data.current.is_day
    );
    const CurrentIcon = currentMeta.Icon;

    return (
        <section aria-label={`${location} 7-day weather forecast`} className="w-full overflow-x-auto bg-transparent px-6 text-neutral-900">
            <div className="mx-auto flex min-w-max items-center justify-between gap-8">
                <div className="flex items-center gap-8">
                    <div className="text-sm leading-snug">
                        <p className="font-semibold">{location}</p>
                        <p className="text-neutral-700">Weather</p>
                    </div>

                    <CurrentIcon className="h-9 w-9 shrink-0" strokeWidth={1.5} />

                    <div className="text-center leading-tight">
                        <p className="text-2xl font-normal tracking-tight">
                            {Math.round(data.current.temperature_2m)}°C
                        </p>
                        <p className="mt-0.5 text-xs text-neutral-700">
                            {currentMeta.label}
                        </p>
                    </div>
                </div>

                <div className="flex items-center gap-8">
                    {data.daily.time.map((dateStr, i) => {
                        const { Icon } = getWeatherMetadata(data.daily.weather_code[i], 1);
                        const high = Math.round(data.daily.temperature_2m_max[i]);
                        const low = Math.round(data.daily.temperature_2m_min[i]);

                        return (
                            <div
                                key={dateStr}
                                className="flex min-w-[68px] flex-col items-center gap-1.5 text-xs"
                            >
                                <span className="text-neutral-800">
                                    {formatWeekday(dateStr)}
                                </span>
                                <Icon className="h-6 w-6" strokeWidth={1.5} />
                                <div className="flex items-center gap-2.5 tabular-nums text-neutral-800">
                                    <span>{high}°C</span>
                                    <span>{low}°C</span>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
